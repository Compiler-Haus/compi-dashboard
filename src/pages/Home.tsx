import { ArrowRight, Bot, Shield, Users, Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function Home() {
    const navigate = useNavigate();

    const handleDiscordLogin = () => {
        // Simulate Discord OAuth - in real app this would redirect to Discord
        navigate('/servers');
    };

    const features = [
        {
            icon: Shield,
            title: 'Moderation',
            description: 'Advanced moderation tools to keep your server safe and clean.',
        },
        {
            icon: Zap,
            title: 'Automation',
            description: 'Automate repetitive tasks and streamline your server management.',
        },
        {
            icon: Users,
            title: 'Community',
            description: 'Engage your community with fun games and interactive features.',
        },
    ];

    return (
        <div className="container mx-auto px-4">
            {/* Hero Section */}
            <section className="py-20 text-center">
                <div className="max-w-4xl mx-auto space-y-8">
                    <div className="relative">
                        <div className="hero-gradient rounded-3xl p-12 glow-primary">
                            <Bot className="w-20 h-20 mx-auto mb-6 text-white" />
                            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">Meet Compi</h1>
                            <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto">
                                The most powerful Discord bot for managing and growing your community
                            </p>
                            <Button
                                onClick={handleDiscordLogin}
                                size="lg"
                                className="bg-white text-primary hover:bg-white/90 text-lg px-8 py-6 rounded-xl shadow-card transition-smooth"
                            >
                                <Bot className="w-6 h-6 mr-2" />
                                Log in with Discord
                                <ArrowRight className="w-6 h-6 ml-2" />
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold mb-4">Why Choose Compi?</h2>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                        Powerful features designed to make Discord server management effortless
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {features.map((feature, _index) => {
                        const IconComponent = feature.icon;
                        return (
                            <Card
                                key={feature.title}
                                className="card-gradient shadow-card border-border hover:scale-105 transition-smooth"
                            >
                                <CardContent className="p-8 text-center">
                                    <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center">
                                        <IconComponent className="w-8 h-8 text-white" />
                                    </div>
                                    <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                                    <p className="text-muted-foreground">{feature.description}</p>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20">
                <Card className="card-gradient shadow-card border-border">
                    <CardContent className="p-12 text-center">
                        <h2 className="text-4xl font-bold mb-4">Ready to Get Started?</h2>
                        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                            Join thousands of Discord communities already using Compi to enhance their servers
                        </p>
                        <Button
                            onClick={handleDiscordLogin}
                            size="lg"
                            className="bg-gradient-to-r from-primary to-accent hover:opacity-90 text-lg px-8 py-6 rounded-xl transition-smooth"
                        >
                            Add to Discord
                            <ArrowRight className="w-6 h-6 ml-2" />
                        </Button>
                    </CardContent>
                </Card>
            </section>
        </div>
    );
}
