export type MenuActionType = "consulta" | "mantencion" | "reemision";

export interface MenuSubOption {
  id: string;
  label: string;
  actionType: MenuActionType;
  description: string;
}

export interface MenuOption {
  id: string;
  label: string;
  module: string;
  subOptions: MenuSubOption[];
}

export interface MockClient {
  rut: string;
  razonSocial: string;
  direccion: string;
  segmento: string;
  productos: string[];
}
