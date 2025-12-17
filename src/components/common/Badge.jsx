const toneToClass = {
  success: 'badge-success',
  warning: 'badge-warning',
  danger: 'badge-danger',
  neutral: 'badge-neutral'
};

export default function Badge({ tone = 'neutral', children }) {
  const toneClass = toneToClass[tone] ?? toneToClass.neutral;
  return <span className={`badge ${toneClass}`}>{children}</span>;
}
exp

