type SectionHeadingProps = {
  label: string;
  title: React.ReactNode;
  subtitle?: string;
  labelStyle?: string;
  titleStyle?: string;
};

export default function SectionHeading({
  label,
  title,
  subtitle,
  labelStyle = "text-base",
  titleStyle = "mt-2 text-xl leading-[1.5]",
}: SectionHeadingProps) {
  return (
    <div>
      <p className={`font-medium text-primary ${labelStyle}`}>{label}</p>
      <h2 className={`font-medium text-heading ${titleStyle}`}>{title}</h2>
      {subtitle && (
        <p className="mt-[11px] max-w-[464px] text-[11.4px] tracking-[-0.01em] text-black/50">
          {subtitle}
        </p>
      )}
    </div>
  );
}
