import { BrowserRouter, Route, Routes } from "react-router-dom"
import Header from "./components/Header"
import Footer from "./components/Footer"
import Error404 from "./pages/Error404"

const App = () => {
  return (
    <BrowserRouter>
      <div className="app">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/tendencias/:id" element={<Tendencias />} />
          <Route path="/detalle/:id/:genero" element={<Detalle />} />
          <Route path="/generos/:id/:genero" element={<Generos />} />
          <Route path="*" element={<Error404 />} />
          
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App