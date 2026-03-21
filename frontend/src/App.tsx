import { RouterProvider } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'sonner';
import { AuthProvider } from '@contexts/AuthContext';
import { NotificationProvider } from '@contexts/NotificationContext';
import { router } from './routes';
import './index.css';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      retry: 1,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <NotificationProvider>
          <RouterProvider router={router} />
        </NotificationProvider>
        <Toaster
          position="bottom-center"
          toastOptions={{
            classNames: {
              toast: 'font-body rounded-xl border border-border bg-card shadow-elevated',
              title: 'font-semibold text-foreground',
              description: 'text-muted-foreground',
            },
          }}
        />
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
