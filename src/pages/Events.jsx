// src/pages/Events.jsx
import { Link } from "react-router-dom";
import { featuredEvent, pastEvents } from "../data/events";
import { eventPages } from "../data/eventPages";
import s2s from "../images/s2s/s2slogo.jpeg";
import OptimizedImage from "../components/OptimizedImage";

export default function Events() {
  return (
    <>
      <section className="pt-40 pb-20 px-6 md:px-12 relative overflow-hidden
                          bg-gradient-to-b from-surface to-surface-secondary dark:from-navy-900 dark:to-navy-800">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#E87461] via-gold to-[#E87461]" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-gold/5 blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto relative">
          <div className="eyebrow">Events & Milestones</div>
          <h1 className="font-display text-5xl md:text-7xl font-black text-navy-900 dark:text-white leading-tight">
            Our <em className="text-[#4a74b3] not-italic">Story</em> in Moments
          </h1>
          <p className="mt-5 text-base md:text-lg text-navy-500 dark:text-dark-muted max-w-xl leading-relaxed">
            From our founding celebrations to landmark productions for clients, every event shapes who we are. A living record of es that define Event Perspective Agency.
          </p>
        </div>
      </section>
      <section className="py-20 px-6 md:px-12 bg-surface dark:bg-navy-900">
        <div className="max-w-7xl mx-auto">
          <div className="eyebrow">Flagship Event</div>
          <h2 className="section-title mb-10">Snap To Stardom — Phototainment</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 overflow-hidden border border-surface-border dark:border-dark-border">
            <div className="relative bg-slate-100 dark:bg-[#111827] flex items-center justify-center min-h-[280px] md:min-h-[420px]">
              <OptimizedImage src={s2s} className="w-full h-full object-cover" loading="lazy" decoding="async" alt="Snap To Stardom" />
            </div>
            <div className="p-10 md:p-14 bg-gray-50 dark:bg-dark-card flex flex-col justify-center">
              {/* <div className="flex flex-wrap gap-5 mb-6">
                {[featuredEvent.date, featuredEvent.location, featuredEvent.guests].map((m, i) => (
                  <span key={i} className="text-[0.7rem] tracking-[0.12em] uppercase text-[#4a74b3] font-semibold">
                    {["📅", "📍", "👥"][i]} {m}
                  </span>
                ))}
              </div> */}
              <h2 className="font-display text-2xl md:text-3xl font-bold text-navy-900 dark:text-white mb-5 leading-snug">
                {featuredEvent.title}
              </h2>
              <p className="text-sm text-navy-500 dark:text-dark-muted leading-relaxed mb-8">
                {featuredEvent.description}
              </p>
              <div className="grid grid-cols-3 gap-6 mb-8">
                {featuredEvent.stats.map((s) => (
                  <div key={s.label}>
                    <div className="font-display text-3xl font-bold text-[#4a74b3] leading-none">{s.num}</div>
                    <div className="text-[0.65rem] text-navy-400 dark:text-dark-muted tracking-[0.1em] uppercase mt-1">{s.label}</div>
                  </div>
                ))}
              </div>
              <Link to="/event/snaptostardom" className="self-start">
                <button className="btn-primary">View Full Story</button>
              </Link>
            </div>
          </div>
        </div>
      </section>
       {eventPages.length > 0 && (
        <section className="py-20 px-6 md:px-12 bg-surface-secondary dark:bg-navy-800">
          <div className="max-w-7xl mx-auto">
            <div className="eyebrow">Awards & Recognition</div>
            <h2 className="section-title mb-12">Moments That Made Headlines</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {eventPages.map((e) => (
                <Link
                  key={e.slug}
                  to={`/event/${e.slug}`}
                  className="card group overflow-hidden hover:-translate-y-1.5 hover:shadow-xl dark:hover:shadow-navy-950/60 transition-all duration-300"
                >
                  <div className={`h-48 relative flex items-center justify-center overflow-hidden bg-gradient-to-br ${e.images?.[0]?.color || "from-navy-700 to-navy-800"}`}>
                    <span className="absolute top-4 left-4 bg-gold text-navy-900 text-[0.6rem] font-bold tracking-[0.15em] uppercase px-3 py-1 z-10">
                      {e.badge}
                    </span>
                    {e.images?.[0]?.src && (
                      <OptimizedImage
                        src={e.images[0].src}
                        alt={e.images[0].alt}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    )}
                  </div>
                  <div className="p-7">
                    <h3 className="font-display text-lg font-bold text-navy-900 dark:text-white mb-3 leading-snug">
                      {e.cardTitle || `${e.headline} ${e.headlineAccent || ""}`}
                    </h3>
                    <p className="text-sm text-navy-500 dark:text-dark-muted leading-relaxed mb-5 line-clamp-3">
                      {e.intro}
                    </p>
                    <span className="text-[0.68rem] tracking-[0.15em] uppercase font-semibold text-gold">
                      View Full Story →
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )} 
      <section className="py-20 px-6 md:px-12 bg-surface dark:bg-navy-900">
        <div className="max-w-7xl mx-auto">
          <div className="eyebrow">Past Events</div>
          <h2 className="section-title mb-12">Concerts & Live Shows</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {pastEvents.map((ev) => (
              <Link
                key={ev.id}
                to={`/work/events/${ev.id}`}
                className="card group block overflow-hidden hover:-translate-y-1.5 hover:shadow-xl dark:hover:shadow-navy-950/60 transition-all duration-300"
              >
                <div className="h-48 bg-gradient-to-br from-navy-700 to-navy-800 relative flex items-center justify-center overflow-hidden">
                  {ev.badge && (
                    <span className="absolute top-4 left-4 bg-gold text-navy-900 text-[0.6rem] font-bold tracking-[0.15em] uppercase px-3 py-1 z-10">
                      {ev.badge}
                    </span>
                  )}
                  {ev.image ? (
                    <OptimizedImage
                      src={ev.image}
                      loading="lazy" decoding="async"
                      alt={ev.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : ev.videos?.[0] ? (
                    <video
                      src={`${ev.videos[0]}#t=0.1`}
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      onMouseEnter={(e) => e.currentTarget.play().catch(() => {})}
                      onMouseLeave={(e) => { e.currentTarget.pause(); e.currentTarget.currentTime = 0.1; }}
                    />
                  ) : null}
                </div>
                <div className="p-7">
                  <p className="text-[0.68rem] tracking-[0.12em] uppercase text-[#4a74b3] font-semibold mb-3">{ev.meta}</p>
                  <h3 className="font-display text-lg font-bold text-navy-900 dark:text-white mb-3 leading-snug">{ev.title}</h3>
                  <p className="text-sm text-navy-500 dark:text-dark-muted leading-relaxed mb-5">{ev.description}</p>
                  <div className="flex items-center justify-between gap-3">
                    <span className={`inline-block text-[0.62rem] tracking-[0.15em] uppercase font-semibold border px-2.5 py-1 ${ev.tagColor}`}>
                      {ev.tag}
                    </span>
                    <span className="text-[0.68rem] tracking-[0.15em] uppercase font-semibold text-[#4a74b3]">
                      View Project →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
