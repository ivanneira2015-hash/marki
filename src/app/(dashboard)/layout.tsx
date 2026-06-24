import { redirect } from "next/navigation"
import { getCurrentUser } from "@/lib/auth"
import Link from "next/link"

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser()
  if (!user) redirect("/login")

  const nav = [
  {
    "href": "/dashboard",
    "label": "Dashboard"
  },
  {
    "href": "/products",
    "label": "Productos"
  },
  {
    "href": "/orders",
    "label": "Órdenes"
  },
  {
    "href": "/store",
    "label": "Mi tienda"
  }
]

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#f8fafc" }}>
      {/* Sidebar */}
      <aside style={{
        width: 240, flexShrink: 0, background: "#1a1a2e",
        display: "flex", flexDirection: "column", padding: "0",
      }}>
        {/* Logo */}
        <div style={{ padding: "24px 20px 20px", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 28, height: 28, borderRadius: 8, background: "#7c3aed", flexShrink: 0 }} />
            <span style={{ fontSize: 16, fontWeight: 700, color: "#fff" }}>marki</span>
          </div>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: "12px 10px" }}>
          {nav.map((item: { href: string; label: string }) => (
            <Link key={item.href} href={item.href} style={{
              display: "block", padding: "8px 12px", borderRadius: 8,
              color: "rgba(255,255,255,0.55)", fontSize: 14, fontWeight: 500,
              textDecoration: "none", marginBottom: 2, transition: "all 0.15s",
            }}>
              {item.label}
            </Link>
          ))}
        </nav>

        {/* User */}
        <div style={{ padding: "16px 20px", borderTop: "1px solid rgba(255,255,255,0.07)" }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: "#fff", marginBottom: 2 }}>{user.name}</div>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.35)" }}>{user.email}</div>
          <form action="/api/auth/logout" method="POST" style={{ marginTop: 12 }}>
            <button type="submit" style={{
              fontSize: 12, color: "rgba(255,255,255,0.40)", background: "none",
              border: "none", cursor: "pointer", padding: 0,
            }}>
              Cerrar sesión
            </button>
          </form>
        </div>
      </aside>

      {/* Main */}
      <main style={{ flex: 1, overflow: "auto" }}>
        {children}
      </main>
    </div>
  )
}
