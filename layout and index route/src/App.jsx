import { BrowserRouter, Routes,Route, Navigate } from "react-router-dom";
import NavBar from "./NavBar";
import PageNotFound from "./PageNotFound";
import College from "./College";
import Student from "./pages/Student";
import Departments from "./pages/Departments";
import Details from "./Details";

function App() {

  return (
    <>
    <div>
      
      <BrowserRouter> 
      <NavBar></NavBar>
      <Routes>
        <Route path='/' element={<h3>Home</h3>}></Route>
        <Route path="/about" element={<h3>About</h3>}></Route>
        <Route path="/contact" element={<h3>Contact</h3>}></Route>
        <Route path="/college" element={<College/>}>
        
        <Route path="student" element={<Student/>}/>
        <Route path="departments" element={<Departments/>}/>
        <Route path="details" element={<Details/>}/>

        </Route>


        {/*<Route path="/*" element={<PageNotFound/>}></Route>*/}

        <Route path="/*" element={<Navigate to='/'/>}></Route>
      </Routes>
      </BrowserRouter>
    </div>
    </>
  );
}

export default App;