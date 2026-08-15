// import { ButtonHTMLAttributes } from "react";
// import { cn } from "#/lib/utils";

// interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
//   variant?: "primary" | "secondary" | "outline";
// }

// export function Button({
//   className,
//   variant = "primary",
//   children,
//   ...props
// }: ButtonProps) {
//   const variants = {
//     primary:
//       "bg-teal-700 text-white hover:bg-teal-800",

//     secondary:
//       "bg-amber-500 text-white hover:bg-amber-600",

//     outline:
//       "border border-slate-300 bg-white hover:bg-slate-100",
//   };

//   return (
//     <button
//       className={cn(
//         "inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-medium transition-all duration-300",
//         variants[variant],
//         className
//       )}
//       {...props}
//     >
//       {children}
//     </button>
//   );
// }


// import type {
//   ButtonHTMLAttributes,
//   ReactNode,
// } from "react";
// import { cn } from "#/lib/utils";

// type ButtonVariant =
//   | "primary"
//   | "secondary"
//   | "outline"
//   | "ghost";

// interface ButtonProps
//   extends ButtonHTMLAttributes<HTMLButtonElement> {
//   children: ReactNode;
//   variant?: ButtonVariant;
// }
// export function Button({
//   children,
//   variant = "primary",
//   className,
//   ...props
// }: ButtonProps) {
//   const variants = {
//     primary:
//       "bg-teal-700 text-white hover:bg-teal-800",

//     secondary:
//       "bg-amber-500 text-white hover:bg-amber-600",

//     outline:
//       "border border-slate-300 bg-white text-slate-900 hover:bg-slate-100",

//     ghost:
//       "border border-white/30 bg-white/10 text-white hover:bg-white/20",
//   };

//   return (
//     <button
//       className={cn(
//         "inline-flex min-h-11 items-center justify-center rounded-xl px-5 py-3 text-sm font-medium transition-all duration-200",
//         variants[variant],
//         className,
//       )}
//       {...props}
//     >
//       {children}
//     </button>
//   );
// }

import type {
  ButtonHTMLAttributes,
  ReactNode,
} from "react";

import { cn } from "#/lib/utils";

type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost";

type ButtonSize =
  | "sm"
  | "md"
  | "lg";

interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  className,
  ...props
}: ButtonProps) {
  const variants = {
    primary:
      "bg-teal-700 text-white hover:bg-teal-800",
    secondary:
      "bg-amber-500 text-white hover:bg-amber-600",
    outline:
      "border border-slate-300 bg-white text-slate-900 hover:bg-slate-100",
    ghost:
      "border border-white/30 bg-white/10 text-white hover:bg-white/20",
  };

  const sizes = {
    sm: "min-h-9 px-4 py-2 text-sm",
    md: "min-h-11 px-5 py-3 text-sm",
    lg: "min-h-12 px-6 py-3.5 text-base",
  };

  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-xl font-medium transition-all duration-200",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2",
        "disabled:pointer-events-none disabled:opacity-50",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}