import { useState } from "react"
import { useNavigate } from "@tanstack/react-router"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { User, Lock, LogOut, CheckCircle2 } from "lucide-react"
import { Button } from "../components/ui/button.tsx"
import { Card } from "../components/ui/card.tsx"
import { Input } from "../components/ui/input.tsx"
import { getUser, setUser, clearUser } from "../libs/auth.ts"
import { getHistory } from "../libs/history-store.ts"

const profileSchema = z.object({
  name: z.string().min(2, "Nama minimal 2 karakter"),
  email: z.string().email("Format email tidak valid"),
})

type TProfileForm = z.infer<typeof profileSchema>

export function ProfilePage() {
  const navigate = useNavigate()
  const user = getUser()
  const history = getHistory()
  const [saved, setSaved] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<TProfileForm>({
    resolver: zodResolver(profileSchema),
    defaultValues: { name: user?.name ?? "", email: user?.email ?? "" },
  })

  async function onSave(data: TProfileForm) {
    await new Promise((r) => setTimeout(r, 400))
    setUser({ name: data.name, email: data.email })
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  function handleLogout() {
    clearUser()
    navigate({ to: "/" })
  }

  return (
    <div className="max-w-xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Profil</h1>

      {/* Avatar */}
      <Card className="flex items-center gap-4">
        <div className="w-14 h-14 bg-emerald-100 rounded-2xl flex items-center justify-center shrink-0">
          <span className="text-2xl font-bold text-emerald-600">
            {user?.name?.[0]?.toUpperCase() ?? "?"}
          </span>
        </div>
        <div>
          <p className="font-bold text-gray-900">{user?.name}</p>
          <p className="text-sm text-gray-500">{user?.email}</p>
          <p className="text-xs text-gray-400 mt-0.5">{history.length} konsultasi dilakukan</p>
        </div>
      </Card>

      {/* Edit profile */}
      <Card>
        <div className="flex items-center gap-2 mb-4">
          <User className="w-4 h-4 text-emerald-500" />
          <h2 className="font-semibold text-gray-900 text-sm">Informasi Pribadi</h2>
        </div>
        <form onSubmit={handleSubmit(onSave)} className="space-y-4">
          <Input
            label="Nama Lengkap"
            error={errors.name?.message}
            {...register("name")}
          />
          <Input
            label="Email"
            type="email"
            error={errors.email?.message}
            {...register("email")}
          />
          <Button type="submit" loading={isSubmitting} variant={saved ? "secondary" : "primary"}>
            {saved ? (
              <>
                <CheckCircle2 className="w-4 h-4" /> Tersimpan
              </>
            ) : (
              "Simpan Perubahan"
            )}
          </Button>
        </form>
      </Card>

      {/* Security */}
      <Card>
        <div className="flex items-center gap-2 mb-3">
          <Lock className="w-4 h-4 text-emerald-500" />
          <h2 className="font-semibold text-gray-900 text-sm">Keamanan</h2>
        </div>
        <p className="text-xs text-gray-500 mb-3">
          Ganti password secara berkala untuk menjaga keamanan akun.
        </p>
        <Button variant="secondary" size="sm" disabled>
          Ganti Password (segera hadir)
        </Button>
      </Card>

      {/* Logout */}
      <Card>
        <Button variant="danger" className="w-full" onClick={handleLogout}>
          <LogOut className="w-4 h-4" />
          Keluar dari Akun
        </Button>
      </Card>
    </div>
  )
}
