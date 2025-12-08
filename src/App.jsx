import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import Projects from "./Components/Projects";
import Contact from "./Components/Contact";
import About from "./Components/About";

function App (){
  return(
    <>
      <BrowserRouter>
         <Navbar />
         <div className="max-w-6xl mx-auto px-5 pt-32">
            <Routes>
              <Route path="/" element={<Hero/>} />
              <Route path="/about" element={<About/>} />
              <Route path="/projects" element={<Projects/>} />
              <Route path="/contact" element={<Contact/>} />
            </Routes>
         </div>
      </BrowserRouter>
     
    </>
      
  );
}
export default App