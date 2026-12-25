export function Reveal({ children, className = '' }) {
  return (
    <div className={`transition-all duration-700 ease-out ${className}`}>
      {children}
    </div>
  );
}
