import { Link } from "react-router"
import { SpecialtiesCombobox } from "./components/specialties-combobox/SpecialtiesCombobox"
import { DateSelector } from "./components/date-selector/DateSelector"
import { doctors } from "@/assets/data"
import { DoctorCard } from "./components/doctor-card/DoctorCard"
import { DoctorCardEmpty } from "./components/doctor-card/DoctorCardEmpty"
import { useContext } from "react"
import { AppointmentContext } from "@/appointments/context/AppointmentContext"

export const AppointmentHomePage = () => {

  const { appointment: { appointmentInfo: { specialty } } } = useContext(AppointmentContext)
  const filteredDoctors = doctors.filter(doctor => doctor.specialty == specialty)

  return (
    <div className="flex flex-col gap-8">
      <h2 className="font-semibold text-xl">Programa una cita</h2>
      <SpecialtiesCombobox />
      <DateSelector />
      {
        filteredDoctors.length > 0
          ? filteredDoctors.map(doctor =>
            <DoctorCard
              name={doctor.name}
              specialty={doctor.specialty}
              experience={doctor.experience}
              tags={doctor.tags}
              schedules={doctor.schedules}
            />
          )
          : <DoctorCardEmpty />
      }
      {/* <DoctorCard /> */}
      <Link className="bg-plblue text-white text-2xl p-3 rounded-lg text-center" to='/citas/user-form'>
        Siguiente
      </Link>
    </div>
  )
}

