import React from "react";

interface SpinnerProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizes = { sm: "w-4 h-4", md: "w-6 h-6", lg: "w-10 h-10" };

const Spinner: React.FC<SpinnerProps> = ({ size = "md", className = "" }) => (
  <div
    className={`${sizes[size]} border-2 border-gray-300 border-t-blue-600 rounded-full animate-spin ${className}`}
    role="status"
    aria-label="Loading"
  />
);

export default Spinner;
