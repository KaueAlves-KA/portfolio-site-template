import { BrowserRouter, Routes, Route } from "react-router-dom"
import { Home } from "./pages/Home"
import { NotFound } from "./pages/NotFound"

function App() {

  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route index element={<Home/>}/> {/*Default page when apps start.*/}
        <Route path="*" element={<NotFound/>}/> {/*For undefined routes, go to Not Found page.*/}
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
