import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Toaster as Sonner } from '@/components/ui/sonner';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';

// Layouts
import Layout from './components/layouts/Layout';
import About from './pages/About';
import Contact from './pages/Contact';
import Analytics from './pages/dashboard/Analytics';
import DashboardLayout from './pages/dashboard/DashboardLayout';
import Greeter from './pages/dashboard/Greeter';

// Dashboard Pages
import Overview from './pages/dashboard/Overview';
// Public Pages
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import Servers from './pages/Servers';

const queryClient = new QueryClient();

const App = () => (
    <QueryClientProvider client={queryClient}>
        <TooltipProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
                <Routes>
                    {/* Public Routes */}
                    <Route path="/" element={<Layout />}>
                        <Route index element={<Home />} />
                        <Route path="about" element={<About />} />
                        <Route path="contact" element={<Contact />} />
                    </Route>

                    {/* Auth Required Routes */}
                    <Route path="/servers" element={<Layout />}>
                        <Route index element={<Servers />} />
                    </Route>

                    {/* Dashboard Routes */}
                    <Route path="/dashboard/:serverId" element={<DashboardLayout />}>
                        <Route index element={<Overview />} />
                        <Route path="analytics" element={<Analytics />} />
                        <Route path="greeter" element={<Greeter />} />
                        <Route
                            path="moderation"
                            element={
                                <div className="p-6 text-center text-muted-foreground">
                                    Moderation tools coming soon...
                                </div>
                            }
                        />
                        <Route
                            path="members"
                            element={
                                <div className="p-6 text-center text-muted-foreground">
                                    Member management coming soon...
                                </div>
                            }
                        />
                        <Route
                            path="settings"
                            element={
                                <div className="p-6 text-center text-muted-foreground">
                                    Settings panel coming soon...
                                </div>
                            }
                        />
                    </Route>

                    {/* Catch-all */}
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </BrowserRouter>
        </TooltipProvider>
    </QueryClientProvider>
);

export default App;
