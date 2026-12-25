import {
  AlertTriangle,
  Building2,
  CheckCircle2,
  FolderTree,
  LayoutDashboard,
} from "lucide-react";
import { useMemo, useState } from "react";
import { Navbar } from "./components/layout/Navbar";
import { MOCK_CLIENTS, MOCK_MENU_OPTIONS } from "./data/mockData";
import type { MenuOption } from "./types";

export default function App() {
  const [activeRut, setActiveRut] = useState<string | null>(null);
  const [menuQuery, setMenuQuery] = useState("");
  const [selectedModule, setSelectedModule] = useState<string>("Todos");

  const activeClient = useMemo(
    () => MOCK_CLIENTS.find((c) => c.rut === activeRut) ?? null,
    [activeRut]
  );

  const modules = useMemo(() => {
    const unique = Array.from(new Set(MOCK_MENU_OPTIONS.map((o) => o.module)));
    return ["Todos", ...unique];
  }, []);

  const labelCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const opt of MOCK_MENU_OPTIONS) {
      counts[opt.label] = (counts[opt.label] || 0) + 1;
    }
    return counts;
  }, []);

  const filteredOptions = useMemo(() => {
    const q = menuQuery.trim().toLowerCase();
    return MOCK_MENU_OPTIONS.filter((opt) => {
      const matchesModule =
        selectedModule === "Todos" || opt.module === selectedModule;
      const matchesQuery =
        !q ||
        opt.label.toLowerCase().includes(q) ||
        opt.module.toLowerCase().includes(q) ||
        opt.path.toLowerCase().includes(q);
      return matchesModule && matchesQuery;
    });
  }, [menuQuery, selectedModule]);

  const isHomonym = (opt: MenuOption) => (labelCounts[opt.label] || 0) > 1;
  const homonymTotal = MOCK_MENU_OPTIONS.filter(isHomonym).length;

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
        onSearchRut={(rut) => setActiveRut(rut)}
        onClear={() => setActiveRut(null)}
      />

      <div style={{ display: "flex", flex: 1 }}>
        <aside
          style={{
            width: "230px",
            backgroundColor: "#003DA5",
            color: "#FFFFFF",
            padding: "1.25rem 0.75rem",
            display: "flex",
            flexDirection: "column",
            gap: "0.35rem",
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
            Módulos E.N.
          </div>

          {modules.map((mod) => {
            const active = selectedModule === mod;
            return (
              <button
                key={mod}
                type="button"
                onClick={() => setSelectedModule(mod)}
                style={{
                  textAlign: "left",
                  backgroundColor: active ? "#FF6600" : "transparent",
                  color: "#FFFFFF",
                  border: "none",
                  borderRadius: "6px",
                  padding: "0.55rem 0.75rem",
                  cursor: "pointer",
                  fontSize: "0.88rem",
                  fontWeight: active ? 700 : 500,
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                }}
              >
                <LayoutDashboard size={15} />
                {mod}
              </button>
            );
          })}
        </aside>

        <main style={{ flex: 1, padding: "1.5rem", maxWidth: "1050px" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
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
                Total Opciones de Menú
              </div>
              <div
                style={{
                  fontSize: "1.6rem",
                  fontWeight: 800,
                  color: "#003DA5",
                }}
              >
                {MOCK_MENU_OPTIONS.length}
              </div>
            </div>

            <div
              style={{
                backgroundColor: "#FFFFFF",
                borderRadius: "8px",
                padding: "1rem",
                borderTop: "3px solid #E30613",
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
                Alertas de Homónimos
              </div>
              <div
                style={{
                  fontSize: "1.6rem",
                  fontWeight: 800,
                  color: "#E30613",
                }}
              >
                {homonymTotal}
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
              padding: "1.25rem",
              boxShadow: "0 1px 4px rgba(0,0,0,0.07)",
              border: "1px solid #E2E8F0",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "1rem",
                flexWrap: "wrap",
                marginBottom: "1rem",
              }}
            >
              <h2
                style={{
                  margin: 0,
                  fontSize: "1.15rem",
                  color: "#003DA5",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                }}
              >
                <FolderTree size={20} color="#FF6600" />
                Mapa de Menús y Detección de Homónimos
              </h2>

              <input
                type="text"
                value={menuQuery}
                onChange={(e) => setMenuQuery(e.target.value)}
                placeholder="Filtrar por nombre o ruta..."
                style={{
                  padding: "0.45rem 0.8rem",
                  borderRadius: "6px",
                  border: "1px solid #CBD5E1",
                  minWidth: "240px",
                  outline: "none",
                }}
              />
            </div>

            <div style={{ display: "grid", gap: "0.75rem" }}>
              {filteredOptions.map((opt) => {
                const conflict = isHomonym(opt);
                return (
                  <div
                    key={opt.id}
                    style={{
                      border: `1px solid ${conflict ? "#FCA5A5" : "#E2E8F0"}`,
                      borderLeft: `4px solid ${conflict ? "#E30613" : "#003DA5"}`,
                      backgroundColor: conflict ? "#FEF2F2" : "#F8FAFC",
                      borderRadius: "6px",
                      padding: "0.85rem 1rem",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: "0.5rem",
                        flexWrap: "wrap",
                      }}
                    >
                      <div style={{ fontWeight: 700, color: "#0F172A" }}>
                        {opt.label}{" "}
                        <span
                          style={{
                            fontWeight: 500,
                            color: "#003DA5",
                            fontSize: "0.88rem",
                          }}
                        >
                          ({opt.module})
                        </span>
                      </div>

                      {conflict ? (
                        <span
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "0.3rem",
                            backgroundColor: "#E30613",
                            color: "#FFFFFF",
                            fontSize: "0.72rem",
                            fontWeight: 700,
                            padding: "0.2rem 0.55rem",
                            borderRadius: "999px",
                          }}
                        >
                          <AlertTriangle size={13} />
                          Homónimo ({labelCounts[opt.label]} coincidencias)
                        </span>
                      ) : (
                        <span
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "0.3rem",
                            backgroundColor: "#DBEAFE",
                            color: "#003DA5",
                            fontSize: "0.72rem",
                            fontWeight: 700,
                            padding: "0.2rem 0.55rem",
                            borderRadius: "999px",
                          }}
                        >
                          <CheckCircle2 size={13} />
                          Único
                        </span>
                      )}
                    </div>

                    <div
                      style={{
                        fontSize: "0.82rem",
                        color: "#475569",
                        marginTop: "0.3rem",
                      }}
                    >
                      Ruta: <code>{opt.path}</code>
                    </div>
                    <div
                      style={{
                        fontSize: "0.88rem",
                        color: "#334155",
                        marginTop: "0.25rem",
                      }}
                    >
                      {opt.description}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
