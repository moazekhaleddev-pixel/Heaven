import StateMessage from "./StateMessage";

export default function NoResultsFound({
  title,
  description,
  actionLabel,
  onAction,
}) {
  return (
    <StateMessage
      title={title}
      description={description}
      actionLabel={actionLabel}
      onAction={onAction}
      role="status"
    />
  );
}
