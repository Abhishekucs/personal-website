import type { ReactNode } from "react";

type InlineLinkProps = {
  href: string;
  icon: ReactNode;
  children: ReactNode;
};

export function InlineLink({ href, icon, children }: InlineLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-baseline gap-1 border-b border-white/70 pb-px text-[16px] leading-[1.65] text-fg hover:border-white"
    >
      {icon}
      <span>{children}</span>
    </a>
  );
}
