import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Link, useNavigate } from "@tanstack/react-router"
import { Leaf } from "lucide-react"
import { Button } from "../components/ui/button.tsx"
import { Input } from "../components/ui/input.tsx"
import { setUser } from "../libs/auth.ts"

const schema = z
  .object({
    name: z.string().min(2, "Nama minimal 2 karakter"),
    email: z.string().email("Format email tidak valid"),
    password: z.string().min(8, "Password minimal 8 karakter"),
    confirm: z.string(),
  })
  .refine((d) => d.password === d.confirm, {
    message: "Password tidak cocok",
    path: ["confirm"],
  })

type TForm = z.infer<typeof schema>

export function RegisterPage() {
  const navigate = useNavigate()
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<TForm>({ resolver: zodResolver(schema) })

  async function onSubmit(data: TForm) {
    await new Promise((r) => setTimeout(r, 600))
    setUser({ email: data.email, name: data.name })
    navigate({ to: "/dashboard" })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50 flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-9 h-9 bg-emerald-500 rounded-xl flex items-center justify-center">
              <Leaf className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-gray-900 text-lg">SkinCare AI</span>
          </Link>
          <h1 className="text-2xl font-bold text-gray-900">Buat Akun</h1>
          <p className="text-sm text-gray-500 mt-1">Gratis, tanpa kartu kredit</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Input
              label="Nama Lengkap"
              type="text"
              placeholder="Sarah Putri"
              error={errors.name?.message}
              {...register("name")}
            />
            <Input
              label="Email"
              type="email"
              placeholder="nama@email.com"
              error={errors.email?.message}
              {...register("email")}
            />
            <Input
              label="Password"
              type="password"
              placeholder="Min. 8 karakter"
              error={errors.password?.message}
              {...register("password")}
            />
            <Input
              label="Konfirmasi Password"
              type="password"
              placeholder="••••••••"
              error={errors.confirm?.message}
              {...register("confirm")}
            />
            <Button type="submit" className="w-full" loading={isSubmitting}>
              Buat Akun
            </Button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-4">
            Sudah punya akun?{" "}
            <Link to="/login" className="text-emerald-600 font-medium hover:underline">
              Masuk
            </Link>
          </p>
        </div>

        <p className="text-center text-xs text-gray-400 mt-4">
          <Link to="/" className="hover:underline">← Kembali ke Beranda</Link>
        </p>
      </div>
    </div>
  )
}
