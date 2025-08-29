import { ElementType } from "react"
 
export interface TituloProps {
    principal: string
    segundario: string
    icone: ElementType
}

export default function Titulo(props: TituloProps) {
    return (
        <div className="flex  gap-2">
            <props.icone size={55} strok={1}/>
            <div className="flex flex-col">
                 <h1 className="text-2xl front-black">{props.principal}</h1>
                 <h2 className="text-zinc-500">{props.segundario}</h2>
            </div>
        </div>
    )
}