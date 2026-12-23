import { CopyPlus } from "lucide-react";
import Btn from "../../ui/Btn";
import { useAddCabin } from "../../hooks/useAddCabin";
import SpinnerMini from "../../ui/SpinnerMini";

export default function DuplicateCabin({ cabin }) {
  const { mutate, isLoading } = useAddCabin();
  const copyCabin = {
    name: `${cabin?.name} copy`,
    max_capacity: cabin?.["max_capacity"],
    regular_price: cabin?.["regular_price"],
    discount: cabin?.discount,
    description: cabin?.description,
    image: cabin?.["image_url"],
  };
  return (
    <Btn
      variant="secoundary"
      bgColor="var(--bg-surface)"
      withBorder={false}
      bgHover="var(--bg-surface-2)"
      width="100%"
      align="flex-start"
      disabled={isLoading}
      onClick={() => mutate(copyCabin)}
    >
      {isLoading ? (
        <SpinnerMini />
      ) : (
        <>
          <CopyPlus size={13} color="var(--text-primary)" /> Duplicate
        </>
      )}
    </Btn>
  );
}
