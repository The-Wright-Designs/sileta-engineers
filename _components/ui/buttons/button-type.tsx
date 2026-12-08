"use client";

import { useFormStatus } from "react-dom";
import classNames from "classnames";
import { ChevronRight } from "lucide-react";
import { ButtonProps } from "@/_types/button-types";
import { buttonStyles } from "@/_styles/button-styles";

const ButtonType = ({
  children,
  onClick,
  cssClasses,
  type = "submit",
  disabled = false,
  variant = "white",
  ariaLabel,
  title,
}: ButtonProps) => {
  const { pending } = useFormStatus();

  return (
    <button
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      className={buttonStyles(cssClasses, disabled, pending, variant)}
      disabled={disabled || pending}
      title={title}
    >
      {pending && type === "submit" ? (
        <div className="flex items-center justify-center py-0.5">
          <div
            className={classNames("spinner", {
              "spinner-white": variant !== "white",
            })}
          ></div>
        </div>
      ) : (
        <>
          {children}
          <ChevronRight
            size={26}
            strokeWidth={1.75}
            className="-mx-[10px] -my-[7px] ease-in-out duration-400 delay-100 desktop:group-hover:translate-x-[2px]"
            color={variant === "white" ? "rgba(11, 21, 40, 0.85)" : "#ffffff"}
          />
        </>
      )}
    </button>
  );
};

export default ButtonType;
