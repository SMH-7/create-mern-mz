import { BrowserRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AppRoutes } from "@frontend/core/routes";
import "@frontend/shared/i18n";

interface ApiError {
  status: number;
}

const isApiError = (error: Error): error is Error & ApiError =>
  "status" in error;

const rateLimitStatus = 429;
const maxRetries = 3;
const baseRetryDelayMs = 1000;
const maxRetryDelayMs = 30000;

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 0,
      gcTime: 0,
      refetchOnWindowFocus: false,
      refetchOnMount: true,
      retry: (failureCount, error) => {
        if (isApiError(error) && error.status === rateLimitStatus)
          return failureCount < maxRetries;
        return false;
      },
      retryDelay: (attempt) => {
        const exponentialDelay = baseRetryDelayMs * 2 ** attempt;
        const jitter = exponentialDelay * Math.random();
        return Math.min(exponentialDelay + jitter, maxRetryDelayMs);
      },
    },
  },
});

const App = () => (
  <QueryClientProvider client={queryClient}>
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  </QueryClientProvider>
);

export { App };
