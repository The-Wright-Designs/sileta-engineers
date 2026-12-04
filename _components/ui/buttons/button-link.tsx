import { buttonStyles } from "@/_styles/button-styles";
import { ButtonProps } from "@/_types/button-types";
import { ChevronRight } from "lucide-react";
import Link from "next/link";

const ButtonLink = ({
  children,
  onClick,
  cssClasses,
  href = "#",
  disabled,
  ariaLabel,
  variant = "white",
  target = "_self",
}: ButtonProps) => {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={buttonStyles(cssClasses, disabled, false, variant)}
      aria-label={ariaLabel}
      target={target}
    >
      {children}
      <ChevronRight
        size={26}
        strokeWidth={1.7}
        className="-mx-[10px] -my-[7px] ease-in-out duration-400 delay-100 desktop:group-hover:translate-x-[2px]"
        color={variant === "white" ? "rgba(11, 21, 40, 0.85)" : "#ffffff"}
      />
    </Link>
  );
};

export default ButtonLink;
