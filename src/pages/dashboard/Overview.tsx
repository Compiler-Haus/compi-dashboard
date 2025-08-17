import {
    Activity,
    BarChart3,
    Bot,
    ExternalLink,
    MessageSquare,
    MessageSquarePlus,
    Settings,
    Shield,
    TrendingUp,
    Users,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function Overview() {
    const quickStats = [
        {
            title: 'Total Members',
            value: '1,250',
            change: '+18 today',
            icon: Users,
            color: 'text-primary',
        },
        {
            title: 'Messages Today',
            value: '2,847',
            change: '+12% vs yesterday',
            icon: MessageSquare,
            color: 'text-accent',
        },
        {
            title: 'Active Now',
            value: '234',
            change: '68% of daily peak',
            icon: Activity,
            color: 'text-online',
        },
        {
            title: 'Growth Rate',
            value: '15.2%',
            change: 'Monthly average',
            icon: TrendingUp,
            color: 'text-away',
        },
    ];

    const quickActions = [
        {
            title: 'View Analytics',
            description: 'Detailed server statistics and insights',
            icon: BarChart3,
            href: 'analytics',
            color: 'bg-primary',
        },
        {
            title: 'Configure Greeter',
            description: 'Set up welcome messages for new members',
            icon: MessageSquarePlus,
            href: 'greeter',
            color: 'bg-accent',
        },
        {
            title: 'Moderation Tools',
            description: 'Manage server rules and moderation settings',
            icon: Shield,
            href: 'moderation',
            color: 'bg-online',
        },
        {
            title: 'Bot Settings',
            description: "Configure Compi's behavior and permissions",
            icon: Settings,
            href: 'settings',
            color: 'bg-away',
        },
    ];

    const recentActivity = [
        {
            type: 'member_join',
            user: 'NewGamer123',
            action: 'joined the server',
            time: '2 minutes ago',
            icon: Users,
        },
        {
            type: 'message_milestone',
            user: 'System',
            action: 'Daily message goal reached (2,500 messages)',
            time: '15 minutes ago',
            icon: MessageSquare,
        },
        {
            type: 'moderation',
            user: 'ModeratorBot',
            action: 'Auto-moderated spam message in #general',
            time: '1 hour ago',
            icon: Shield,
        },
        {
            type: 'member_join',
            user: 'ArtLover99',
            action: 'joined the server',
            time: '2 hours ago',
            icon: Users,
        },
    ];

    const botStatus = {
        status: 'online',
        version: 'v2.1.4',
        uptime: '99.9%',
        commands: '127',
        lastUpdate: '2 days ago',
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold mb-2">Dashboard Overview</h1>
                <p className="text-muted-foreground">Welcome back! Here's what's happening in your server.</p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {quickStats.map((stat, _index) => {
                    const IconComponent = stat.icon;
                    return (
                        <Card key={stat.title} className="card-gradient shadow-card border-border">
                            <CardContent className="p-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-muted-foreground text-sm">{stat.title}</p>
                                        <p className="text-2xl font-bold">{stat.value}</p>
                                        <p className="text-sm text-muted-foreground">{stat.change}</p>
                                    </div>
                                    <IconComponent className={`w-8 h-8 ${stat.color}`} />
                                </div>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Quick Actions */}
                <Card className="card-gradient shadow-card border-border">
                    <CardHeader>
                        <CardTitle>Quick Actions</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {quickActions.map((action, _index) => {
                            const IconComponent = action.icon;
                            return (
                                <Link key={action.title} to={action.href}>
                                    <div className="flex items-center space-x-4 p-3 rounded-lg hover:bg-secondary/50 transition-smooth cursor-pointer">
                                        <div
                                            className={`w-10 h-10 rounded-full ${action.color} flex items-center justify-center`}
                                        >
                                            <IconComponent className="w-5 h-5 text-white" />
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="font-medium">{action.title}</h3>
                                            <p className="text-sm text-muted-foreground">{action.description}</p>
                                        </div>
                                        <ExternalLink className="w-4 h-4 text-muted-foreground" />
                                    </div>
                                </Link>
                            );
                        })}
                    </CardContent>
                </Card>

                {/* Bot Status */}
                <Card className="card-gradient shadow-card border-border">
                    <CardHeader>
                        <CardTitle className="flex items-center space-x-2">
                            <Bot className="w-5 h-5" />
                            <span>Bot Status</span>
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-between">
                            <span className="text-muted-foreground">Status</span>
                            <Badge className="bg-online/20 text-online border-online/50">
                                <div className="w-2 h-2 bg-online rounded-full mr-1"></div>
                                Online
                            </Badge>
                        </div>

                        <div className="flex items-center justify-between">
                            <span className="text-muted-foreground">Version</span>
                            <span className="font-medium">{botStatus.version}</span>
                        </div>

                        <div className="flex items-center justify-between">
                            <span className="text-muted-foreground">Uptime</span>
                            <span className="font-medium text-online">{botStatus.uptime}</span>
                        </div>

                        <div className="flex items-center justify-between">
                            <span className="text-muted-foreground">Commands Available</span>
                            <span className="font-medium">{botStatus.commands}</span>
                        </div>

                        <div className="flex items-center justify-between">
                            <span className="text-muted-foreground">Last Update</span>
                            <span className="font-medium">{botStatus.lastUpdate}</span>
                        </div>

                        <Button variant="outline" className="w-full mt-4">
                            View Full Bot Stats
                        </Button>
                    </CardContent>
                </Card>
            </div>

            {/* Recent Activity */}
            <Card className="card-gradient shadow-card border-border">
                <CardHeader>
                    <CardTitle>Recent Activity</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {recentActivity.map((activity, _index) => {
                            const IconComponent = activity.icon;
                            return (
                                <div
                                    key={`${activity.user}-${activity.action}-${activity.time}`}
                                    className="flex items-center space-x-4 p-3 rounded-lg bg-secondary/20"
                                >
                                    <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                                        <IconComponent className="w-4 h-4 text-primary" />
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-sm">
                                            <span className="font-medium">{activity.user}</span> {activity.action}
                                        </p>
                                        <p className="text-xs text-muted-foreground">{activity.time}</p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    <Button variant="outline" className="w-full mt-4">
                        View All Activity
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}
