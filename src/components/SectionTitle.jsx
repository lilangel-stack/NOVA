/**
 * Semantic section header block with consistent typographic hierarchy.
 */
export default function SectionTitle({
  as: HeadingTag = 'h2',
  id,
  eyebrow,
  title,
  description,
  align = 'left',
  size = 'h2',
  silver = false,
  className = '',
}) {
  const alignClass = align === 'center' ? 'section-title--center' : '';
  const headingClass = `section-title__heading section-title__heading--${size} ${
    silver ? 'text-silver' : ''
  }`.trim();

  return (
    <header className={`section-title ${alignClass} ${className}`.trim()}>
      {eyebrow && <span className="eyebrow section-title__eyebrow">{eyebrow}</span>}
      <HeadingTag id={id} className={headingClass}>
        {title}
      </HeadingTag>
      {description && <p className="section-title__description">{description}</p>}
    </header>
  );
}
