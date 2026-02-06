import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import ProtectedRoute from "./routes/ProtectedRoute";
import AdminRoute from "./routes/AdminRoute";
import UserDashboard from "./dashboards/user/UserDashboard";
import AdminDashboard from "./dashboards/admin/AdminDashboard";
import Register from "./pages/Register";
import Profile from "./pages/Profile";

const App = () => (
  <BrowserRouter>
    <AuthProvider>
      <Navbar />
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<Login />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/user/dashboard" element={
          <ProtectedRoute><UserDashboard /></ProtectedRoute>
        }/>

        <Route path="/admin/dashboard" element={
          <AdminRoute><AdminDashboard /></AdminRoute>
        }/>
      </Routes>
    </AuthProvider>
  </BrowserRouter>
);

export default App;

