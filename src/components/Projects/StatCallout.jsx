export default function StatCallout({ value, label, dark = false }) {
  return (
    <div className="flex flex-col items-center text-center">
      <div className="stat-value will-animate" style={{ opacity: 0, transform: 'translateY(20px)' }}>
        [ {value} ]
      </div>
      <div className={`stat-label ${dark ? 'stat-label--dark' : ''} will-animate`} style={{ opacity: 0 }}>
        {label}
      </div>
    </div>
  );
}
