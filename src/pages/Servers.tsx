import { Check, Crown, Plus, Users } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

interface Server {
    id: string;
    name: string;
    icon: string;
    memberCount: number;
    isOwner: boolean;
    hasBot: boolean;
}

export default function Servers() {
    const navigate = useNavigate();
    const [servers, setServers] = useState<Server[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simulate API call to fetch user's servers
        const fetchServers = async () => {
            const mockServers: Server[] = [
                {
                    id: '1',
                    name: 'Gaming Paradise',
                    icon: '🎮',
                    memberCount: 1250,
                    isOwner: true,
                    hasBot: true,
                },
                {
                    id: '2',
                    name: 'Study Group',
                    icon: '📚',
                    memberCount: 45,
                    isOwner: false,
                    hasBot: false,
                },
                {
                    id: '3',
                    name: 'Art Community',
                    icon: '🎨',
                    memberCount: 890,
                    isOwner: true,
                    hasBot: true,
                },
                {
                    id: '4',
                    name: 'Tech Talk',
                    icon: '💻',
                    memberCount: 567,
                    isOwner: false,
                    hasBot: false,
                },
                {
                    id: '5',
                    name: 'Music Lovers',
                    icon: '🎵',
                    memberCount: 2340,
                    isOwner: false,
                    hasBot: true,
                },
            ];

            setTimeout(() => {
                setServers(mockServers);
                setLoading(false);
            }, 1000);
        };

        fetchServers();
    }, []);

    const handleAddBot = (serverId: string) => {
        // Simulate adding bot to server
        setServers((prev) => prev.map((server) => (server.id === serverId ? { ...server, hasBot: true } : server)));
    };

    const handleProceed = (serverId: string) => {
        navigate(`/dashboard/${serverId}`);
    };

    if (loading) {
        return (
            <div className="container mx-auto px-4 py-12">
                <div className="text-center">
                    <h1 className="text-4xl font-bold mb-8">Loading your servers...</h1>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[...Array(6)].map((_, _i) => (
                            <Card
                                key={crypto.randomUUID()}
                                className="card-gradient shadow-card border-border animate-pulse"
                            >
                                <CardContent className="p-6">
                                    <div className="h-32 bg-muted rounded"></div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-12">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold mb-4">Select a Server</h1>
                <p className="text-xl text-muted-foreground">
                    Choose which Discord server you'd like to manage with Compi
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {servers.map((server) => (
                    <Card
                        key={server.id}
                        className="card-gradient shadow-card border-border hover:scale-105 transition-smooth"
                    >
                        <CardContent className="p-6">
                            <div className="text-center space-y-4">
                                {/* Server Icon */}
                                <div className="w-20 h-20 mx-auto text-4xl bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center">
                                    {server.icon}
                                </div>

                                {/* Server Info */}
                                <div>
                                    <div className="flex items-center justify-center space-x-2 mb-2">
                                        <h3 className="text-xl font-bold truncate">{server.name}</h3>
                                        {server.isOwner && <Crown className="w-5 h-5 text-accent" />}
                                    </div>

                                    <div className="flex items-center justify-center space-x-1 text-muted-foreground text-sm">
                                        <Users className="w-4 h-4" />
                                        <span>{server.memberCount.toLocaleString()} members</span>
                                    </div>
                                </div>

                                {/* Status Badge */}
                                <div className="flex justify-center">
                                    {server.hasBot ? (
                                        <Badge className="bg-online/20 text-online border-online/50">
                                            <Check className="w-3 h-3 mr-1" />
                                            Bot Added
                                        </Badge>
                                    ) : (
                                        <Badge variant="outline" className="border-muted-foreground/50">
                                            Bot Not Added
                                        </Badge>
                                    )}
                                </div>

                                {/* Action Button */}
                                <div className="pt-2">
                                    {server.hasBot ? (
                                        <Button
                                            onClick={() => handleProceed(server.id)}
                                            className="w-full bg-gradient-to-r from-primary to-accent hover:opacity-90"
                                        >
                                            Proceed to Dashboard
                                        </Button>
                                    ) : (
                                        <Button
                                            onClick={() => handleAddBot(server.id)}
                                            variant="outline"
                                            className="w-full hover:bg-primary hover:text-primary-foreground"
                                        >
                                            <Plus className="w-4 h-4 mr-2" />
                                            Add Compi Bot
                                        </Button>
                                    )}
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="text-center mt-12">
                <p className="text-muted-foreground mb-4">
                    Don't see your server? Make sure you have the "Manage Server" permission.
                </p>
                <Button variant="outline">Refresh Server List</Button>
            </div>
        </div>
    );
}
