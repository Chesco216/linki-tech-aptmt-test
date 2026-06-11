import { createBrowserRouter } from "react-router";
import { AppointmentsLayout } from "../appointments/layouts/AppointmentsLayout";
import { MainLayout } from "@/common/layouts/main-layout/MainLayout";
import { AppointmentHomePage } from "@/appointments/pages/home/AppointmentHomePage";
import { UserFormPage } from "@/appointments/pages/user-form-page/UserFormPage";
import { FormConfirmationPage } from "@/appointments/pages/form-confirmation/FormConfirmationPage";

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <h1>Inicio</h1>
      },
      {
        path: '/citas',
        element: <AppointmentsLayout />,
        children: [
          {
            index: true,
            element: <AppointmentHomePage />
          },
          {
            path: 'user-form',
            element: <UserFormPage />
          },
          {
            path: 'confirmation',
            element: <FormConfirmationPage />
          }
        ]
      },
      {
        path: '/historial',
        element: <h1>Historial</h1>
      },
      {
        path: '/perfil',
        element: <h1>Perfil</h1>
      }
    ]
  }
])
