import logoBancoEstado from "@/assets/bancoestado-logo.webp"; // cambia a .png si corresponde

interface BrandLogoProps {
  height?: number;
}

export function BrandLogo({ height = 30 }: BrandLogoProps) {
  return (
    <div className="en-brand">
      <img
        src={logoBancoEstado}
        alt="BancoEstado"
        className="en-brand__img"
        style={{ height }}
      />
      <div className="en-brand__text">
        <span className="en-brand__title">BancoEstado </span>
        <span className="en-brand__subtitle">Escritorio de Negocios</span>
      </div>
    </div>
  );
}
