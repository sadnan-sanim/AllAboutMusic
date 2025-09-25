import { Routes, Route } from "react-router-dom";
import Home from "./pages/Homepage/Home";
import Services from "./pages/Services/Services";
import Staffs from "./pages/Staffs/Staffs";
import Login from "./pages/Login/Login";
import SignUp from "./pages/SignUp/SignUp";
import ServiceDetails from "./pages/Services/ServiceDetails";
import StaffDetails from "./pages/Staffs/StaffDetails";
import AuthProvider from "./context/AuthProvider";
import PrivateOutlet from "./components/PrivateOutlet";
import Dashboard from "./pages/Dashboard/Dashboard";
import StaffDashboard from "./pages/StaffDashboard/StaffDashboard";
import AdminDashboard from "./pages/AdminDashboard/AdminDashboard";
import "../src/App.css";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer } from "react-toastify";
function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/service-details/:id" element={<ServiceDetails />} />

        <Route path="/staffs" element={<Staffs />} />
        <Route path="/staff-details/:id" element={<StaffDetails />} />
        <Route path="/login" element={<Login />} />
        <Route path="/sign-up" element={<SignUp />} />
        <Route path="/" element={<PrivateOutlet />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/staff" element={<StaffDashboard />} />
        </Route>
      </Routes>
      <ToastContainer
        autoClose={2000}
        position="top-right"
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </AuthProvider>
  );
}

export default App;
