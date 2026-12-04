export interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  cssClasses?: string;
  href?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  ariaLabel?: string;
  variant?: "white" | "teal" | "navy";
  target?: "_self" | "_blank";
  title?: string;
}
