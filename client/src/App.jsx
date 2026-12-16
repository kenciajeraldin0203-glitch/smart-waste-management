import { Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './AuthContext.jsx';
import Navbar from './components/Navbar.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import ReportGarbage from './pages/ReportGarbage.jsx';
import MyReports from './pages/MyReports.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';

function HomeRedirect(){const {user}=useAuth();return <Navigate to={user?(user.role==='admin'?'/admin':'/my-reports'):'/login'} replace/>;}
function AppLayout(){return <><Navbar/><Routes>
  <Route path="/" element={<HomeRedirect/>}/><Route path="/login" element={<Login/>}/><Route path="/register" element={<Register/>}/>
  <Route path="/report" element={<ProtectedRoute><ReportGarbage/></ProtectedRoute>}/>
  <Route path="/my-reports" element={<ProtectedRoute><MyReports/></ProtectedRoute>}/>
  <Route path="/admin" element={<ProtectedRoute admin><AdminDashboard/></ProtectedRoute>}/>
  <Route path="*" element={<HomeRedirect/>}/>
</Routes></>;}
export default function App(){return <AuthProvider><AppLayout/></AuthProvider>;}
