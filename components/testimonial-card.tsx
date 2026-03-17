type TestimonialCardProps = {
  quote: string;
  name: string;
  role: string;
  location: string;
};

export function TestimonialCard({
  quote,
  name,
  role,
  location
}: TestimonialCardProps) {
  return (
    <article className="card-surface h-full p-7">
      <p className="text-base leading-8 text-brand-slate">
        {`"${quote}"`}
      </p>
      <div className="mt-8 border-t border-brand-primary/10 pt-5">
        <h3 className="font-heading text-lg font-extrabold text-brand-slate">
          {name}
        </h3>
        <p className="text-sm text-brand-muted">
          {role} | {location}
        </p>
      </div>
    </article>
  );
}
