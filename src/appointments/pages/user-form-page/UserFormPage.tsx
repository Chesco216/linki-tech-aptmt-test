import { AppointmentContext } from "@/appointments/context/AppointmentContext"
import { useContext } from "react"
import { useNavigate } from "react-router"

export const UserFormPage = () => {

  const navigate = useNavigate()
  const { setAppointment } = useContext(AppointmentContext)

  const handleSubmitUserForm = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.target)
    const name = formData.get('user-name') ?? ''
    const email = formData.get('user-email') ?? ''
    const phone = formData.get('user-phone') ?? ''
    const reason = formData.get('user-reason') ?? ''
    console.log({ name, email, phone, reason })

    setAppointment(prev => ({
      ...prev,
      user: {
        name,
        email,
        phone,
        reason
      }
    }))
    navigate('/citas/confirmation')
  }

  return (
    <div className="flex flex-col gap-8">
      <h2 className="font-semibold text-center text-xl" >Llena tus datos personales</h2>
      <form
        onSubmit={handleSubmitUserForm}
        className="flex flex-col gap-5"
      >
        <fieldset className="flex flex-col gap-3">
          <legend className="text-sm text-gray-500">NOMBRE</legend>
          <input
            name="user-name"
            className="py-2 px-5 border border-gray-200 rounded-lg"
            required
            type="text"
          />
        </fieldset>
        <fieldset className="flex flex-col gap-3">
          <legend className="text-sm text-gray-500">EMAIL</legend>
          <input
            name="user-email"
            className="py-2 px-5 border border-gray-200 rounded-lg"
            required
            type="text"
          />
        </fieldset>
        <fieldset className="flex flex-col gap-3">
          <legend className="text-sm text-gray-500">TELEFONO</legend>
          <input
            name="user-phone"
            className="py-2 px-5 border border-gray-200 rounded-lg"
            required
            type="text"
          />
        </fieldset>
        <fieldset className="flex flex-col gap-3">
          <legend className="text-sm text-gray-500">MOTIVO DE LA CONSULTA</legend>
          <textarea
            name="user-reason"
            className="py-2 px-5 border border-gray-200 rounded-lg"
            required
          />
        </fieldset>
        <button
          className="w-full bg-plblue text-white text-xl py-2 rounded-lg mt-5"
          type='submit'
        >
          Siguiente
        </button>
      </form>
    </div>
  )
}

