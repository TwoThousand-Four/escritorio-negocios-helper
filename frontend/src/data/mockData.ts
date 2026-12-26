import type { MenuOption, MockClient } from "../types";

export const MOCK_CLIENTS: MockClient[] = [
  {
    rut: "21.535.925-5",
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
    id: "tc-persona",
    label: "Tarjetas de Crédito (persona)",
    module: "Tarjetas de Crédito",
    subOptions: [
      {
        id: "tc-ver",
        label: "Ver Tarjetas",
        actionType: "consulta",
        description:
          "Consulta de estados de cuenta nacional e internacional, saldo, cupo disponible, cupo de avance, bloqueos y días de mora.",
      },
      {
        id: "tc-mantencion",
        label: "Mantención",
        actionType: "mantencion",
        description:
          "Gestión y mantención operativa de la tarjeta, incluyendo bloqueo temporal o definitivo.",
      },
      {
        id: "tc-reemision",
        label: "Reemisión",
        actionType: "reemision",
        description:
          "Solicitud de reemisión o reemplazo del plástico por extravío, robo o deterioro.",
      },
    ],
  },
  {
    id: "cuenta-corriente",
    label: "Cuenta Corriente",
    module: "Cuenta Corriente",
    subOptions: [
      {
        id: "cc-ver-tarjetas",
        label: "Ver Tarjetas",
        actionType: "consulta",
        description:
          "Consulta de las tarjetas asociadas a la Cuenta Corriente.",
      },
      {
        id: "cc-cartolas",
        label: "Cartolas",
        actionType: "consulta",
        description: "Consulta de cartolas de la Cuenta Corriente.",
      },
      {
        id: "cc-mantencion",
        label: "Mantención",
        actionType: "mantencion",
        description: "Gestión de mantención de la Cuenta Corriente.",
      },
      {
        id: "cc-reemision",
        label: "Reemisión",
        actionType: "reemision",
        description:
          "Solicitud de reemisión de tarjetas de la Cuenta Corriente.",
      },
    ],
  },
  {
    id: "cuenta-rut",
    label: "Cuenta RUT",
    module: "Cuenta RUT",
    subOptions: [
      {
        id: "rut-ver-tarjetas",
        label: "Ver Tarjetas",
        actionType: "consulta",
        description: "Consulta de las tarjetas asociadas a la Cuenta RUT.",
      },
      {
        id: "rut-cartolas",
        label: "Cartolas",
        actionType: "consulta",
        description: "Consulta de cartolas de la Cuenta RUT.",
      },
      {
        id: "rut-mantencion",
        label: "Mantención",
        actionType: "mantencion",
        description: "Gestión de mantención de la Cuenta RUT.",
      },
      {
        id: "rut-reemision",
        label: "Reemisión",
        actionType: "reemision",
        description: "Solicitud de reemisión de tarjetas de la Cuenta RUT.",
      },
    ],
  },
  {
    id: "atencion-seguros",
    label: "Atención Seguros",
    module: "Atención Seguros",
    subOptions: [
      {
        id: "seguros-denuncio-siniestro",
        label: "Denuncio Siniestro",
        actionType: "consulta",
        description: "Gestión del denuncio de un siniestro de seguros.",
      },
      {
        id: "seguros-consultar-estado-siniestro",
        label: "Consultar Estado Siniestro",
        actionType: "consulta",
        description: "Consulta del estado de un siniestro de seguros.",
      },
    ],
  },
];
