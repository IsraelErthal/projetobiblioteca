import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import ProtectedRoute from '../components/common/ProtectedRoute';
import Computers from '../pages/Computers';
import Dashboard from '../pages/Dashboard';
import Login from '../pages/Login';
import MyReservations from '../pages/MyReservations';
import Register from '../pages/Register';
import Rooms from '../pages/Rooms';
import AdminApprovals from '../pages/admin/AdminApprovals';
import AdminComputers from '../pages/admin/AdminComputers';
import AdminReports from '../pages/admin/AdminReports';
import AdminRooms from '../pages/admin/AdminRooms';
import AdminUsers from '../pages/admin/AdminUsers';

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route element={<ProtectedRoute />}>
          <Route index element={<Dashboard />} />
          <Route path="rooms" element={<Rooms />} />
          <Route path="computers" element={<Computers />} />
          <Route path="my-reservations" element={<MyReservations />} />
        </Route>
        <Route element={<ProtectedRoute admin />}>
          <Route path="admin" element={<Navigate to="/admin/rooms" replace />} />
          <Route path="admin/rooms" element={<AdminRooms />} />
          <Route path="admin/computers" element={<AdminComputers />} />
          <Route path="admin/approvals" element={<AdminApprovals />} />
          <Route path="admin/users" element={<AdminUsers />} />
          <Route path="admin/reports" element={<AdminReports />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
