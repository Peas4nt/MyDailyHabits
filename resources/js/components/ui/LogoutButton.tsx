import { logout } from "@/api/auth/logout";
import { useAuthToken } from "@/hooks/useAuthToken";
import { Button } from "@mui/material";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";


export default function LogoutButton() {
    const navigate = useNavigate();
    const { clearToken } = useAuthToken();

    const mutation  = useMutation({
        mutationFn: logout,
        onSuccess: (res) => {
            clearToken();
            navigate("/signin");
        },
        onError: (err) => {
            console.log(err);
        },
    });

    const onClick = () => {
        mutation.mutate();
    }

    return (
        <Button onClick={onClick} variant="outlined" color="error">Logout</Button>
    )
}
