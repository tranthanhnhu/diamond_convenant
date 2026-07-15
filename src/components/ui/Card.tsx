import { cn } from "@/lib/utils";

type CardProps = {
  children: React.ReactNode;
  hover?: boolean;
  className?: string;
};

export function Card({ children, hover = false, className }: CardProps) {
  return (
    <div className={cn("card", hover && "card-hover", className)}>{children}</div>
  );
}
