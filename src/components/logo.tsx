import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-0.5 text-[18px] font-semibold leading-none tracking-[-0.02em] text-fg ${className}`}
      aria-label={`${site.name} home`}
    >
      <Image src="/favicon.png" alt="" width={22} height={22} priority className="h-[22px] w-[22px] shrink-0 rounded-[22%]" />
      <span aria-hidden="true">uantalog</span>
      <span
        className="mb-[2px] ml-1 h-1.5 w-1.5 shrink-0 self-end rounded-full bg-accent transition-opacity group-hover:opacity-60"
        aria-hidden="true"
      />
    </Link>
  );
}
