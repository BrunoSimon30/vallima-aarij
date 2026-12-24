import { motion } from "framer-motion";
import { Calendar, MapPin, Clock, Heart } from "lucide-react";
import { Countdown } from "./Countdown";
import { Particles } from "./Particles";

const EVENT = {
  type: "Valima Reception",
  typeUrdu: "ولیمہ",
  hosts: "Mr. & Mrs. Tanveer Ahmed",
  groom: "Aarij Ahmed",
  bride: "Alina Tahir",
  groomShort: "Aarij Ahmed",
  date: "Saturday, 23rd January 2027",
  gathering: "1:30 PM",
  lunch: "2:30 PM",
  venue: "Iconic Marquee",
  contacts: [
    { name: "Saeed", display: "+92 334 9909999", tel: "+923349909999" },
    { name: "Saleem", display: "+92 322 8215693", tel: "+923228215693" },
    { name: "Sohail", display: "+92 321 2470657", tel: "+923212470657" },
  ],
  target: new Date("2027-01-23T13:30:00+05:00"),
  mapUrl: "https://maps.app.goo.gl/5aD1j4eiAQiM4Y8f7?g_st=aw",
  mapEmbed:
    "https://www.google.com/maps?q=24.9248392,67.128316&z=16&output=embed",
  rsvpBy: "20 January 2027",
};

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.95, ease },
  },
} as const;

function Section({
  children,
  className = "",
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <motion.section
      id={id}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.22 }}
      variants={fadeUp}
      className={`relative py-20 sm:py-28 px-6 ${className}`}
    >
      {children}
    </motion.section>
  );
}

function Ornament() {
  return (
    <div className="flex items-center justify-center gap-3 my-5" aria-hidden>
      <span className="h-px w-10 sm:w-14 bg-gradient-to-r from-transparent to-gold/60" />
      <span className="size-1.5 rotate-45 border border-gold/70 bg-gold/20 ornament-glow" />
      <span className="h-px w-10 sm:w-14 bg-gradient-to-l from-transparent to-gold/60" />
    </div>
  );
}

function FloatingFlower({
  variant = 0,
}: {
  variant?: number;
}) {
  const hues = [
    { petal: "oklch(0.78 0.12 20)", center: "oklch(0.82 0.12 90)" },
    { petal: "oklch(0.8 0.1 350)", center: "oklch(0.85 0.1 85)" },
    { petal: "oklch(0.72 0.07 324)", center: "oklch(0.84 0.04 324)" },
  ][variant % 3];

  return (
    <svg viewBox="0 0 64 64" className="w-full h-full drop-shadow-sm" aria-hidden>
      {[0, 60, 120, 180, 240, 300].map((deg) => (
        <ellipse
          key={deg}
          cx="32"
          cy="18"
          rx="9"
          ry="14"
          fill={hues.petal}
          opacity="0.85"
          transform={`rotate(${deg} 32 32)`}
        />
      ))}
      <circle cx="32" cy="32" r="8" fill={hues.center} />
      <circle cx="32" cy="32" r="3.5" fill="oklch(0.92 0.03 324 / 0.9)" />
    </svg>
  );
}

function Flowers() {
  const flowers = [
    { left: "5%", delay: "0s", duration: "18s", size: 44, variant: 0 },
    { left: "16%", delay: "2.4s", duration: "20s", size: 52, variant: 1 },
    { left: "30%", delay: "1.1s", duration: "16s", size: 38, variant: 2 },
    { left: "46%", delay: "3.8s", duration: "19s", size: 48, variant: 0 },
    { left: "60%", delay: "0.7s", duration: "21s", size: 56, variant: 1 },
    { left: "74%", delay: "4.5s", duration: "15s", size: 40, variant: 2 },
    { left: "88%", delay: "2s", duration: "17s", size: 50, variant: 0 },
  ];

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden z-0" aria-hidden>
      {flowers.map((f, i) => (
        <span
          key={i}
          className="flower"
          style={{
            left: f.left,
            width: f.size,
            height: f.size,
            animationDelay: f.delay,
            animationDuration: f.duration,
          }}
        >
          <FloatingFlower variant={f.variant} />
        </span>
      ))}
    </div>
  );
}

export function Invitation() {
  return (
    <div className="relative overflow-x-hidden">
      {/* HERO — full-bleed photo, soft fade */}
      <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
        <div className="absolute inset-0 -z-10 hero-atmosphere" />
        <motion.div
          className="hero-photo -z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.55 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden
        />
        <div className="hero-photo-veil -z-10" aria-hidden />
        <Particles count={16} />
        <Flowers />

        <motion.div
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
          }}
          className="relative z-10 text-center max-w-3xl mx-auto"
        >
          <motion.div variants={fadeUp} className="font-arabic text-2xl sm:text-3xl text-gold mb-3">
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </motion.div>
          <motion.p
            variants={fadeUp}
            className="text-[10px] sm:text-xs tracking-[0.35em] uppercase text-muted-foreground mb-8"
          >
            With the Grace and Blessings of Almighty Allah
          </motion.p>

          <motion.p
            variants={fadeUp}
            className="text-xs sm:text-sm tracking-[0.22em] uppercase text-muted-foreground"
          >
            {EVENT.hosts}
          </motion.p>
          <motion.p
            variants={fadeUp}
            className="mt-5 text-base sm:text-lg text-muted-foreground italic max-w-lg mx-auto leading-relaxed"
          >
            cordially invite you to the Valima Reception of their beloved son
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="name-script text-shimmer text-5xl sm:text-7xl md:text-8xl mt-7 pb-1"
          >
            {EVENT.groomShort}
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="font-display text-lg sm:text-xl tracking-[0.35em] uppercase text-gold/90 mt-1"
          >
            &amp;
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="name-script text-shimmer text-5xl sm:text-7xl md:text-8xl mt-1 pb-2"
          >
            {EVENT.bride}
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mt-2 text-sm text-muted-foreground tracking-wide"
          >
            D/O Late Tahir Amin
          </motion.p>

          <motion.div variants={fadeUp}>
            <Ornament />
          </motion.div>
          <motion.p variants={fadeUp} className="font-arabic text-2xl sm:text-3xl text-gold">
            {EVENT.typeUrdu}
          </motion.p>
          <motion.p
            variants={fadeUp}
            className="mt-5 font-display text-xl sm:text-2xl text-foreground"
          >
            {EVENT.date}
          </motion.p>
          <motion.p variants={fadeUp} className="mt-1 text-muted-foreground tracking-wide">
            Gathering {EVENT.gathering}
          </motion.p>
          <motion.p variants={fadeUp} className="mt-0.5 text-muted-foreground tracking-wide">
            Lunch {EVENT.lunch}
          </motion.p>

          <motion.div
            variants={fadeUp}
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            className="mt-14 text-[10px] text-muted-foreground tracking-[0.4em]"
          >
            SCROLL
          </motion.div>
        </motion.div>
      </section>

      {/* BLESSING */}
      <Section className="max-w-2xl mx-auto text-center">
        <Heart className="size-5 text-gold mx-auto mb-5" strokeWidth={1.5} />
        <h2 className="text-4xl sm:text-5xl font-display italic">Your Blessings</h2>
        <Ornament />
        <p className="text-muted-foreground leading-relaxed text-lg sm:text-xl">
          Your presence and dua will add joy to this auspicious occasion. Join us as we
          celebrate {EVENT.groomShort} &amp; {EVENT.bride} — with gratitude, prayer, and
          shared happiness.
        </p>
      </Section>

      {/* DETAILS — elegant rows, not a dashboard */}
      <Section id="details" className="max-w-xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-[10px] tracking-[0.4em] uppercase text-gold mb-3">When &amp; Where</p>
          <h2 className="text-4xl sm:text-5xl font-display italic">The Reception</h2>
          <Ornament />
        </div>

        <div className="silk-panel rounded-3xl px-6 sm:px-10 py-10 space-y-9">
          {[
            { icon: Calendar, label: "Date", value: EVENT.date },
            {
              icon: Clock,
              label: "Gathering",
              value: EVENT.gathering,
              sub: `Lunch ${EVENT.lunch}`,
            },
            {
              icon: MapPin,
              label: "Venue",
              value: EVENT.venue,
              href: EVENT.mapUrl,
            },
          ].map((d, i) => (
            <div key={d.label}>
              {i > 0 && <div className="gold-divider mb-9" />}
              <div className="flex items-start gap-4 text-left">
                <div className="mt-1 size-10 rounded-full border border-gold/35 flex items-center justify-center shrink-0 bg-gold/5">
                  <d.icon className="size-4 text-gold" strokeWidth={1.5} />
                </div>
                <div>
                  <div className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground">
                    {d.label}
                  </div>
                  <div className="mt-1.5 font-display text-xl sm:text-2xl text-foreground leading-snug">
                    {"href" in d && d.href ? (
                      <a
                        href={d.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-gold transition-colors"
                      >
                        {d.value}
                      </a>
                    ) : (
                      d.value
                    )}
                  </div>
                  {"sub" in d && d.sub ? (
                    <div className="mt-1 text-sm text-muted-foreground tracking-wide">
                      {d.sub}
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* COUNTDOWN */}
      <Section className="relative">
        <div className="absolute inset-0 -z-10 opacity-40 hero-atmosphere" />
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-[10px] tracking-[0.4em] uppercase text-gold mb-3">Save the date</p>
          <h2 className="text-4xl sm:text-5xl font-display italic">Until We Meet</h2>
          <Ornament />
          <p className="text-muted-foreground mb-10">Counting moments until the celebration</p>
          <Countdown target={EVENT.target} />
        </div>
      </Section>

      {/* DUA */}
      <Section className="max-w-3xl mx-auto text-center">
        <div className="silk-panel rounded-[2rem] px-6 sm:px-12 py-12 sm:py-14">
          <p className="font-arabic text-xl text-gold mb-2">دعاء</p>
          <h2 className="text-3xl sm:text-4xl font-display italic">A Prayer</h2>
          <Ornament />
          <p
            className="font-arabic text-2xl sm:text-[1.85rem] text-gold leading-[2] sm:leading-[2.15]"
            dir="rtl"
          >
            رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ
            وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا
          </p>
          <p className="mt-7 text-muted-foreground italic text-base sm:text-lg max-w-md mx-auto">
            &ldquo;Our Lord, grant us from among our spouses and offspring comfort to our
            eyes, and make us an example for the righteous.&rdquo;
          </p>
          <p className="mt-6 text-foreground">
            May Allah bless {EVENT.groomShort} and {EVENT.bride} with sakoon, barakah, and a
            home filled with light. Amin.
          </p>
        </div>
      </Section>

      {/* RSVP */}
      <Section id="rsvp" className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8 items-stretch">
          <div className="silk-panel rounded-[2rem] p-8 sm:p-10 text-center flex flex-col justify-center shadow-luxe">
            <h3 className="font-display italic text-3xl sm:text-4xl">Will You Join Us?</h3>
            <Ornament />
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Your presence is the greatest gift. Kindly confirm your attendance.
            </p>
            <a
              href={`https://wa.me/${EVENT.contacts[0].tel.replace(/\D/g, "")}?text=${encodeURIComponent(`Assalamualaikum — I would like to confirm my attendance for the Valima of ${EVENT.groom} & ${EVENT.bride}, In Sha Allah.`)}`}
              className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-gradient-gold text-primary-foreground font-medium tracking-[0.12em] uppercase text-xs shadow-luxe hover:scale-[1.02] active:scale-[0.98] transition-transform"
            >
              Confirm via WhatsApp
            </a>
            <div className="mt-5 space-y-2">
              {EVENT.contacts.map((c) => (
                <a
                  key={c.tel}
                  href={`tel:${c.tel}`}
                  className="block text-sm text-gold hover:underline"
                >
                  {c.display}{" "}
                  <span className="text-muted-foreground">({c.name})</span>
                </a>
              ))}
            </div>
            <p className="mt-4 text-xs text-muted-foreground tracking-wide">
              Kindly respond by {EVENT.rsvpBy}
            </p>
          </div>
          <div className="rounded-[2rem] overflow-hidden border border-border/50 shadow-soft min-h-[320px] flex flex-col">
            <iframe
              title="Venue Location"
              src={EVENT.mapEmbed}
              width="100%"
              height="100%"
              className="min-h-[280px] flex-1"
              style={{ border: 0, filter: "saturate(0.85) brightness(1.02)" }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <a
              href={EVENT.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center py-3 text-xs tracking-[0.2em] uppercase text-gold bg-background/80 border-t border-border/40 hover:underline"
            >
              Open in Maps · {EVENT.venue}
            </a>
          </div>
        </div>
      </Section>

      {/* FOOTER */}
      <footer className="relative pt-16 pb-12 text-center overflow-hidden">
        <div className="gold-divider max-w-xs mx-auto mb-10" />
        <div className="font-arabic text-2xl text-gold mb-3">و الحمد لله</div>
        <p className="text-muted-foreground italic">With gratitude — {EVENT.hosts}</p>
        <p className="mt-6 font-display italic text-xl sm:text-2xl text-gold/85 tracking-tight">
          {EVENT.groomShort} &amp; {EVENT.bride}
        </p>
        <p className="mt-4 text-[10px] text-muted-foreground tracking-[0.35em]">
          VALIMA · 2027
        </p>
      </footer>
    </div>
  );
}

export const EVENT_TITLE = `${EVENT.groomShort} & ${EVENT.bride}`;
export const EVENT_LABEL = EVENT.type;
export const EVENT_URDU = EVENT.typeUrdu;
