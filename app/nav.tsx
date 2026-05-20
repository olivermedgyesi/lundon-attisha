import Link from "next/link";
import { siteConfig } from "@/app/site.config";

type NavItem = {
  label: string;
  href: string;
  external: boolean;
};

const items: NavItem[] = [
  { label: "Home", href: "/", external: false },
  { label: "Bio", href: "/bio", external: false },
  { label: "Instagram", href: siteConfig.links.instagram, external: true },
  { label: "Bidstitch", href: siteConfig.links.bidstitch, external: true },
  { label: "Substack", href: siteConfig.links.substack, external: true },
  { label: "Follow", href: "/follow", external: false },
  { label: "Contact", href: `mailto:${siteConfig.email}`, external: true },
];

const cellClass =
  "-ml-px -mt-px border border-neutral-200 px-6 py-6 text-center text-[0.78rem] font-medium uppercase tracking-[0.18em] text-neutral-700 transition-colors duration-200 hover:bg-neutral-50 hover:text-neutral-900";

export default function Nav() {
  return (
    <nav className="grid w-full grid-cols-2 sm:grid-cols-4 lg:grid-cols-7">
      {items.map((item, i) => {
        const isLastOddOnMobile = i === items.length - 1 && items.length % 2 === 1;
        const className = `${cellClass}${isLastOddOnMobile ? " col-span-2 sm:col-span-1" : ""}`;
        return item.external ? (
          <a
            key={item.label}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className={className}
          >
            {item.label}
          </a>
        ) : (
          <Link key={item.label} href={item.href} className={className}>
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
