import { useCabins } from "../../hooks/useCabins";
import TextSummary from "../../ui/TextSummary";

export default function CabinsSummary() {
  const { data: cabins, isLoading, error } = useCabins();
  if (error) return null;
  const cabinsLength = cabins?.length;
  const withDiscountNum = cabins?.filter(({ discount }) => discount > 0).length;
  const summary = `${cabinsLength} ${cabinsLength > 1 ? "cabins" : "cabin"}, ${withDiscountNum}
      with discount`;
  return <TextSummary isLoading={isLoading}>{summary}</TextSummary>;
}
