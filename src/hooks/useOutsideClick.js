import { useIsMutating } from "@tanstack/react-query";
import { useEffect, useRef } from "react";

export function useOutsideClick(onOutsideClick) {
  const containerRef = useRef(null);
  const isMutating = useIsMutating();
  useEffect(() => {
    const handleOnClick = (e) => {
      if (!containerRef.current) return;
      if (!e.target) return;
      if (isMutating) return;
      const isAtContainer = containerRef.current?.contains(e.target);
      if (!isAtContainer) {
        onOutsideClick();
      }
    };
    document.addEventListener("click", handleOnClick, true);
    return () => document.removeEventListener("click", handleOnClick, true);
  }, [onOutsideClick, isMutating]);
  return { containerRef };
}
