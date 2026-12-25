export interface MenuOption {
  id: string;
  label: string;
  module: string;
  path: string;
  description: string;
}

export interface MockClient {
  rut: string;
  razonSocial: string;
  segmento: string;
}
