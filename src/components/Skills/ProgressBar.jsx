export default function ProgressBar({ label, level, percentage }) {
  return (
    <div className="mb-6">
      <div className="flex justify-between items-end mb-2">
        <span className="font-mono text-sm">{label}</span>
        <span className="font-body text-xs text-ink-muted uppercase tracking-widest">{level}</span>
      </div>
      <div className="progress-bar-track">
        <div 
          className="progress-bar-fill" 
          data-percentage={percentage}
          style={{ width: '0%' }}
        />
      </div>
    </div>
  );
}
