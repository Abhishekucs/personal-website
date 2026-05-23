type SocialLinkProps = {
  label: string;
  value: string;
  href: string;
  external?: boolean;
};

function ExternalArrow() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        d="M3.5 2.5H9.5V8.5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.5 2.5L2.5 9.5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SocialLink({
  label,
  value,
  href,
  external = true,
}: SocialLinkProps) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-[14px] leading-[1.4] text-muted">{label}</span>
      <a
        href={href}
        className="inline-flex items-center gap-1 text-[16px] leading-[1.65] text-muted-strong transition-colors duration-150 hover:text-fg"
        {...(external
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
      >
        {value}
        {external ? <ExternalArrow /> : null}
      </a>
    </div>
  );
}
