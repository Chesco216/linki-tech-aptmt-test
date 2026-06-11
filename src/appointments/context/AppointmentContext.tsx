import { createContext, useState, type Dispatch, type PropsWithChildren, type SetStateAction } from "react";

interface AppointmentData {
  user: {
    name: string
    email: string
    phone: string
    reason: string
  }
  appointmentInfo: {
    specialty: string
    specialist: string
    date: Date
    schedule: string
  }
}

export const initialData: AppointmentData = {
  user: {
    name: '',
    email: '',
    phone: '',
    reason: ''
  },
  appointmentInfo: {
    specialty: '',
    specialist: '',
    date: new Date(),
    schedule: ''
  }

}
export const AppointmentContext = createContext<{ appointment: AppointmentData, setAppointment: Dispatch<SetStateAction<AppointmentData>> }>()

export const AppointmentProvider = ({ children }: PropsWithChildren) => {

  const [appointment, setAppointment] = useState(initialData)

  return (
    <AppointmentContext value={{ appointment, setAppointment }} >
      {children}
    </AppointmentContext>
  )
}

