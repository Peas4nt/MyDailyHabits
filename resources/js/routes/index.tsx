import { Routes, Route, BrowserRouter } from "react-router-dom";
import Signup from "@/pages/Auth/signup";
import Signin from "@/pages/Auth/signin";
import Dashboard from "@/pages/Dashboard/Dashboard";
import AuthLayout from "@/components/layouts/authLayout";
import NoAuthLayout from "@/components/layouts/noAuthLayout";



export default function Router() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<AuthLayout />}>
                    <Route path="/" element={<Dashboard />} />
                </Route>

                <Route element={<NoAuthLayout />}>
                    <Route path="/signin" element={<Signin />} />
                    <Route path="/signup" element={<Signup />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}
