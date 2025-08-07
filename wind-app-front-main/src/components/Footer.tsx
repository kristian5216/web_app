import { NavLink } from "react-router-dom";
import TripOriginIcon from "@mui/icons-material/TripOrigin";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import PermIdentityOutlinedIcon from "@mui/icons-material/PermIdentityOutlined";
import EditNoteOutlinedIcon from "@mui/icons-material/EditNoteOutlined";

const Footer = () => {
  return (
    <div className="w-full max-w-md bg-gradient-to-r from-custom-primary to-custom-secondary border-t border-white/20 sticky bottom-0 z-10 shadow-2xl shadow-custom-primary/30">
      <div className="flex justify-between items-center px-3 py-2">
        <NavLink
          id="footer"
          className={({ isActive }) =>
            `relative flex-1 flex flex-col items-center justify-center p-2 rounded-xl transition-all duration-500 ease-out transform hover:scale-105 hover:rotate-1 ${
              isActive
                ? "text-white bg-white/20 backdrop-blur-md shadow-lg shadow-white/30 border border-white/30 animate-pulse"
                : "text-white/80 hover:text-white hover:bg-white/10 backdrop-blur-sm"
            }`
          }
          to="/calendar"
        >
          {({ isActive }) => (
            <div className="flex flex-col items-center space-y-1">
              <div className={`p-2 rounded-full transition-all duration-500 ${
                isActive 
                  ? "bg-gradient-to-br from-custom-accent to-custom-primary shadow-lg shadow-custom-accent/50 animate-bounce" 
                  : "hover:bg-gradient-to-br hover:from-custom-accent/20 hover:to-custom-primary/20 hover:shadow-lg"
              }`}>
                <CalendarMonthOutlinedIcon className="text-lg" />
              </div>
              <p className="text-xs font-bold tracking-wide">カレンダー</p>
            </div>
          )}
        </NavLink>
        <NavLink
          id="footer"
          className={({ isActive }) =>
            `relative flex-1 flex flex-col items-center justify-center p-2 rounded-xl transition-all duration-500 ease-out transform hover:scale-105 hover:-rotate-1 ${
              isActive
                ? "text-white bg-white/20 backdrop-blur-md shadow-lg shadow-white/30 border border-white/30 animate-pulse"
                : "text-white/80 hover:text-white hover:bg-white/10 backdrop-blur-sm"
            }`
          }
          to="/departure"
        >
          {({ isActive }) => (
            <div className="flex flex-col items-center space-y-1">
              <div className={`p-2 rounded-full transition-all duration-500 ${
                isActive 
                  ? "bg-gradient-to-br from-custom-light to-custom-accent shadow-lg shadow-custom-light/50 animate-bounce" 
                  : "hover:bg-gradient-to-br hover:from-custom-light/20 hover:to-custom-accent/20 hover:shadow-lg"
              }`}>
                <TripOriginIcon className="text-lg" />
              </div>
              <p className="text-xs font-bold tracking-wide">出艇</p>
            </div>
          )}
        </NavLink>
        <NavLink
          id="footer1"
          className={({ isActive }) =>
            `relative flex-1 flex flex-col items-center justify-center p-2 rounded-xl transition-all duration-500 ease-out transform hover:scale-105 hover:rotate-1 ${
              isActive
                ? "text-white bg-white/20 backdrop-blur-md shadow-lg shadow-white/30 border border-white/30 animate-pulse"
                : "text-white/80 hover:text-white hover:bg-white/10 backdrop-blur-sm"
            }`
          }
          to="/windNote"
        >
          {({ isActive }) => (
            <div className="flex flex-col items-center space-y-1">
              <div className={`p-2 rounded-full transition-all duration-500 ${
                isActive 
                  ? "bg-gradient-to-br from-custom-lighter to-custom-light shadow-lg shadow-custom-lighter/50 animate-bounce" 
                  : "hover:bg-gradient-to-br hover:from-custom-lighter/20 hover:to-custom-light/20 hover:shadow-lg"
              }`}>
                <EditNoteOutlinedIcon className="text-lg" />
              </div>
              <p className="text-xs font-bold tracking-wide">ノート</p>
            </div>
          )}
        </NavLink>
        <NavLink
          id="footer"
          className={({ isActive }) =>
            `relative flex-1 flex flex-col items-center justify-center p-2 rounded-xl transition-all duration-500 ease-out transform hover:scale-105 hover:-rotate-1 ${
              isActive
                ? "text-white bg-white/20 backdrop-blur-md shadow-lg shadow-white/30 border border-white/30 animate-pulse"
                : "text-white/80 hover:text-white hover:bg-white/10 backdrop-blur-sm"
            }`
          }
          to="/myPage/intra"
        >
          {({ isActive }) => (
            <div className="flex flex-col items-center space-y-1">
              <div className={`p-2 rounded-full transition-all duration-500 ${
                isActive 
                  ? "bg-gradient-to-br from-custom-secondary to-custom-dark shadow-lg shadow-custom-secondary/50 animate-bounce" 
                  : "hover:bg-gradient-to-br hover:from-custom-secondary/20 hover:to-custom-dark/20 hover:shadow-lg"
              }`}>
                <PermIdentityOutlinedIcon className="text-lg" />
              </div>
              <p className="text-xs font-bold tracking-wide">マイページ</p>
            </div>
          )}
        </NavLink>
      </div>
    </div>
  );
};

export default Footer;
