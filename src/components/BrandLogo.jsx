/**
 * Displays the official Varahi Fashion logo completely unaltered.
 * Preserves original aspect ratio, colours, proportions, and typography.
 */
export default function BrandLogo({
  size = 'md',
  className = '',
  priority = false,
}) {
  const sizeClasses = {
    sm: 'h-11 sm:h-12',
    md: 'h-14 sm:h-16',
    lg: 'h-24 sm:h-28',
    xl: 'h-32 sm:h-40',
  };

  return (
    <div
      className={`inline-flex items-center justify-center rounded-xl bg-[#4A0018] p-1 border border-[#D6A64B]/45 shadow-[0_6px_24px_rgba(74,0,24,0.22)] ${className}`}
    >
      <img
        src="/images/varahi-logo.png"
        alt="Varahi Fashion — Stitch • Style • Shine official boutique logo"
        width={1536}
        height={1024}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding="async"
        className={`${sizeClasses[size] || sizeClasses.md} w-auto object-contain rounded-lg select-none`}
      />
    </div>
  );
}
