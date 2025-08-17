import { BarChart3, Home, MessageSquarePlus, Settings, Shield, Users } from 'lucide-react';
import { NavLink, useParams } from 'react-router-dom';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';

const navigation = [
    { name: 'Overview', href: '', icon: Home },
    { name: 'Analytics', href: 'analytics', icon: BarChart3 },
    { name: 'Greeter', href: 'greeter', icon: MessageSquarePlus },
    { name: 'Moderation', href: 'moderation', icon: Shield },
    { name: 'Members', href: 'members', icon: Users },
    { name: 'Settings', href: 'settings', icon: Settings },
];

export default function Sidebar() {
    const { serverId } = useParams();

    return (
        <Card className="w-64 h-full card-gradient shadow-card border-border">
            <div className="p-6">
                <h2 className="text-lg font-semibold mb-6">Dashboard</h2>
                <nav className="space-y-2">
                    {navigation.map((item) => {
                        const IconComponent = item.icon;
                        return (
                            <NavLink
                                key={item.name}
                                to={`/dashboard/${serverId}/${item.href}`}
                                end={item.href === ''}
                                className={({ isActive }) =>
                                    cn(
                                        'flex items-center space-x-3 px-3 py-2 rounded-lg transition-smooth',
                                        isActive
                                            ? 'bg-primary text-primary-foreground'
                                            : 'text-muted-foreground hover:text-foreground hover:bg-secondary/50'
                                    )
                                }
                            >
                                <IconComponent className="w-5 h-5" />
                                <span>{item.name}</span>
                            </NavLink>
                        );
                    })}
                </nav>
            </div>
        </Card>
    );
}
