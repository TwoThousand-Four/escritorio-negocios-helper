import { formatRut } from "@/features/clients/formatRut";
import "@/styles/Navbar.css";
import { Search, X } from "lucide-react";
import { useState } from "react";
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
    <header className="en-navbar">
      <div className="en-navbar__accent">
        <div className="en-navbar__accent-blue" />
        <div className="en-navbar__accent-red" />
      </div>

      <div className="en-navbar__content">
        <BrandLogo />

        <form onSubmit={handleSubmit} className="en-navbar__form">
          <div className="en-navbar__input-wrap">
            <input
              type="text"
              className="en-navbar__input"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Buscar RUT (ej: 761234567)"
            />
            {inputValue && (
              <button
                type="button"
                className="en-navbar__clear-btn"
                onClick={handleClear}
                aria-label="Limpiar RUT"
              >
                <X size={16} />
              </button>
            )}
          </div>

          <button type="submit" className="en-navbar__submit-btn">
            <Search size={16} />
            Buscar cliente
          </button>
        </form>

        <div className="en-navbar__status">
          {activeRut ? `RUT: ${activeRut}` : "Sin cliente activo"}
        </div>
      </div>
    </header>
  );
}
