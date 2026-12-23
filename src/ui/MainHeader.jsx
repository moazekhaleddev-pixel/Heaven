import Heading from "./Heading";

export default function MainHeader({ children, ...props }) {
  return (
    <Heading as="h1" fontSize="var(--text-4xl)" {...props}>
      {children}
    </Heading>
  );
}
