import { Activity, MessageSquare, TrendingUp, Users } from 'lucide-react';
import { useId } from 'react';
import {
    Bar,
    BarChart,
    CartesianGrid,
    Cell,
    Line,
    LineChart,
    Pie,
    PieChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function Analytics() {
    const gradientId = useId();
    // Mock data for charts
    const memberGrowthData = [
        { name: 'Jan', members: 850 },
        { name: 'Feb', members: 920 },
        { name: 'Mar', members: 1050 },
        { name: 'Apr', members: 1180 },
        { name: 'May', members: 1250 },
    ];

    const messageActivityData = [
        { name: 'Mon', messages: 1200 },
        { name: 'Tue', messages: 1800 },
        { name: 'Wed', messages: 2100 },
        { name: 'Thu', messages: 1900 },
        { name: 'Fri', messages: 2400 },
        { name: 'Sat', messages: 2800 },
        { name: 'Sun', messages: 2200 },
    ];

    const channelActivityData = [
        { name: 'general', value: 35, color: 'hsl(235, 75%, 64%)' },
        { name: 'gaming', value: 25, color: 'hsl(270, 75%, 70%)' },
        { name: 'off-topic', value: 20, color: 'hsl(300, 75%, 65%)' },
        { name: 'announcements', value: 10, color: 'hsl(139, 47%, 56%)' },
        { name: 'other', value: 10, color: 'hsl(220, 9%, 65%)' },
    ];

    const stats = [
        {
            title: 'Total Members',
            value: '1,250',
            change: '+18%',
            changeType: 'positive',
            icon: Users,
        },
        {
            title: 'Messages Today',
            value: '2,847',
            change: '+12%',
            changeType: 'positive',
            icon: MessageSquare,
        },
        {
            title: 'Active Members',
            value: '847',
            change: '+8%',
            changeType: 'positive',
            icon: Activity,
        },
        {
            title: 'Growth Rate',
            value: '15.2%',
            change: '+2.1%',
            changeType: 'positive',
            icon: TrendingUp,
        },
    ];

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold mb-2">Analytics</h1>
                <p className="text-muted-foreground">Insights and statistics about your Discord server</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, _index) => {
                    const IconComponent = stat.icon;
                    return (
                        <Card key={stat.title} className="card-gradient shadow-card border-border">
                            <CardContent className="p-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-muted-foreground text-sm">{stat.title}</p>
                                        <p className="text-2xl font-bold">{stat.value}</p>
                                        <p
                                            className={`text-sm ${
                                                stat.changeType === 'positive' ? 'text-online' : 'text-destructive'
                                            }`}
                                        >
                                            {stat.change} from last month
                                        </p>
                                    </div>
                                    <div className="w-12 h-12 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center">
                                        <IconComponent className="w-6 h-6 text-white" />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Member Growth Chart */}
                <Card className="card-gradient shadow-card border-border">
                    <CardHeader>
                        <CardTitle>Member Growth</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ResponsiveContainer width="100%" height={300}>
                            <LineChart data={memberGrowthData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220 13% 25%)" />
                                <XAxis dataKey="name" stroke="hsl(220 9% 65%)" />
                                <YAxis stroke="hsl(220 9% 65%)" />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: 'hsl(220 13% 20%)',
                                        border: '1px solid hsl(220 13% 25%)',
                                        borderRadius: '8px',
                                    }}
                                />
                                <Line
                                    type="monotone"
                                    dataKey="members"
                                    stroke="hsl(235 75% 64%)"
                                    strokeWidth={3}
                                    dot={{ fill: 'hsl(235 75% 64%)', strokeWidth: 2 }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                {/* Message Activity Chart */}
                <Card className="card-gradient shadow-card border-border">
                    <CardHeader>
                        <CardTitle>Weekly Message Activity</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={messageActivityData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220 13% 25%)" />
                                <XAxis dataKey="name" stroke="hsl(220 9% 65%)" />
                                <YAxis stroke="hsl(220 9% 65%)" />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: 'hsl(220 13% 20%)',
                                        border: '1px solid hsl(220 13% 25%)',
                                        borderRadius: '8px',
                                    }}
                                />
                                <Bar dataKey="messages" fill="url(#colorGradient)" radius={[4, 4, 0, 0]} />
                                <defs>
                                    <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="hsl(235 75% 64%)" stopOpacity={0.8} />
                                        <stop offset="95%" stopColor="hsl(270 75% 70%)" stopOpacity={0.2} />
                                    </linearGradient>
                                </defs>
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
            </div>

            {/* Channel Activity Pie Chart */}
            <Card className="card-gradient shadow-card border-border">
                <CardHeader>
                    <CardTitle>Channel Activity Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex flex-col lg:flex-row items-center space-y-4 lg:space-y-0 lg:space-x-8">
                        <ResponsiveContainer width="100%" height={300} className="lg:w-1/2">
                            <PieChart>
                                <Pie
                                    data={channelActivityData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={120}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {channelActivityData.map((entry, _index) => (
                                        <Cell key={entry.name} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: 'hsl(220 13% 20%)',
                                        border: '1px solid hsl(220 13% 25%)',
                                        borderRadius: '8px',
                                    }}
                                />
                            </PieChart>
                        </ResponsiveContainer>

                        <div className="space-y-3 lg:w-1/2">
                            {channelActivityData.map((channel, _index) => (
                                <div key={channel.name} className="flex items-center space-x-3">
                                    <div
                                        className="w-4 h-4 rounded-full"
                                        style={{ backgroundColor: channel.color }}
                                    ></div>
                                    <span className="text-muted-foreground">#{channel.name}</span>
                                    <span className="ml-auto font-medium">{channel.value}%</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
