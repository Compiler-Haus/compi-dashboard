import { ArrowLeft } from 'lucide-react';
import { Link, Outlet } from 'react-router-dom';
import ServerHeader from '@/components/dashboard/ServerHeader';
import Sidebar from '@/components/dashboard/Sidebar';
import { Button } from '@/components/ui/button';

export default function DashboardLayout() {
    return (
        <div className="min-h-screen bg-background">
            <div className="container mx-auto px-4 py-6">
                {/* Server Header with Back Button */}
                <div className="mb-6">
                    <div className="flex items-center justify-between mb-4">
                        <Button asChild variant="outline" className="flex items-center space-x-2">
                            <Link to="/servers">
                                <ArrowLeft className="w-4 h-4" />
                                <span>Back to Servers</span>
                            </Link>
                        </Button>
                    </div>
                    <ServerHeader />
                </div>

                {/* Main Dashboard Content */}
                <div className="flex space-x-6">
                    {/* Sidebar */}
                    <Sidebar />

                    {/* Main Content */}
                    <div className="flex-1">
                        <Outlet />
                    </div>
                </div>
            </div>
        </div>
    );
}
