import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster as HotToast } from "react-hot-toast";
import { AppRouter } from "./routes/app-router";
import { RouterProvider } from "react-router-dom";

import { AuthProvider } from "./context/auth-context";

const queryClient = new QueryClient();

const App = () => {
    return (
        <QueryClientProvider client={queryClient}>
            <AuthProvider>
                <HotToast position="top-right" richColors />
                <RouterProvider router={AppRouter} />
            </AuthProvider>
        </QueryClientProvider>
    )
}

export default App