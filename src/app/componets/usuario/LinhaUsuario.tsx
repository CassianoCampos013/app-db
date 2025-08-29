import Image from "next/image"
import { Usuario } from "@/core/model/Usuario"

export interface LinhaUsuarioProps {
  usuario: Usuario
  onClick?: (usuario: Usuario) => void
}

export default function LinhaUsuario({ usuario, onClick }: LinhaUsuarioProps) {
  return (
    <div
      className="flex items-center gap-5 bg-zinc-500 p-4 rounded-md cursor-pointer"
      onClick={() => onClick?.(usuario)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") onClick?.(usuario)
      }}
    >
      <Image
        src="https://source.unsplash.com/random/80x80?avatar"
        width={80}
        height={80}
        className="rounded-full"
        alt="Avatar"
        // unoptimized
      />
      <div className="flex flex-col">
        <span className="text-xl font-black">{usuario.nome}</span>
        <span className="text-sm text-zinc-100">{usuario.email}</span>
      </div>
    </div>
  )
}
