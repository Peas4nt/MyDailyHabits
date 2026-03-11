import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import Alert from "@mui/material/Alert";
import AuthLayout from "@/components/ui/AuthLayout";
import ThemeToggle from "@/components/ui/ThemeToggle";
import PasswordField from "@/components/ui/PasswordField";
import { login } from "@/api/auth/login";
import { Link, useNavigate } from "react-router-dom";
import { useAuthToken } from "@/hooks/useAuthToken";

const signinSchema = z.object({
    email: z.email("Invalid email").min(1, "Enter email"),
    password: z.string(),
});

type SigninFormData = z.infer<typeof signinSchema>;

export default function Signin() {
    const navigate = useNavigate();
    const { setToken } = useAuthToken();

    const {
        register: loginField,
        handleSubmit,
        formState: { errors },
        setError,
    } = useForm<SigninFormData>({
        resolver: zodResolver(signinSchema),
        defaultValues: {
            email: "",
            password: "",
        },
    });

    const mutation = useMutation({
        mutationFn: login,
        onSuccess: (res) => {
            const token = res?.data?.token;

            if (token) {
                setToken(token);
                navigate("/");
            }
        },
        onError: (err: {
            response?: {
                data?: { message?: string; errors?: Record<string, string[]> };
            };
        }) => {
            const msg = err.response?.data?.message;
            const errs = err.response?.data?.errors;
            if (msg) setError("root", { message: msg });
            if (errs?.email) setError("email", { message: errs.email[0] });
            if (errs?.password)
                setError("password", { message: errs.password[0] });
        },
    });

    const onSubmit = (data: SigninFormData) => {
        mutation.mutate({
            email: data.email,
            password: data.password,
        });
    };

    return (
        <AuthLayout topRight={<ThemeToggle />}>
            <Typography variant="h4" sx={{ mb: 1, fontWeight: 700 }}>
                Sign in
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 3 }}>
                Fill in the form to create an account
            </Typography>

            <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
                {mutation.isError && (
                    <Alert severity="error" sx={{ mb: 2 }}>
                        {mutation.error && "Login failed"}
                    </Alert>
                )}

                {mutation.isSuccess && (
                    <Alert sx={{ mb: 2 }}>Login success!</Alert>
                )}

                <TextField
                    {...loginField("email")}
                    label="Email"
                    type="email"
                    fullWidth
                    autoComplete="email"
                    error={!!errors.email}
                    helperText={errors.email?.message}
                    sx={{ mb: 2 }}
                />

                <PasswordField
                    {...loginField("password")}
                    label="Password"
                    autoComplete="new-password"
                    error={!!errors.password}
                    helperText={errors.password?.message}
                    sx={{ mb: 2 }}
                />

                <Button
                    type="submit"
                    variant="contained"
                    fullWidth
                    size="large"
                    disabled={mutation.isPending}
                    sx={{ mb: 2 }}
                >
                    {mutation.isPending ? "Submitting…" : "Sign in"}
                </Button>

                <Typography sx={{ textAlign: "center" }}>
                    Don't have an account?{" "}
                    <Link
                        to="/signup"
                        style={{ color: "#1976d2", textDecoration: "none" }}
                    >
                        Sign up
                    </Link>
                </Typography>
            </Box>
        </AuthLayout>
    );
}
