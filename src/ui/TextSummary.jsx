import TextSummarySkeleton from "./TextSumarySkeleton";
import Text from "./Text";

export default function TextSummary({ children, isLoading }) {
  if (isLoading) return <TextSummarySkeleton />;
  return (
    <Text as="span" fontSize="var(--text-xl)">
      {children}
    </Text>
  );
}
