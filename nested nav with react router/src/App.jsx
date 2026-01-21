import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import NavBar from "./NavBar";
import College from "./College";
import Student from "./pages/Student";
import Departments from "./pages/Departments";
import Details from "./Details";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Layout Route with NavBar */}
        <Route element={<NavBar />}>
          <Route path="/" element={<h3>Home</h3>} />
          <Route path="/about" element={<h3>About</h3>} />
          <Route path="/contact" element={<h3>Contact</h3>} />
        </Route>

        {/* Nested routes inside College */}
        <Route path="/college" element={<College />}>
          <Route index element={<Student />} />
          <Route path="departments" element={<Departments />} />
          <Route path="details" element={<Details />} />
        </Route>

        {/* Catch-all route */}
        <Route path="/*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
