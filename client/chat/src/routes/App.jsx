import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import HomeLayout from "../pages/HomeLayout";
import LoginPage from "../pages/LoginPage";
import ProfilePage from "../pages/ProfilePage";
import RegisterPage from "../pages/Register";
import SettingsTheme from "../pages/SettingTheme";
import { Loader } from "lucide-react";
import { useAuthStore } from "../store/useAuthStore";
import { useEffect } from "react";
export default function App() {
  const {authUser, checkAuth, isCheckingAuth} = useAuthStore();
  
  useEffect(() => {
    checkAuth();
  }, [checkAuth]);
  if(isCheckingAuth && !authUser) {
    return <div className="flex items-center justify-center h-screen">กำลังตรวจสอบสิทธิ์ <Loader className="w-10 h-10 animate-spin"/></div>;
  }
  return ( 
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomeLayout />} />
          <Route path="/login" element={!authUser ? <LoginPage /> : <Navigate to="/" replace />} />
          <Route path="/register" element={!authUser ? <RegisterPage /> : <Navigate to="/" replace />} />
          <Route path="/profile" element={!authUser ? <Navigate to="/login" replace /> : <ProfilePage />} />
          <Route path="/settings" element={<SettingsTheme />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
  );
}
