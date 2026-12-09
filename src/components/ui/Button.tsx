import Link from "next/link";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost" | "outline" | "danger";
type Size = "sm" | "md" | "lg";

const base =
  "relative inline-flex items-center justify-center gap-2 font-medium rounded-full transition-all duration-200 disabled:opacity-40 disabled:pointer-events-none whitespace-nowrap select-none";

const variants: Record<Variant, string> = {
  primary:
    "bg-white text-ink-950 hover:bg-plasma-50 shadow-[0_10px_40px_-12px_rgba(255,255,255,0.45)] hover:shadow-[0_14px_50px_-10px_rgba(255,255,255,0.55)] active:scale-[.985]",
  secondary:
    "bg-plasma-500/90 text-white hover:bg-plasma-500 border border-plasma-400/40 shadow-[0_10px_40px_-12px_rgba(51,102,255,0.7)] active:scale-[.985]",
  ghost: "text-ink-200 hover:text-white hover:bg-white/[0.06]",
  outline: "border border-white/12 text-ink-100 hover:border-white/25 hover:bg-white/[0.04]",
  danger: "bg-tachyon-500/90 text-white hover:bg-tachyon-500",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-[13px]",
  md: "h-11 px-5 text-sm",
  lg: "h-13 px-7 text-[15px]",
};

interface Props {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
}

export function Btn({
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}: Props & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={cn(base, variants[variant], sizes[size], className)} {...rest}>
      {children}
    </button>
  );
}

export function BtnLink({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}: Props & { href: string } & React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <Link href={href} className={cn(base, variants[variant], sizes[size], className)} {...rest}>
      {children}
    </Link>
  );
}
