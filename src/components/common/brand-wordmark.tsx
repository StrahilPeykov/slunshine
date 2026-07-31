import { cn } from "@/lib/utils";

interface BrandWordmarkProps {
  className?: string;
}

export function BrandWordmark({ className }: BrandWordmarkProps) {
  return (
    <span
      className={cn(
        "font-cormorant text-[2rem] font-light leading-none tracking-[-0.035em]",
        className,
      )}
    >
      slunshine
    </span>
  );
}
