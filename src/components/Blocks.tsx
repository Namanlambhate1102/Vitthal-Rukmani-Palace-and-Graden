import { ArrowUpRight, CalendarCheck, Check, Clock, Flame, Heart, MapPin, Minus, Phone, Users } from 'lucide-react';
import { compare, galleryImages, included, spaceDetails, spaces, steps, timeline, values, venue } from '@/data/venue';
import { Parallax, Reveal, SplitWords } from '@/components/Reveal';
import { Scallop, SectionHeading } from '@/components/ui';

const icons = { users: Users, calendar: CalendarCheck, heart: Heart, flame: Flame };
const dot = <span className="w-1.5 h-1.5 rotate-45 bg-gold mt-2.5 shrink-0" aria-hidden="true" />;

/** Home: the three venues as arches, each with capacity. */
export function SpacesPreview({ goTo }: { goTo: (id: string) => void }) {
  return (
    <section className="bg-cream px-5 py-28">
      <div className="max-w-7xl mx-auto">
        <SectionHeading title="Three settings, one palace" sub="Pick the hall, the lawn or the banquet, or combine them across a multi-day celebration." />
        <div className="grid md:grid-cols-3 gap-12">
          {spaces.map((s, i) => (
            <Reveal key={s.name} variant="arch" delay={i * 0.12}>
              <button onClick={() => goTo('spaces')} className="group block w-full text-center">
                <div className="rounded-t-full border border-gold-dark/50 p-2">
                  <div className="overflow-hidden rounded-t-full">
                    <img src={s.image} alt={s.name} loading="lazy" className="w-full h-[360px] object-cover transition-transform duration-[1400ms] group-hover:scale-110" />
                  </div>
                </div>
                <h3 className="font-serif text-3xl text-royal mt-6">{s.name}</h3>
                <p className="text-gold-dark mt-1">{s.capacity}</p>
                <p className="text-muted mt-3 max-w-xs mx-auto">{s.features[0]}, {s.features[1].toLowerCase()}.</p>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/** How booking works: a real sequence, so it is numbered. */
export function Process() {
  return (
    <section className="relative bg-royal px-5 py-28">
      <Scallop />
      <div className="max-w-6xl mx-auto">
        <SectionHeading light title="From first call to final farewell" sub="Four simple steps. No surprises, and no pressure to decide on the first visit." />
        <ol className="grid md:grid-cols-4 gap-10">
          {steps.map(([t, d], i) => (
            <li key={t}>
              <Reveal delay={i * 0.12}>
                <span className="font-serif text-7xl text-gold leading-none">{i + 1}</span>
                <h3 className="font-serif text-2xl text-cream mt-4">{t}</h3>
                <p className="text-cream/70 mt-2 text-[15px]">{d}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Home: four gallery photos drifting at different speeds. */
export function GalleryPreview({ goTo }: { goTo: (id: string) => void }) {
  const pics = [galleryImages[1], galleryImages[5], galleryImages[2], galleryImages[6]];
  return (
    <section className="bg-sand px-5 py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <SectionHeading title="Moments made at the palace" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pb-12">
          {pics.map((p, i) => (
            <Parallax key={p.src} speed={i % 2 ? -0.07 : 0.07}>
              <img src={p.src} alt={p.alt} loading="lazy" className="w-full h-64 lg:h-96 object-cover rounded-sm" />
            </Parallax>
          ))}
        </div>
        <div className="text-center"><button onClick={() => goTo('gallery')} className="btn-royal">See the full gallery</button></div>
      </div>
    </section>
  );
}

/** Spaces page: one full row per venue, with size, seating and best use. */
export function SpaceDetails({ goTo }: { goTo: (id: string) => void }) {
  return (
    <section className="relative bg-cream px-5 py-28">
      <Scallop />
      <div className="max-w-7xl mx-auto space-y-28">
        {spaces.map((s, i) => {
          const d = spaceDetails[s.name];
          return (
            <article key={s.name} className="grid lg:grid-cols-2 gap-14 items-center">
              <Reveal variant="unveil" className={i % 2 ? 'lg:order-2' : ''}>
                <img src={s.image.replace('w=940', 'w=1280')} alt={s.name} loading="lazy" className="w-full h-[420px] object-cover rounded-sm" />
              </Reveal>
              <Reveal delay={0.15}>
                <h2 className="font-serif text-4xl sm:text-5xl text-royal leading-[1.08]">{s.name}</h2>
                <dl className="grid grid-cols-3 gap-4 mt-7 border-y border-gold-dark/40 py-5 text-center">
                  {[['Area', d.area], ['Seated', d.seated], ['Floating', d.floating]].map(([k, v]) => (
                    <div key={k}><dt className="text-sm text-muted">{k}</dt><dd className="font-serif text-2xl text-royal mt-1">{v}</dd></div>
                  ))}
                </dl>
                <p className="mt-6 text-muted">Best for {d.best.toLowerCase()}.</p>
                <ul className="mt-5 space-y-2">{s.features.map((f) => <li key={f} className="flex gap-3 text-ink">{dot}{f}</li>)}</ul>
                <button onClick={() => goTo('contact')} className="btn-royal mt-8">Visit {s.name.replace(/^The /, '')}</button>
              </Reveal>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export function CompareTable() {
  return (
    <section className="bg-sand px-5 py-28">
      <div className="max-w-5xl mx-auto">
        <SectionHeading title="Compare the spaces" sub="A quick look at what each setting offers." />
        <div className="overflow-x-auto border border-gold-dark/40 bg-cream">
          <table className="w-full min-w-[560px] text-left">
            <thead>
              <tr className="bg-royal text-cream">
                <th className="p-4 font-serif text-xl font-medium"><span className="sr-only">Feature</span></th>
                {compare.cols.map((c) => <th key={c} className="p-4 font-serif text-xl font-medium text-center">{c}</th>)}
              </tr>
            </thead>
            <tbody>
              {compare.rows.map(([label, ...cells]) => (
                <tr key={label} className="border-t border-gold-dark/25">
                  <th scope="row" className="p-4 font-normal text-ink">{label}</th>
                  {cells.map((c, i) => (
                    <td key={i} className="p-4 text-center">
                      {typeof c === 'boolean'
                        ? c ? <Check className="w-5 h-5 mx-auto text-gold-dark" aria-label="Yes" /> : <Minus className="w-5 h-5 mx-auto text-muted/50" aria-label="No" />
                        : <span className="font-serif text-xl text-royal">{c}</span>}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

/** About page: how a family orchard became a palace. */
export function Timeline() {
  return (
    <section className="bg-royal px-5 py-28 relative">
      <Scallop />
      <div className="max-w-4xl mx-auto">
        <SectionHeading light title="How an orchard became a palace" />
        <ol className="border-l border-gold/40 ml-3 space-y-14">
          {timeline.map(([y, t, d]) => (
            <li key={y} className="relative pl-10">
              <span className="absolute -left-[7px] top-3 w-3.5 h-3.5 rotate-45 bg-gold" />
              <Reveal>
                <p className="font-serif text-5xl text-gold leading-none">{y}</p>
                <h3 className="font-serif text-2xl text-cream mt-3">{t}</h3>
                <p className="text-cream/70 mt-2 max-w-xl">{d}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Values() {
  return (
    <section className="bg-cream px-5 py-28">
      <div className="max-w-6xl mx-auto">
        <SectionHeading title="What we promise every family" />
        <div className="grid sm:grid-cols-2 gap-x-16 gap-y-12">
          {values.map((v, i) => {
            const Icon = icons[v.icon as keyof typeof icons];
            return (
              <Reveal key={v.title} delay={(i % 2) * 0.12} className="flex gap-6">
                <span className="w-14 h-14 rounded-full border border-gold-dark/60 flex items-center justify-center shrink-0"><Icon className="w-6 h-6 text-gold-dark" strokeWidth={1.5} /></span>
                <div><h3 className="font-serif text-3xl text-royal">{v.title}</h3><p className="text-muted mt-2">{v.text}</p></div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/** Celebrations page: what comes with every booking. */
export function Included() {
  return (
    <section className="bg-cream px-5 py-28">
      <div className="max-w-6xl mx-auto">
        <SectionHeading title="Included with every celebration" sub="Whatever you book, these come with it." />
        <div className="grid md:grid-cols-3 gap-px bg-gold-dark/30 border border-gold-dark/30">
          {included.map(([t, d], i) => (
            <Reveal key={t} delay={(i % 3) * 0.1} className="bg-cream"><div className="p-8 h-full"><h3 className="font-serif text-2xl text-royal">{t}</h3><p className="text-muted mt-2 text-[15px]">{d}</p></div></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Experience page: what a venue visit looks like. */
export function VisitPlan({ goTo }: { goTo: (id: string) => void }) {
  const plan = [['Welcome', 'Tea and a quick chat about your date, guests and rituals.'], ['Walk the grounds', 'See the hall, lawn, banquet and guest rooms in the light you will celebrate in.'], ['Taste and talk', 'Try our kitchen\'s menus and ask anything about decor, timings and parking.']];
  return (
    <section className="bg-cream px-5 py-28">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-5 gap-14 items-start">
        <div className="lg:col-span-2">
          <h2 className="font-serif text-4xl sm:text-5xl text-royal leading-[1.08]"><SplitWords text="What a venue visit looks like" /></h2>
          <p className="text-muted mt-6 max-w-md">About an hour, with no pressure to decide. Evenings and weekends are welcome.</p>
          <button onClick={() => goTo('contact')} className="btn-royal mt-8">Book a visit</button>
        </div>
        <ul className="lg:col-span-3 space-y-8">
          {plan.map(([t, d], i) => (
            <li key={t}><Reveal delay={i * 0.1} className="flex gap-5 border-b border-gold-dark/30 pb-8">{dot}<div><h3 className="font-serif text-3xl text-royal">{t}</h3><p className="text-muted mt-1">{d}</p></div></Reveal></li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Contact page: map and visiting details. */
export function MapBlock() {
  const info = [
    [Phone, 'Call', venue.phone], [Clock, 'Hours', venue.hours], [MapPin, 'Address', venue.address],
  ] as const;
  return (
    <section className="bg-cream px-5 py-28">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-5 gap-12">
        <div className="lg:col-span-2">
          <h2 className="font-serif text-4xl sm:text-5xl text-royal leading-[1.08]"><SplitWords text="Find us on Pandharpur Road" /></h2>
          <ul className="mt-8 space-y-6">
            {info.map(([Icon, k, v]) => (
              <li key={k} className="flex gap-4"><Icon className="w-5 h-5 text-gold-dark mt-1 shrink-0" strokeWidth={1.5} /><span><span className="block text-sm text-muted">{k}</span>{v}</span></li>
            ))}
          </ul>
          <a href="https://www.google.com/maps/search/?api=1&query=Pandharpur+Road+Solapur" target="_blank" rel="noreferrer" className="btn-outline-royal mt-8">
            Get directions <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
        <Reveal variant="unveil" className="lg:col-span-3">
          <div className="border border-gold-dark p-2 bg-cream">
            <iframe title="Map of Solapur" loading="lazy" className="w-full h-[400px] border-0"
              src="https://www.openstreetmap.org/export/embed.html?bbox=75.85%2C17.62%2C75.97%2C17.72&layer=mapnik&marker=17.6599%2C75.9064" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
