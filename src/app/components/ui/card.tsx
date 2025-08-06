export function Card({ children, className }) {
  return <div className={`bg-card border shadow rounded-lg ${className}`}>{children}</div>
}
