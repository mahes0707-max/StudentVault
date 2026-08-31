import { Routes, Route } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import AuthLayout from "../components/auth/AuthLayout";
import DashboardLayout from "../layouts/DashboardLayout";
import Home from "../pages/Home";
import Dashboard from "../pages/Dashboard";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import ForgotPassword from "../pages/auth/ForgotPassword";
import VerifyEmail from "../pages/auth/VerifyEmail";
import MyFiles from "../pages/MyFiles";
import NotFound from "../pages/NotFound";
import Folders from "../pages/Folders";
import Starred from "../pages/Starred";
import Recent from "../pages/Recent";
import Trash from "../pages/Trash";
import Profile from "../pages/Profile";
import Settings from "../pages/Settings";
import Logout from "../pages/auth/Logout";
import Storage from "../components/storage/Storage";
import RecentActivityFullView from "../components/RecentActivity/RecentActivityFullView";
import OAuthSuccess from "../pages/auth/OAuthSuccess";
import FolderDetails from "../pages/FolderDetails";

export default function AppRoutes() {
  return (
    <Routes>

      {/* Main Website */}
      <Route path="/" element={<Home />} />

      {/* Authentication */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/verify-email" element={<VerifyEmail />} />
        <Route path="/logout" element={<Logout />} />
      </Route>

      <Route path="/oauth-success" element={<OAuthSuccess />} />

      <Route path="/dashboard" element={<DashboardLayout />}>

      <Route index element={<Dashboard />} />
      <Route path="my-files" element={<MyFiles />} />
      <Route path="folders" element={<Folders />} />
      <Route path="starred" element={<Starred />} />
      <Route path="recent" element={<Recent />} />
      <Route path="trash" element={<Trash />} />
      <Route path="profile" element={<Profile />} />
      <Route path="settings" element={<Settings />} />
      <Route path="recent-activity" element={<RecentActivityFullView />} />
      <Route path="folders/:folderId" element={<FolderDetails />} />
      
    </Route> 
      <Route path="/storage" element={<Storage />} />
      <Route
        path="/folders/:folderId"
        element={<FolderDetails />}
      />
      
      {/* 404 */}
      <Route path="*" element={<NotFound />} />

    

    </Routes>
  );
}