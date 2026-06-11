import { AppointmentContext } from "@/appointments/context/AppointmentContext"
import { Button } from "@/components/ui/button"
import { Clock1Icon } from "lucide-react"
import { useContext, useState } from "react"

interface Props {
  name: string
  specialty: string
  experience: number
  tags: string[]
  schedules: string[]

}
export const DoctorCard = ({ name, specialty, experience, tags, schedules }: Props) => {

  const [specialistSchedule, setSchedules] = useState<string>('')
  const { appointment, setAppointment } = useContext(AppointmentContext)
  const setSpecialist = () => {
    setAppointment(prev => ({
      ...prev,
      appointmentInfo: {
        ...prev.appointmentInfo,
        specialist: name
      }
    }))
  }

  const handleDateSelected = (e) => {
    console.log({ e: e.target.innerText })
    setAppointment(prev => ({
      ...prev,
      appointmentInfo: {
        ...prev.appointmentInfo,
        schedule: e.target.innerText
      }
    }))
    const sch = e.target.innerText
    if (specialistSchedule == sch) {
      setSchedules('')
    } else {
      setSchedules(sch)
    }

  }

  return (
    <div
      className={
        `flex flex-col w-full border p-5 rounded-xl gap-3 ${appointment.appointmentInfo.specialist == name ? 'bg-blue-100 border-2 border-blue-400' : 'bg-white'}`
      }
    >
      <h3 className="font-semibold text-lg">{name}</h3>
      <div className="flex flex-row gap-8 text-gray-500">
        <p>{specialty}</p>
        <p>{experience} años exp.</p>
      </div>
      <ul className="flex flex-row gap-3">
        {
          tags.map(tag =>
            <li
              className="flex flex-row px-3 border border-blue-400 text-blue-400 text-sm bg-blue-200 rounded-xl"
              key={tag.toLowerCase()}
            >
              {tag}
            </li>)
        }
      </ul>
      <p className="text-lg">Horarios de antencion</p>
      <ul className="flex flex-wrap gap-5">
        {
          schedules.map(schedule =>
            <li
              onClick={handleDateSelected}
              className={`flex flex-row gap-2 border rounded-lg p-3 ${specialistSchedule == schedule ? 'text-white bg-plblue' : 'text-gray-500 bg-gray-100'}`}
              key={schedule.toLowerCase()}
            >
              <Clock1Icon className={`${specialistSchedule == schedule ? 'text-white' : 'text-gray-500'}`} />
              {schedule}
            </li>)
        }
      </ul>
      <Button
        onClick={setSpecialist}
        className="bg-plblue text-xl"
      >
        Seleccionar
      </Button>
    </div >
  )
}

