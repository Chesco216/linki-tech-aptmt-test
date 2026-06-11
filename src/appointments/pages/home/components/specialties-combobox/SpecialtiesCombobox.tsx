import { AppointmentContext } from "@/appointments/context/AppointmentContext"
import { medicalSpecialties } from "@/assets/data"
import { Combobox, ComboboxContent, ComboboxInput, ComboboxItem, ComboboxList } from "@/components/ui/combobox"
import { useContext } from "react"

export const SpecialtiesCombobox = () => {

  const { setAppointment } = useContext(AppointmentContext)

  const handleSpecialityChange = (e) => {
    console.log({ e })
    setAppointment(prev => ({
      ...prev,
      appointmentInfo: {
        ...prev.appointmentInfo,
        specialty: e
      }
    }))

  }

  return (
    <div className="flex flex-col border bg-white p-8 gap-3 border-gray-200 rounded-2xl">
      <label>Selecciona una especialidad</label>
      <Combobox items={medicalSpecialties} onValueChange={handleSpecialityChange}>
        <ComboboxInput placeholder="especialidad..." />
        <ComboboxContent>
          <ComboboxList>
            {
              (item) => (
                <ComboboxItem value={item} key={item}>
                  {item}
                </ComboboxItem>
              )
            }
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  )
}

