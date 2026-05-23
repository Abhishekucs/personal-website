type BrandBadgeProps =
  | { src: string; alt: string; letter?: never; bg?: never; text?: never }
  | { letter: string; bg: string; text?: string; src?: never; alt?: never };

export function BrandBadge(props: BrandBadgeProps) {
  if (props.src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={props.src}
        alt={props.alt}
        width={14}
        height={14}
        className="inline-block h-[14px] w-[14px] shrink-0 rounded-[3px] object-contain align-baseline"
        aria-hidden="true"
      />
    );
  }

  return (
    <span
      className="inline-flex h-[14px] w-[14px] shrink-0 items-center justify-center rounded-[3px] text-[9px] leading-none"
      style={{ backgroundColor: props.bg, color: props.text ?? "#ffffff" }}
      aria-hidden="true"
    >
      {props.letter}
    </span>
  );
}
