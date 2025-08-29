'use client'
import Pagina from "@/app/componets/templete/pagina";
import Titulo from "@/app/componets/templete/titulo";
import FormularioUsuario from "@/app/componets/usuario/formularioUsuario";
import ListaUsuario from "@/app/componets/usuario/ListaUsuario";
import useUsuario from "@/app/data/hooks/useUsuarios";
import { IconPlus, IconUser } from "@tabler/icons-react";


export default function Page() {
    const{usuario, usuarios, salvar, exclir, alterarUsuario} = useUsuario()
    return (
        <Pagina className="flex flex-col gap-10">
            <Titulo icone={IconUser} principal='Usuários' segundario='Cadastro de Usuário'  />
    
           {usuario ? (
               <FormularioUsuario
                   usuario={usuario} 
                   onChange={alterarUsuario} 
                   salvar={salvar}
                   cancelar={() =>alterarUsuario(null) }
                   excluir={exclir}
              />
           ): (
            <>
               <div className="flex justify-end">
                    <button
                       className="flex items-center gap-2 bg-blue-500 px-4 py-2 rounded-med"
                       onClick={() => alterarUsuario({})}
                    >
                      <IconPlus />
                      <span>Novo Usuário</span>
                   </button>
              </div>
            <ListaUsuario usuarios={usuarios} onClick={alterarUsuario} />
            </>
           )}
        
        </Pagina>
    )
} 