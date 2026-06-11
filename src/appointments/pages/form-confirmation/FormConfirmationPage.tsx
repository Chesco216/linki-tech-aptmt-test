import { AppointmentContext } from "@/appointments/context/AppointmentContext"
import { Button } from "@/components/ui/button"
import { PersonIcon } from "@radix-ui/react-icons"
import { BriefcaseMedical, CalendarIcon } from "lucide-react"
import { useContext } from "react"

export const FormConfirmationPage = () => {

  const { appointment } = useContext(AppointmentContext)

  const formatedDay = appointment.appointmentInfo.date.toLocaleDateString('es-BO',
    {
      weekday: 'short',
    })
  const formatedMonth = appointment.appointmentInfo.date.toLocaleDateString('es-BO',
    {
      month: 'short',
    })
  const formatedDate = `${formatedDay} ${appointment.appointmentInfo.date.getDate()} de ${formatedMonth} de ${appointment.appointmentInfo.date.getFullYear()}`

  console.log({ appointment })


  return (
    <div className="flex flex-col gap-5">
      <h2 className="font-semibold text-center text-xl">Resumen de la cita</h2>
      <div className="flex flex-col bg-gray-100 p-5 rounded-lg border border-gray-400">
        <h3 className="font-semibold text-gray-500 text-md text-center">DATOS PERSONALES</h3>
        <label className="font-semibold text-sm text-gray-500">Nombre</label>
        <p className="text-gray-500">{appointment.user.name}</p>
        <label className="font-semibold text-sm text-gray-500">Email</label>
        <p className="text-gray-500">{appointment.user.email}</p>
        <label className="font-semibold text-sm text-gray-500">Telefono</label>
        <p className="text-gray-500">{appointment.user.phone}</p>
        <label className="font-semibold text-sm text-gray-500">Motivo de consulta</label>
        <p className="text-gray-500">{appointment.user.reason}</p>
      </div>

      <div className="flex flex-col bg-gray-100 p-5 rounded-lg border border-gray-400 gap-5">
        <h3 className="font-semibold text-gray-500 text-md text-center mb-2">DATOS DE LA CONSULTA</h3>
        <div className="flex flex-row gap-5">
          <BriefcaseMedical className="bg-gray-500 text-gray-200 p-3 rounded-lg" width={50} height={50} />
          <span>
            <p className="font-semibold text-gray-500">Especialidad</p>
            <p className="text-gray-500">{appointment.appointmentInfo.specialty}</p>
          </span>
        </div>
        <div className="flex flex-row gap-5">
          <PersonIcon className="bg-gray-500 text-gray-200 p-3 rounded-lg" width={50} height={50} />
          <span>
            <p className="font-semibold text-gray-500">Doctor</p>
            <p className="text-gray-500">{appointment.appointmentInfo.specialist}</p>
          </span>
        </div>
        <div className="flex flex-row gap-5">
          <CalendarIcon className="bg-gray-500 text-gray-200 p-3 rounded-lg" width={50} height={50} />
          <span>
            <p className="font-semibold text-gray-500">Fecha</p>
            <p className="text-gray-500">{formatedDate}</p>
          </span>
        </div>
        <div className="flex flex-row gap-5">
          <CalendarIcon className="bg-gray-500 text-gray-200 p-3 rounded-lg" width={50} height={50} />
          <span>
            <p className="font-semibold text-gray-500">Hora</p>
            <p className="text-gray-500">{appointment.appointmentInfo.schedule}</p>
          </span>
        </div>
      </div>
      <Button className="bg-plblue text-xl">Confirmar</Button>
    </div>
  )
}

