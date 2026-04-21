import { BrowserRouter, NavLink, Route, Routes } from "react-router-dom";
// Layout
import DefaultLayout from "./layouts/DefaultLayout";
// Pages
import Contacts from "./pages/Contacts";
import HomePage from "./pages/HomePage";
import Index from "./pages/Index";

export default function App() {
  return (

    <BrowserRouter>
      <div className="container" style={{ minHeight: '100vh', border: '2px solid red' }}>
        <nav className="navbar navbar-expand-lg navbar-light bg-light">
          <div className="container">

            <NavLink className="nav-link" to="/"> Index </NavLink>
            <NavLink className="nav-link" to="/home"> Home </NavLink>
            <NavLink className="nav-link" to="/contacts"> Contacts </NavLink>
          </div>
        </nav>
        <div className="container mt-4">
          <Routes>

            <Route element={<DefaultLayout />}>
              <Route index element={<Index />} />
              <Route path="/home" element={<HomePage />} />
            </Route>


            <Route path="/contacts" element={<Contacts />} />
          </Routes>
        </div>
      </div >
    </BrowserRouter>

  );
}
