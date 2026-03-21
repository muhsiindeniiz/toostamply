"use client";

const FEATURES = [
  {
    title: "Lightning Fast",
    description: "Built for speed with optimized performance at every layer.",
    icon: "⚡",
  },
  {
    title: "Secure by Default",
    description: "Enterprise-grade security with end-to-end encryption.",
    icon: "🔒",
  },
  {
    title: "Scale Infinitely",
    description: "From prototype to production, scale without headaches.",
    icon: "📈",
  },
];

const NAV_LINKS = ["Features", "Pricing", "Docs"];
const FOOTER_LINKS = ["About", "Blog", "Docs", "Pricing", "Contact"];

const ellipsis: React.CSSProperties = {
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
};

export default function MockupLanding() {
  return (
    <div
      style={{
        backgroundColor: "var(--preview-background)",
        color: "var(--preview-text)",
        fontFamily: "system-ui, -apple-system, sans-serif",
        fontSize: 11,
        height: "100%",
        minHeight: 400,
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        overflow: "hidden",
      }}
    >
      {/* Nav */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "8px 5%",
          borderBottom: "1px solid var(--preview-neutral)",
          backgroundColor: "var(--preview-surface)",
          flexShrink: 0,
          minWidth: 0,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 6, minWidth: 0 }}>
          <div
            style={{
              width: 18,
              height: 18,
              borderRadius: "50%",
              backgroundColor: "var(--preview-primary)",
              flexShrink: 0,
            }}
          />
          <span
            style={{
              fontWeight: 700,
              fontSize: 12,
              color: "var(--preview-primary)",
              ...ellipsis,
            }}
          >
            Acme
          </span>
        </div>
        <div style={{ display: "flex", gap: 12, alignItems: "center", minWidth: 0 }}>
          {NAV_LINKS.map((link) => (
            <span key={link} style={{ color: "var(--preview-muted)", fontSize: 10, ...ellipsis }}>
              {link}
            </span>
          ))}
          <div
            style={{
              backgroundColor: "var(--preview-primary)",
              color: "var(--preview-surface)",
              padding: "4px 10px",
              borderRadius: 6,
              fontSize: 9,
              fontWeight: 600,
              flexShrink: 0,
            }}
          >
            Sign Up
          </div>
        </div>
      </div>

      {/* Accent line */}
      <div
        style={{
          height: 2,
          background: `linear-gradient(90deg, var(--preview-primary), var(--preview-accent), var(--preview-secondary))`,
          flexShrink: 0,
        }}
      />

      {/* Hero */}
      <div
        style={{
          textAlign: "center",
          padding: "28px 8% 24px",
          flexShrink: 0,
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Subtle gradient orb behind hero */}
        <div
          style={{
            position: "absolute",
            top: -30,
            left: "50%",
            transform: "translateX(-50%)",
            width: 200,
            height: 120,
            borderRadius: "50%",
            background: "radial-gradient(ellipse, color-mix(in srgb, var(--preview-primary) 8%, transparent), transparent 70%)",
            pointerEvents: "none",
          }}
        />

        {/* Badge */}
        <div
          style={{
            display: "inline-block",
            backgroundColor: "color-mix(in srgb, var(--preview-accent) 12%, transparent)",
            color: "var(--preview-accent)",
            padding: "3px 10px",
            borderRadius: 10,
            fontSize: 8,
            fontWeight: 600,
            marginBottom: 10,
            border: "1px solid color-mix(in srgb, var(--preview-accent) 20%, transparent)",
            letterSpacing: 0.3,
          }}
        >
          ✦ Now in Beta
        </div>

        {/* Headline */}
        <div
          style={{
            fontSize: 22,
            fontWeight: 800,
            color: "var(--preview-text)",
            lineHeight: 1.15,
            marginBottom: 8,
            letterSpacing: -0.5,
          }}
        >
          Build Something
          <br />
          <span style={{ color: "var(--preview-primary)" }}>Amazing</span>
        </div>

        {/* Subtitle */}
        <div
          style={{
            fontSize: 11,
            color: "var(--preview-muted)",
            marginBottom: 16,
            maxWidth: 320,
            marginLeft: "auto",
            marginRight: "auto",
            lineHeight: 1.5,
          }}
        >
          The fastest way to ship your next project with beautiful design and powerful features out of the box.
        </div>

        {/* CTA Buttons */}
        <div
          style={{
            display: "flex",
            gap: 8,
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <div
            style={{
              backgroundColor: "var(--preview-primary)",
              color: "var(--preview-surface)",
              padding: "7px 18px",
              borderRadius: 7,
              fontSize: 10,
              fontWeight: 600,
              boxShadow: "0 2px 8px color-mix(in srgb, var(--preview-primary) 30%, transparent)",
              ...ellipsis,
            }}
          >
            Get Started Free →
          </div>
          <div
            style={{
              backgroundColor: "var(--preview-surface)",
              color: "var(--preview-text)",
              padding: "7px 18px",
              borderRadius: 7,
              fontSize: 10,
              fontWeight: 600,
              border: "1px solid var(--preview-neutral)",
              ...ellipsis,
            }}
          >
            View Demo
          </div>
        </div>

        {/* Social proof */}
        <div style={{ marginTop: 14, display: "flex", justifyContent: "center", alignItems: "center", gap: 6 }}>
          {/* Avatar stack */}
          <div style={{ display: "flex" }}>
            {[0.9, 0.7, 0.5, 0.8].map((opacity, i) => (
              <div
                key={i}
                style={{
                  width: 16,
                  height: 16,
                  borderRadius: "50%",
                  background: `linear-gradient(135deg, color-mix(in srgb, var(--preview-primary) ${opacity * 100}%, var(--preview-accent)), var(--preview-secondary))`,
                  border: "1.5px solid var(--preview-surface)",
                  marginLeft: i > 0 ? -5 : 0,
                }}
              />
            ))}
          </div>
          <span style={{ fontSize: 8, color: "var(--preview-muted)" }}>
            Trusted by 2,000+ teams
          </span>
        </div>
      </div>

      {/* Features */}
      <div
        style={{
          backgroundColor: "var(--preview-surface)",
          padding: "18px 5%",
          flex: 1,
          minWidth: 0,
        }}
      >
        <div
          style={{
            textAlign: "center",
            fontSize: 9,
            fontWeight: 600,
            color: "var(--preview-primary)",
            textTransform: "uppercase",
            letterSpacing: 0.8,
            marginBottom: 4,
          }}
        >
          Features
        </div>
        <div
          style={{
            textAlign: "center",
            fontSize: 14,
            fontWeight: 700,
            color: "var(--preview-text)",
            marginBottom: 14,
          }}
        >
          Everything you need
        </div>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", minWidth: 0 }}>
          {FEATURES.map((feature) => (
            <div
              key={feature.title}
              style={{
                flex: "1 1 140px",
                minWidth: 0,
                backgroundColor: "var(--preview-background)",
                borderRadius: 8,
                padding: "12px 10px",
                border: "1px solid var(--preview-neutral)",
                boxShadow: "0 1px 3px color-mix(in srgb, var(--preview-text) 4%, transparent)",
              }}
            >
              <div
                style={{
                  width: 26,
                  height: 26,
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, color-mix(in srgb, var(--preview-primary) 15%, transparent), color-mix(in srgb, var(--preview-accent) 10%, transparent))",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 8,
                  fontSize: 12,
                }}
              >
                {feature.icon}
              </div>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: "var(--preview-text)",
                  marginBottom: 3,
                  ...ellipsis,
                }}
              >
                {feature.title}
              </div>
              <div
                style={{
                  fontSize: 9,
                  color: "var(--preview-muted)",
                  lineHeight: 1.4,
                  display: "-webkit-box",
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: "vertical" as const,
                  overflow: "hidden",
                }}
              >
                {feature.description}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div
        style={{
          backgroundColor: "var(--preview-text)",
          padding: "12px 5%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexShrink: 0,
          flexWrap: "wrap",
          gap: 6,
          minWidth: 0,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 6, minWidth: 0 }}>
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              backgroundColor: "var(--preview-primary)",
              flexShrink: 0,
            }}
          />
          <span
            style={{
              color: "var(--preview-background)",
              fontWeight: 700,
              fontSize: 10,
              ...ellipsis,
            }}
          >
            Acme
          </span>
        </div>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", minWidth: 0 }}>
          {FOOTER_LINKS.map((link) => (
            <span
              key={link}
              style={{
                color: "var(--preview-muted)",
                fontSize: 8,
              }}
            >
              {link}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
