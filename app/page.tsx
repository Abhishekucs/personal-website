import Image from "next/image";
import { BrandBadge } from "@/components/BrandBadge";
import { InlineLink } from "@/components/InlineLink";
import { SocialLink } from "@/components/SocialLink";

// TODO: Fill in remaining placeholder URLs (iitJee, codeChef, amazon, carpedium).
const LINKS = {
  x: "https://x.com/mabhi1999",
  instagram: "https://www.instagram.com/whysinuu/",
  linkedin: "https://www.linkedin.com/in/abhishek-kumar-1b8a13151",
  email: "mailto:abhishekucskumar@gmail.com",
  invook: "https://invook.ai",
  iitJee: "#",
  codeChef: "#",
  amazon: "#",
  yCombinator:
    "https://www.linkedin.com/posts/abhishek-kumar-1b8a13151_ycombinator-startupschool-startuplife-activity-7451991419273129984-lT6C?utm_source=share&utm_medium=member_desktop&rcm=ACoAACSirlwBi5NmLXb5hQVS6cSwY19oh0H0ft8",
  carpedium: "#",
} as const;

export default function Home() {
  return (
    <div className="mx-auto flex min-h-full w-full max-w-[720px] flex-col px-6 py-20 sm:px-10">
      <header className="mb-10 flex items-center gap-3">
        <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-[#2a2a2a]">
          <Image
            src="/profile.png"
            alt="Abhishek Kumar"
            width={40}
            height={40}
            className="h-full w-full object-cover"
            priority
          />
        </div>
        <div className="flex flex-col gap-0.5">
          <h1 className="text-[16px] leading-[1.65] font-medium text-fg">
            Abhishek Kumar
          </h1>
          <p className="text-[14px] leading-[1.4] text-muted-strong">
            Co-founder, Invook
          </p>
        </div>
      </header>

      <section className="mb-12 grid grid-cols-2 gap-y-5 gap-x-6 sm:grid-cols-3">
        <SocialLink label="X" value="mabhi1999" href={LINKS.x} />
        <SocialLink
          label="Instagram"
          value="whysinuu"
          href={LINKS.instagram}
        />
        <SocialLink
          label="LinkedIn"
          value="abhishek-kumar"
          href={LINKS.linkedin}
        />
        <SocialLink
          label="Email"
          value="abhishekucskumar@gmail.com"
          href={LINKS.email}
          external={false}
        />
      </section>

      <section className="mb-16 flex flex-col gap-6 text-pretty">
        <h2 className="text-[14px] leading-[1.4] text-muted">About me</h2>

        <p className="text-[16px] leading-[1.65] text-muted-strong">
          I&apos;m Abhishek Kumar. I started building things at 10, beginning
          with motorized cardboard trains and quickly moving into code. I have
          always been an introvert, most at home when I&apos;m quietly making
          something.
        </p>

        <p className="text-[16px] leading-[1.65] text-muted-strong">
          Through school, I won the International Math Olympiad and a regional
          drawing award. Those years sharpened a curiosity I never really
          switched off.
        </p>

        <p className="text-[16px] leading-[1.65] text-muted-strong">
          I later cracked{" "}
          <InlineLink
            href={LINKS.iitJee}
            icon={<BrandBadge src="/icons/iitjee.png" alt="IIT JEE" />}
          >
            IIT JEE
          </InlineLink>
          , one of the most competitive engineering entrance exams in the world.
        </p>

        <p className="text-[16px] leading-[1.65] text-muted-strong">
          In college, I co-founded the E-Cell and co-organised{" "}
          <InlineLink
            href={LINKS.carpedium}
            icon={<BrandBadge letter="C" bg="#2563eb" />}
          >
            Carpedium
          </InlineLink>
          , the North East&apos;s first entrepreneurship summit.
        </p>

        <p className="text-[16px] leading-[1.65] text-muted-strong">
          In my sophomore year, I ran a small t-shirt business and sold around
          $2,000 worth, my first taste of building something people actually
          paid for.
        </p>

        <p className="text-[16px] leading-[1.65] text-muted-strong">
          Alongside that, I kept pushing technically. I became a 6-star coder
          on{" "}
          <InlineLink
            href={LINKS.codeChef}
            icon={<BrandBadge src="/icons/codechef.png" alt="CodeChef" />}
          >
            CodeChef
          </InlineLink>{" "}
          and graduated with the highest package in my college batch.
        </p>

        <p className="text-[16px] leading-[1.65] text-muted-strong">
          I was offered an SDE role at{" "}
          <InlineLink
            href={LINKS.amazon}
            icon={<BrandBadge src="/icons/amazon.png" alt="Amazon" />}
          >
            Amazon
          </InlineLink>
          , but turned it down. I wanted to build things on my own terms, so I
          went into freelance UI/UX and development instead.
        </p>

        <p className="text-[16px] leading-[1.65] text-muted-strong">
          That path eventually led to an invitation to{" "}
          <InlineLink
            href={LINKS.yCombinator}
            icon={
              <BrandBadge src="/icons/ycombinator.png" alt="Y Combinator" />
            }
          >
            Y Combinator
          </InlineLink>{" "}
          Startup School, India.
        </p>

        <p className="text-[16px] leading-[1.65] text-muted-strong">
          Along the way, I got into stock trading and grew a $300k portfolio.
        </p>

        <p className="text-[16px] leading-[1.65] text-muted-strong">
          Today I&apos;m building{" "}
          <InlineLink
            href={LINKS.invook}
            icon={<BrandBadge letter="I" bg="#7c3aed" />}
          >
            Invook
          </InlineLink>
          , a Drive for AI Agents. It gives agents and humans a shared space to
          store, organise, and search data through natural language.
        </p>
      </section>

      <footer className="mt-auto text-[14px] leading-[1.4] text-muted">
        © 2026 Abhishek Kumar
      </footer>
    </div>
  );
}
