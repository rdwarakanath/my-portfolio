import ProgressBar from './ProgressBar';

export default function SkillCard({ title, type, data, bgClass }) {
  return (
    <div className={`skill-card ${bgClass}`}>
      <h3 className="font-display text-4xl lg:text-5xl mb-12">{title}</h3>

      {type === 'languages' ? (
        <div className="w-full max-w-md">
          {data.map((lang, i) => (
            <ProgressBar
              key={i}
              label={lang.label}
              level={lang.level}
              percentage={lang.percentage}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-wrap gap-4 max-w-lg">
          {data.map((item, i) => (
            <div
              key={i}
              className="tech-stamp will-animate"
              style={{ opacity: 0, transform: 'scale(1.4)' }}
            >
              {item}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
