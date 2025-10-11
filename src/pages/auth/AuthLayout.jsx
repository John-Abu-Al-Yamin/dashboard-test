import { Outlet } from "react-router-dom";

const AuthLayout = () => {
  
  return (
    <div className={`flex items-center justify-center h-screen bg-background dark:bg-background }`}>
      <Outlet />
    </div>
  );
};

export default AuthLayout;
