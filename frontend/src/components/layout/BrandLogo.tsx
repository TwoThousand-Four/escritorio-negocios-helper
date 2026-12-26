import logoBancoEstado from "@/assets/bancoestado-logo.webp";

interface BrandLogoProps {
  height?: number;
  className?: string;
}

export function BrandLogo({ height = 28, className = "" }: BrandLogoProps) {
  return (
    <img
      src={logoBancoEstado}
      alt="BancoEstado"
      className={className}
      style={{
        height,
        width: "auto",
        objectFit: "contain",
        display: "block",
      }}
    />
  );
}
