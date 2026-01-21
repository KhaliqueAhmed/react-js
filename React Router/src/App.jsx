import { BrowserRouter, Routes,Route, Navigate } from "react-router-dom";
import NavBar from "./NavBar";
import PageNotFound from "./PageNotFound";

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
        {/*<Route path="/*" element={<PageNotFound/>}></Route>*/}

        <Route path="/*" element={<Navigate to='/'/>}></Route>
      </Routes>
      </BrowserRouter>
    </div>
    </>
  );
}

export default App;