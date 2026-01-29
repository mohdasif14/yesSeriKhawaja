import Facilities from './Components/Facilities';
import Home from './Components/Home';
import {Route, Routes} from 'react-router-dom'
import Navbar from './Components/Navbar';
import About from './Components/About';
import Admissions from './Components/Admissions';
import Contact from './Components/Contact';
import StudentsLife from './Components/StudentsLife';
import Gallery from './Components/Gallery';
function App() {


  return (
    <div>
      <Routes>
        <Route path="/" element = {<Navbar/>}>
            <Route path="/" element = {<Home/>}/>
            <Route path="/facilities" element = {<Facilities/>}/>
            <Route path="/about" element = {<About/>}/>
            <Route path="/admissions" element = {<Admissions/>}/>
            <Route path="/contact" element = {<Contact/>}/>
            <Route path="/studentlife" element = {<StudentsLife/>}/>
            <Route path="/gallery" element = {<Gallery/>}/>
          </Route>
      </Routes>
    </div>
  ) }

export default App
