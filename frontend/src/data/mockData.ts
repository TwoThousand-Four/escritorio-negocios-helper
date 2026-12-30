import type { MenuOption, MockClient } from "../types";

export const MOCK_CLIENTS: MockClient[] = [
  {
    rut: "21.535.925-5",
    razonSocial: "Comercial Los Andes SpA",
    direccion: "Av. Apoquindo 4501, Las Condes, Santiago",
    segmento: "Pyme",
    productos: [
      "Cuenta Corriente Empresa",
      "Tarjeta de Crédito Empresarial",
      "Línea de Crédito Comercial",
    ],
  },
  {
    rut: "77.987.654-3",
    razonSocial: "Servicios Técnicos Pacífico Ltda.",
    direccion: "Av. Libertador Bernardo O'Higgins 1449, Santiago",
    segmento: "Microempresa",
    productos: [
      "Cuenta Corriente",
      "Chequera Electrónica",
      "Tarjeta de Crédito",
    ],
  },
  {
    rut: "12.345.678-5",
    razonSocial: "Juan Pérez González (EIRL)",
    direccion: "Los Alerces 1234, Providencia, Santiago",
    segmento: "Emprendedor",
    productos: ["Cuenta RUT", "Cuenta de Ahorro", "Tarjeta de Débito"],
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
    id: "chequera-electronica",
    label: "Chequera Electrónica",
    module: "Chequera Electrónica",
    subOptions: [
      {
        id: "cheq-consulta",
        label: "Consulta y Cartolas",
        actionType: "consulta",
        description:
          "Revisión de saldos, movimientos y cartolas de la Chequera Electrónica.",
      },
      {
        id: "cheq-mantencion",
        label: "Mantención",
        actionType: "mantencion",
        description:
          "Gestión operativa, bloqueos y configuraciones de la Chequera Electrónica.",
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
    id: "emision-tarjetas",
    label: "Emisión de Tarjetas",
    module: "Tarjetas",
    subOptions: [
      {
        id: "emision-estado",
        label: "Estado de Emisión",
        actionType: "consulta",
        description:
          "Seguimiento de emisión, despacho y entrega de plásticos en sucursal o domicilio.",
      },
      {
        id: "emision-solicitud",
        label: "Nueva Emisión",
        actionType: "reemision",
        description: "Solicitud de emisión de tarjetas para el cliente.",
      },
    ],
  },
  {
    id: "linea-credito",
    label: "Línea de Crédito",
    module: "Créditos",
    subOptions: [
      {
        id: "lc-consulta",
        label: "Cupo y Deuda",
        actionType: "consulta",
        description:
          "Consulta de cupo aprobado, utilizado, disponible e intereses de la Línea de Crédito.",
      },
      {
        id: "lc-mantencion",
        label: "Mantención",
        actionType: "mantencion",
        description:
          "Gestión y actualización de parámetros de la Línea de Crédito.",
      },
    ],
  },
  {
    id: "ahorro-inversiones",
    label: "Ahorro e Inversiones",
    module: "Inversiones",
    subOptions: [
      {
        id: "ahorro-consulta",
        label: "Nuevo Ahorro",
        actionType: "consulta",
        description:
          "Revisión de saldos, giros, depósitos e intereses en cuentas de ahorro.",
      },
      {
        id: "inversiones-plataforma",
        label: "Plataforma de Inversiones",
        actionType: "consulta",
        description:
          "Consulta de cartera, fondos mutuos, depósitos a plazo e instrumentos.",
      },
    ],
  },
  {
    id: "operaciones-pagos",
    label: "Depósitos y Pagos",
    module: "Operaciones",
    subOptions: [
      {
        id: "dep-abonos",
        label: "Depósitos / Abonos",
        actionType: "consulta",
        description: "Detalle de depósitos recibidos y abonos en trámite.",
      },
      {
        id: "pago-cuentas",
        label: "Pago de Cuentas",
        actionType: "consulta",
        description:
          "Historial de pagos y convenios inscritos para el cliente.",
      },
    ],
  },
  {
    id: "creditos-simuladores",
    label: "Créditos y Simuladores",
    module: "Créditos",
    subOptions: [
      {
        id: "cred-mn",
        label: "Créditos M/N",
        actionType: "consulta",
        description:
          "Consulta de créditos en moneda nacional, cuotas y estado de pago.",
      },
      {
        id: "cred-hipotecario",
        label: "Hipotecario",
        actionType: "consulta",
        description:
          "Revisión de créditos hipotecarios, dividendos y coberturas asociadas.",
      },
      {
        id: "cred-universitario",
        label: "Crédito Universitario",
        actionType: "consulta",
        description:
          "Consulta de estado y antecedentes de Crédito Universitario.",
      },
      {
        id: "cred-simuladores",
        label: "Simuladores",
        actionType: "consulta",
        description:
          "Simulación referencial de créditos y alternativas de financiamiento.",
      },
    ],
  },
  {
    id: "servicios-canales",
    label: "Servicios y Canales",
    module: "Servicios",
    subOptions: [
      {
        id: "srv-24h",
        label: "Servicios 24 Horas",
        actionType: "consulta",
        description: "Estado de habilitación y consulta de banca 24 horas.",
      },
      {
        id: "srv-claves",
        label: "Claves de Transferencia",
        actionType: "mantencion",
        description:
          "Gestión y soporte de claves de transferencia del cliente.",
      },
      {
        id: "srv-mensajeria",
        label: "Editar Mensajería Multicanal",
        actionType: "mantencion",
        description:
          "Actualización de preferencias de alertas y notificaciones multicanal.",
      },
      {
        id: "srv-cajavecina",
        label: "CajaVecina",
        actionType: "consulta",
        description:
          "Consulta de información operativa vinculada a CajaVecina.",
      },
    ],
  },
  {
    id: "venta-comercial",
    label: "Venta y Gestión Comercial",
    module: "Comercial",
    subOptions: [
      {
        id: "vp-productos",
        label: "Venta Productos",
        actionType: "reemision",
        description:
          "Gestión y oferta de productos financieros disponibles para el cliente.",
      },
      {
        id: "vp-proactiva",
        label: "Venta Proactiva",
        actionType: "reemision",
        description: "Revisión de campañas y ofertas preaprobadas vigentes.",
      },
      {
        id: "vp-comercial",
        label: "Plataforma Comercial",
        actionType: "consulta",
        description: "Acceso consolidado a herramientas de gestión comercial.",
      },
    ],
  },
  {
    id: "gestion-casos",
    label: "Requerimientos y Reclamos",
    module: "Postventa",
    subOptions: [
      {
        id: "req-listado",
        label: "Requerimientos",
        actionType: "consulta",
        description: "Ingreso y seguimiento de requerimientos operativos.",
      },
      {
        id: "req-reclamos",
        label: "Gestión Reclamos y Sugerencias",
        actionType: "mantencion",
        description:
          "Registro, seguimiento y resolución de reclamos y sugerencias.",
      },
      {
        id: "req-rechazos",
        label: "Módulo Rechazos",
        actionType: "consulta",
        description: "Consulta de operaciones o solicitudes rechazadas.",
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
  {
    id: "tramites-emergencias",
    label: "Trámites y Emergencias",
    module: "Postventa",
    subOptions: [
      {
        id: "tram-certificados",
        label: "Certificados",
        actionType: "consulta",
        description: "Emisión y consulta de certificados asociados al cliente.",
      },
      {
        id: "tram-oficina",
        label: "Cambio de Oficina",
        actionType: "mantencion",
        description: "Solicitud de cambio de oficina o sucursal de atención.",
      },
      {
        id: "tram-emergencias",
        label: "Emergencias Bancarias",
        actionType: "mantencion",
        description:
          "Acceso rápido a bloqueos de urgencia y protocolos de seguridad.",
      },
    ],
  },
];
