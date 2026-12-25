type SectionHeadingProps = {
  label: string;
  title: string;
  subtitle?: string;
  small?: boolean;
};

export default function SectionHeading({ label, title, subtitle, small }: SectionHeadingProps) {
  return (
    <div>
      <p className="font-medium text-primary">{label}</p>
      <h2 className={`mt-1 font-medium text-heading ${small ? "text-xl" : "text-2xl"}`}>{title}</h2>

      {subtitle && (
        <p className="mt-1 max-w-[490px] text-xs leading-[18px] text-muted">{subtitle}</p>
      )}
    </div>
  );
}
