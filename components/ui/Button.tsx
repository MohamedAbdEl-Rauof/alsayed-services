import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/cn";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-colors duration-150 cursor-pointer select-none disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 [&_svg]:size-5 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        // Orange — reserved strictly for Call / WhatsApp / Submit CTAs.
        // Dark ink text keeps the vivid brand orange while meeting AA contrast.
        primary:
          "bg-accent text-ink shadow-soft hover:bg-accent-deep focus-visible:outline-accent-deep",
        // Ghost-blue outline — secondary actions (e.g. call).
        secondary:
          "border border-brand/40 text-brand-deep bg-white hover:border-brand hover:bg-brand-tint focus-visible:outline-brand",
        // Solid blue — low-priority confirm where orange would over-signal.
        brand:
          "bg-brand-deep text-white hover:bg-brand-deep/90 focus-visible:outline-brand",
        link: "text-brand underline-offset-4 hover:underline px-0 h-auto focus-visible:outline-brand",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        md: "h-11 px-5 text-base",
        lg: "h-12 px-6 text-base sm:text-lg",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  }
);

type ButtonBaseProps = VariantProps<typeof buttonVariants> & {
  className?: string;
  children: React.ReactNode;
};

type AsButton = ButtonBaseProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & {
    href?: undefined;
  };

type AsLink = ButtonBaseProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "children"> & {
    href: string;
  };

export type ButtonProps = AsButton | AsLink;

export function Button(props: ButtonProps) {
  const { variant, size, className, children, ...rest } = props;
  const classes = cn(buttonVariants({ variant, size }), className);

  if ("href" in props && props.href !== undefined) {
    return (
      <a className={classes} {...(rest as React.AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...(rest as React.ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}

export { buttonVariants };
