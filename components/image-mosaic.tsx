import Image from "next/image";

type MosaicItem = {
  src: string;
  alt: string;
  title: string;
  caption: string;
};

type ImageMosaicProps = {
  items: readonly [MosaicItem, MosaicItem, MosaicItem];
};

export function ImageMosaic({ items }: ImageMosaicProps) {
  const [featured, secondary, tertiary] = items;

  return (
    <div className="grid gap-4 lg:grid-cols-[1.08fr_0.92fr]">
      <article className="photo-frame min-h-[420px] lg:min-h-[520px]">
        <Image
          src={featured.src}
          alt={featured.alt}
          fill
          sizes="(min-width: 1024px) 38vw, 100vw"
          className="object-cover"
        />
        <div className="photo-caption">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-primary">
            {featured.title}
          </p>
          <p className="mt-2 leading-6 text-brand-muted">{featured.caption}</p>
        </div>
      </article>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
        {[secondary, tertiary].map((item) => (
          <article key={item.title} className="photo-frame min-h-[250px]">
            <Image
              src={item.src}
              alt={item.alt}
              fill
              sizes="(min-width: 1024px) 26vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover"
            />
            <div className="photo-caption">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-primary">
                {item.title}
              </p>
              <p className="mt-2 leading-6 text-brand-muted">{item.caption}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
