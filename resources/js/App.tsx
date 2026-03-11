import Router from "@routes";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeModeProvider } from "@/theme/ThemeModeContext";

const queryClient = new QueryClient();

const App = () => {
    return (
        <QueryClientProvider client={queryClient}>
            <ThemeModeProvider>
                <Router />
            </ThemeModeProvider>
        </QueryClientProvider>
    );
};

export default App;
