import {
  Building2,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  CreditCard,
  Eye,
  MapPin,
  PackageOpen,
  RefreshCw,
  ShieldCheck,
  UserRound,
  Wrench,
} from "lucide-react";
import { useMemo, useState } from "react";
import "./App.css";
import { Navbar } from "./components/layout/Navbar";
import { MOCK_CLIENTS, MOCK_MENU_OPTIONS } from "./data/mockData";
import type { MenuSubOption } from "./types";

const ALL_PRODUCTS = Array.from(
  new Set(MOCK_CLIENTS.flatMap((client) => client.productos))
);

export default function App() {
  const [activeRut, setActiveRut] = useState<string | null>(null);
  const [expandedMenuId, setExpandedMenuId] = useState<string>("tc-persona");
  const [selectedSubOption, setSelectedSubOption] =
    useState<MenuSubOption | null>(null);
  const [isClientSummaryOpen, setIsClientSummaryOpen] = useState(false);

  const activeClient = useMemo(
    () => MOCK_CLIENTS.find((c) => c.rut === activeRut) ?? null,
    [activeRut]
  );
  const selectedMenu = selectedSubOption
    ? MOCK_MENU_OPTIONS.find((menu) =>
        menu.subOptions.some((sub) => sub.id === selectedSubOption.id)
      )
    : null;

  const toggleMenu = (menuId: string) => {
    setExpandedMenuId((prev) => (prev === menuId ? "" : menuId));
  };

  const getSubOptionIcon = (actionType: MenuSubOption["actionType"]) => {
    if (actionType === "consulta") return <Eye size={15} />;
    if (actionType === "mantencion") return <Wrench size={15} />;
    return <RefreshCw size={15} />;
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#F4F6F9",
        fontFamily: "system-ui, -apple-system, sans-serif",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Navbar
        activeRut={activeRut}
        onSearchRut={(rut) => {
          setActiveRut(rut);
          setIsClientSummaryOpen(false);
        }}
        onClear={() => {
          setActiveRut(null);
          setIsClientSummaryOpen(false);
        }}
      />

      <div style={{ display: "flex", flex: 1 }}>
        <aside
          style={{
            width: "260px",
            backgroundColor: "#003DA5",
            color: "#FFFFFF",
            padding: "1.25rem 0.75rem",
            display: "flex",
            flexDirection: "column",
            gap: "0.4rem",
          }}
        >
          <div
            style={{
              fontSize: "0.7rem",
              textTransform: "uppercase",
              letterSpacing: "0.06em",
              color: "rgba(255,255,255,0.65)",
              padding: "0 0.75rem 0.4rem",
              fontWeight: 700,
            }}
          >
            Menú E.N.
          </div>

          {MOCK_MENU_OPTIONS.map((menu) => {
            const isExpanded = expandedMenuId === menu.id;
            return (
              <div
                key={menu.id}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.25rem",
                }}
              >
                <button
                  type="button"
                  onClick={() => toggleMenu(menu.id)}
                  style={{
                    width: "100%",
                    textAlign: "left",
                    backgroundColor: "rgba(255,255,255,0.12)",
                    color: "#FFFFFF",
                    border: "none",
                    borderRadius: "6px",
                    padding: "0.65rem 0.75rem",
                    cursor: "pointer",
                    fontSize: "0.8rem",
                    fontWeight: 700,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "0.5rem",
                  }}
                >
                  <span
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                    }}
                  >
                    {menu.id === "atencion-seguros" ? (
                      <ShieldCheck size={16} />
                    ) : (
                      <CreditCard size={16} />
                    )}
                    {menu.label}
                  </span>
                  {isExpanded ? (
                    <ChevronDown size={16} />
                  ) : (
                    <ChevronRight size={16} />
                  )}
                </button>

                {isExpanded && (
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "0.2rem",
                      paddingLeft: "0.75rem",
                      marginTop: "0.15rem",
                    }}
                  >
                    {menu.subOptions.map((sub) => {
                      const isActive = selectedSubOption?.id === sub.id;
                      return (
                        <button
                          key={sub.id}
                          type="button"
                          onClick={() => setSelectedSubOption(sub)}
                          style={{
                            textAlign: "left",
                            backgroundColor: isActive
                              ? "#FF6600"
                              : "transparent",
                            color: "#FFFFFF",
                            border: "none",
                            borderRadius: "6px",
                            padding: "0.5rem 0.75rem",
                            cursor: "pointer",
                            fontSize: "0.75rem",
                            fontWeight: isActive ? 700 : 500,
                            display: "flex",
                            alignItems: "center",
                            gap: "0.5rem",
                          }}
                        >
                          {getSubOptionIcon(sub.actionType)}
                          {sub.label}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </aside>

        <main style={{ flex: 1, padding: "1.5rem", maxWidth: "1050px" }}>
          <section className="client-card" aria-labelledby="client-card-title">
            <div className="client-card__header">
              <div>
                <div className="client-card__eyebrow">Cliente en sesión</div>
                <h1 id="client-card-title" className="client-card__title">
                  {activeClient
                    ? "Ficha del cliente"
                    : activeRut
                      ? "Cliente no encontrado"
                      : "Información del cliente"}
                </h1>
              </div>
              <button
                type="button"
                className="client-card__summary-button"
                onClick={() => setIsClientSummaryOpen((open) => !open)}
                disabled={!activeClient}
                aria-expanded={isClientSummaryOpen}
                aria-controls="client-products"
              >
                <PackageOpen size={16} />
                Resumen de cliente
                {isClientSummaryOpen ? (
                  <ChevronUp size={16} />
                ) : (
                  <ChevronDown size={16} />
                )}
              </button>
            </div>

            {activeClient ? (
              <div className="client-card__details">
                <div className="client-card__detail">
                  <UserRound size={17} aria-hidden="true" />
                  <div>
                    <span>Nombre</span>
                    <strong>{activeClient.razonSocial}</strong>
                  </div>
                </div>
                <div className="client-card__detail">
                  <Building2 size={17} aria-hidden="true" />
                  <div>
                    <span>RUT</span>
                    <strong>{activeClient.rut}</strong>
                  </div>
                </div>
                <div className="client-card__detail">
                  <MapPin size={17} aria-hidden="true" />
                  <div>
                    <span>Dirección</span>
                    <strong>{activeClient.direccion}</strong>
                  </div>
                </div>
              </div>
            ) : (
              <p className="client-card__empty">
                {activeRut
                  ? `No hay información disponible para el RUT ${activeRut}.`
                  : "Busca un cliente por RUT para ver su información personal y sus productos."}
              </p>
            )}

            <div
              id="client-products"
              className="client-card__products"
              aria-label="Productos del cliente"
              hidden={!isClientSummaryOpen || !activeClient}
            >
              <h2>Catálogo general de productos</h2>
              <p className="client-card__products-legend">
                Los productos contratados por este cliente aparecen destacados
                en naranjo.
              </p>
              <ul>
                {ALL_PRODUCTS.map((producto) => {
                  const isOwned = activeClient?.productos.includes(producto);
                  return (
                    <li
                      key={producto}
                      className={
                        isOwned
                          ? "client-card__product--owned"
                          : "client-card__product--not-owned"
                      }
                    >
                      {producto}
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "1rem",
              marginBottom: "1.25rem",
            }}
          >
            <div
              style={{
                backgroundColor: "#FFFFFF",
                borderRadius: "8px",
                padding: "1rem",
                borderTop: "3px solid #003DA5",
                boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
              }}
            >
              <div
                style={{
                  fontSize: "0.78rem",
                  color: "#64748B",
                  fontWeight: 600,
                }}
              >
                Módulo Activo
              </div>
              <div
                style={{
                  fontSize: "1.1rem",
                  fontWeight: 800,
                  color: "#003DA5",
                  marginTop: "0.25rem",
                }}
              >
                {selectedMenu?.label ?? "Sin módulo seleccionado"}
              </div>
            </div>

            <div
              style={{
                backgroundColor: "#FFFFFF",
                borderRadius: "8px",
                padding: "1rem",
                borderTop: "3px solid #FF6600",
                boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
              }}
            >
              <div
                style={{
                  fontSize: "0.78rem",
                  color: "#64748B",
                  fontWeight: 600,
                }}
              >
                Cliente en Sesión
              </div>
              <div
                style={{
                  fontSize: "0.95rem",
                  fontWeight: 700,
                  color: "#1E293B",
                  marginTop: "0.35rem",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.35rem",
                }}
              >
                <Building2 size={16} color="#FF6600" />
                {activeClient
                  ? activeClient.razonSocial
                  : activeRut || "Ninguno"}
              </div>
            </div>
          </div>

          <section
            style={{
              backgroundColor: "#FFFFFF",
              borderRadius: "10px",
              padding: "1.5rem",
              boxShadow: "0 1px 4px rgba(0,0,0,0.07)",
              border: "1px solid #E2E8F0",
              borderLeft: `4px solid ${
                selectedSubOption?.actionType === "mantencion"
                  ? "#E30613"
                  : selectedSubOption?.actionType === "reemision"
                    ? "#FF6600"
                    : "#003DA5"
              }`,
            }}
          >
            {selectedSubOption ? (
              <>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    color: "#003DA5",
                    marginBottom: "0.5rem",
                  }}
                >
                  {getSubOptionIcon(selectedSubOption.actionType)}
                  <h2 style={{ margin: 0, fontSize: "1.2rem" }}>
                    {selectedSubOption.label}
                  </h2>
                </div>

                <p
                  style={{ margin: 0, color: "#475569", fontSize: "0.95rem" }}
                >
                  {selectedSubOption.description}
                </p>
              </>
            ) : (
              <p style={{ margin: 0, color: "#475569", fontSize: "0.95rem" }}>
                Selecciona una opción del menú para comenzar.
              </p>
            )}
          </section>
        </main>
      </div>
    </div>
  );
}
