import { useEffect, useMemo, useRef } from "react";
import styled from "styled-components";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { Upload, UserPen } from "lucide-react";
import { useUser } from "../../hooks/useUser";
import { useUpdateUser } from "../../hooks/useUpdateUser";
import Heading from "../../ui/Heading";
import Text from "../../ui/Text";
import { StyledForm } from "../../ui/StyledForm";
import { StyledFormbtns } from "../../ui/StyledFormBtns";
import InputContainer from "../../ui/InputContainer";
import { StyledInput, StyledLabel } from "../../ui/Input";
import Btn from "../../ui/Btn";
import SpinnerMini from "../../ui/SpinnerMini";
import {
  SectionCard,
  SectionIntro,
  FormSection,
  EditableInput,
} from "./AccountSectionStyles";

const DEFAULT_AVATAR = "/default-user.jpeg";
const MAX_AVATAR_SIZE_BYTES = 2 * 1024 * 1024;

const DisabledEmailInput = styled(StyledInput)`
  background-color: var(--bg-surface-2);
  color: var(--text-muted);
  cursor: not-allowed;
`;

const AvatarFieldRow = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--space-4);
`;

const AvatarPreview = styled.img`
  display: block;
  width: 5.6rem;
  height: 5.6rem;
  aspect-ratio: 1 / 1;
  flex-shrink: 0;
  border-radius: var(--radius-full);
  object-fit: cover;
  object-position: center;
  border: var(--border);
  background-color: var(--bg-surface-2);
`;

const HiddenFileInput = styled.input`
  display: none;
`;

export default function UpdateUserDataForm() {
  const { user, error } = useUser();
  const { updateUser, isLoading: isUpdating } = useUpdateUser();
  const fileInputRef = useRef(null);

  const hasValidUser = Boolean(user) && !error;
  const metadata = hasValidUser ? (user.user_metadata ?? {}) : {};
  const initialFullName =
    metadata.full_name?.trim() || metadata.fullName?.trim() || "Full name";
  const initialEmail =
    (hasValidUser ? user.email?.trim() : "") || "Your email ";
  const initialAvatarUrl =
    (hasValidUser ? metadata.avatar_url?.trim() : "") || DEFAULT_AVATAR;

  const {
    register,
    handleSubmit,
    watch,
    reset,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      fullName: initialFullName,
      avatar: null,
    },
    values: {
      fullName: initialFullName,
    },
    resetOptions: {
      keepDirtyValues: true,
    },
  });
  // eslint-disable-next-line react-hooks/incompatible-library
  const watchedAvatar = watch("avatar");
  const selectedFile =
    watchedAvatar?.[0] instanceof File ? watchedAvatar[0] : null;

  const objectUrl = useMemo(() => {
    if (!selectedFile || !selectedFile.type.startsWith("image/")) return null;
    return URL.createObjectURL(selectedFile);
  }, [selectedFile]);

  useEffect(() => {
    if (!objectUrl) return;
    return () => URL.revokeObjectURL(objectUrl);
  }, [objectUrl]);

  const avatarPreviewSrc = objectUrl || initialAvatarUrl;

  const { ref: registerAvatarRef, ...avatarFieldProps } = register("avatar", {
    validate: (fileList) => {
      const file = fileList?.[0];
      if (!file) return true;
      if (!file.type.startsWith("image/")) {
        return "Please select a valid image file.";
      }
      if (file.size > MAX_AVATAR_SIZE_BYTES) {
        return "Image size must be 2MB or smaller.";
      }
      return true;
    },
  });

  function clearFileInput() {
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  function handleRemoveAvatar() {
    if (isUpdating || fileInputRef?.current?.value === "") return;
    setValue("avatar", null, { shouldValidate: true });
    clearFileInput();
  }

  function handleCancel() {
    if (isUpdating) return;
    reset(
      { fullName: initialFullName, avatar: null },
      { keepDirtyValues: false },
    );
    clearFileInput();
  }

  function onSubmit(data) {
    if (isUpdating) return;

    const cleanedFullName = data.fullName.trim();
    const avatarFile = data.avatar?.[0] ?? null;

    if (cleanedFullName === initialFullName && !avatarFile) {
      toast("No changes to save");
      return;
    }

    updateUser(
      { fullName: cleanedFullName, avatar: avatarFile },
      {
        onSuccess: () => {
          reset(
            { fullName: cleanedFullName, avatar: null },
            { keepDirtyValues: false },
          );
          clearFileInput();
        },
      },
    );
  }

  return (
    <SectionCard>
      <SectionIntro>
        <Heading as="h2" fontSize="var(--text-2xl)">
          User data
        </Heading>
        <Text fontSize="var(--text-lg)">
          Your name and photo are shown to your team across the dashboard.
        </Text>
      </SectionIntro>

      <FormSection>
        <StyledForm onSubmit={handleSubmit(onSubmit)}>
          <InputContainer>
            <StyledLabel htmlFor="email">Email address</StyledLabel>
            <DisabledEmailInput
              id="email"
              type="email"
              value={initialEmail}
              disabled
            />
            <Text fontSize="var(--text-lg)">
              Your email can&apos;t be changed here.
            </Text>
          </InputContainer>

          <InputContainer error={errors?.fullName?.message}>
            <StyledLabel htmlFor="fullName">Full name</StyledLabel>
            <EditableInput
              id="fullName"
              type="text"
              disabled={isUpdating}
              $error={Boolean(errors?.fullName?.message)}
              {...register("fullName", {
                required: "Full name is required.",
                validate: (value) =>
                  value.trim().length > 0 || "Full name cannot be empty.",
              })}
            />
          </InputContainer>

          <InputContainer error={errors?.avatar?.message}>
            <StyledLabel htmlFor="avatar">Avatar</StyledLabel>
            <AvatarFieldRow>
              <AvatarPreview
                src={avatarPreviewSrc}
                alt={`Avatar of ${initialFullName}`}
                onError={(e) => {
                  if (e.currentTarget.src.endsWith(DEFAULT_AVATAR)) return;
                  e.currentTarget.src = DEFAULT_AVATAR;
                }}
              />
              <HiddenFileInput
                id="avatar"
                type="file"
                accept="image/*"
                disabled={isUpdating}
                {...avatarFieldProps}
                ref={(el) => {
                  registerAvatarRef(el);
                  fileInputRef.current = el;
                }}
              />
              <Btn
                type="button"
                variant="secondary"
                disabled={isUpdating}
                padding="var(--space-3) var(--space-4)"
                fontSize="var(--text-base)"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload size={16} />
                Upload image
              </Btn>
              <Btn
                type="button"
                variant="secondary"
                disabled={isUpdating || fileInputRef?.current?.value === ""}
                padding="var(--space-3) var(--space-4)"
                fontSize="var(--text-base)"
                onClick={handleRemoveAvatar}
              >
                Remove
              </Btn>
            </AvatarFieldRow>
            <Text fontSize="var(--text-lg)">PNG or JPG, up to 2 MB.</Text>
          </InputContainer>

          <StyledFormbtns>
            <Btn
              type="button"
              variant="secondary"
              disabled={isUpdating}
              padding="var(--space-3) var(--space-5)"
              onClick={handleCancel}
            >
              Cancel
            </Btn>
            <Btn
              variant="primary"
              disabled={isUpdating}
              padding="var(--space-3) var(--space-5)"
            >
              {isUpdating ? (
                <SpinnerMini />
              ) : (
                <>
                  <UserPen size={15} />
                  Update account
                </>
              )}
            </Btn>
          </StyledFormbtns>
        </StyledForm>
      </FormSection>
    </SectionCard>
  );
}
