import classNames from "classnames";
import { ButtonProps } from "@/_types/button-types";

export const buttonStyles = (
  cssClasses?: string,
  disabled?: boolean,
  pending?: boolean,
  variant: ButtonProps["variant"] = "white",
) => {
  const enabled = !(disabled || pending);

  return classNames(
    "flex items-center justify-center gap-3 px-5 py-3.5 rounded-[2px] text-[16px] font-bold ease-in-out duration-300 delay-75",
    cssClasses,
    {
      "bg-white text-navy/85": variant === "white",
      "bg-teal text-white": variant === "teal",
      "bg-navy text-white": variant === "navy",
      "opacity-50 cursor-not-allowed": !enabled,
      "group desktop:hover:cursor-pointer": enabled,
      "desktop:hover:bg-white/90": enabled && variant === "white",
      "desktop:hover:bg-teal/90": enabled && variant === "teal",
      "desktop:hover:bg-navy/90": enabled && variant === "navy",
    },
  );
};
