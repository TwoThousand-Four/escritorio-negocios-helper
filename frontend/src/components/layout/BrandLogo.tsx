export function BrandLogo() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "0.7rem" }}>
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Logo BancoEstado"
      >
        <rect width="36" height="36" rx="8" fill="#FFFFFF" />
        <path
          d="M8 25C10.5 18 15 13 24 11C21.5 17 17.5 22 8 25Z"
          fill="#FF6600"
        />
        <path
          d="M15 26C19 21 24 16 28 11C27 18.5 22.5 24 15 26Z"
          fill="#003DA5"
        />
        <circle cx="24.5" cy="9.5" r="2.2" fill="#E30613" />
      </svg>

      <div
        style={{ display: "flex", flexDirection: "column", lineHeight: 1.1 }}
      >
        <div
          style={{
            fontWeight: 800,
            fontSize: "1.1rem",
            letterSpacing: "-0.01em",
          }}
        >
          <span style={{ color: "#FFFFFF" }}>Banco</span>
          <span style={{ color: "#FFE4CC" }}>Estado</span>
        </div>
        <div
          style={{
            fontSize: "0.72rem",
            color: "rgba(255,255,255,0.92)",
            fontWeight: 500,
          }}
        >
          Escritorio de Negocios — Helper
        </div>
      </div>
    </div>
  );
}
