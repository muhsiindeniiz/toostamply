"use client";

const CARDS = [
  {
    badge: "New",
    title: "Wireless Headphones",
    description: "Premium noise-cancelling with 40h battery life and spatial audio support.",
    price: "$299",
    oldPrice: "$349",
    rating: 4.8,
    reviews: 234,
    gradientAngle: 135,
  },
  {
    badge: "Popular",
    title: "Mechanical Keyboard",
    description: "Hot-swappable switches with RGB backlight and aluminum frame.",
    price: "$189",
    oldPrice: null,
    rating: 4.6,
    reviews: 567,
    gradientAngle: 225,
  },
  {
    badge: "Sale",
    title: "Ultra-Wide Monitor",
    description: "34-inch curved display with 144Hz refresh and USB-C connectivity.",
    price: "$449",
    oldPrice: "$599",
    rating: 4.9,
    reviews: 189,
    gradientAngle: 180,
  },
  {
    badge: "Featured",
    title: "Smart Watch Pro",
    description: "Health tracking, GPS, and 7-day battery in a sleek titanium design.",
    price: "$399",
    oldPrice: null,
    rating: 4.7,
    reviews: 412,
    gradientAngle: 315,
  },
];

const FILTER_TABS = ["All", "New", "Popular", "Sale"];

const ellipsis: React.CSSProperties = {
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
};

function Stars({ rating }: { rating: number }) {
  const full = Math.floor(rating);
  const hasHalf = rating - full >= 0.5;
  return (
    <span style={{ fontSize: 8, color: "var(--preview-accent)", letterSpacing: 1, lineHeight: 1 }}>
      {"★".repeat(full)}
      {hasHalf ? "½" : ""}
      {"☆".repeat(5 - full - (hasHalf ? 1 : 0))}
    </span>
  );
}

export default function MockupCards() {
  return (
    <div
      style={{
        backgroundColor: "var(--preview-background)",
        color: "var(--preview-text)",
        fontFamily: "system-ui, -apple-system, sans-serif",
        fontSize: 11,
        height: "100%",
        minHeight: 350,
        padding: "14px 4%",
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        overflow: "hidden",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          marginBottom: 12,
          flexWrap: "wrap",
          gap: 6,
          minWidth: 0,
        }}
      >
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: "var(--preview-text)", ...ellipsis }}>
            Featured Products
          </div>
          <div style={{ fontSize: 9, color: "var(--preview-muted)", marginTop: 2 }}>
            Showing 4 of 128 items
          </div>
        </div>
        <div style={{ display: "flex", gap: 2, alignItems: "center", flexShrink: 0 }}>
          {FILTER_TABS.map((tab, i) => (
            <div
              key={tab}
              style={{
                padding: "3px 8px",
                borderRadius: 5,
                fontSize: 8,
                fontWeight: 600,
                backgroundColor: i === 0
                  ? "var(--preview-primary)"
                  : "transparent",
                color: i === 0
                  ? "var(--preview-surface)"
                  : "var(--preview-muted)",
                border: i === 0 ? "none" : "1px solid var(--preview-neutral)",
              }}
            >
              {tab}
            </div>
          ))}
        </div>
      </div>

      {/* Search Bar */}
      <div
        style={{
          display: "flex",
          gap: 6,
          marginBottom: 12,
          minWidth: 0,
        }}
      >
        <div
          style={{
            flex: 1,
            backgroundColor: "var(--preview-surface)",
            border: "1px solid var(--preview-neutral)",
            borderRadius: 6,
            padding: "5px 10px",
            fontSize: 9,
            color: "var(--preview-muted)",
            minWidth: 0,
            ...ellipsis,
          }}
        >
          🔍 Search products...
        </div>
        <div
          style={{
            backgroundColor: "var(--preview-surface)",
            border: "1px solid var(--preview-neutral)",
            borderRadius: 6,
            padding: "5px 8px",
            fontSize: 9,
            color: "var(--preview-muted)",
            flexShrink: 0,
            display: "flex",
            alignItems: "center",
            gap: 3,
          }}
        >
          Sort ▾
        </div>
      </div>

      {/* Card Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))",
          gap: 10,
          flex: 1,
          minWidth: 0,
        }}
      >
        {CARDS.map((card) => (
          <div
            key={card.title}
            style={{
              backgroundColor: "var(--preview-surface)",
              border: "1px solid var(--preview-neutral)",
              borderRadius: 10,
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              boxShadow: "0 2px 6px color-mix(in srgb, var(--preview-text) 5%, transparent)",
              minWidth: 0,
            }}
          >
            {/* Image Placeholder with gradient */}
            <div
              style={{
                height: 70,
                background: `linear-gradient(${card.gradientAngle}deg, color-mix(in srgb, var(--preview-primary) 25%, var(--preview-background)), color-mix(in srgb, var(--preview-accent) 20%, var(--preview-background)), color-mix(in srgb, var(--preview-secondary) 15%, var(--preview-background)))`,
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* Badge */}
              <div
                style={{
                  position: "absolute",
                  top: 6,
                  left: 6,
                  backgroundColor: card.badge === "Sale"
                    ? "var(--preview-secondary)"
                    : card.badge === "New"
                      ? "var(--preview-accent)"
                      : "var(--preview-primary)",
                  color: "var(--preview-surface)",
                  padding: "2px 7px",
                  borderRadius: 4,
                  fontSize: 7,
                  fontWeight: 700,
                  letterSpacing: 0.3,
                  textTransform: "uppercase",
                }}
              >
                {card.badge}
              </div>
              {/* Heart icon */}
              <div
                style={{
                  position: "absolute",
                  top: 6,
                  right: 6,
                  width: 18,
                  height: 18,
                  borderRadius: "50%",
                  backgroundColor: "color-mix(in srgb, var(--preview-surface) 80%, transparent)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 9,
                }}
              >
                ♡
              </div>
              {/* Product shape placeholder */}
              <div
                style={{
                  position: "absolute",
                  bottom: 8,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: 30,
                  height: 30,
                  borderRadius: 8,
                  backgroundColor: "color-mix(in srgb, var(--preview-surface) 40%, transparent)",
                  backdropFilter: "blur(4px)",
                }}
              />
            </div>

            {/* Content */}
            <div
              style={{
                padding: "8px 9px 9px",
                display: "flex",
                flexDirection: "column",
                flex: 1,
                minWidth: 0,
              }}
            >
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: "var(--preview-text)",
                  marginBottom: 2,
                  ...ellipsis,
                }}
              >
                {card.title}
              </div>

              {/* Rating */}
              <div style={{ display: "flex", alignItems: "center", gap: 4, marginBottom: 4 }}>
                <Stars rating={card.rating} />
                <span style={{ fontSize: 8, color: "var(--preview-muted)" }}>
                  ({card.reviews})
                </span>
              </div>

              <div
                style={{
                  fontSize: 8,
                  color: "var(--preview-muted)",
                  lineHeight: 1.4,
                  marginBottom: 8,
                  flex: 1,
                  display: "-webkit-box",
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: "vertical" as const,
                  overflow: "hidden",
                }}
              >
                {card.description}
              </div>

              {/* Price + Button */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  minWidth: 0,
                }}
              >
                <div style={{ display: "flex", alignItems: "baseline", gap: 4, minWidth: 0 }}>
                  <span
                    style={{
                      fontSize: 13,
                      fontWeight: 800,
                      color: "var(--preview-text)",
                      ...ellipsis,
                    }}
                  >
                    {card.price}
                  </span>
                  {card.oldPrice && (
                    <span
                      style={{
                        fontSize: 9,
                        color: "var(--preview-muted)",
                        textDecoration: "line-through",
                      }}
                    >
                      {card.oldPrice}
                    </span>
                  )}
                </div>
                <div
                  style={{
                    backgroundColor: "var(--preview-primary)",
                    color: "var(--preview-surface)",
                    padding: "4px 8px",
                    borderRadius: 5,
                    fontSize: 8,
                    fontWeight: 600,
                    flexShrink: 0,
                    boxShadow: "0 1px 3px color-mix(in srgb, var(--preview-primary) 25%, transparent)",
                  }}
                >
                  Add to Cart
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
