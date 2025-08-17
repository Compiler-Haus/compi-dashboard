import { Crown, Users, Wifi } from 'lucide-react';
import { useParams } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface ServerInfo {
    id: string;
    name: string;
    icon: string;
    memberCount: number;
    isOwner: boolean;
    status: 'online' | 'away' | 'busy' | 'offline';
}

export default function ServerHeader() {
    const { serverId } = useParams();

    // Mock server data - in real app this would come from API
    const serverInfo: ServerInfo = {
        id: serverId || '1',
        name: 'Gaming Paradise',
        icon: '🎮',
        memberCount: 1250,
        isOwner: true,
        status: 'online',
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'online':
                return 'bg-online';
            case 'away':
                return 'bg-away';
            case 'busy':
                return 'bg-busy';
            default:
                return 'bg-offline';
        }
    };

    return (
        <Card className="card-gradient shadow-card border-border">
            <CardContent className="p-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                        {/* Server Icon */}
                        <div className="relative">
                            <div className="w-16 h-16 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center text-2xl">
                                {serverInfo.icon}
                            </div>
                            <div
                                className={cn(
                                    'absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-2 border-card',
                                    getStatusColor(serverInfo.status)
                                )}
                            >
                                <Wifi className="w-3 h-3 text-white m-0.5" />
                            </div>
                        </div>

                        {/* Server Info */}
                        <div>
                            <div className="flex items-center space-x-2">
                                <h1 className="text-2xl font-bold">{serverInfo.name}</h1>
                                {serverInfo.isOwner && <Crown className="w-5 h-5 text-accent" />}
                            </div>
                            <div className="flex items-center space-x-4 text-muted-foreground">
                                <div className="flex items-center space-x-1">
                                    <Users className="w-4 h-4" />
                                    <span>{serverInfo.memberCount.toLocaleString()} members</span>
                                </div>
                                <Badge variant="outline" className="text-xs">
                                    ID: {serverInfo.id}
                                </Badge>
                            </div>
                        </div>
                    </div>

                    {/* Status Indicator */}
                    <div className="text-right">
                        <Badge
                            className={cn(
                                'capitalize',
                                serverInfo.status === 'online'
                                    ? 'bg-online/20 text-online border-online/50'
                                    : 'bg-muted'
                            )}
                        >
                            <div className={cn('w-2 h-2 rounded-full mr-1', getStatusColor(serverInfo.status))}></div>
                            {serverInfo.status}
                        </Badge>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
