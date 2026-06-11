import { CalendarIcon, FileIcon, HomeIcon, PersonIcon } from "@radix-ui/react-icons"
import { Link, useLocation } from "react-router"

export const AppFooter = () => {

  const location = useLocation()
  const path = location.pathname

  return (
    <footer className="sticky self-end bottom-0 z-10 p-2 border border-slate-300 w-full grid grid-cols-4 justify-between bg-white">
      <Link className={`${path == '/' ? 'bg-plblue' : ''} flex flex-col items-center p-2 rounded-lg`} to='/'>
        <HomeIcon color={path == '/' ? 'white' : 'black'} width={20} height={20} />
        <p className={`${path == '/' ? 'text-white' : ''} p-2 rounded-lg text-sm text-center`}>Inicio</p>
      </Link>
      <Link className={`${path == '/citas' ? 'bg-plblue' : ''} flex flex-col items-center p-2 rounded-lg`} to='/citas'>
        <CalendarIcon color={path == '/citas' ? 'white' : 'black'} width={20} height={20} />
        <p className={`${path == '/citas' ? 'text-white' : ''} p-2 rounded-lg text-sm text-center`}>Citas</p>
      </Link>
      <Link className={`${path == '/historial' ? 'bg-plblue' : ''} flex flex-col items-center p-2 rounded-lg`} to='/historial'>
        <FileIcon color={path == '/historial' ? 'white' : 'black'} width={20} height={20} />
        <p className={`${path == '/historial' ? 'text-white' : ''} p-2 rounded-lg text-sm text-center`}>Historial</p>
      </Link>
      <Link className={`${path == '/perfil' ? 'bg-plblue' : ''} flex flex-col items-center p-2 rounded-lg`} to='/perfil'>
        <PersonIcon color={path == '/perfil' ? 'white' : 'black'} width={20} height={20} />
        <p className={`${path == '/perfil' ? 'text-white' : ''} p-2 rounded-lg text-sm text-center`}>Perfil</p>
      </Link>
    </footer>
  )
}

