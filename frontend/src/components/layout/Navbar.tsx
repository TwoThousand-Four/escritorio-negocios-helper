import { Search, X } from "lucide-react";
import { useState } from "react";
import { formatRut } from "../../features/clients/formatRut";
import { BrandLogo } from "./BrandLogo";

interface NavbarProps {
  onSearchRut: (formattedRut: string) => void;
  activeRut: string | null;
  onClear: () => void;
}

export function Navbar({ onSearchRut, activeRut, onClear }: NavbarProps) {
  const [inputValue, setInputValue] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formatted = formatRut(inputValue);
    if (!formatted) return;
    setInputValue(formatted);
    onSearchRut(formatted);
  };

  const handleClear = () => {
    setInputValue("");
    onClear();
  };

  return (
    <header style={{ boxShadow: "0 2px 8px rgba(0, 61, 165, 0.14)" }}>
      <div style={{ display: "flex", height: "4px", width: "100%" }}>
        <div style={{ flex: 3, backgroundColor: "#003DA5" }} />
        <div style={{ flex: 1, backgroundColor: "#E30613" }} />
      </div>

      <div
        style={{
          backgroundColor: "#FF6600",
          color: "#FFFFFF",
          padding: "0.75rem 1.5rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1rem",
          flexWrap: "wrap",
        }}
      >
        <BrandLogo />

        <form
          onSubmit={handleSubmit}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            flex: 1,
            maxWidth: "430px",
          }}
        >
          <div style={{ position: "relative", flex: 1 }}>
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Buscar RUT cliente (ej: 761234567)"
              style={{
                width: "100%",
                padding: "0.5rem 2rem 0.5rem 0.85rem",
                borderRadius: "6px",
                border: "2px solid transparent",
                outline: "none",
                fontSize: "0.92rem",
                color: "#1E293B",
                backgroundColor: "#FFFFFF",
                boxSizing: "border-box",
              }}
            />
            {inputValue && (
              <button
                type="button"
                onClick={handleClear}
                aria-label="Limpiar RUT"
                style={{
                  position: "absolute",
                  right: "0.45rem",
                  top: "50%",
                  transform: "translateY(-50%)",
                  background: "transparent",
                  border: "none",
                  cursor: "pointer",
                  color: "#64748B",
                  display: "flex",
                }}
              >
                <X size={16} />
              </button>
            )}
          </div>

          <button
            type="submit"
            style={{
              backgroundColor: "#003DA5",
              color: "#FFFFFF",
              border: "none",
              borderRadius: "6px",
              padding: "0.5rem 1rem",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "0.4rem",
              fontWeight: 600,
              fontSize: "0.9rem",
            }}
          >
            <Search size={16} />
            Buscar cliente
          </button>
        </form>

        <div
          style={{
            fontSize: "0.82rem",
            backgroundColor: "rgba(0, 61, 165, 0.22)",
            padding: "0.35rem 0.75rem",
            borderRadius: "999px",
            fontWeight: 600,
            whiteSpace: "nowrap",
          }}
        >
          {activeRut ? `RUT: ${activeRut}` : "Sin cliente activo"}
        </div>
      </div>
    </header>
  );
}
