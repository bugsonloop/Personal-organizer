import './ProgressBar.css';

interface ProgressBarProps {
  progress: number;
  color?: string;
  height?: number;
}

export default function ProgressBar({ progress, color = '#1976d2', height = 6 }: ProgressBarProps) {
  return (
    <div className="progress-bar" style={{ height: `${height}px` }}>
      <div 
        className="progress-fill" 
        style={{ 
          width: `${Math.min(progress, 100)}%`,
          backgroundColor: color 
        }}
      />
    </div>
  );
}
