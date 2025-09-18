import "./App.css";
import EmployDetail from "./EmployDetail";
import EmployeeRegistrationForm from "./EmployeeRegistrationForm";
import EmployListing from "./EmployListing";
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<EmployeeRegistrationForm />} />
        <Route path="/employDetail/:id" element={<EmployDetail />} />
        <Route path="/employListing" element={<EmployListing />} />
      </Routes>
    </>
  );
}

export default App;
