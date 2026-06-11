import { PersonIcon } from "@radix-ui/react-icons"
import { HeartPlus } from "lucide-react"

export const AppHeader = () => {
  return (
    <header className="sticky top-0 z-15 self-start flex flex-row py-3 px-5 border border-b-gray-300 bg-white items-center justify-between">
      <h1 className="flex flex-row items-center gap-2 text-plblue font-bold text-2xl"><HeartPlus /> Fin Tech</h1>
      <PersonIcon className="hidden xl:flex" />
    </header>
  )
}

