"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { FormEvent, MouseEvent as ReactMouseEvent } from "react";

const projects = [
  { title: "The golden guardian", type: "Egyptian-inspired sculpture", category: "Sculpture", image: "/images/supplied-01.jpeg", number: "01" },
  { title: "The sculpted queen", type: "Egyptian-inspired portrait", category: "Sculpture", image: "/images/supplied-04.jpeg", number: "02" },
  { title: "Carving the story", type: "Terracotta relief in progress", category: "In the studio", image: "/images/supplied-03.jpeg", number: "03" },
  { title: "A relief taking shape", type: "Large-scale wall relief", category: "In the studio", image: "/images/supplied-02.jpeg", number: "04" },
  { title: "Queen of the Nile", type: "Sculptural portrait", category: "Sculpture", image: "/images/supplied-05.jpeg", number: "05" },
  { title: "A pharaoh in relief", type: "Egyptian-inspired wall relief", category: "Terracotta", image: "/images/supplied-06.jpeg", number: "06" },
  { title: "Hieroglyphs in clay", type: "Terracotta relief", category: "Terracotta", image: "/images/supplied-07.jpeg", number: "07" },
  { title: "A portrait in its setting", type: "Sculptural installation", category: "Installation", image: "/images/supplied-08.jpeg", number: "08" },
  { title: "An ornamental frame", type: "Glass frame prototype", category: "Sculpture", image: "/images/supplied-09.jpeg", number: "09" },
  { title: "Art in a gathering place", type: "Site-specific artwork", category: "Installation", image: "/images/supplied-10.jpeg", number: "10" },
  { title: "The tree of life", type: "Terracotta wall relief", category: "Terracotta", image: "/images/supplied-11.jpeg", number: "11" },
  { title: "A carved clay panel", type: "Relief in progress", category: "In the studio", image: "/images/supplied-12.jpeg", number: "12" },
  { title: "Guardians at the entrance", type: "Figurative sculpture", category: "Sculpture", image: "/images/supplied-13.jpeg", number: "13" },
  { title: "A portrait shaped in clay", type: "Terracotta portrait relief", category: "Terracotta", image: "/images/supplied-14.jpeg", number: "14" },
  { title: "Stories carved in black", type: "Figurative relief", category: "Terracotta", image: "/images/supplied-15.jpeg", number: "15" },
  { title: "A room shaped by art", type: "Interior art installation", category: "Installation", image: "/images/supplied-16.jpeg", number: "16" },
  { title: "A monumental wall piece", type: "Large-scale installation", category: "Installation", image: "/images/supplied-17.jpeg", number: "17" },
  { title: "A mural in the making", type: "Studio collaboration", category: "In the studio", image: "/images/supplied-18.jpeg", number: "18" },
  { title: "An artwork in its space", type: "Site-specific artwork", category: "Installation", image: "/images/supplied-19.jpeg", number: "19" },
  { title: "A studio portrait wall", type: "Portrait installation", category: "Installation", image: "/images/supplied-20.jpeg", number: "20" },
  { title: "A wall of portraits", type: "Portrait installation", category: "Installation", image: "/images/supplied-21.jpeg", number: "21" },
  { title: "A portrait in the workshop", type: "Sculpture in progress", category: "In the studio", image: "/images/supplied-22.jpeg", number: "22" },
  { title: "Portraits along the wall", type: "Portrait installation", category: "Installation", image: "/images/supplied-23.jpeg", number: "23" },
  { title: "The sculpted queen", type: "Egyptian-inspired portrait", category: "Sculpture", image: "/images/supplied-24.jpeg", number: "24" },
  { title: "A face from the past", type: "Terracotta portrait", category: "Terracotta", image: "/images/supplied-25.jpeg", number: "25" },
  { title: "The Egyptian queen", type: "Sculptural wall portrait", category: "Sculpture", image: "/images/supplied-26.jpeg", number: "26" },
  { title: "A gathering of figures", type: "Figurative wall relief", category: "Terracotta", image: "/images/supplied-27.jpeg", number: "27" },
  { title: "Making a large relief", type: "Collaborative studio work", category: "In the studio", image: "/images/supplied-28.jpeg", number: "28" },
  { title: "A golden maker's mark", type: "Decorative wall emblem", category: "Sculpture", image: "/images/supplied-29.jpeg", number: "29" },
  { title: "A studio artwork", type: "Artwork from the studio", category: "Sculpture", image: "/images/supplied-30.jpeg", number: "30" },
  { title: "Shiva, in reclaimed metal", type: "Metal sculpture", category: "Sculpture", image: "/images/gallery-07.jpeg", number: "31" },
  { title: "A study in stillness", type: "Figurative sculpture", category: "Sculpture", image: "/images/gallery-08.jpeg", number: "32" },
  { title: "The language of earth", type: "Hand-modelled terracotta", category: "Terracotta", image: "/images/gallery-12.jpeg", number: "33" },
  { title: "Guardians of the threshold", type: "Metal sculpture", category: "Sculpture", image: "/images/gallery-04.jpeg", number: "34" },
  { title: "Made slowly, by hand", type: "Inside the studio", category: "In the studio", image: "/images/gallery-01.jpeg", number: "35" },
  { title: "A portrait in metal", type: "Sculptural portrait", category: "Sculpture", image: "/images/gallery-06.jpeg", number: "36" },
  { title: "A sacred presence", type: "Figurative sculpture", category: "Sculpture", image: "/images/gallery-09.jpeg", number: "37" },
  { title: "Shaped by hand", type: "Studio study", category: "In the studio", image: "/images/gallery-14.jpeg", number: "38" },
  { title: "Details in the making", type: "Terracotta relief", category: "Terracotta", image: "/images/gallery-17.jpeg", number: "39" },
  { title: "Light in the workshop", type: "Studio life", category: "In the studio", image: "/images/gallery-10.jpeg", number: "40" },
  { title: "The material takes shape", type: "Metal sculpture", category: "Sculpture", image: "/images/gallery-11.jpeg", number: "41" },
  { title: "A wall of stories", type: "Terracotta installation", category: "Installation", image: "/images/gallery-03.jpeg", number: "42" },
  { title: "The making of a landmark", type: "Large-scale sculpture", category: "Installation", image: "/images/gallery-05.jpeg", number: "43" },
  { title: "Relief in its setting", type: "Wall installation", category: "Installation", image: "/images/gallery-13.jpeg", number: "44" },
  { title: "A closer look at terracotta", type: "Sculpture detail", category: "Terracotta", image: "/images/gallery-15.jpeg", number: "45" },
  { title: "Hands shaping earth", type: "Work in progress", category: "In the studio", image: "/images/gallery-16.jpeg", number: "46" },
  { title: "An intricate metal detail", type: "Sculpture detail", category: "Sculpture", image: "/images/gallery-02.jpeg", number: "47" },
  { title: "Layers of colour and reflection", type: "Mixed-media artwork", category: "Installation", image: "/images/supplied-31.jpeg", number: "48" },
  { title: "A face emerging from darkness", type: "Abstract painting", category: "Painting & drawing", image: "/images/supplied-32.jpeg", number: "49" },
  { title: "Tools marked by colour", type: "Artist tools", category: "In the studio", image: "/images/supplied-33.jpeg", number: "50" },
  { title: "Fragments of time", type: "Ink and drypoint drawing", category: "Painting & drawing", image: "/images/supplied-34.jpeg", number: "51" },
  { title: "Nature in a restless line", type: "Charcoal drawing", category: "Painting & drawing", image: "/images/supplied-35.jpeg", number: "52" },
  { title: "Figures in a shared world", type: "Figurative painting", category: "Painting & drawing", image: "/images/supplied-36.jpeg", number: "53" },
  { title: "Nature-II", type: "Drypoint print", category: "Painting & drawing", image: "/images/supplied-37.jpeg", number: "54" },
  { title: "A rider beneath the clock", type: "Figurative painting", category: "Painting & drawing", image: "/images/supplied-38.jpeg", number: "55" },
  { title: "A study in gaze", type: "Mixed-media drawing", category: "Painting & drawing", image: "/images/supplied-39.jpeg", number: "56" },
  { title: "The memory machine", type: "Assemblage sculpture", category: "Sculpture", image: "/images/supplied-40.jpeg", number: "57" },
  { title: "A sacred motif in relief", type: "Sculptural wall artwork", category: "Installation", image: "/images/supplied-41.jpeg", number: "58" },
  { title: "The owl and the crowd", type: "Figurative painting", category: "Painting & drawing", image: "/images/supplied-42.jpeg", number: "59" },
  { title: "Colour in reflection", type: "Mixed-media artwork", category: "Installation", image: "/images/supplied-43.jpeg", number: "60" },
];

const studioPhotos = projects.filter((project) => project.category === "In the studio");

const filmPosters = projects.map((project) => project.image);
const filmTitles: Record<number, string> = {
  1: "The making of a sculpture",
  3: "A closer look at the craft",
  8: "From the workshop floor",
};
const allFilms = Array.from({ length: 14 }, (_, index) => {
  const number = index + 1;
  return {
    number,
    file: `/videos/studio-film-${String(number).padStart(2, "0")}.mp4`,
    poster: filmPosters[index % filmPosters.length],
    label: filmTitles[number] ?? `Studio film ${String(number).padStart(2, "0")}`,
  };
});
function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true" className="arrow">{diagonal ? "↗" : "→"}</span>;
}

function Mark() {
  return <Image src="/images/studio-logo.webp" alt="" aria-hidden="true" width={52} height={52} className="brand-mark" />;
}

function playFilmOnHover(event: ReactMouseEvent<HTMLVideoElement>) {
  const video = event.currentTarget;
  video.muted = true;
  void video.play().catch((error: unknown) => {
    if (error instanceof DOMException && error.name === "AbortError") return;
    console.error("Unable to start the studio film preview.", error);
  });
}

function pauseFilmOnLeave(event: ReactMouseEvent<HTMLVideoElement>) {
  event.currentTarget.pause();
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState("All work");
  const [photoStep, setPhotoStep] = useState(0);
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[number] | null>(null);
  const [enquiryFallback, setEnquiryFallback] = useState<{ whatsappUrl: string; emailUrl: string } | null>(null);
  const imageTrigger = useRef<HTMLButtonElement | null>(null);
  const lightboxClose = useRef<HTMLButtonElement | null>(null);
  const lightboxPanel = useRef<HTMLDivElement | null>(null);
  const filters = ["All work", "Sculpture", "Installation", "Terracotta", "Painting & drawing", "In the studio"];
  const visibleProjects = filter === "All work" ? projects : projects.filter((project) => project.category === filter);
  const projectOffset = photoStep % visibleProjects.length;
  const cyclingProjects = [
    ...visibleProjects.slice(projectOffset),
    ...visibleProjects.slice(0, projectOffset),
  ];
  const heroProject = projects[(photoStep + 1) % projects.length];
  const studioProject = studioPhotos[photoStep % studioPhotos.length];
  const selectedIndex = selectedProject ? projects.findIndex((project) => project.number === selectedProject.number) : -1;
  const moveLightbox = (offset: number) => {
    if (selectedIndex < 0) return;
    const nextIndex = (selectedIndex + offset + projects.length) % projects.length;
    setSelectedProject(projects[nextIndex]);
  };
  const isLightboxOpen = selectedProject !== null;

  const closeMenu = () => setMenuOpen(false);

  function sendEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const contact = String(form.get("contact") ?? "").trim();
    const projectType = String(form.get("projectType") ?? "").trim();
    const message = String(form.get("message") ?? "").trim();
    const enquiry = [
      "Hello Tribhuwan Art Studios, I'd like to discuss a project.",
      `Name: ${name}`,
      contact ? `Email or phone: ${contact}` : "",
      `Interested in: ${projectType}`,
      `Project details: ${message}`,
    ].filter(Boolean).join("\n");
    const encodedEnquiry = encodeURIComponent(enquiry);
    const whatsappUrl = `https://wa.me/918506018818?text=${encodedEnquiry}`;
    const emailUrl = `mailto:tri333bhu@gmail.com?subject=${encodeURIComponent("Artwork enquiry")}&body=${encodedEnquiry}`;
    setEnquiryFallback({ whatsappUrl, emailUrl });
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }

  useEffect(() => {
    if (!isLightboxOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedProject(null);
      if (event.key === "Tab") {
        const focusable = lightboxPanel.current?.querySelectorAll<HTMLElement>("button, a[href]");
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    lightboxClose.current?.focus();
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
      imageTrigger.current?.focus();
    };
  }, [isLightboxOpen]);

  useEffect(() => {
    const closeMenuOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeMenuOnEscape);
    return () => window.removeEventListener("keydown", closeMenuOnEscape);
  }, []);

  useEffect(() => {
    if (
      isLightboxOpen ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) return;

    const interval = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        setPhotoStep((current) => current + 1);
      }
    }, 6500);

    return () => window.clearInterval(interval);
  }, [isLightboxOpen]);

  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) return;

    const revealTargets = document.querySelectorAll<HTMLElement>(
      ".section-topline, .section-heading-row, .craft-card, .project-card, .process-grid article, .studio-copy, .film-card, .faq-list details, .quote-section, .contact-copy, .inquiry-form, .footer-main > *",
    );
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -32px 0px" });

    revealTargets.forEach((element, index) => {
      element.classList.add("reveal-on-scroll");
      element.style.setProperty("--reveal-delay", `${(index % 4) * 70}ms`);
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const floatingContact = document.querySelector<HTMLElement>(".floating-whatsapp");
    const contactAreas = document.querySelectorAll(".contact-section, .site-footer");
    if (!floatingContact || !contactAreas.length || !("IntersectionObserver" in window)) return;

    const visibleAreas = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) visibleAreas.add(entry.target);
        else visibleAreas.delete(entry.target);
      });
      floatingContact.classList.toggle("is-hidden", visibleAreas.size > 0);
    }, { threshold: 0.05 });

    contactAreas.forEach((area) => observer.observe(area));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <main id="main-content" tabIndex={-1}>
      <div className="announcement">
        <span className="announcement-dot" /> Mughalsarai, Uttar Pradesh, India
        <span className="announcement-note">Art made with intention, since day one.</span>
      </div>

      <header className="site-header">
        <a className="wordmark" href="#home" onClick={closeMenu} aria-label="Tribhuwan Art Studios home">
          <Mark /><span className="wordmark-text">TRIBHUWAN<small>ART STUDIOS</small></span>
        </a>
        <button type="button" className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="site-navigation">
          <span /><span /><span />
        </button>
        <nav id="site-navigation" className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Main navigation">
          <a href="#craft" onClick={closeMenu}>What we make</a>
          <a href="#work" onClick={closeMenu}>Selected work</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#studio" onClick={closeMenu}>Our studio</a>
          <a href="#process" onClick={closeMenu}>Our process</a>
          <a href="#films" onClick={closeMenu}>In motion</a>
          <a href="#faq" onClick={closeMenu}>FAQs</a>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Let&apos;s talk <Arrow diagonal /></a>
        </nav>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> ART WITH A SOUL OF ITS OWN</div>
          <h1>Made by hand.<br />Meant to <em>move</em> you.</h1>
          <p className="hero-description">We shape metal, earth and imagination into one-of-a-kind works of art — rooted in tradition, made for the world.</p>
          <div className="hero-actions">
            <a className="button button-dark" href="#work">Explore our work <Arrow /></a>
            <a className="text-link" href="#studio">Meet the studio <Arrow diagonal /></a>
          </div>
          <div className="hero-footnote"><span className="sun-symbol">✳</span><span>CONSIDERED BY HAND<br />CREATED TO LAST</span></div>
        </div>
        <div className="hero-art">
          <div className="hero-image-wrap photo-swap-frame" key={heroProject.number}>
            <Image src={heroProject.image} alt={`Handcrafted artwork: ${heroProject.title}`} fill loading="eager" sizes="(max-width: 960px) 90vw, 54vw" className="hero-image" />
            <div className="image-index">TAS — {heroProject.number} <span>STUDIO SERIES</span></div>
          </div>
          <div className="hero-caption">
            <a className="scroll-cue" href="#work"><span>SCROLL TO EXPLORE</span><i /></a>
            <span>THE ART OF MAKING</span>
            <span>01 — {String(projects.length).padStart(2, "0")}</span>
          </div>
          <div className="hero-seal" aria-hidden="true"><span>OBJECTS WITH MEANING · MADE BY HAND · </span><b>✳</b></div>
        </div>
      </section>

      <section className="intro-strip" aria-label="Studio introduction">
        <span>ROOTED IN INDIAN CRAFT</span><span className="strip-star">✳</span><span>MADE WITH PATIENCE</span><span className="strip-star">✳</span><span>CREATED TO BE KEPT</span>
      </section>

      <section className="craft-section section-pad" id="craft">
        <div className="section-topline"><span className="eyebrow"><span className="eyebrow-line" /> WHAT WE MAKE</span><span className="section-count">CRAFTED HERE, MADE FOR YOU <span>↘</span></span></div>
        <div className="section-heading-row"><h2>From first spark<br />to <em>finished form.</em></h2><p>We take on thoughtful commissions across sculpture, terracotta and site-specific art. Each piece begins with a conversation and is made around your idea.</p></div>
        <div className="craft-grid">
          <article className="craft-card"><span className="craft-index">01 / MATERIAL</span><span className="craft-icon">↗</span><h3>Metal sculpture</h3><p>Expressive, lasting forms built by hand in metal and reclaimed materials.</p><a href="#contact">Discuss a sculpture <Arrow diagonal /></a></article>
          <article className="craft-card"><span className="craft-index">02 / EARTH</span><span className="craft-icon">◒</span><h3>Terracotta &amp; relief</h3><p>Warm, tactile works shaped in clay, from detailed panels to sculptural forms.</p><a href="#contact">Explore a clay work <Arrow diagonal /></a></article>
          <article className="craft-card"><span className="craft-index">03 / PLACE</span><span className="craft-icon">⌖</span><h3>Custom installations</h3><p>Site-specific pieces designed to give a gathering place a story of its own.</p><a href="#contact">Plan an installation <Arrow diagonal /></a></article>
        </div>
      </section>

      <section className="work-section section-pad" id="work">
        <div className="section-topline"><span className="eyebrow"><span className="eyebrow-line" /> THE WORK</span><span className="section-count">A LITTLE OF WHAT WE DO <span>↘</span></span></div>
        <div className="section-heading-row"><h2>One studio.<br /><em>Many stories.</em></h2><p>Every piece begins with a spark — a material, a place, a feeling. Here are a few of the stories we&apos;ve had the privilege to shape.</p></div>
        <div className="filters" role="group" aria-label="Filter projects">
          {filters.map((item) => <button key={item} className={filter === item ? "filter-chip active" : "filter-chip"} onClick={() => setFilter(item)}>{item}<span>{String(item === "All work" ? projects.length : projects.filter((p) => p.category === item).length).padStart(2, "0")}</span></button>)}
        </div>
        <div className="project-grid">
          {cyclingProjects.map((project, index) => <article className="project-card" key={index}>
            <button type="button" className="project-image-link" onClick={(event) => { imageTrigger.current = event.currentTarget; setSelectedProject(project); }} aria-label={`View ${project.title} larger`}>
              <div className="project-image photo-swap-frame" key={project.number}><Image src={project.image} alt={project.title} fill sizes="(max-width: 700px) 92vw, (max-width: 1000px) 46vw, 31vw" /></div>
              <span className="project-open"><Arrow diagonal /></span>
              <span className="project-number">{project.number}</span>
            </button>
            <div className="project-meta"><div><h3>{project.title}</h3><span>{project.type}</span></div><span className="project-category">{project.category}</span></div>
          </article>)}
        </div>
        <div className="work-bottom"><span>THE COLLECTION KEEPS GROWING</span><a href="#contact">Have a project in mind? <Arrow diagonal /></a></div>
      </section>

      <section className="about-section section-pad" id="about">
        <div className="section-topline"><span className="eyebrow"><span className="eyebrow-line" /> THE ARTIST</span><span className="section-count">A LIFE SHAPED BY ART <span>↘</span></span></div>
        <div className="about-layout">
          <div className="about-copy">
            <h2>Art, life &amp;<br /><em>the characters between.</em></h2>
            <p className="about-lead">Born and raised in Varanasi, Tribhuvan Nath comes from a family rooted in Varanasi, Uttar Pradesh. He is a graduate of the National School of Drama (NSD) and holds a Master&apos;s degree in Fine Arts from Banaras Hindu University (BHU).</p>
            <p>His travels to Amsterdam in the Netherlands, Rome and other parts of Italy, and France took him through art galleries, museums and exhibitions. These experiences deepened his understanding of the ideas and forms found across both performing and visual arts.</p>
            <p>After completing his studies, he moved to Mumbai and began working in media. A trained actor with a passion for complex characters, he approaches each role through close study, research and preparation, seeking to build a genuine connection between character and audience.</p>
            <p>He hopes to share his experience and knowledge with the next generation, helping young artists meet the challenges of a changing world.</p>
            <a className="about-link" href="#work">Explore selected work <Arrow diagonal /></a>
          </div>
          <aside className="about-aside" aria-label="Artist profile">
            <figure className="about-portrait">
              <div className="about-portrait-frame">
                <Image src="/images/artist-portrait.jpeg" alt="Portrait of Tribhuvan Nath" fill sizes="(max-width: 700px) 90vw, 36vw" className="about-portrait-image" />
              </div>
              <figcaption>TRIBHUVAN NATH · ACTOR &amp; ARTIST</figcaption>
            </figure>
            <div className="about-profile">
              <div className="about-profile-heading"><span>AN ARTIST IN PRACTICE</span><p>Curiosity across forms. Connection through character.</p></div>
              <div className="about-fact"><span>EDUCATION</span><p>National School of Drama<br />Master&apos;s in Fine Arts, BHU</p></div>
              <div className="about-fact"><span>ARTISTIC INTERESTS</span><p>Performing arts · Visual arts<br />Theatre · Film · Character study</p></div>
              <div className="about-fact"><span>APPROACH</span><p>Research-led, thoughtful preparation for every character.</p></div>
            </div>
          </aside>
        </div>
      </section>

      <section className="process-section section-pad" id="process">
        <div className="section-topline"><span className="eyebrow"><span className="eyebrow-line" /> HOW IT COMES TO LIFE</span><span className="section-count">THOUGHTFUL FROM START TO FINISH <span>↘</span></span></div>
        <div className="section-heading-row"><h2>A good idea,<br /><em>well made.</em></h2><p>Every commission takes its own path. Here&apos;s how we take an idea from the first conversation into the real world.</p></div>
        <div className="process-grid">
          <article><span>01</span><h3>We listen</h3><p>Tell us about your idea, the space and what you want the piece to mean.</p></article>
          <article><span>02</span><h3>We imagine</h3><p>We explore materials, scale and direction together before making begins.</p></article>
          <article><span>03</span><h3>We make</h3><p>Our hands bring the work to life, with care in every mark and detail.</p></article>
          <article><span>04</span><h3>We deliver</h3><p>We prepare your finished artwork and coordinate the next steps with you.</p></article>
        </div>
        <a className="process-link" href="#contact">Start with a conversation <Arrow diagonal /></a>
      </section>

      <section className="studio-section" id="studio">
        <div className="studio-image photo-swap-frame" key={studioProject.number}>
          <Image src={studioProject.image} alt={`${studioProject.type} at the art studio`} fill sizes="(max-width: 960px) 100vw, 50vw" />
          <span className="studio-image-label">A GLIMPSE INSIDE OUR WORLD — MUGHALSARAI, INDIA</span>
        </div>
        <div className="studio-copy">
          <div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> A PLACE TO MAKE</div>
          <h2>Good things<br />take <em>time.</em></h2>
          <p>Our studio is where sketches turn into stories. It&apos;s a place for patient hands, well-worn tools and ideas that refuse to stay on paper.</p>
          <p>Working from Mughalsarai, we bring together traditional craft and a curiosity for what art can become — making every piece with care, character and a little bit of wonder.</p>
          <a className="button button-light" href="#contact">Get to know us <Arrow /></a>
          <div className="studio-signature">MADE WITH INTENTION <span>✳</span> SHARED WITH THE WORLD</div>
        </div>
      </section>

      <section className="film-section section-pad" id="films">
        <div className="section-topline"><span className="eyebrow"><span className="eyebrow-line" /> BEHIND THE PIECE</span><span className="section-count">LITTLE MOMENTS, IN MOTION <span>↘</span></span></div>
        <div className="section-heading-row"><h2>See what<br /><em>we see.</em></h2><p>There&apos;s a whole world between the first sketch and the final piece. Take a peek inside the process.</p></div>
        <div className="film-grid">
          {allFilms.map((film) => <figure className="film-card" key={film.file}>
            <video src={film.file} poster={film.poster} controls playsInline preload="none" aria-label={film.label} onMouseEnter={playFilmOnHover} onMouseLeave={pauseFilmOnLeave} />
            <figcaption><span>FIELD NOTES / {String(film.number).padStart(2, "0")}</span><span>{film.label}</span></figcaption>
          </figure>)}
        </div>
      </section>

      <section className="faq-section section-pad" id="faq">
        <div className="section-topline"><span className="eyebrow"><span className="eyebrow-line" /> A FEW ANSWERS</span><span className="section-count">GOOD QUESTIONS, BEFORE WE BEGIN <span>↘</span></span></div>
        <div className="faq-layout">
          <div className="faq-heading"><h2>Curious?<br /><em>Start here.</em></h2><p>Still wondering about something? Send us a note and we&apos;ll take it from there.</p><a href="#contact">Ask us directly <Arrow diagonal /></a></div>
          <div className="faq-list">
            <details open><summary>Can I commission a custom piece?<span>+</span></summary><p>Yes. Share your idea, reference images, preferred size and where the artwork will live. We can discuss a direction together. You can attach reference photos in WhatsApp after your enquiry opens.</p></details>
            <details><summary>What materials do you work with?<span>+</span></summary><p>The studio works with metal and terracotta. Tell us what you have in mind and we can talk through materials and finish.</p></details>
            <details><summary>How do you estimate a project?<span>+</span></summary><p>Each project is different. Price depends on its size, materials, detail and location, so we prepare an estimate after understanding the brief.</p></details>
            <details><summary>How do I get started?<span>+</span></summary><p>Use the enquiry form below or contact the studio by phone, email or WhatsApp. A short description and any reference images are a helpful start.</p></details>
          </div>
        </div>
      </section>

      <section className="quote-section">
        <span className="quote-ornament">✳</span>
        <p>“The best things we make carry a little bit of the hands that made them.”</p>
        <span className="quote-credit">A THOUGHT FROM THE STUDIO</span>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-inner">
          <div className="contact-layout">
            <div className="contact-copy">
              <div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> HAVE AN IDEA?</div>
              <h2>Let&apos;s make<br /><em>something matter.</em></h2>
              <p>Tell us about your artwork idea, ask about a piece or just say hello. We&apos;d love to hear what you have in mind.</p>
              <div className="contact-shortcuts"><a href="tel:+918506018818">Call +91 85060 18818</a><a href="mailto:tri333bhu@gmail.com">Email the studio</a></div>
              <span className="contact-spark" aria-hidden="true">✳</span>
            </div>
            <form className="inquiry-form" onSubmit={sendEnquiry} onChange={() => setEnquiryFallback(null)}>
              <h3>Start a conversation</h3>
              <p>Share a few details. Your message will open in WhatsApp for you to review and send.</p>
              <label htmlFor="enquiry-name">Your name</label>
              <input id="enquiry-name" name="name" autoComplete="name" placeholder="How should we address you?" required />
              <label htmlFor="enquiry-contact">Email or phone <span>OPTIONAL</span></label>
              <input id="enquiry-contact" name="contact" placeholder="How can we reach you?" />
              <label htmlFor="enquiry-type">I&apos;m interested in</label>
              <select id="enquiry-type" name="projectType" defaultValue="Custom artwork">
                <option>Custom artwork</option><option>Metal sculpture</option><option>Terracotta or relief</option><option>Site-specific installation</option><option>Existing artwork</option><option>Something else</option>
              </select>
              <label htmlFor="enquiry-message">A little about your idea</label>
              <textarea id="enquiry-message" name="message" rows={4} placeholder="What would you like to make?" required />
              <button className="button button-dark inquiry-submit" type="submit">Continue in WhatsApp <Arrow diagonal /></button>
              {enquiryFallback && <p className="form-feedback" role="status">
                Draft ready. Review it and press Send in WhatsApp. If it didn&apos;t open, <a href={enquiryFallback.whatsappUrl} target="_blank" rel="noopener noreferrer">open WhatsApp</a> or <a href={enquiryFallback.emailUrl}>email the studio</a>.
              </p>}
              <span className="form-privacy">We don&apos;t save this form. WhatsApp opens so you can review and choose Send.</span>
            </form>
          </div>
        </div>
      </section>

      <section className="location-section section-pad" id="location" aria-labelledby="location-title">
        <div className="location-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> COME SEE THE STUDIO</div>
          <h2 id="location-title">Find us in<br /><em>Mughalsarai.</em></h2>
          <p>We&apos;re based in Mughalsarai, Uttar Pradesh. Come by for a conversation about your next artwork.</p>
          <a className="button button-dark" href="https://maps.app.goo.gl/csRZSfgyBVAmxKfJA" target="_blank" rel="noreferrer">Get directions <Arrow diagonal /></a>
        </div>
        <div className="location-map-wrap">
          <iframe
            src="https://www.google.com/maps?q=25.280823%2C83.132399&z=16&output=embed"
            title="Map to Tribhuwan Art Studios in Mughalsarai"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-main">
          <a className="wordmark footer-wordmark" href="#home"><Mark /><span className="wordmark-text">TRIBHUWAN<small>ART STUDIOS</small></span></a>
          <div className="footer-address"><span>FIND US</span><p>Building No. 00078, Kendriya Vidyalaya Chakiya Road<br />Mughalsarai, Chandauli, Uttar Pradesh 232101</p><a href="https://maps.google.com/?q=Building+No+00078+Kendriya+Vidyalaya+Chakiya+Road+Mughalsarai+Chandauli+Uttar+Pradesh+232101" target="_blank" rel="noreferrer">Get directions <Arrow diagonal /></a></div>
          <div className="footer-contact"><span>SAY HELLO</span><a href="tel:+918506018818">+91 85060 18818</a><a href="mailto:tri333bhu@gmail.com">tri333bhu@gmail.com</a></div>
          <div className="footer-links"><span>STAY IN TOUCH</span><a href="https://wa.me/918506018818" target="_blank" rel="noreferrer">WhatsApp <Arrow diagonal /></a></div>
        </div>
        <div className="footer-bottom"><span>© 2026 TRIBHUWAN ART STUDIOS</span><span>MADE SLOWLY. MADE TO LAST.</span><span className="footer-credit">Designed &amp; Developed by Gaurav Kumar</span><a href="#home">BACK TO TOP ↑</a></div>
      </footer>

      <a
        className="floating-whatsapp"
        href="https://wa.me/918506018818?text=Hello%20Tribhuwan%20Art%20Studios%2C%20I%27d%20like%20to%20discuss%20a%20project."
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Tribhuwan Art Studios on WhatsApp"
      >
        <span className="whatsapp-mark" aria-hidden="true">
          <svg viewBox="0 0 32 32" focusable="false">
            <path d="M16 3.6c-6.8 0-12.3 5.4-12.3 12.1 0 2.1.6 4.1 1.6 5.8L3.6 28l6.7-1.7c1.7.9 3.6 1.4 5.7 1.4 6.8 0 12.3-5.4 12.3-12.1S22.8 3.6 16 3.6Z" />
            <path d="M12.1 9.6c-.2-.4-.4-.4-.7-.4H11c-.2 0-.5.1-.8.4-.3.3-1 .9-1 2.3 0 1.4 1 2.8 1.1 3 .1.2 2 3.2 4.8 4.4 2.4.9 2.9.8 3.5.7.5-.1 1.7-.7 1.9-1.3.2-.6.2-1.2.2-1.3-.1-.2-.3-.2-.6-.4-.3-.2-1.7-.8-2-.9-.3-.1-.5-.2-.7.2-.2.3-.7.9-.9 1.1-.2.2-.3.2-.6.1-.3-.2-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6.1-.1.3-.3.4-.5.2-.2.2-.3.3-.5.1-.2 0-.4 0-.6-.1-.2-.6-1.5-.9-2.1Z" />
          </svg>
        </span>
        <span className="floating-whatsapp-label">Chat on WhatsApp</span>
        <Arrow diagonal />
      </a>

      {selectedProject && <div className="lightbox" role="dialog" aria-modal="true" aria-label={selectedProject.title} onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedProject(null); }}>
        <div className="lightbox-panel" ref={lightboxPanel} onKeyDown={(event) => { if (event.key === "ArrowLeft") moveLightbox(-1); if (event.key === "ArrowRight") moveLightbox(1); }}>
          <button type="button" className="lightbox-close" ref={lightboxClose} onClick={() => setSelectedProject(null)} aria-label="Close image">×</button>
          <div className="lightbox-image"><Image src={selectedProject.image} alt={selectedProject.title} fill sizes="(max-width: 960px) 92vw, 78vw" /></div>
          <div className="lightbox-caption"><div><span>{selectedProject.category} / {selectedProject.number}</span><h2>{selectedProject.title}</h2></div><a href="#contact" onClick={() => setSelectedProject(null)}>Ask us about this work <Arrow diagonal /></a></div>
          <div className="lightbox-nav"><button type="button" onClick={() => moveLightbox(-1)} aria-label="Previous artwork">← Previous</button><span>{String(selectedIndex + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</span><button type="button" onClick={() => moveLightbox(1)} aria-label="Next artwork">Next →</button></div>
        </div>
      </div>}
      </main>
    </>
  );
}
