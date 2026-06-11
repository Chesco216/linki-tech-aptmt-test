import { Outlet, useLocation } from "react-router"
import { Progress } from "../../components/ui/progress"
import { AppointmentProvider } from "../context/AppointmentContext"

export const AppointmentsLayout = () => {

  const location = useLocation()
  const progressValue =
    location.pathname == '/citas'
      ? 100 / 3
      : location.pathname == '/citas/user-form'
        ? 200 / 3
        : location.pathname == '/citas/confirmation'
          ? 100 : 0
  const stepValue =
    location.pathname == '/citas'
      ? 1
      : location.pathname == '/citas/user-form'
        ? 2
        : location.pathname == '/citas/confirmation'
          ? 3 : 0

  return (
    <div className="flex flex-col p-5 bg-gray-50">
      <AppointmentProvider>
        <p>Paso {stepValue} - 3</p>
        <Progress className="mb-4" classNameStatus="bg-linear-to-r from-pblue to-plblue" value={progressValue} />
        <Outlet />
      </AppointmentProvider>
    </div>
  )
}

