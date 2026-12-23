import styled from "styled-components";
import { StyledInput, StyledLabel } from "../../ui/Input";
import Btn from "../../ui/Btn";
import { useForm } from "react-hook-form";
import { useAddCabin } from "../../hooks/useAddCabin";
import SpinnerMini from "../../ui/SpinnerMini";
import InputContainer from "../../ui/InputContainer";
import { Pen, Plus, Trees } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { useEditCabin } from "../../hooks/useEditCabin";
import { StyledFormbtns } from "../../ui/StyledFormBtns";
import Text from "../../ui/Text";
import { StyledForm } from "../../ui/StyledForm";
import Heading from "../../ui/Heading";
import toast from "react-hot-toast";

const StyledRowDiv = styled.div`
  display: flex;
  width: 100%;
  gap: var(--space-4);
  & > div {
    flex: 1;
  }
  @media (max-width: 500px) {
    flex-direction: column;
  }
`;

const StyledDescriptionInput = styled(StyledInput)`
  width: 100%;
  min-width: 100%;
  min-height: 70px;
  padding-top: 0;
`;

const StyledImgField = styled.div`
  display: flex;
  gap: var(--space-4);
  align-items: center;
`;
const StyledImgContainer = styled.div`
  min-width: 100px;
  height: 70px;
  overflow: hidden;
  border-radius: var(--radius-md);
  background-color: var(--bg-surface-2);
  ${({ $withImg }) =>
    !$withImg &&
    `
    display: flex;
    align-items: center;
    justify-content: center;
  `}
`;

const StyledImg = styled.img`
  width: 100%;
  object-fit: cover;
  height: 100%;
`;

export default function Form({ type, cabinId, onCloseModal }) {
  const queryClient = useQueryClient();
  let cabinToEdit = {};
  if (type === "edit" && cabinId) {
    const cachedCabins = queryClient.getQueryData(["cabins"]);
    const foundCabin = cachedCabins?.find((c) => c.id === cabinId) || {};
    if (foundCabin.id) {
      cabinToEdit = {
        name: foundCabin.name,
        guests: foundCabin.max_capacity,
        price: foundCabin.regular_price,
        discount: foundCabin.discount,
        description: foundCabin.description,
        image: foundCabin.image_url,
      };
    }
  }

  const { register, handleSubmit, reset, formState, watch } = useForm({
    defaultValues: type === "edit" ? cabinToEdit : {},
  });
  const { errors, isDirty } = formState;
  const oldImageName = cabinToEdit?.image?.split("/").pop();
  const { mutate: createMutate, isLoading: isCreating } = useAddCabin();
  const { mutate: editMutate, isLoading: isEditing } = useEditCabin();
  const isSubmiting = isEditing || isCreating;

  // eslint-disable-next-line react-hooks/incompatible-library
  const image = watch("image");

  const imageUrl =
    image?.length > 0 && image[0] instanceof File
      ? URL.createObjectURL(image[0])
      : cabinToEdit.image;

  function onSubmit(data) {
    if (type === "add") {
      if (isCreating) return;
      const newCabin = {
        name: data.name,
        max_capacity: data.guests,
        regular_price: data.price,
        discount: data.discount,
        description: data.description,
        image: data.image[0],
      };
      if (isSubmiting) return;
      createMutate(newCabin, {
        onSuccess: () => {
          reset();
          onCloseModal();
        },
      });
      return;
    }

    if (type === "edit") {
      if (!isDirty) {
        return toast("No changes to save");
      }
      if (isEditing) return;
      const image = typeof data.image === "string" ? data.image : data.image[0];
      const newCabinData = {
        id: cabinId,
        name: data.name,
        max_capacity: data.guests,
        regular_price: data.price,
        discount: data.discount,
        description: data.description,
        image: image,
      };
      editMutate(
        { newCabinData, cabinId, oldImageName },
        {
          onSuccess: () => {
            onCloseModal();
          },
        },
      );
    }
  }

  return (
    <StyledForm onSubmit={handleSubmit(onSubmit)}>
      <Heading as="h2" fontSize="var(--text-3xl)">
        {type === "add" ? "Add Cabin" : "Edit cabin"}
      </Heading>
      <InputContainer error={errors?.name?.message}>
        <StyledLabel htmlFor="name">Cabin name</StyledLabel>
        <StyledInput
          onFocus={(e) => e.target.select()}
          disabled={isSubmiting}
          $error={Boolean(errors?.name?.message)}
          placeholder="e.g. Pine Hollow"
          type="text"
          id="name"
          {...register("name", {
            required: "Enter a name for this cabin.",
          })}
        />
      </InputContainer>
      <StyledRowDiv>
        <InputContainer error={errors?.guests?.message}>
          <StyledLabel htmlFor="guests">Max guests</StyledLabel>
          <StyledInput
            onFocus={(e) => e.target.select()}
            disabled={isSubmiting}
            $error={Boolean(errors?.guests?.message)}
            type="number"
            id="guests"
            {...register("guests", {
              required: "Enter at least 1 guest.",
              min: {
                value: 1,
                message: "Enter at least 1 guest.",
              },
            })}
          />
        </InputContainer>
        <InputContainer error={errors?.price?.message}>
          <StyledLabel htmlFor="price">Regular price ($ / night)</StyledLabel>
          <StyledInput
            onFocus={(e) => e.target.select()}
            disabled={isSubmiting}
            $error={Boolean(errors?.price?.message)}
            type="number"
            id="price"
            {...register("price", {
              required: "Enter a price above $0.",
              min: {
                value: 1,
                message: "Enter a price above $0..",
              },
            })}
          />
        </InputContainer>
      </StyledRowDiv>
      <InputContainer error={errors?.discount?.message}>
        <StyledLabel htmlFor="discount">Discount</StyledLabel>
        <StyledInput
          onFocus={(e) => e.target.select()}
          disabled={isSubmiting}
          $error={Boolean(errors?.discount?.message)}
          type="number"
          placeholder="Percentage"
          id="discount"
          min={0}
          {...register("discount", {
            required: "Enter 0 for no discount",
            min: {
              value: 0,
              message: "Discount can’t be negative.",
            },
            validate: (value) =>
              value <= 100 || "Discount must be less than or equal 100%",
          })}
        />
        <Text>Leave at 0 for no discount.Must be less than or equal 100%.</Text>
      </InputContainer>
      <InputContainer>
        <StyledLabel htmlFor="description">Description</StyledLabel>
        <StyledDescriptionInput
          disabled={isSubmiting}
          id="description"
          {...register("description")}
          placeholder="One or two sentences guests will read"
        />
      </InputContainer>
      <StyledImgField>
        <StyledImgContainer $withImg={Boolean(imageUrl)}>
          {imageUrl || oldImageName ? <StyledImg src={imageUrl} /> : <Trees />}
        </StyledImgContainer>
        <input type="file" accept="image/*" {...register("image")} />
      </StyledImgField>
      <StyledFormbtns>
        <Btn
          variant="secondary"
          type="button"
          disabled={isSubmiting}
          onClick={(e) => {
            e.preventDefault();
            if (isSubmiting) return;
            onCloseModal();
          }}
        >
          Cancel
        </Btn>
        <Btn
          variant="primary"
          type="submit"
          disabled={isSubmiting}
          bgColor="var(--brand)"
          bgHover="var(--brand-hover)"
        >
          {isSubmiting ? (
            <SpinnerMini />
          ) : type === "add" ? (
            <>
              <Plus size={15} /> Add Cabin
            </>
          ) : (
            <>
              <Pen size={15} /> Save changes
            </>
          )}
        </Btn>
      </StyledFormbtns>
    </StyledForm>
  );
}
