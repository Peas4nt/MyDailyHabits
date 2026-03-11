import { Navigate, Outlet } from "react-router-dom";
import { useAuthToken } from "@/hooks/useAuthToken";

const AuthLayout = () => {
    const { getToken } = useAuthToken();
    const token = getToken();

    if (!token) {
        return <Navigate to="/signin" replace />;
    }

    return <Outlet />;
};

export default AuthLayout;
