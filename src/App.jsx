import { BrowserRouter, Routes, Route } from "react-router-dom"
import { useDispatch } from "react-redux"
import Header from "./Header"
import Product from "./Product"
import { clearItem } from "./redux/slice"
import { CardList } from "./CardList"

function App() {

  const dispatch=useDispatch()


  return (
    <>
    <BrowserRouter>
   <Header/>
   <Routes>
    <Route path="/" element={<Product/>}/>
    <Route path="/card" element={<CardList/>}/>
   </Routes>
    </BrowserRouter>
  
    </>
  )
}

export default App
