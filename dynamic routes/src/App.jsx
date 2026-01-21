import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import NavBar from "./NavBar";
import College from "./College";
import Student from "./pages/Student";
import Departments from "./pages/Departments";
import Details from "./Details";
import UserList from "./pages/UserList";
import UserDetails from "./pages/UserDetails";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Layout Route with NavBar */}
        <Route element={<NavBar />}>
          <Route path="/" element={<h3>Home</h3>} />
          <Route path="/about" element={<h3>About</h3>} />
          <Route path="/contact" element={<h3>Contact</h3>} />
          <Route path="/users/list?" element={<UserList/>}/>
          <Route path="/users/:id/:name?" element={<UserDetails/>}/> {/* : for dynamic route and ? for option route/*/}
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
