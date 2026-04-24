"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Landing({ onEnterHome }) {
  const pageRef = useRef(null);
  const storyRef = useRef(null);
  const heroWrapRef = useRef(null);
  const heroRef = useRef(null);
  const qRef = useRef(null);
  const oRef = useRef(null);
  const gRef = useRef(null);
  const subtitleRef = useRef(null);
  const glowRef = useRef(null);
  const aboutRef = useRef(null);
  const logoRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set([qRef.current, oRef.current, gRef.current], {
        opacity: 0,
        y: 80,
        scale: 0.75,
      });

      gsap.set(subtitleRef.current, {
        opacity: 0,
        y: 24,
      });

      gsap.set(glowRef.current, {
        scale: 0.8,
        opacity: 0,
      });

      gsap.set(".copy-block", {
        opacity: 0,
        y: 30,
      });

      gsap.set(aboutRef.current, {
        opacity: 0,
        y: 100,
      });

      gsap.set(logoRef.current, {
        opacity: 0,
        y: 40,
        scale: 0.94,
      });

      gsap.set(".about-card", {
        opacity: 0,
        y: 40,
      });

      const intro = gsap.timeline();
      intro
        .to(glowRef.current, {
          opacity: 1,
          scale: 1,
          duration: 1.1,
          ease: "power3.out",
        })
        .to(
          [qRef.current, oRef.current, gRef.current],
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.95,
            stagger: 0.12,
            ease: "power4.out",
          },
          "-=0.8"
        )
        .to(
          subtitleRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power3.out",
          },
          "-=0.4"
        );

      const master = gsap.timeline({
        scrollTrigger: {
          trigger: storyRef.current,
          start: "top top",
          end: "+=6200",
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      });

      master
        // ---------------- Q ----------------
        .to([oRef.current, gRef.current, subtitleRef.current], {
          opacity: 0,
          duration: 0.25,
          ease: "none",
        })
        .to(
          qRef.current,
          {
            scale: 6.4,
            xPercent: 0,
            yPercent: 0,
            duration: 1.1,
            ease: "none",
          },
          "<"
        )
        .to(
          ".q-copy",
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: "none",
          },
          "-=0.25"
        )
        .to(".q-copy", {
          opacity: 1,
          duration: 0.4,
          ease: "none",
        })
        .to(".q-copy", {
          opacity: 0,
          y: -28,
          duration: 0.35,
          ease: "none",
        })
        .to(
          qRef.current,
          {
            scale: 1,
            opacity: 0,
            duration: 0.45,
            ease: "none",
          },
          "-=0.15"
        )

        // ---------------- O ----------------
        .set(oRef.current, { opacity: 1, scale: 1, xPercent: 0, yPercent: 0 })
        .to(oRef.current, {
          scale: 6.4,
          duration: 1.1,
          ease: "none",
        })
        .to(
          ".o-copy",
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: "none",
          },
          "-=0.25"
        )
        .to(".o-copy", {
          opacity: 1,
          duration: 0.4,
          ease: "none",
        })
        .to(".o-copy", {
          opacity: 0,
          y: -28,
          duration: 0.35,
          ease: "none",
        })
        .to(
          oRef.current,
          {
            scale: 1,
            opacity: 0,
            duration: 0.45,
            ease: "none",
          },
          "-=0.15"
        )

        // ---------------- G ----------------
        .set(gRef.current, { opacity: 1, scale: 1, xPercent: 0, yPercent: 0 })
        .to(gRef.current, {
          scale: 6.4,
          duration: 1.1,
          ease: "none",
        })
        .to(
          ".g-copy",
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: "none",
          },
          "-=0.25"
        )
        .to(".g-copy", {
          opacity: 1,
          duration: 0.4,
          ease: "none",
        })
        .to(".g-copy", {
          opacity: 0,
          y: -28,
          duration: 0.35,
          ease: "none",
        })
        .to(
          gRef.current,
          {
            scale: 1,
            opacity: 0,
            duration: 0.45,
            ease: "none",
          },
          "-=0.15"
        )

        // ---------------- Hide hero completely ----------------
        .to(heroWrapRef.current, {
          opacity: 0,
          scale: 0.92,
          duration: 0.6,
          ease: "none",
          onComplete: () => {
            heroWrapRef.current.style.pointerEvents = "none";
          },
        })

        // ---------------- Reveal What is QOG ----------------
        .to(
          aboutRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "none",
            onStart: () => {
              aboutRef.current.style.pointerEvents = "auto";
            },
          },
          "-=0.05"
        )
        .to(
          logoRef.current,
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.7,
            ease: "none",
          },
          "-=0.55"
        )
        .to(
          ".about-card",
          {
            opacity: 1,
            y: 0,
            stagger: 0.1,
            duration: 0.45,
            ease: "none",
          },
          "-=0.3"
        );

      ScrollTrigger.refresh();
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef} style={styles.page}>
      <style>{`
        * { box-sizing: border-box; }
        html, body { margin: 0; padding: 0; background: #f7fbff; }
        body { font-family: Inter, DM Sans, Arial, sans-serif; }

        .glass-orb {
          position: absolute;
          border-radius: 999px;
          filter: blur(24px);
          pointer-events: none;
          opacity: 0.5;
          background: radial-gradient(circle at 30% 30%, rgba(74,163,255,0.52), rgba(74,163,255,0.07) 58%, transparent 76%);
        }

        .letter {
          display: inline-block;
          position: relative;
          font-weight: 700;
          letter-spacing: -0.08em;
          line-height: 0.85;
          background: linear-gradient(180deg, #79c2ff 0%, #3d90fb 45%, #216be9 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          text-shadow: 0 8px 30px rgba(33, 124, 255, 0.14);
          will-change: transform, opacity;
        }

        .copy-block {
          position: absolute;
          left: 50%;
          top: 50%;
          width: min(760px, 88vw);
          transform: translate(-50%, -50%);
          text-align: center;
          opacity: 0;
          will-change: transform, opacity;
          pointer-events: none;
          z-index: 20;
        }

        .copy-kicker {
          font-size: clamp(1rem, 1.35vw, 1.35rem);
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #4f86e8;
          margin-bottom: 22px;
          font-weight: 700;
        }

        .copy-title {
          font-size: clamp(3rem, 6vw, 6.2rem);
          line-height: 0.95;
          font-weight: 800;
          letter-spacing: -0.065em;
          color: #08162f;
          margin-bottom: 18px;
        }

        .copy-desc {
          font-size: clamp(1.15rem, 1.6vw, 1.6rem);
          line-height: 1.7;
          color: #5b6880;
          max-width: 840px;
          margin: 0 auto;
        }

        .glass-panel {
          background: rgba(255, 255, 255, 0.58);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          border: 1px solid rgba(103, 168, 255, 0.16);
          box-shadow:
            0 12px 60px rgba(51, 126, 232, 0.08),
            inset 0 1px 0 rgba(255,255,255,0.8);
        }
      `}</style>

      <div style={styles.scrollSpacer}>
        <section ref={storyRef} style={styles.storySection}>
          <div className="glass-orb" style={{ width: 420, height: 420, top: "8%", left: "12%" }} />
          <div className="glass-orb" style={{ width: 520, height: 520, bottom: "6%", right: "8%" }} />

          <div ref={heroWrapRef} style={styles.heroWrap}>
            <div ref={glowRef} style={styles.heroGlow} />

            <div ref={heroRef} style={styles.heroBlock}>
              <div style={styles.logoLine}>
                <span ref={qRef} className="letter" style={styles.letter}>Q</span>
                <span ref={oRef} className="letter" style={styles.letter}>O</span>
                <span ref={gRef} className="letter" style={styles.letter}>G</span>
              </div>

              <div ref={subtitleRef} style={styles.subtitleWrap}>
                <p style={styles.subTitle}>Your personal AI assistant for clearer thinking.</p>
                <p style={styles.subText}>
                  Scroll to explore how QOG turns questions into observation and guidance.
                </p>
              </div>
            </div>
          </div>

          <div className="copy-block q-copy">
            <div className="copy-kicker">Q — Question</div>
            <div className="copy-title">Better questions, not faster noise.</div>
            <div className="copy-desc">
              Q begins with intent. Assumptions are examined, direction is set,
              and the system starts from clarity instead of guesswork.
            </div>
          </div>

          <div className="copy-block o-copy">
            <div className="copy-kicker">O — Observation</div>
            <div className="copy-title">Patterns become visible.</div>
            <div className="copy-desc">
              QOG observes how AI is used across real workflows, capturing patterns
              over time rather than isolated moments.
            </div>
          </div>

          <div className="copy-block g-copy">
            <div className="copy-kicker">G — Guidance</div>
            <div className="copy-title">Insight that supports judgment.</div>
            <div className="copy-desc">
              Guidance in QOG is interpretive. It helps teams decide with context,
              confidence, and clearer judgment.
            </div>
          </div>

          <section ref={aboutRef} style={styles.aboutSection}>
            <div style={styles.aboutTopRow}>
              <div style={{ maxWidth: 620 }}>
                <div style={styles.aboutLabel}>Kaizen × QOG</div>
                <h2 style={styles.aboutTitle}>What is QOG</h2>
                <p style={styles.aboutLead}>
                  Designed to reflect how people think with AI.
                </p>
              </div>

              <div ref={logoRef} className="glass-panel" style={styles.logoCard}>
                <img
                  src="/qog-logo.png"
                  alt="QOG logo"
                  style={styles.logoImage}
                />
              </div>
            </div>

            <div style={styles.cardGrid}>
              <div className="about-card glass-panel" style={styles.infoCard}>
                <div style={styles.cardLine} />
                <p style={styles.cardText}>
                  QOG exists to improve the quality of human judgment in AI-assisted work.
                  The logo is designed from this principle.
                </p>
              </div>

              <div className="about-card glass-panel" style={styles.infoCard}>
                <div style={styles.cardLine} />
                <p style={styles.cardText}>
                  As AI accelerates output, the real risk is not error, but loss of clarity,
                  context, and intent. QOG makes thinking observable without enforcing it.
                </p>
              </div>

              <div className="about-card glass-panel" style={styles.infoCard}>
                <div style={styles.cardLine} />
                <p style={styles.cardText}>
                  The mark represents cognition under influence — how questions form,
                  how information is interpreted, and how decisions evolve over time.
                </p>
              </div>

              <div className="about-card glass-panel" style={styles.infoCard}>
                <div style={styles.cardLine} />
                <p style={styles.cardText}>
                  Its circular, segmented form reflects real decision-making:
                  adaptive, non-linear, and continuous.
                </p>
              </div>
            </div>

            <div style={styles.buttonRow}>
              <button onClick={onEnterHome} style={styles.enterButton}>
                Enter QOG
              </button>
            </div>
          </section>
        </section>
      </div>
    </div>
  );
}

const styles = {
  page: {
    background:
      "radial-gradient(circle at top left, rgba(128, 197, 255, 0.18), transparent 28%), linear-gradient(180deg, #ffffff 0%, #f7fbff 58%, #edf6ff 100%)",
  },
  scrollSpacer: {
    height: "6800px",
    position: "relative",
  },
  storySection: {
    position: "relative",
    height: "100vh",
    overflow: "hidden",
  },
  heroWrap: {
    position: "absolute",
    inset: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 5,
  },
  heroBlock: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    willChange: "transform, opacity",
  },
  heroGlow: {
    position: "absolute",
    width: "40vw",
    height: "40vw",
    maxWidth: 520,
    maxHeight: 520,
    borderRadius: "50%",
    background:
      "radial-gradient(circle, rgba(93,175,255,0.22) 0%, rgba(93,175,255,0.08) 38%, rgba(93,175,255,0.02) 62%, transparent 78%)",
    filter: "blur(14px)",
  },
  logoLine: {
    display: "flex",
    alignItems: "center",
    gap: "0.02em",
  },
  letter: {
    fontSize: "clamp(6rem, 18vw, 17rem)",
  },
  subtitleWrap: {
    textAlign: "center",
    marginTop: 24,
    padding: "0 20px",
  },
  subTitle: {
    fontSize: "clamp(1.2rem, 1.8vw, 1.7rem)",
    color: "#0f1d36",
    fontWeight: 650,
    letterSpacing: "-0.03em",
    margin: 0,
  },
  subText: {
    fontSize: "clamp(1rem, 1.15vw, 1.08rem)",
    color: "#6c7b91",
    marginTop: 10,
    marginBottom: 0,
  },
  aboutSection: {
    position: "absolute",
    inset: 0,
    padding: "7vh 6vw 8vh",
    zIndex: 10,
    pointerEvents: "none",
  },
  aboutTopRow: {
    display: "grid",
    gridTemplateColumns: "1.2fr 0.9fr",
    gap: 32,
    alignItems: "center",
    marginBottom: 36,
  },
  aboutLabel: {
    fontSize: 14,
    color: "#2f78eb",
    marginBottom: 16,
    fontWeight: 500,
  },
  aboutTitle: {
    fontSize: "clamp(2.6rem, 5.4vw, 5.4rem)",
    lineHeight: 0.95,
    letterSpacing: "-0.07em",
    color: "#0d1931",
    margin: "0 0 14px",
  },
  aboutLead: {
    fontSize: "clamp(1.12rem, 1.5vw, 1.45rem)",
    lineHeight: 1.45,
    color: "#55637b",
    margin: 0,
    maxWidth: 520,
  },
  logoCard: {
    minHeight: 280,
    borderRadius: 28,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: 28,
  },
  logoImage: {
    width: "100%",
    maxWidth: 420,
    height: "auto",
    objectFit: "contain",
  },
  cardGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: 18,
  },
  infoCard: {
    borderRadius: 22,
    padding: "24px 22px",
    minHeight: 220,
  },
  cardLine: {
    width: 68,
    height: 3,
    borderRadius: 999,
    background: "linear-gradient(90deg, #2d7cf4, #7fc7ff)",
    marginBottom: 22,
  },
  cardText: {
    fontSize: 18,
    lineHeight: 1.65,
    color: "#5f6f87",
    margin: 0,
  },
  buttonRow: {
    display: "flex",
    justifyContent: "center",
    marginTop: 34,
  },
  enterButton: {
    border: "none",
    borderRadius: 999,
    padding: "16px 28px",
    fontSize: 15,
    fontWeight: 700,
    color: "#ffffff",
    cursor: "pointer",
    background: "linear-gradient(135deg, #66b8ff 0%, #2b78f2 52%, #1c62e2 100%)",
    boxShadow: "0 14px 40px rgba(43, 120, 242, 0.28)",
  },
};