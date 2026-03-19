import { Link } from "react-router-dom";
import { LogIn, Settings, UserRound, MessageSquare } from "lucide-react";
import { useAuthStore } from "../store/useAuthStore";
import { Loader } from "lucide-react";
import { useEffect } from "react";
export default function Topbar({ active = "home" }) {
    const {authUser, checkAuth, isCheckingAuth} = useAuthStore();
    
    useEffect(() => {
      checkAuth();
    }, [checkAuth]);
    if(isCheckingAuth && !authUser) {
      return <div className="flex items-center justify-center h-screen">กำลังตรวจสอบสิทธิ์ <Loader className="w-10 h-10 animate-spin"/></div>;
    }

    const {logout} = useAuthStore();

    const handleLogout = () => {
      logout();
    };
  const Btn = ({ id, label, icon, to = "#" }) => (
    <Link
      to={to}
      className={`btn btn-ghost btn-sm gap-2 ${
        active === id ? "btn-active" : ""
      }`}
    >
      {icon}
      {label}
    </Link>
  );

  return (
    <div className="navbar bg-base-200/80 backdrop-blur border-b border-base-300 px-4">
      <div className="flex-1 gap-2">
        <Link to="/chat" className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-base-300 grid place-items-center">
            <svg
              viewBox="0 0 24 24"
              className="w-5 h-5 text-base-content/70"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z" />
            </svg>
          </div>
          <span className="font-semibold text-lg">SE Chat</span>
        </Link>
      </div>

      <div className="flex-none gap-1">
        <Btn
          id="home"
          label="Chat"
          to="/chat"
          icon={
            <MessageSquare size={16} />
          }
        />
        <Btn
          id="settings"
          label="Settings"
          to="/settings"
          icon={
            <Settings size={16} />
          }
        />

        {!authUser ? null : <Btn
          id="profile"
          label="Profile"
          to="/profile"
          icon={
            <UserRound size={16} />
          }
        />}

{!authUser ? <Link to="/login" className="btn btn-ghost btn-sm gap-2">
          <LogIn size={16} />
          Login
        </Link> : 
           <button onClick={handleLogout} className="btn btn-ghost btn-sm gap-2">logout</button>
        }
       
      </div>
    </div>
  );
}
