export function Loading({ label = 'Loading data…' }) { return <div className="loading-state"><span className="spinner" />{label}</div>; }
export function ErrorMessage({ children, onRetry }) { return <div className="error-state"><div><strong>Something went wrong</strong><p>{children}</p></div>{onRetry && <button className="button button-outline" onClick={onRetry}>Try again</button>}</div>; }
export function EmptyState({ title, children, action }) { return <div className="empty-state"><div className="empty-mark">✦</div><h3>{title}</h3><p>{children}</p>{action}</div>; }
