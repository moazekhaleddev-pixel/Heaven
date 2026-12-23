import { useEffect, useRef, useState } from "react";
import { Monitor, Moon, Sun } from "lucide-react";
import styled from "styled-components";
import ThemeToggleBtn from "./ThemeToggleBtn";

const themes = [
  { value: "light", label: "Light theme", Icon: Sun },
  { value: "system", label: "System theme", Icon: Monitor },
  { value: "dark", label: "Dark theme", Icon: Moon },
];

const ToggleGroup = styled.div`
  position: relative;
  isolation: isolate;
  display: inline-grid;
  grid-template-columns: repeat(3, 1fr);
  padding: var(--space-0) var(--space-1);
  border: var(--border);
  border-radius: var(--radius-full);
  background: var(--bg-surface-2);
`;

const Selection = styled.span`
  position: absolute;
  top: 0;
  bottom: 0;
  left: var(--space-1);
  width: calc((100% - 2 * var(--space-1)) / 3);
  border-radius: var(--radius-full);
  background: var(--bg-surface);
  box-shadow: var(--shadow-xs);
  pointer-events: none;
  transform: translateX(${({ $index }) => $index * 100}%);
  transition: transform var(--duration-slow) var(--ease-standard);

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

function applyThemeToDocument(theme) {
  if (theme === "system") {
    delete document.documentElement.dataset.theme;
  } else {
    document.documentElement.dataset.theme = theme;
  }
}

function getTransitionDuration(element) {
  const duration = window.getComputedStyle(element).transitionDuration;
  const value = parseFloat(duration);
  return duration.endsWith("ms") ? value : value * 1000;
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState(() => {
    const current = document.documentElement.dataset.theme;
    return current === "light" || current === "dark" ? current : "system";
  });
  const [hasInteracted, setHasInteracted] = useState(false);
  const selectedTheme = useRef(theme);
  const pendingTheme = useRef(null);
  const selectionRef = useRef(null);
  const timerRef = useRef(null);
  const transitionRef = useRef(null);

  useEffect(() => {
    return () => {
      window.clearTimeout(timerRef.current);
      transitionRef.current?.skipTransition();

      if (pendingTheme.current) {
        applyThemeToDocument(pendingTheme.current);
      }
    };
  }, []);

  function commitTheme() {
    const nextTheme = pendingTheme.current;
    if (!nextTheme) return;

    pendingTheme.current = null;
    window.clearTimeout(timerRef.current);

    function applyTheme() {
      if (selectedTheme.current === nextTheme) {
        applyThemeToDocument(nextTheme);
      }
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (document.startViewTransition && !reducedMotion) {
      transitionRef.current = document.startViewTransition(applyTheme);
    } else {
      applyTheme();
    }
  }

  function handleSelect(nextTheme) {
    if (selectedTheme.current === nextTheme) return;

    selectedTheme.current = nextTheme;
    pendingTheme.current = nextTheme;
    transitionRef.current?.skipTransition();
    window.clearTimeout(timerRef.current);
    setTheme(nextTheme);
    setHasInteracted(true);

    try {
      window.localStorage.setItem("theme", nextTheme);
    } catch {
      // The current selection still works when storage is unavailable.
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reducedMotion || !selectionRef.current) {
      commitTheme();
      return;
    }

    // Also commit if a transition is interrupted or never emits an end event.
    const duration = getTransitionDuration(selectionRef.current);
    timerRef.current = window.setTimeout(commitTheme, duration + 50);
  }

  const selectedIndex = themes.findIndex(({ value }) => value === theme);

  return (
    <ToggleGroup
      role="group"
      aria-label="Theme"
      data-interacted={hasInteracted}
    >
      <Selection
        ref={selectionRef}
        $index={selectedIndex}
        aria-hidden="true"
        onTransitionEnd={(event) => {
          if (event.propertyName === "transform") commitTheme();
        }}
      />
      {themes.map(({ value, label, Icon }) => (
        <ThemeToggleBtn
          key={value}
          value={value}
          label={label}
          selected={theme === value}
          onSelect={handleSelect}
        >
          <Icon aria-hidden="true" />
        </ThemeToggleBtn>
      ))}
    </ToggleGroup>
  );
}
