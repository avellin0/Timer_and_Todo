// Sequence.tsx
import "./Sequence.css";

type Props = {
  totalEstudado: number; // em segundos
};

export function AcumuladoBox({ totalEstudado }: Props) {
  return (
    <div className="acumulado-box">
      <strong>Total acumulado:</strong> {Math.floor(totalEstudado / 60)} minutos
    </div>
  );
}
