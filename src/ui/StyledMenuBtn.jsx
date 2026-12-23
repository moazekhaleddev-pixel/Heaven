import { EllipsisVertical } from "lucide-react";
import Btn from "./Btn";

export default function StyledMenuBtn({ onClick, style }) {
  return (
    <Btn
      style={style}
      onClick={onClick}
      rad="100%"
      padding="5px"
      bgColor="var(--bg-surface)"
      hoverColor="var(--bg-surface-2)"
    >
      <EllipsisVertical strokeWidth={1.25} color="var(--text-primary)" />
    </Btn>
  );
}
