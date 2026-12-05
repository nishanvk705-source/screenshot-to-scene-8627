import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { ArrowDown, ArrowRight, CalendarDays, Heart, MapPin, Navigation, Share2, Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { wedding } from "@/lib/wedding-config";
import { calendarLink, getCountdown, whatsappLink } from "@/lib/wedding-utils";
import { CornerOrnament, Flourish, Petals } from "./ornaments";
import { ScratchCard } from "./scratch-card";

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={reduced ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .9, ease: "easeOut" }}>{children}</motion.div>;
}

function Countdown() {
  const [count, setCount] = useState<ReturnType<typeof getCountdown> | null>(null);
  useEffect(() => {
    const update = () => setCount(getCountdown(wedding.target));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);
  return <div className="countdown" aria-label="Countdown to our wedding day in India time">
    {(["days", "hours", "minutes", "seconds"] as const).map(unit => <div className="countdown-unit" key={unit}><strong>{count ? String(count[unit]).padStart(2, "0") : "—"}</strong><span>{unit.toUpperCase()}</span></div>)}
  </div>;
}

const silk = [0.22, 1, 0.36, 1] as const;

function Envelope({ opening, onOpen }: { opening: boolean; onOpen: () => void }) {
  const reduced = useReducedMotion();
  // One timeline: lift → seal releases → flap opens → letter rises from inside.
  const t = reduced
    ? { lift: 0, seal: 0, flap: 0, card: 0, d: .1 }
    : { lift: 0, seal: .25, flap: .55, card: 1.15, d: 1 };
  return <motion.div
    className="envelope envelope-tappable"
    role="button" tabIndex={0} autoFocus aria-label="Open your invitation" aria-disabled={opening}
    onClick={onOpen}
    onKeyDown={event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); onOpen(); } }}
    style={{ transformPerspective: 1200, originX: .5, originY: .5 }}
    initial={false}
    whileHover={opening || reduced ? {} : { y: -4, transition: { duration: .5, ease: silk } }}
    whileTap={opening || reduced ? {} : { scale: .985 }}
    animate={opening
      ? { y: reduced ? 0 : -28, rotateX: reduced ? 0 : 6, scale: reduced ? 1 : 1.04, boxShadow: "0 40px 70px -24px rgba(52,43,37,.45), 0 18px 30px -18px rgba(18,61,50,.35)" }
      : { y: 0, rotateX: 0, scale: 1, boxShadow: "0 18px 40px -22px rgba(52,43,37,.35), 0 6px 14px -10px rgba(52,43,37,.25)" }}
    transition={{ duration: reduced ? .1 : 1.1, ease: silk, delay: t.lift }}
  >
    <motion.div className="envelope-card" initial={false} animate={opening ? { y: "-62%" } : { y: "0%" }} transition={{ duration: reduced ? .1 : 1.1, ease: silk, delay: t.card }}><Flourish /><span>{wedding.names}</span><p className="eyebrow mt-3">{wedding.dateLabel}</p></motion.div>
    <div className="envelope-front" />
    <motion.div className="envelope-flap" initial={false}
      animate={opening ? { rotateX: 180, zIndex: 1 } : { rotateX: 0, zIndex: 4 }}
      transition={{ rotateX: { duration: t.d, ease: [0.65, 0, 0.35, 1], delay: t.flap }, zIndex: { duration: 0, delay: t.flap + t.d / 2 } }} />
    <motion.svg className="envelope-seams" viewBox="0 0 350 210" preserveAspectRatio="none" initial={false} animate={{ opacity: opening ? 0 : .42 }} transition={{ duration: .5, delay: t.flap }}><path d="M0 0L175 126L350 0M0 210L128 100M350 210L222 100" fill="none" stroke="currentColor" strokeWidth=".6" /></motion.svg>
    {Array.from({ length: 4 }, (_, i) => <CornerOrnament key={i} />)}
    <div className="envelope-ornament"><Flourish /></div>
    <motion.div className="wax-seal" initial={false} animate={opening ? { scale: .85, opacity: 0, y: 14 } : { scale: 1, opacity: 1, y: 0 }} transition={{ duration: reduced ? .1 : .55, ease: silk, delay: t.seal }}><span>{wedding.initials}</span></motion.div>
  </motion.div>;
}

function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const reduced = useReducedMotion();
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const smoothX = useSpring(x, { stiffness: 250, damping: 30 });
  const smoothY = useSpring(y, { stiffness: 250, damping: 30 });
  useEffect(() => {
    if (reduced || !window.matchMedia("(pointer: fine)").matches) return;
    const move = (event: PointerEvent) => { x.set(event.clientX); y.set(event.clientY); setVisible(true); };
    const leave = () => setVisible(false);
    window.addEventListener("pointermove", move);
    document.addEventListener("pointerleave", leave);
    return () => { window.removeEventListener("pointermove", move); document.removeEventListener("pointerleave", leave); };
  }, [reduced, x, y]);
  return visible ? <motion.div className="custom-cursor" style={{ x: smoothX, y: smoothY }} aria-hidden="true" /> : null;
}

function Venue() {
  const [fallback, setFallback] = useState(false);
  const calendar = calendarLink(wedding.names, wedding.date, wedding.venue, wedding.mapsUrl);
  return <section id="venue" className="venue-section">
    <div className="section-wrap">
      <Reveal className="venue-intro">
        <p className="eyebrow text-gold">A celebration of love</p>
        <h2 className="section-heading display mt-5">The place where<br /><em>our forever begins</em></h2>
        <Flourish />
        <p className="text-sm leading-relaxed text-ivory/75">We would be delighted to have you with us on our special day.</p>
      </Reveal>
      <Reveal className="venue-layout">
        <div className="venue-map">
          {fallback ? <div className="venue-fallback"><MapPin size={42} strokeWidth={1} /><h3>{wedding.venue}</h3><p>{wedding.venueAddress}</p><Button asChild variant="wedding" className="mt-6" size="lg"><a href={wedding.mapsUrl} target="_blank" rel="noopener noreferrer"><MapPin /> View the official location</a></Button></div> : <iframe title="Google Maps — Khayaal Palace wedding venue" src={wedding.mapEmbed} loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade" onError={() => setFallback(true)} />}
          {!fallback && <Button variant="floating" size="sm" className="absolute bottom-3 left-3 text-[10px]" onClick={() => setFallback(true)}>Map not loading?</Button>}
        </div>
        <div className="venue-info">
          <motion.div initial={{ scale: .8, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ duration: .8 }}><MapPin className="text-gold mb-6" size={30} strokeWidth={1} /></motion.div>
          <p className="eyebrow text-gold">Our wedding venue</p>
          <h3>{wedding.venue}</h3>
          <p className="text-xs leading-relaxed text-ivory/70">{wedding.venueAddress}</p>
          <div className="my-6 h-px w-14 bg-gold/50" />
          <p className="font-display text-xl">{wedding.names}</p>
          <p className="eyebrow mt-2 text-gold">{wedding.dateLabel}</p>
          <p className="mt-5 text-xs leading-relaxed text-ivory/70">We are waiting to celebrate this beautiful day with you.</p>
          <div className="venue-actions">
            <Button asChild variant="gold"><a href={wedding.mapsUrl} target="_blank" rel="noopener noreferrer"><MapPin /> Open Google Maps</a></Button>
            <Button asChild variant="weddingOutline"><a href={wedding.mapsUrl} target="_blank" rel="noopener noreferrer"><Navigation /> Get directions</a></Button>
            <Button asChild variant="weddingOutline"><a href={calendar} target="_blank" rel="noopener noreferrer"><CalendarDays /> Add to calendar</a></Button>
          </div>
        </div>
      </Reveal>
      <Reveal><p className="venue-end">Your presence will make our celebration complete.</p></Reveal>
    </div>
  </section>;
}

export function WeddingInvitation() {
  const [opened, setOpened] = useState(false);
  const [opening, setOpening] = useState(false);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const previous = document.body.style.overflow;
    if (!opened) document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [opened]);
  useEffect(() => () => { if (timerRef.current) clearTimeout(timerRef.current); }, []);

  const wantMusicRef = useRef(false);
  function playMusic(trigger: "envelope" | "button" | "retry_tap") {
    const audio = audioRef.current;
    if (!audio) return;
    wantMusicRef.current = true;
    // iOS 16.4+: play through the phone's silent switch, like a music app.
    const session = (navigator as Navigator & { audioSession?: { type: string } }).audioSession;
    if (session) { try { session.type = "playback"; } catch { /* unsupported */ } }
    audio.muted = false;
    try { audio.volume = 1; } catch { /* iOS ignores volume */ }
    if (audio.error) audio.load();
    window.__lovableEvents?.track?.("project.music_start_attempted", { trigger });
    void audio.play().then(() => setPlaying(true)).catch((error: unknown) => {
      setPlaying(false);
      const name = error instanceof DOMException ? error.name : "";
      const reason = name === "NotAllowedError" ? "blocked" : name === "NotSupportedError" ? "unsupported" : audio.error?.code === MediaError.MEDIA_ERR_NETWORK ? "network" : "other";
      window.__lovableEvents?.track?.("project.music_playback_failed", { trigger, reason });
    });
  }

  // If a phone blocked the first attempt, the guest's next touch anywhere starts the music.
  useEffect(() => {
    if (!opening) return;
    const retry = () => {
      const audio = audioRef.current;
      if (wantMusicRef.current && audio?.paused) playMusic("retry_tap");
    };
    document.addEventListener("touchend", retry, { passive: true });
    document.addEventListener("click", retry);
    return () => { document.removeEventListener("touchend", retry); document.removeEventListener("click", retry); };
  }, [opening]);

  const openingRef = useRef(false);
  function openInvitation() {
    if (openingRef.current) return;
    openingRef.current = true;
    setOpening(true);
    window.__lovableEvents?.track?.("project.invitation_opened");
    playMusic("envelope");
    timerRef.current = setTimeout(() => { setOpened(true); window.scrollTo({ top: 0, behavior: "instant" }); }, reduced ? 200 : 2700);
  }

  function toggleMusic() {
    window.__lovableEvents?.track?.("project.music_toggled", { state: playing ? "off" : "on" });
    if (playing) { wantMusicRef.current = false; audioRef.current?.pause(); setPlaying(false); }
    else playMusic("button");
  }

  function share() {
    const url = `${window.location.origin}/`;
    window.open(whatsappLink(wedding.names, wedding.dateLabel, url), "_blank", "noopener,noreferrer");
  }

  return <div className="wedding-page">
    <CustomCursor />
    <audio ref={audioRef} src={wedding.music} loop preload="auto" playsInline onPause={() => setPlaying(false)} onPlay={() => setPlaying(true)} />
    <AnimatePresence>
      {!opened && <motion.div className="intro-overlay" role="dialog" aria-modal="true" aria-labelledby="opening-title" exit={{ opacity: 0 }} transition={{ duration: reduced ? .1 : .9 }}>
        <img className="intro-background" src={wedding.images.garden} width={1536} height={1024} alt="" fetchPriority="high" />
        <Petals />
        <div className="intro-content">
          <p className="intro-top eyebrow">A beautiful beginning · 30 December 2026</p>
          <p className="arabic hero-bismillah" lang="ar" dir="rtl">{wedding.bismillah}</p>
          <p className="eyebrow text-gold-dark">You are lovingly invited</p>
          <h1 id="opening-title" className="display">{wedding.firstName} <span>&</span> {wedding.secondName}</h1>
          <p className="intro-quote">Two hearts, one beautiful destiny</p>
          <Envelope opening={opening} onOpen={openInvitation} />
          <p className="intro-date eyebrow">With love, blessings & a little magic</p>
          {opening && <Button variant="ghost" size="icon" onClick={toggleMusic} aria-label={playing ? "Mute music" : "Play music"} title={playing ? "Mute music" : "Play music"} className="mt-3">{playing ? <Volume2 /> : <VolumeX />}</Button>}
        </div>
      </motion.div>}
    </AnimatePresence>

    <main inert={!opened}>
      <section className="hero" id="home">
        <img className="hero-image" src={wedding.images.garden} width={1536} height={1024} alt="Ivory Mughal arches framed with jasmine and roses in a sunlit wedding garden" fetchPriority="high" />
        <header className="hero-nav">
          <a href="#home" className="wordmark" aria-label="Naja and Hainulla, back to top">{wedding.initials}</a>
          <nav className="hero-nav-links" aria-label="Invitation sections"><a href="#beginning">Our story</a><a href="#invitation">Invitation</a><a href="#venue">The venue</a></nav>
          <Heart className="hidden md:block text-gold-dark" size={18} strokeWidth={1} aria-hidden="true" />
        </header>
        <div className="hero-content">
          <p className="arabic hero-bismillah" lang="ar" dir="rtl">{wedding.bismillah}</p>
          <Flourish />
          <p className="eyebrow mt-7 text-emerald">The wedding of</p>
          <h1 className="display hero-title">{wedding.firstName}<span className="ampersand">&</span>{wedding.secondName}</h1>
          <Flourish />
          <p className="hero-date eyebrow text-emerald">{wedding.weekday} · {wedding.dateLabel}</p>
          <p className="hero-tagline">Two hearts, one beautiful destiny</p>
        </div>
        <a href="#beginning" className="hero-scroll"><span className="eyebrow">Our forever starts here</span><ArrowDown size={22} strokeWidth={1} /></a>
      </section>

      <section id="beginning" className="story-section">
        <div className="section-wrap story-layout">
          <Reveal className="story-photo-frame"><img className="story-photo" src={wedding.images.story} width={1024} height={1280} loading="lazy" alt="An artistic bridal couple walking hand in hand through an ivory garden pavilion" /></Reveal>
          <Reveal className="story-copy">
            <p className="eyebrow text-gold-dark">Written in the stars. Blessed by Allah.</p>
            <h2 className="section-heading display">Our beautiful<br /><em>beginning</em></h2>
            <Flourish />
            <p className="story-quote">“Some journeys are written in the stars.<br /><em>Ours was written by Allah.</em>”</p>
            <p>{wedding.storyText}</p>
            <p className="mt-5">With grateful hearts and the blessings of our families,<br className="hidden md:block" /> we begin a lifetime of love, faith, and togetherness.</p>
            <p className="font-display text-3xl text-emerald mt-8">{wedding.names}</p>
          </Reveal>
        </div>
      </section>

      <section id="invitation" className="invitation-section">
        <Reveal className="invitation-paper">
          {Array.from({ length: 4 }, (_, i) => <CornerOrnament key={i} />)}
          <p className="arabic text-2xl text-emerald mb-6" lang="ar" dir="rtl">{wedding.bismillah}</p>
          <p className="eyebrow text-gold-dark">Together with their families</p>
          <h2 className="display">{wedding.firstName} <em>&</em> {wedding.secondName}</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">{wedding.invitation}</p>
          <div className="my-7"><Flourish /></div>
          <p className="eyebrow text-emerald">{wedding.weekday}, {wedding.dateLabel}</p>
          <p className="verse arabic" lang="ar" dir="rtl">{wedding.quranArabic}</p>
          <p className="translation">“{wedding.quranEnglish}”</p>
          <p className="eyebrow text-gold-dark">{wedding.quranReference}</p>
        </Reveal>
      </section>

      <section id="date" className="date-section">
        <Reveal>
          <p className="eyebrow text-gold-dark">A day to remember, a lifetime to cherish</p>
          <h2 className="section-heading display">Save <em>the date</em></h2>
          <p className="font-display text-xl text-muted-foreground italic">Make a little wish and reveal our special day</p>
          <ScratchCard weekday={wedding.weekday} day={wedding.day} month={wedding.month} year={wedding.year} />
          <Countdown />
          <p className="eyebrow text-gold-dark mt-7">Until our beautiful beginning · India time</p>
          <Button asChild variant="ghost" className="mt-7 text-xs"><a href={calendarLink(wedding.names, wedding.date, wedding.venue, wedding.mapsUrl)} target="_blank" rel="noopener noreferrer"><CalendarDays size={15} /> Keep this day for us<ArrowRight size={15} /></a></Button>
        </Reveal>
      </section>

      <Venue />

      <section className="blessing-section">
        <Reveal>
          <Flourish />
          <p className="eyebrow text-gold-dark mt-8">A prayer for our forever</p>
          <p className="arabic" lang="ar" dir="rtl">{wedding.duaArabic}</p>
          <p className="translation">{wedding.duaEnglish}</p>
          <p className="eyebrow text-gold-dark">With love & duas</p>
          <h2>{wedding.names}</h2>
          <Flourish />
        </Reveal>
      </section>
      <footer className="wedding-footer"><p>{wedding.names} · {wedding.dateLabel}</p><p>Made with love & a little dua</p></footer>
    </main>

    {opened && <Petals page />}
    {opened && <div className="floating-tools" onPointerDown={event => event.stopPropagation()}>
      <Button variant="floating" size="icon" className="h-11 w-11" onClick={toggleMusic} aria-label={playing ? "Mute music" : "Play music"} aria-pressed={playing} title={playing ? "Mute music" : "Play music"}>{playing ? <span className="soundwave" aria-hidden="true"><i /><i /><i /><i /></span> : <VolumeX strokeWidth={1.5} />}</Button>
      <Button variant="floating" size="icon" className="h-11 w-11" onClick={share} aria-label="Share invitation on WhatsApp" title="Share on WhatsApp"><Share2 strokeWidth={1.5} /></Button>
    </div>}
  </div>;
}