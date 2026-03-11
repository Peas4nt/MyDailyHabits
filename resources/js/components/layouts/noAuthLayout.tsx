import { Navigate, Outlet } from "react-router-dom";
import { useAuthToken } from "@/hooks/useAuthToken";

const NoAuthLayout = () => {
    const { getToken } = useAuthToken();
    const token = getToken();

    if (token) {
        return <Navigate to="/" replace />;
    }

    return <Outlet />;
};

export default NoAuthLayout;
