import { Info } from "lucide-react";
import { useSettings } from "../../hooks/useSettings";
import Text from "../../ui/Text";

export default function SettingsNullMsg() {
  const { settings } = useSettings();
  const hasMissingData =
    settings && Object?.values(settings).some((value) => value === null);
  if (!hasMissingData) return null;
  return (
    <Text
      fontSize="var(--text-lg)"
      color="var(--text-primary)"
      style={{
        padding: "var(--space-3)",
        border: "var(--border)",
        backgroundColor: "#1a2a40",
        borderRadius: "var(--radius-md)",
        display: "flex",
        alignItems: "center",
        gap: "var(--space-2)",
        marginTop: "var(--space-4)",
        width: "fit-content",
      }}
    >
      <Info size={15} color="var(--blue-500)" /> Some settings are empty (NULL
      in the database). Guests can book without that limit until you set a
      value.
    </Text>
  );
}
