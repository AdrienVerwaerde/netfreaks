import { ButtonHTMLAttributes, forwardRef } from "react";

type ButtonVariant = "primary" | "secondary" | "danger" | "ghost" | "outline";
type ButtonSize = "sm" | "md" | "lg" | "icon";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: React.ReactNode;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { variant = "primary", size = "md", className = "", children, ...props },
    ref
  ) => {
    // Base styles
    const baseStyles =
      "inline-flex items-center justify-center gap-2 rounded font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50";

    // Variant styles
    const variants = {
      primary:
        "bg-cyan-500 text-white hover:bg-cyan-600 drop-shadow-md cursor-pointer font-[ScienceGothic]",
      secondary:
        "cursor-pointer font-[ScienceGothic] text-white hover:scale-105 px-1! md:px-0!",
      danger: "bg-red-600 text-white hover:bg-red-700",
      ghost: "bg-transparent text-white hover:bg-white/10",
      outline:
        "border-2 border-white bg-transparent text-white hover:bg-white hover:text-black",
    };

    // Size styles
    const sizes = {
      sm: "text-sm px-4 py-2",
      md: "text-base px-6 py-3",
      lg: "text-lg px-8 py-4",
      icon: "h-10 w-10",
    };

    const classes =
      `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`.trim();

    return (
      <button className={classes} ref={ref} {...props}>
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export default Button;
