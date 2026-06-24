import { NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"
import { signToken, setAuthCookie } from "@/lib/auth"
import bcrypt from "bcryptjs"
import { z } from "zod"

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
})

export async function POST(req: NextRequest) {
  const body = await req.json()
  const result = schema.safeParse(body)
  if (!result.success) {
    return NextResponse.json({ error: "Datos inválidos" }, { status: 400 })
  }

  const { email, password } = result.data
  const user = await db.user.findUnique({ where: { email } })

  if (!user || !(await bcrypt.compare(password, user.password))) {
    return NextResponse.json({ error: "Email o contraseña incorrectos" }, { status: 401 })
  }

  const token = await signToken({
    userId: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  })

  await setAuthCookie(token)
  return NextResponse.json({ ok: true, user: { id: user.id, name: user.name, email: user.email, role: user.role } })
}
