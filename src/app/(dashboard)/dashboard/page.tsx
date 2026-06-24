import { getCurrentUser } from "@/lib/auth"

export default async function DashboardPage() {
  const user = await getCurrentUser()

  const stats = [
    { label: "Órdenes activas", value: "—" },
    { label: "Productos publicados", value: "—" },
    { label: "Ingreso del mes", value: "—" },
    { label: "Comisiones", value: "—" },
  ]

  return (
    <div style={{ padding: "40px 48px", maxWidth: 1100 }}>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 24, fontWeight: 800, color: "#0f172a", marginBottom: 4 }}>
          Bienvenido, {user?.name?.split(" ")[0]}
        </h1>
        <p style={{ fontSize: 14, color: "#64748b" }}>Panel de control de marki</p>
      </div>

      {/* Stats grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 32 }}>
        {stats.map(({ label, value }) => (
          <div key={label} style={{
            padding: "20px 24px", borderRadius: 16,
            background: "#fff", border: "1px solid #f1f5f9",
            boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
          }}>
            <p style={{ fontSize: 12, fontWeight: 600, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 8 }}>
              {label}
            </p>
            <p style={{ fontSize: 28, fontWeight: 800, color: "#0f172a" }}>{value}</p>
          </div>
        ))}
      </div>

      {/* Quick start */}
      <div style={{
        padding: "28px 32px", borderRadius: 16,
        background: "#fff", border: "1px solid #f1f5f9",
        boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
      }}>
        <h2 style={{ fontSize: 16, fontWeight: 700, color: "#0f172a", marginBottom: 4 }}>¡Sistema listo!</h2>
        <p style={{ fontSize: 14, color: "#64748b", marginBottom: 20 }}>
          Generado con ArcForge. Empezá a cargar datos usando el menú de la izquierda.
        </p>
        <div style={{ display: "flex", gap: 10 }}>
          <a href="https://github.com" style={{
            padding: "8px 20px", borderRadius: 8, fontSize: 13, fontWeight: 600,
            background: "#7c3aed", color: "#fff", textDecoration: "none",
          }}>
            Ver documentación
          </a>
        </div>
      </div>
    </div>
  )
}
