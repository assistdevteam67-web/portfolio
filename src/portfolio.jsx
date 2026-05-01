import { useState, useEffect } from "react";

const SERVICES = [
  { num: "01", title: "Web Development", desc: "Full-stack web applications built with modern frameworks, optimized for performance and built to last." },
  { num: "02", title: "Mobile Apps", desc: "Native and cross-platform mobile experiences that feel right on any device, every time." },
  { num: "03", title: "Cloud & DevOps", desc: "Reliable infrastructure, CI/CD pipelines, and deployment strategies that scale with your business." },
  { num: "04", title: "API & Integrations", desc: "Clean, documented APIs and seamless third-party integrations that keep your systems in sync." },
];

const PROJECTS = [
  { name: "Nexus", category: "SaaS Platform", year: "2024", desc: "A B2B project management platform serving 12,000+ users across 40 countries.", tech: ["React", "Node.js", "PostgreSQL"], bg: "#EEF2FF" },
  { name: "FlowSync", category: "Mobile App", year: "2024", desc: "Real-time collaboration app with offline-first architecture and end-to-end encryption.", tech: ["React Native", "Firebase", "WebRTC"], bg: "#FFF8F0" },
  { name: "DataPulse", category: "Analytics Dashboard", year: "2023", desc: "Executive analytics suite processing over 2M data points daily with sub-second queries.", tech: ["Vue.js", "Python", "AWS"], bg: "#F1FBF4" },
  { name: "CoreShield", category: "Security Platform", year: "2023", desc: "Enterprise security monitoring platform with AI-powered threat detection and response.", tech: ["TypeScript", "Kubernetes", "Go"], bg: "#F8F0FF" },
];

const STATS = [
  { value: "8+",  label: "Years in business"   },
  { value: "50+", label: "Projects delivered"  },
  { value: "30+", label: "Happy clients"        },
  { value: "99%", label: "Client retention"    },
];

function useWindowSize() {
  const [width, setWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1200
  );
  useEffect(() => {
    const handler = () => setWidth(window.innerWidth);
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);
  return width;
}

export default function Portfolio() {
  const width      = useWindowSize();
  const isMobile   = width < 640;
  const isTablet   = width >= 640 && width < 1024;
  const isDesktop  = width >= 1024;

  const [scrolled,   setScrolled]   = useState(false);
  const [hovered,    setHovered]    = useState(null);
  const [navHovered, setNavHovered] = useState(null);
  const [menuOpen,   setMenuOpen]   = useState(false);

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&display=swap";
    document.head.appendChild(link);

    const style = document.createElement("style");
    style.innerHTML = `
      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
      html { scroll-behavior: smooth; }
      body { overflow-x: hidden; }
      @keyframes fadeUp {
        from { opacity: 0; transform: translateY(28px); }
        to   { opacity: 1; transform: translateY(0); }
      }
      @keyframes slideDown {
        from { opacity: 0; transform: translateY(-10px); }
        to   { opacity: 1; transform: translateY(0); }
      }
      .f1 { animation: fadeUp 0.75s 0.05s both ease; }
      .f2 { animation: fadeUp 0.75s 0.20s both ease; }
      .f3 { animation: fadeUp 0.75s 0.35s both ease; }
      .f4 { animation: fadeUp 0.75s 0.50s both ease; }
      .f5 { animation: fadeUp 0.75s 0.65s both ease; }
      .mobile-menu { animation: slideDown 0.25s ease both; }
    `;
    document.head.appendChild(style);

    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { if (!isMobile) setMenuOpen(false); }, [isMobile]);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  // ── Design tokens ─────────────────────────────────────────────────────────
  const BG      = "#F9F8F6";
  const INK     = "#111110";
  const ACCENT  = "#2D5BE3";
  const MUTED   = "#89877F";
  const BORDER  = "#E4E1DC";
  const SURFACE = "#F2F0EC";
  const syne    = "'Syne', sans-serif";
  const dm      = "'DM Sans', sans-serif";

  // ── Responsive spacing ────────────────────────────────────────────────────
  const px          = isMobile ? "20px" : isTablet ? "32px" : "48px";
  const sectionPy   = isMobile ? "72px" : isTablet ? "96px" : "120px";

  return (
    <div style={{ fontFamily: dm, background: BG, color: INK, minHeight: "100vh", overflowX: "hidden" }}>

      {/* ── NAV ─────────────────────────────────────────────────────────── */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 200,
        height: 64, padding: `0 ${px}`,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        background: scrolled || menuOpen ? "rgba(249,248,246,0.95)" : "transparent",
        backdropFilter: scrolled || menuOpen ? "blur(16px)" : "none",
        borderBottom: scrolled || menuOpen ? `1px solid ${BORDER}` : "1px solid transparent",
        transition: "background 0.35s, border-color 0.35s, backdrop-filter 0.35s",
      }}>

        <div style={{ fontFamily: syne, fontWeight: 800, fontSize: 17, letterSpacing: "-0.02em", zIndex: 210 }}>
          DEVCRAFT<span style={{ color: ACCENT }}>.</span>
        </div>

        {/* Desktop links */}
        {!isMobile && (
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            {["services", "work", "about", "contact"].map((s) => (
              <button key={s}
                onMouseEnter={() => setNavHovered(s)}
                onMouseLeave={() => setNavHovered(null)}
                onClick={() => scrollTo(s)}
                style={{
                  background: "none", border: "none", cursor: "pointer",
                  fontFamily: dm, fontSize: 14, fontWeight: 400,
                  color: navHovered === s ? INK : MUTED,
                  padding: "6px 14px", borderRadius: 6,
                  transition: "color 0.2s", letterSpacing: "0.01em",
                }}>
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </button>
            ))}
            <button onClick={() => scrollTo("contact")}
              onMouseEnter={() => setNavHovered("cta")}
              onMouseLeave={() => setNavHovered(null)}
              style={{
                marginLeft: 8,
                background: navHovered === "cta" ? "#1a3ec9" : ACCENT,
                color: "#fff", border: "none", cursor: "pointer",
                fontFamily: dm, fontSize: 13, fontWeight: 500,
                padding: "9px 20px", borderRadius: 7,
                transition: "background 0.2s", letterSpacing: "0.01em",
              }}>
              Start a project
            </button>
          </div>
        )}

        {/* Hamburger */}
        {isMobile && (
          <button onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
            style={{ background: "none", border: "none", cursor: "pointer", padding: 8, display: "flex", flexDirection: "column", gap: 5, zIndex: 210 }}>
            {[0, 1, 2].map((n) => (
              <span key={n} style={{
                display: "block", width: 22, height: 1.5,
                background: INK, borderRadius: 2,
                transition: "transform 0.25s, opacity 0.2s",
                transform: menuOpen
                  ? n === 0 ? "translateY(6.5px) rotate(45deg)"
                  : n === 2 ? "translateY(-6.5px) rotate(-45deg)"
                  : "none"
                  : "none",
                opacity: menuOpen && n === 1 ? 0 : 1,
              }} />
            ))}
          </button>
        )}
      </nav>

      {/* Mobile menu drawer */}
      {isMobile && menuOpen && (
        <div className="mobile-menu" style={{
          position: "fixed", top: 64, left: 0, right: 0, zIndex: 190,
          background: "rgba(249,248,246,0.97)", backdropFilter: "blur(16px)",
          borderBottom: `1px solid ${BORDER}`,
          padding: "20px 20px 28px",
          display: "flex", flexDirection: "column", gap: 2,
        }}>
          {["services", "work", "about", "contact"].map((s) => (
            <button key={s} onClick={() => scrollTo(s)}
              style={{
                background: "none", border: "none", cursor: "pointer",
                fontFamily: dm, fontSize: 18, fontWeight: 400,
                color: INK, textAlign: "left",
                padding: "13px 8px", borderRadius: 6,
              }}>
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
          <button onClick={() => scrollTo("contact")}
            style={{
              marginTop: 12, background: ACCENT, color: "#fff",
              border: "none", cursor: "pointer",
              fontFamily: dm, fontSize: 15, fontWeight: 500,
              padding: "14px", borderRadius: 8,
            }}>
            Start a project
          </button>
        </div>
      )}

      {/* ── HERO ────────────────────────────────────────────────────────── */}
      <section id="hero" style={{
        minHeight: "100vh", display: "flex", alignItems: "center",
        padding: `${isMobile ? 108 : 128}px ${px} ${isMobile ? 64 : 80}px`,
        maxWidth: 1200, margin: "0 auto",
      }}>
        <div style={{ width: "100%" }}>

          <div className="f1" style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            background: "#E8EFFE", color: ACCENT,
            fontSize: 11, fontWeight: 500, padding: "6px 14px",
            borderRadius: 100, marginBottom: isMobile ? 32 : 52,
            letterSpacing: "0.07em",
          }}>
            <span style={{ width: 6, height: 6, background: ACCENT, borderRadius: "50%", display: "inline-block" }} />
            AVAILABLE FOR NEW PROJECTS
          </div>

          <h1 className="f2" style={{
            fontFamily: syne, fontWeight: 800,
            fontSize: isMobile ? "clamp(44px,14vw,68px)" : "clamp(56px,9vw,108px)",
            lineHeight: 0.95, letterSpacing: "-0.04em",
            marginBottom: isMobile ? 20 : 36,
          }}>
            We build<br />
            <span style={{ color: ACCENT }}>software</span><br />
            that matters.
          </h1>

          <p className="f3" style={{
            fontSize: isMobile ? 16 : 18,
            color: MUTED, lineHeight: 1.75,
            maxWidth: 460, marginBottom: isMobile ? 32 : 48, fontWeight: 300,
          }}>
            A focused team of engineers and designers creating digital products for companies ready to grow.
          </p>

          <div className="f4" style={{
            display: "flex",
            flexDirection: isMobile ? "column" : "row",
            gap: 12, marginBottom: isMobile ? 56 : 96,
          }}>
            <button onClick={() => scrollTo("work")}
              onMouseEnter={() => setNavHovered("h1")}
              onMouseLeave={() => setNavHovered(null)}
              style={{
                background: navHovered === "h1" ? "#1a1a19" : INK,
                color: BG, border: "none", cursor: "pointer",
                fontFamily: dm, fontSize: 15, fontWeight: 500,
                padding: "14px 28px", borderRadius: 8,
                transition: "background 0.2s",
                width: isMobile ? "100%" : "auto",
              }}>
              See our work
            </button>
            <button onClick={() => scrollTo("contact")}
              onMouseEnter={() => setNavHovered("h2")}
              onMouseLeave={() => setNavHovered(null)}
              style={{
                background: navHovered === "h2" ? INK : "transparent",
                color: navHovered === "h2" ? BG : INK,
                border: `1.5px solid ${BORDER}`, cursor: "pointer",
                fontFamily: dm, fontSize: 15, fontWeight: 500,
                padding: "14px 28px", borderRadius: 8,
                transition: "all 0.2s",
                width: isMobile ? "100%" : "auto",
              }}>
              Get in touch
            </button>
          </div>

          {/* Stats — 2×2 on mobile, 4-col on wider */}
          <div className="f5" style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr 1fr" : "repeat(4,1fr)",
            borderTop: `1px solid ${BORDER}`,
            paddingTop: 36,
            rowGap: isMobile ? 32 : 0,
          }}>
            {STATS.map((s, i) => {
              const rightBorder = isMobile ? i % 2 === 0 : i < 3;
              return (
                <div key={i} style={{
                  borderRight: rightBorder ? `1px solid ${BORDER}` : "none",
                  paddingLeft:  (isMobile ? i % 2 !== 0 : i > 0) ? (isMobile ? 20 : 40) : 0,
                  paddingRight: rightBorder ? (isMobile ? 20 : 40) : 0,
                }}>
                  <div style={{ fontFamily: syne, fontWeight: 800, fontSize: isMobile ? 30 : 38, letterSpacing: "-0.03em", marginBottom: 4 }}>{s.value}</div>
                  <div style={{ color: MUTED, fontSize: 13 }}>{s.label}</div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ── SERVICES ────────────────────────────────────────────────────── */}
      <section id="services" style={{
        background: SURFACE,
        borderTop: `1px solid ${BORDER}`, borderBottom: `1px solid ${BORDER}`,
        padding: `${sectionPy} ${px}`,
      }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>

          <div style={{
            display: "flex",
            flexDirection: isMobile ? "column" : "row",
            justifyContent: "space-between",
            alignItems: isMobile ? "flex-start" : "flex-end",
            gap: 12, marginBottom: isMobile ? 40 : 72,
          }}>
            <div>
              <div style={{ color: MUTED, fontSize: 11, fontWeight: 500, letterSpacing: "0.09em", marginBottom: 16 }}>WHAT WE DO</div>
              <h2 style={{ fontFamily: syne, fontWeight: 800, fontSize: "clamp(28px,5vw,52px)", letterSpacing: "-0.03em", lineHeight: 1.05 }}>
                Our services
              </h2>
            </div>
            {!isMobile && (
              <p style={{ color: MUTED, fontSize: 15, maxWidth: 260, textAlign: "right", lineHeight: 1.7, fontWeight: 300 }}>
                We cover the full stack — from architecture to production.
              </p>
            )}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 3 }}>
            {SERVICES.map((s, i) => (
              <div key={i}
                onMouseEnter={() => setHovered(`svc-${i}`)}
                onMouseLeave={() => setHovered(null)}
                style={{
                  background: hovered === `svc-${i}` ? "#ECEAE6" : BG,
                  padding: isMobile ? "32px 24px" : "48px 52px",
                  borderRadius: 4, transition: "background 0.25s ease",
                }}>
                <div style={{ color: MUTED, fontSize: 11, fontWeight: 500, letterSpacing: "0.06em", marginBottom: 22 }}>{s.num}</div>
                <h3 style={{ fontFamily: syne, fontWeight: 800, fontSize: 20, letterSpacing: "-0.02em", marginBottom: 12 }}>{s.title}</h3>
                <p style={{ color: MUTED, fontSize: 15, lineHeight: 1.75, fontWeight: 300 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WORK ────────────────────────────────────────────────────────── */}
      <section id="work" style={{ padding: `${sectionPy} ${px}` }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>

          <div style={{ marginBottom: isMobile ? 40 : 72 }}>
            <div style={{ color: MUTED, fontSize: 11, fontWeight: 500, letterSpacing: "0.09em", marginBottom: 16 }}>SELECTED WORK</div>
            <h2 style={{ fontFamily: syne, fontWeight: 800, fontSize: "clamp(28px,5vw,52px)", letterSpacing: "-0.03em", lineHeight: 1.05 }}>
              Recent projects
            </h2>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: isDesktop ? "1fr 1fr" : "1fr",
            gap: 20,
          }}>
            {PROJECTS.map((p, i) => (
              <div key={i}
                onMouseEnter={() => setHovered(`proj-${i}`)}
                onMouseLeave={() => setHovered(null)}
                style={{
                  background: p.bg, borderRadius: 16,
                  padding: isMobile ? "28px 24px" : isTablet ? "40px 40px" : "48px 52px",
                  border: `1px solid ${BORDER}`,
                  transform: hovered === `proj-${i}` ? "translateY(-5px)" : "translateY(0)",
                  boxShadow: hovered === `proj-${i}` ? "0 16px 48px rgba(0,0,0,0.08)" : "none",
                  transition: "all 0.3s ease",
                }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 28 }}>
                  <div>
                    <div style={{ color: MUTED, fontSize: 11, fontWeight: 500, letterSpacing: "0.06em", marginBottom: 8 }}>{p.category}</div>
                    <h3 style={{ fontFamily: syne, fontWeight: 800, fontSize: isMobile ? 22 : 30, letterSpacing: "-0.03em" }}>{p.name}</h3>
                  </div>
                  <div style={{ fontFamily: syne, fontSize: 13, color: MUTED, fontWeight: 700, marginTop: 4 }}>{p.year}</div>
                </div>
                <p style={{ fontSize: 15, lineHeight: 1.75, color: "#3a3936", marginBottom: 24, fontWeight: 300 }}>{p.desc}</p>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {p.tech.map((t, j) => (
                    <span key={j} style={{
                      background: "rgba(0,0,0,0.06)", color: "#3a3936",
                      fontSize: 12, fontWeight: 500, padding: "5px 12px",
                      borderRadius: 100, letterSpacing: "0.02em",
                    }}>{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT ───────────────────────────────────────────────────────── */}
      <section id="about" style={{
        background: SURFACE,
        borderTop: `1px solid ${BORDER}`, borderBottom: `1px solid ${BORDER}`,
        padding: `${sectionPy} ${px}`,
      }}>
        <div style={{
          maxWidth: 1200, margin: "0 auto",
          display: "grid",
          gridTemplateColumns: isDesktop ? "1fr 1fr" : "1fr",
          gap: isDesktop ? 96 : 48,
          alignItems: "center",
        }}>
          <div>
            <div style={{ color: MUTED, fontSize: 11, fontWeight: 500, letterSpacing: "0.09em", marginBottom: 16 }}>ABOUT US</div>
            <h2 style={{
              fontFamily: syne, fontWeight: 800,
              fontSize: "clamp(28px,4.5vw,52px)",
              letterSpacing: "-0.03em", lineHeight: 1.05, marginBottom: 24,
            }}>
              Small team.<br />Big impact.
            </h2>
            <p style={{ color: MUTED, fontSize: 16, lineHeight: 1.8, marginBottom: 18, fontWeight: 300 }}>
              We're a lean, senior-level team that partners directly with founders, CTOs, and product leaders. No juniors, no handoffs — you get our best work, every time.
            </p>
            <p style={{ color: MUTED, fontSize: 16, lineHeight: 1.8, fontWeight: 300 }}>
              Our process is straightforward: understand the problem deeply, architect thoughtfully, build cleanly, and ship reliably. We don't just write code — we help you make great technical decisions.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            {[
              { label: "Founded",           val: "2016"   },
              { label: "Team size",         val: "12"     },
              { label: "Avg. engagement",   val: "6 mo."  },
              { label: "Industries served", val: "8+"     },
            ].map((item, i) => (
              <div key={i} style={{
                background: BG, borderRadius: 12,
                padding: isMobile ? "22px 18px" : "32px",
                border: `1px solid ${BORDER}`,
              }}>
                <div style={{ fontFamily: syne, fontWeight: 800, fontSize: isMobile ? 28 : 36, letterSpacing: "-0.03em", marginBottom: 6 }}>{item.val}</div>
                <div style={{ color: MUTED, fontSize: 13 }}>{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ─────────────────────────────────────────────────────── */}
      <section id="contact" style={{ padding: `${isMobile ? 88 : 140}px ${px}` }}>
        <div style={{ maxWidth: 720, margin: "0 auto", textAlign: "center" }}>
          <div style={{ color: MUTED, fontSize: 11, fontWeight: 500, letterSpacing: "0.09em", marginBottom: 28 }}>CONTACT</div>
          <h2 style={{
            fontFamily: syne, fontWeight: 800,
            fontSize: isMobile ? "clamp(34px,10vw,52px)" : "clamp(40px,7vw,80px)",
            letterSpacing: "-0.04em", lineHeight: 0.95, marginBottom: 24,
          }}>
            Let's build<br />something great.
          </h2>
          <p style={{
            color: MUTED, fontSize: isMobile ? 16 : 18,
            lineHeight: 1.75, fontWeight: 300,
            maxWidth: 420, margin: "0 auto 48px",
          }}>
            Have a project in mind? We'd love to hear about it. Reach out and let's start a conversation.
          </p>
          <a href="mailto:hello@devcraft.io"
            onMouseEnter={() => setHovered("email")}
            onMouseLeave={() => setHovered(null)}
            style={{
              display: "inline-flex", alignItems: "center", gap: 10,
              background: hovered === "email" ? "#1a3ec9" : ACCENT,
              color: "#fff", textDecoration: "none",
              fontFamily: dm, fontSize: isMobile ? 14 : 16, fontWeight: 500,
              padding: isMobile ? "13px 24px" : "18px 40px",
              borderRadius: 10, transition: "background 0.2s",
            }}>
            hello@devcraft.io →
          </a>

          <div style={{
            marginTop: 64, paddingTop: 40,
            borderTop: `1px solid ${BORDER}`,
            display: "flex", justifyContent: "center",
            gap: isMobile ? 20 : 36, flexWrap: "wrap",
          }}>
            {["GitHub", "LinkedIn", "Twitter", "Dribbble"].map((s) => (
              <a key={s} href="#"
                onMouseEnter={() => setHovered(s)}
                onMouseLeave={() => setHovered(null)}
                style={{
                  color: hovered === s ? INK : MUTED,
                  fontSize: 13, textDecoration: "none", transition: "color 0.2s",
                }}>
                {s}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOTER ──────────────────────────────────────────────────────── */}
      <footer style={{
        padding: `24px ${px}`,
        borderTop: `1px solid ${BORDER}`,
        display: "flex",
        flexDirection: isMobile ? "column" : "row",
        justifyContent: isMobile ? "center" : "space-between",
        alignItems: "center",
        gap: isMobile ? 14 : 0,
        textAlign: isMobile ? "center" : "left",
      }}>
        <div style={{ fontFamily: syne, fontWeight: 800, fontSize: 16, letterSpacing: "-0.02em" }}>
          DEVCRAFT<span style={{ color: ACCENT }}>.</span>
        </div>
        <div style={{ color: MUTED, fontSize: 13 }}>© 2024 Devcraft. All rights reserved.</div>
        <div style={{ display: "flex", gap: 24 }}>
          {["Privacy", "Terms"].map((l) => (
            <a key={l} href="#" style={{ color: MUTED, fontSize: 13, textDecoration: "none" }}>{l}</a>
          ))}
        </div>
      </footer>
    </div>
  );
}
