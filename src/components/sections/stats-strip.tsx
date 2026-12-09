import { CountUp } from "@/components/motion/count-up";
import { Reveal } from "@/components/motion/reveal";
import type { StatItem } from "@/lib/types";

export function StatsStrip({ items }: { items: StatItem[] }) {
  return (
    <section className="pb-8">
      <div className="container-shell">
        <dl className="grid gap-y-8 border-y border-white/10 py-9 md:grid-cols-3 md:divide-x md:divide-white/10">
          {items.map((item, index) => (
            <Reveal className="md:px-8 md:first:pl-0" delay={index * 110} key={item.label}>
              <dd className="font-display text-5xl font-semibold tracking-tight text-white sm:text-6xl">
                <CountUp value={item.value} />
              </dd>
              <dt className="mt-2 text-sm text-slate-300">{item.label}</dt>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
