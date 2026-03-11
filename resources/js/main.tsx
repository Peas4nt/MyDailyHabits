import ReactDOM from "react-dom/client";
import "@fontsource/roboto/300.css";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";
import "@css/app.css";
import App from "@/App";


ReactDOM.createRoot(
    document.getElementById('app') as HTMLElement
).render(<App />)
