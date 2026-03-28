export function SocialProof() {
  const orgs = [
    { name: "Y Combinator", weight: 700, spacing: "-0.01em" },
    { name: "a16z",         weight: 800, spacing: "0em"      },
    { name: "Sequoia",      weight: 600, spacing: "-0.02em"  },
    { name: "First Round",  weight: 600, spacing: "-0.01em"  },
    { name: "Techstars",    weight: 700, spacing: "0em"      },
  ];

  return (
    <div
      className="py-5"
      style={{
        borderTop: "1px solid rgba(255,255,255,0.06)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <div className="mx-auto flex max-w-7xl items-center gap-6 overflow-x-auto px-6">
        <p
          className="shrink-0 text-[13px] whitespace-nowrap"
          style={{ color: "#888888" }}
        >
          Trusted by founders backed by
        </p>
        <div className="flex items-center gap-8">
          {orgs.map((org) => (
            <span
              key={org.name}
              className="shrink-0 text-[14px] whitespace-nowrap transition-colors duration-150 hover:text-white/60"
              style={{
                color: "rgba(255,255,255,0.22)",
                fontWeight: org.weight,
                letterSpacing: org.spacing,
              }}
            >
              {org.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
