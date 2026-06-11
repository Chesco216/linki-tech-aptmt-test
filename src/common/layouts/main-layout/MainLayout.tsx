import { AppFooter } from "@/common/components/footer/AppFooter"
import { AppHeader } from "@/common/components/header/AppHeader"
import { Outlet } from "react-router"

export const MainLayout = () => {
  return (
    <div className="h-screen grid grid-rows-[auto_1fr_auto]">
      <AppHeader />
      <Outlet />
      <AppFooter />
    </div>
  )
}

