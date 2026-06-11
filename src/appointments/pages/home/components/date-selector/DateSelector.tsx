import { AppointmentContext } from "@/appointments/context/AppointmentContext"
import { Calendar } from "@/components/ui/calendar"
import { useContext } from "react"

export const DateSelector = () => {

  const { appointment, setAppointment } = useContext(AppointmentContext)
  const handleAppointDate = (e) => {
    console.log({ e })
    setAppointment(prev => ({
      ...prev,
      appointmentInfo: {
        ...prev.appointmentInfo,
        date: e
      }
    }))
  }
  return (
    <div className="flex flex-col p-5 border border-b-slate-300 bg-white rounded-2xl box-border">
      <p className="text-xl">Selecciona la Fecha</p>
      <Calendar
        selected={appointment.appointmentInfo.date}
        onSelect={handleAppointDate}
        captionLayout="dropdown-months"
        className="w-fit self-center"
        mode="single"
      />
    </div>
  )
}

