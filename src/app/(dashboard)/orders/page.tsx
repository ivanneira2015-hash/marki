"use client"

import { useEffect, useState } from "react"

interface Order {
  id: string
  total: number
  status: string
  createdAt: string
  buyer: { name: string }
  items: Array<{ qty: number; price: number; product: { name: string } }>
}

const STATUS_COLORS: Record<string, string> = {
  PENDING: "#f59e0b",
  PAID: "#7c3aed",
  PROCESSING: "#0891b2",
  SHIPPED: "#8b5cf6",
  DELIVERED: "#22c55e",
  CANCELLED: "#ef4444",
  REFUNDED: "#94a3b8",
}

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("/api/orders").then(r => r.json()).then(setOrders).finally(() => setLoading(false))
  }, [])

  return (
    <div style={{ padding: "40px 48px", maxWidth: 1100 }}>
      <h1 style={{ fontSize: 24, fontWeight: 800, color: "#0f172a", marginBottom: 32 }}>Órdenes</h1>

      {loading ? <p style={{ color: "#94a3b8" }}>Cargando...</p> : (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {orders.map(o => (
            <div key={o.id} style={{
              background: "#fff", borderRadius: 14, padding: "20px 24px",
              border: "1px solid #f1f5f9", display: "flex", alignItems: "center", gap: 20,
            }}>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 14, fontWeight: 700, color: "#0f172a", marginBottom: 4 }}>
                  #{o.id.slice(-8).toUpperCase()} · {o.buyer.name}
                </p>
                <p style={{ fontSize: 13, color: "#64748b" }}>
                  {o.items.map(i => `${i.product.name} ×${i.qty}`).join(", ")}
                </p>
              </div>
              <div style={{ textAlign: "right" }}>
                <p style={{ fontSize: 16, fontWeight: 800, color: "#0f172a" }}>
                  {o.total.toLocaleString("es-AR", { style: "currency", currency: "ARS" }){"}"}
                </p>
                <p style={{ fontSize: 12, color: "#94a3b8" }}>
                  {new Date(o.createdAt).toLocaleDateString("es-AR")}
                </p>
              </div>
              <span style={{
                padding: "4px 12px", borderRadius: 999, fontSize: 12, fontWeight: 700,
                color: STATUS_COLORS[o.status] ?? "#94a3b8",
                background: (STATUS_COLORS[o.status] ?? "#94a3b8") + "15",
              }}>
                {o.status}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
