import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import Alert from "@mui/material/Alert";
import { register } from "@api/auth/register";
import AuthLayout from "@/components/ui/AuthLayout";
import ThemeToggle from "@/components/ui/ThemeToggle";
import PasswordField from "@/components/ui/PasswordField";
import { useAuthToken } from "@/hooks/useAuthToken";
import { Link, useNavigate } from "react-router-dom";

const signupSchema = z
    .object({
        username: z
            .string()
            .min(3, "Username must be at least 3 characters")
            .max(20, "Username must be at most 20 characters"),
        email: z.email("Invalid email").min(1, "Enter email"),
        password: z
            .string()
            .min(6, "At least 6 characters")
            .regex(/[A-Z]/, "At least one uppercase letter")
            .regex(/\d/, "At least one digit"),
        repeatPassword: z.string().min(1, "Repeat password"),
    })
    .refine((data) => data.password === data.repeatPassword, {
        message: "Passwords do not match",
        path: ["repeatPassword"],
    });

type SignupFormData = z.infer<typeof signupSchema>;

export default function Signup() {
    const navigate = useNavigate();
    const { setToken } = useAuthToken();
    const {
        register: registerField,
        handleSubmit,
        formState: { errors },
        setError,
    } = useForm<SignupFormData>({
        resolver: zodResolver(signupSchema),
        defaultValues: {
            username: "",
            email: "",
            password: "",
            repeatPassword: "",
        },
    });

    const mutation = useMutation({
        mutationFn: register,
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

    const onSubmit = (data: SignupFormData) => {
        mutation.mutate({
            username: data.username,
            email: data.email,
            password: data.password,
        });
    };

    return (
        <AuthLayout topRight={<ThemeToggle />}>
            <Typography variant="h4" sx={{ mb: 1, fontWeight: 700 }}>
                Sign up
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 3 }}>
                Fill in the form to create an account
            </Typography>

            <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
                {mutation.isError && (
                    <Alert severity="error" sx={{ mb: 2 }}>
                        {mutation.error && "Registration failed"}
                    </Alert>
                )}

                {mutation.isSuccess && (
                    <Alert sx={{ mb: 2 }}>Registration success!</Alert>
                )}

                <TextField
                    {...registerField("username")}
                    label="Username"
                    type="text"
                    fullWidth
                    autoComplete="username"
                    error={!!errors.username}
                    helperText={errors.username?.message}
                    sx={{ mb: 2 }}
                />

                <TextField
                    {...registerField("email")}
                    label="Email"
                    type="email"
                    fullWidth
                    autoComplete="email"
                    error={!!errors.email}
                    helperText={errors.email?.message}
                    sx={{ mb: 2 }}
                />

                <PasswordField
                    {...registerField("password")}
                    label="Password"
                    autoComplete="new-password"
                    error={!!errors.password}
                    helperText={errors.password?.message}
                    sx={{ mb: 2 }}
                />

                <PasswordField
                    {...registerField("repeatPassword")}
                    label="Repeat password"
                    autoComplete="new-password"
                    error={!!errors.repeatPassword}
                    helperText={errors.repeatPassword?.message}
                    sx={{ mb: 3 }}
                />

                <Button
                    type="submit"
                    variant="contained"
                    fullWidth
                    size="large"
                    disabled={mutation.isPending}
                    sx={{ mb: 2 }}
                >
                    {mutation.isPending ? "Submitting…" : "Sign up"}
                </Button>

                <Typography sx={{ textAlign: "center" }}>
                    Already have an account?{" "}
                    <Link
                        to="/signin"
                        style={{ color: "#1976d2", textDecoration: "none" }}
                    >
                        Sign in
                    </Link>
                </Typography>
            </Box>
        </AuthLayout>
    );
}
