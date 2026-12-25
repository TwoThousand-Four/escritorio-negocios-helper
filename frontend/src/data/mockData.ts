import type { MenuOption, MockClient } from "../types";

export const MOCK_CLIENTS: MockClient[] = [
  {
    rut: "76.123.456-7",
    razonSocial: "Comercial Los Andes SpA",
    segmento: "Pyme",
  },
  {
    rut: "77.987.654-3",
    razonSocial: "Servicios Técnicos Pacífico Ltda.",
    segmento: "Microempresa",
  },
  {
    rut: "12.345.678-5",
    razonSocial: "Juan Pérez González (EIRL)",
    segmento: "Emprendedor",
  },
];

export const MOCK_MENU_OPTIONS: MenuOption[] = [
  {
    id: "opt-1",
    label: "Solicitudes",
    module: "Créditos",
    path: "Créditos > Evaluación > Solicitudes",
    description: "Revisión y seguimiento de solicitudes de crédito comercial.",
  },
  {
    id: "opt-2",
    label: "Solicitudes",
    module: "Productos",
    path: "Productos > Cuentas > Solicitudes",
    description: "Apertura y modificación de cuentas corrientes o vista.",
  },
  {
    id: "opt-3",
    label: "Solicitudes",
    module: "Atención Cliente",
    path: "Postventa > Requerimientos > Solicitudes",
    description: "Tickets internos, reclamos y requerimientos operativos.",
  },
  {
    id: "opt-4",
    label: "Documentos",
    module: "Carpeta Tributaria",
    path: "Clientes > Antecedentes > Documentos",
    description: "F29, balances y documentación legal de la empresa.",
  },
  {
    id: "opt-5",
    label: "Documentos",
    module: "Garantías",
    path: "Riesgo > Garantías > Documentos",
    description: "Pagarés, avales y escrituras asociadas a operaciones.",
  },
  {
    id: "opt-6",
    label: "Resumen Ejecutivo",
    module: "Dashboard",
    path: "Inicio > Resumen Ejecutivo",
    description: "Vista general del estado financiero del cliente.",
  },
];
