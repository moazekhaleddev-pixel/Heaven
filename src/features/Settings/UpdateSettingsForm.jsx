import { useForm } from "react-hook-form";
import { StyledInput, StyledLabel } from "../../ui/Input";
import { StyledForm } from "../../ui/StyledForm";
import { useQueryClient } from "@tanstack/react-query";
import Heading from "../../ui/Heading";
import InputContainer from "../../ui/InputContainer";
import Btn from "../../ui/Btn";
import { useEditSettings } from "../../hooks/useEditSettings";
import SpinnerMini from "../../ui/SpinnerMini";
import Text from "../../ui/Text";
import { StyledFormbtns } from "../../ui/StyledFormBtns";
import toast from "react-hot-toast";
import { Pen } from "lucide-react";

export default function UpdateSettingsForm({ onCloseModal }) {
  const queryClient = useQueryClient();
  const cachedSettings = queryClient.getQueryData(["settings"]);
  const {
    min_booking_length: minBookingLength,
    max_booking_length: maxBookingLenth,
    max_guests_per_booking: maxGuestsPerBooking,
    breakfast_price: breakfastPrice,
  } = cachedSettings || {};
  const defaultValues = {
    minLength: minBookingLength || 0,
    maxLength: maxBookingLenth || 0,
    maxGuests: maxGuestsPerBooking || 0,
    breakfast: breakfastPrice || 0,
  };
  const { mutate, isLoading } = useEditSettings();
  const {
    register,
    handleSubmit,
    formState: { isDirty },
    reset,
  } = useForm({
    defaultValues,
  });
  function onSubmit(data) {
    if (isLoading) return;
    if (!isDirty) {
      toast("No changes to save");
      return;
    }
    const newSettings = {
      min_booking_length: data.minLength,
      max_booking_length: data.maxLength,
      max_guests_per_booking: data.maxGuests,
      breakfast_price: data.breakfast,
    };
    mutate(newSettings, {
      onSuccess: () => {
        reset();
        onCloseModal();
      },
    });
  }
  return (
    <StyledForm onSubmit={handleSubmit(onSubmit)}>
      <Heading as="h2" fontSize="var(--text-3xl)">
        Update settings
      </Heading>
      <Text>
        Changes apply to new bookings only. Existing bookings keep their
        original terms.
      </Text>
      <InputContainer>
        <StyledLabel htmlFor="minLength">
          Minimum booking length / nights
        </StyledLabel>
        <StyledInput
          onFocus={(e) => e.target.select()}
          min={0}
          id="minLength"
          type="number"
          {...register("minLength")}
        />
        <Text>Shortest stay a guest can book.</Text>
      </InputContainer>
      <InputContainer>
        <StyledLabel htmlFor="maxLength">
          Maximum booking length / nights{" "}
        </StyledLabel>
        <StyledInput
          onFocus={(e) => e.target.select()}
          min={0}
          id="maxLength"
          type="number"
          {...register("maxLength")}
        />
        <Text>Longest stay a guest can book.</Text>
      </InputContainer>
      <InputContainer>
        <StyledLabel htmlFor="maxGuests">
          Maximum guests per booking
        </StyledLabel>
        <StyledInput
          onFocus={(e) => e.target.select()}
          min={0}
          id="maxGuests"
          type="number"
          {...register("maxGuests")}
        />
        <Text>Applies on top of each cabin’s own capacity.</Text>
      </InputContainer>
      <InputContainer>
        <StyledLabel htmlFor="breakfast">Breakfast price / guest</StyledLabel>
        <StyledInput
          onFocus={(e) => e.target.select()}
          min={0}
          id="breakfast"
          type="number"
          step="0.01"
          {...register("breakfast")}
        />
        <Text>Applies on top of each cabin’s own capacity.</Text>
      </InputContainer>
      <StyledFormbtns>
        <Btn
          variant="secondary"
          type="button"
          disabled={isLoading}
          onClick={(e) => {
            e.preventDefault();
            if (isLoading) return;
            onCloseModal();
          }}
        >
          Cancel
        </Btn>
        <Btn
          variant="primary"
          type="submit"
          disabled={isLoading}
          bgColor="var(--brand)"
          bgHover="var(--brand-hover)"
        >
          {isLoading ? <SpinnerMini /> : <> <Pen size={15} /> Save changes</>}
        </Btn>
      </StyledFormbtns>
    </StyledForm>
  );
}
