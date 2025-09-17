import React from "react";

// Simple className merge function
function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

function Label({ className = "", ...props }) {
  return (
    <label
      data-slot="label"
      className={cn(
        "flex items-center gap-2 text-sm leading-none font-medium select-none",
        "disabled:pointer-events-none disabled:opacity-50 cursor-not-allowed opacity-50",
        className
      )}
      {...props}
    />
  );
}

export { Label };
