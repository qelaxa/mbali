import { cn } from "@/lib/utils";

type SectionWrapperProps = {
  children: React.ReactNode;
  id?: string;
  className?: string;
};

export function SectionWrapper({
  children,
  id,
  className
}: SectionWrapperProps) {
  return (
    <section id={id} className={cn("section-padding", className)}>
      <div className="container-shell">{children}</div>
    </section>
  );
}
