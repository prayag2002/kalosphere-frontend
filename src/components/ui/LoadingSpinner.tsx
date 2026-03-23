import './LoadingSpinner.css';

interface SpinnerProps {
  fullPage?: boolean;
  size?: number;
}

export default function LoadingSpinner({ fullPage = false, size = 32 }: SpinnerProps) {
  const spinner = (
    <div className="spinner" style={{ width: size, height: size }}>
      <div className="spinner-ring" />
    </div>
  );

  if (fullPage) {
    return <div className="spinner-overlay">{spinner}</div>;
  }

  return spinner;
}
