import { ElementType } from "react"
import { IconHome, IconUser } from "@tabler/icons-react"
import Link from "next/link"

type MenuItemProps = {
  icone: ElementType
  texto: string
  url: string
}

function MenuItem({ icone: Icone, texto, url }: MenuItemProps) {
  return (
    <Link href={url} className="flex items-center gap-2 px-4 py-2 hover:bg-black">
      <Icone size={20} stroke={1.5} className="text-zinc-200" />
      <span className="text-zinc-200">{texto}</span>
    </Link>
  )
}

export default function Menu() {
  return (
    <aside className="w-72 bg-zinc-500 h-screen">
      <nav className="flex flex-col gap-1 py-7">
        <MenuItem icone={IconHome} texto="Início" url="/" />
        <MenuItem icone={IconUser} texto="Cadastro Usuário" url="/usuarios" />
      </nav>
    </aside>
  )
}
