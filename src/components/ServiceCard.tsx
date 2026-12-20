import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/data/services";

type ServiceCardProps = {
  service: Service;
  tone?: "dark" | "light";
  className?: string;
  /** Larger artwork + summary for featured cards. */
  featured?: boolean;
};

/** Artwork plate linking through to the matching service section. */
export function ServiceCard({
  service,
  tone = "dark",
  className = "",
  featured = false,
}: ServiceCardProps) {
  const dark = tone === "dark";

  return (
    <Link
      href={`/services#${service.slug}`}
      aria-label={`${service.title} — view service details`}
      className={`${dark ? "tb-card-dark" : "tb-card"} group flex h-full flex-col overflow-hidden ${
        featured ? "p-3 sm:p-4" : "p-2.5"
      } ${className}`}
    >
      <div
        className={`relative overflow-hidden rounded-[1.15rem] ${
          dark ? "bg-paper" : "bg-paper"
        }`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={service.art}
          alt={service.artAlt}
          width={800}
          height={600}
          loading="lazy"
          decoding="async"
          className="service-art aspect-[4/3] h-auto w-full object-cover"
        />
        <span
          className={`absolute left-3.5 top-3.5 rounded-full px-2.5 py-1 font-mono text-[0.62rem] font-medium uppercase tracking-[0.18em] ${
            dark ? "bg-ink text-paper/90" : "bg-ink text-paper/90"
          }`}
        >
          {service.number}
        </span>
      </div>

      <div className={`flex flex-1 flex-col px-3 pb-3 pt-5 sm:px-4 sm:pb-4 ${featured ? "sm:pt-6" : ""}`}>
        <h3
          className={`display-h3 text-balance ${dark ? "text-paper" : "text-ink"} ${
            featured ? "sm:text-[1.9rem]" : "text-[1.42rem] sm:text-[1.5rem]"
          }`}
        >
          {service.title}
        </h3>
        <p
          className={`mt-3 text-pretty text-[0.9rem] leading-relaxed ${
            dark ? "text-paper/60" : "text-muted"
          }`}
        >
          {service.summary}
        </p>

        <div className="mt-auto flex items-center justify-between pt-6">
          <span
            className={`font-mono text-[0.64rem] uppercase tracking-[0.2em] ${
              dark ? "text-paper/50" : "text-muted"
            }`}
          >
            Explore service
          </span>
          <span className="card-arrow h-9 w-9" aria-hidden="true">
            <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
          </span>
        </div>
      </div>
    </Link>
  );
}
