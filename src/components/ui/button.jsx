import React from "react";
import { cn } from "@/lib/utils";

const sizeClasses = {
  default: "h-10 px-4 py-2 text-sm",
  lg: "h-12 px-6 py-3 text-base",
  sm: "h-9 px-3 text-sm",
};

export const Button = React.forwardRef(function Button(
  { className, size = "default", type = "button", ...props },
  ref
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cn(
        "inline-flex items-center justify-center whitespace-nowrap rounded-md font-medium transition-colors",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2",
        "disabled:pointer-events-none disabled:opacity-50",
        sizeClasses[size] || sizeClasses.default,
        className
      )}
      {...props}
    />
  );
});
