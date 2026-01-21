export default function Card({ title, value, children }) {
  return (
    <div className="glass rounded-2xl p-6">
      {title && <p className="text-white/60">{title}</p>}
      {value && <h3 className="text-3xl font-bold mt-2">{value}</h3>}
      {children}
    </div>
  );
}
