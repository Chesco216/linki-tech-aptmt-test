import { RouterProvider } from "react-router"
import { router } from "./routes/app.router"

function App() {

  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App
