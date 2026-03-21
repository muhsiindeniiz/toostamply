"use client";

const SIDEBAR_ITEMS = [
  { label: "Overview", icon: "◉", active: true },
  { label: "Projects", icon: "◫", active: false },
  { label: "Team", icon: "◎", active: false },
  { label: "Reports", icon: "▤", active: false },
  { label: "Settings", icon: "⚙", active: false },
];

const STATS = [
  { value: "2,847", label: "Active Users", trend: "+12.5%", up: true },
  { value: "98.2%", label: "Uptime", trend: "+0.3%", up: true },
  { value: "$45.2k", label: "Revenue", trend: "-2.1%", up: false },
];

const BAR_DATA = [
  { value: 0.4, label: "Mon" },
  { value: 0.6, label: "Tue" },
  { value: 0.8, label: "Wed" },
  { value: 1.0, label: "Thu" },
  { value: 0.7, label: "Fri" },
  { value: 0.5, label: "Sat" },
  { value: 0.9, label: "Sun" },
];

const TABLE_ROWS = [
  { name: "Project Alpha", status: "Active", amount: "$12,400", statusType: "success" as const },
  { name: "Beta Campaign", status: "Pending", amount: "$8,200", statusType: "warning" as const },
  { name: "Gamma Release", status: "Active", amount: "$24,800", statusType: "success" as const },
  { name: "Delta Launch", status: "Draft", amount: "$3,100", statusType: "neutral" as const },
];

const ellipsis: React.CSSProperties = {
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
};

export default function MockupDashboard() {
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
      {/* Top Nav */}
      <div
        style={{
          backgroundColor: "var(--preview-surface)",
          borderBottom: "1px solid var(--preview-neutral)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "6px 4%",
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
              color: "var(--preview-primary)",
              fontWeight: 700,
              fontSize: 12,
              ...ellipsis,
            }}
          >
            Acme
          </span>
        </div>

        <div style={{ display: "flex", gap: 12, alignItems: "center", minWidth: 0 }}>
          <span style={{ color: "var(--preview-text)", fontWeight: 600, fontSize: 10, ...ellipsis }}>
            Dashboard
          </span>
          <span style={{ color: "var(--preview-muted)", fontSize: 10, ...ellipsis }}>
            Analytics
          </span>
          <span style={{ color: "var(--preview-muted)", fontSize: 10, ...ellipsis }}>
            Settings
          </span>
        </div>

        <div style={{ display: "flex", gap: 6, alignItems: "center", flexShrink: 0 }}>
          <div
            style={{
              backgroundColor: "var(--preview-primary)",
              color: "var(--preview-surface)",
              padding: "3px 8px",
              borderRadius: 5,
              fontSize: 9,
              fontWeight: 600,
              ...ellipsis,
            }}
          >
            Upgrade
          </div>
          <div
            style={{
              width: 22,
              height: 22,
              borderRadius: "50%",
              background: `linear-gradient(135deg, var(--preview-accent), var(--preview-primary))`,
              flexShrink: 0,
            }}
          />
        </div>
      </div>

      {/* Body */}
      <div style={{ display: "flex", flex: 1, overflow: "hidden", minWidth: 0 }}>
        {/* Sidebar - hidden below ~500px via percentage approach */}
        <div
          style={{
            backgroundColor: "var(--preview-surface)",
            width: "22%",
            maxWidth: 180,
            minWidth: 0,
            borderRight: "1px solid var(--preview-neutral)",
            padding: "10px 0",
            flexShrink: 0,
            overflow: "hidden",
          }}
        >
          {SIDEBAR_ITEMS.map((item) => (
            <div
              key={item.label}
              style={{
                padding: "6px 12px",
                fontSize: 10,
                display: "flex",
                alignItems: "center",
                gap: 6,
                color: item.active
                  ? "var(--preview-primary)"
                  : "var(--preview-muted)",
                backgroundColor: item.active
                  ? "color-mix(in srgb, var(--preview-primary) 8%, transparent)"
                  : "transparent",
                borderLeft: item.active
                  ? "2px solid var(--preview-primary)"
                  : "2px solid transparent",
                fontWeight: item.active ? 600 : 400,
                minWidth: 0,
              }}
            >
              <span style={{ flexShrink: 0, fontSize: 10, lineHeight: 1 }}>{item.icon}</span>
              <span style={ellipsis}>{item.label}</span>
            </div>
          ))}
        </div>

        {/* Main Content */}
        <div
          style={{
            flex: 1,
            padding: "12px 4%",
            overflow: "auto",
            display: "flex",
            flexDirection: "column",
            gap: 10,
            minWidth: 0,
          }}
        >
          {/* Page Header */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", minWidth: 0 }}>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: "var(--preview-text)", ...ellipsis }}>
                Overview
              </div>
              <div style={{ fontSize: 9, color: "var(--preview-muted)", marginTop: 1 }}>
                Last 7 days
              </div>
            </div>
            <div
              style={{
                backgroundColor: "var(--preview-primary)",
                color: "var(--preview-surface)",
                padding: "4px 10px",
                borderRadius: 5,
                fontSize: 9,
                fontWeight: 600,
                flexShrink: 0,
              }}
            >
              Export
            </div>
          </div>

          {/* Stats Row */}
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", minWidth: 0 }}>
            {STATS.map((stat) => (
              <div
                key={stat.label}
                style={{
                  flex: "1 1 100px",
                  minWidth: 80,
                  backgroundColor: "var(--preview-surface)",
                  border: "1px solid var(--preview-neutral)",
                  borderRadius: 8,
                  padding: "10px 12px",
                  boxShadow: "0 1px 3px color-mix(in srgb, var(--preview-text) 5%, transparent)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: 2,
                  }}
                >
                  <span style={{ fontSize: 9, color: "var(--preview-muted)", ...ellipsis }}>
                    {stat.label}
                  </span>
                  <span
                    style={{
                      fontSize: 8,
                      fontWeight: 600,
                      color: stat.up ? "var(--preview-accent)" : "var(--preview-secondary)",
                      flexShrink: 0,
                    }}
                  >
                    {stat.up ? "↑" : "↓"} {stat.trend}
                  </span>
                </div>
                <div
                  style={{
                    fontSize: 18,
                    fontWeight: 700,
                    color: "var(--preview-text)",
                    lineHeight: 1.2,
                    ...ellipsis,
                  }}
                >
                  {stat.value}
                </div>
              </div>
            ))}
          </div>

          {/* Chart Area */}
          <div
            style={{
              backgroundColor: "var(--preview-surface)",
              border: "1px solid var(--preview-neutral)",
              borderRadius: 8,
              padding: "10px 12px",
              boxShadow: "0 1px 3px color-mix(in srgb, var(--preview-text) 5%, transparent)",
              minWidth: 0,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 8,
                minWidth: 0,
              }}
            >
              <span style={{ fontSize: 11, fontWeight: 600, color: "var(--preview-text)", ...ellipsis }}>
                Weekly Activity
              </span>
              <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
                <span
                  style={{
                    fontSize: 8,
                    color: "var(--preview-muted)",
                    border: "1px solid var(--preview-neutral)",
                    borderRadius: 4,
                    padding: "2px 6px",
                  }}
                >
                  7 days
                </span>
              </div>
            </div>

            {/* Y axis + bars */}
            <div style={{ display: "flex", gap: 4, minWidth: 0 }}>
              {/* Y axis labels */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  height: 70,
                  flexShrink: 0,
                  paddingBottom: 2,
                }}
              >
                {["1k", "750", "500", "250", "0"].map((v) => (
                  <span key={v} style={{ fontSize: 7, color: "var(--preview-muted)", lineHeight: 1, textAlign: "right", width: 18 }}>
                    {v}
                  </span>
                ))}
              </div>
              {/* Bars */}
              <div
                style={{
                  flex: 1,
                  display: "flex",
                  alignItems: "flex-end",
                  gap: "4%",
                  height: 70,
                  borderBottom: "1px solid var(--preview-neutral)",
                  minWidth: 0,
                }}
              >
                {BAR_DATA.map((bar) => (
                  <div key={bar.label} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", height: "100%", justifyContent: "flex-end", minWidth: 0 }}>
                    <div
                      style={{
                        width: "70%",
                        maxWidth: 28,
                        height: `${bar.value * 100}%`,
                        background: `linear-gradient(180deg, var(--preview-primary), color-mix(in srgb, var(--preview-primary) 60%, var(--preview-accent)))`,
                        borderRadius: "3px 3px 0 0",
                        opacity: 0.7 + bar.value * 0.3,
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
            {/* X axis labels */}
            <div style={{ display: "flex", marginLeft: 22, gap: "4%", marginTop: 3, minWidth: 0 }}>
              {BAR_DATA.map((bar) => (
                <div
                  key={bar.label}
                  style={{
                    flex: 1,
                    textAlign: "center",
                    fontSize: 8,
                    color: "var(--preview-muted)",
                    minWidth: 0,
                    ...ellipsis,
                  }}
                >
                  {bar.label}
                </div>
              ))}
            </div>
          </div>

          {/* Table */}
          <div
            style={{
              backgroundColor: "var(--preview-surface)",
              border: "1px solid var(--preview-neutral)",
              borderRadius: 8,
              overflow: "hidden",
              boxShadow: "0 1px 3px color-mix(in srgb, var(--preview-text) 5%, transparent)",
              minWidth: 0,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "8px 12px",
                borderBottom: "1px solid var(--preview-neutral)",
              }}
            >
              <span style={{ fontSize: 11, fontWeight: 600, color: "var(--preview-text)" }}>
                Recent Projects
              </span>
              <span style={{ fontSize: 8, color: "var(--preview-primary)", fontWeight: 500 }}>
                View all
              </span>
            </div>
            {/* Header */}
            <div
              style={{
                display: "flex",
                padding: "6px 12px",
                backgroundColor: "color-mix(in srgb, var(--preview-neutral) 30%, transparent)",
                fontSize: 9,
                fontWeight: 600,
                color: "var(--preview-muted)",
                textTransform: "uppercase",
                letterSpacing: 0.3,
                minWidth: 0,
              }}
            >
              <div style={{ flex: 2, minWidth: 0, ...ellipsis }}>Name</div>
              <div style={{ flex: 1, minWidth: 0, ...ellipsis }}>Status</div>
              <div style={{ flex: 1, textAlign: "right", minWidth: 0, ...ellipsis }}>Amount</div>
            </div>
            {/* Rows */}
            {TABLE_ROWS.map((row, i) => (
              <div
                key={row.name}
                style={{
                  display: "flex",
                  padding: "6px 12px",
                  fontSize: 10,
                  alignItems: "center",
                  borderBottom: i < TABLE_ROWS.length - 1 ? "1px solid var(--preview-neutral)" : "none",
                  minWidth: 0,
                }}
              >
                <div style={{ flex: 2, color: "var(--preview-text)", fontWeight: 500, minWidth: 0, ...ellipsis }}>
                  {row.name}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 3,
                      fontSize: 8,
                      fontWeight: 600,
                      padding: "2px 6px",
                      borderRadius: 10,
                      backgroundColor:
                        row.statusType === "success"
                          ? "color-mix(in srgb, var(--preview-accent) 15%, transparent)"
                          : row.statusType === "warning"
                            ? "color-mix(in srgb, var(--preview-secondary) 15%, transparent)"
                            : "color-mix(in srgb, var(--preview-muted) 15%, transparent)",
                      color:
                        row.statusType === "success"
                          ? "var(--preview-accent)"
                          : row.statusType === "warning"
                            ? "var(--preview-secondary)"
                            : "var(--preview-muted)",
                    }}
                  >
                    <span
                      style={{
                        width: 4,
                        height: 4,
                        borderRadius: "50%",
                        backgroundColor: "currentColor",
                        flexShrink: 0,
                      }}
                    />
                    {row.status}
                  </span>
                </div>
                <div
                  style={{
                    flex: 1,
                    textAlign: "right",
                    fontWeight: 600,
                    color: "var(--preview-text)",
                    fontSize: 10,
                    minWidth: 0,
                    ...ellipsis,
                  }}
                >
                  {row.amount}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
