import React from "react";

function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

function Input({ className = "", type = "text", ...props }) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "placeholder-muted selection-primary bg-input-background border border-input rounded-md px-3 py-1 text-base transition outline-none focus:ring-2 focus:ring-primary focus:border-primary",
        "disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none",
        className
      )}
      {...props}
    />
  );
}

export { Input };
