interface SectionHeadingProps {
  title: string;
  subtitle: string;
  centered?: boolean;
}

export function SectionHeading({ title, subtitle, centered = false }: SectionHeadingProps) {
  return (
    <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
      <span className="inline-block text-[#C6A65D] font-bold text-sm tracking-wider uppercase mb-2">
        {subtitle}
      </span>
      <h2 className="text-3xl md:text-4xl font-bold font-display text-[#0E0E0E] leading-tight">
        {title}
      </h2>
      <div className={`h-1 w-20 bg-[#C6A65D] mt-4 rounded-full ${centered ? 'mx-auto' : ''}`} />
    </div>
  );
}
