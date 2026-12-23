type Props = {
  eyebrow: string;
  title: string;
  description?: string;
};

/** Shared heading block so every section keeps the same rhythm. */
export default function SectionHeading({ eyebrow, title, description }: Props) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-sm font-bold tracking-wide text-brand-700">{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-extrabold text-ink-900 sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 leading-8 text-ink-500">{description}</p>
      ) : null}
    </div>
  );
}
