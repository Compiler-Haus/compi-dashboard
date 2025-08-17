import { Bot, Code, Heart, Users } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function About() {
    const stats = [
        { label: 'Active Servers', value: '50,000+' },
        { label: 'Daily Users', value: '2M+' },
        { label: 'Commands Executed', value: '100M+' },
        { label: 'Uptime', value: '99.9%' },
    ];

    const team = [
        {
            name: 'Alex Johnson',
            role: 'Lead Developer',
            description: 'Full-stack developer with 5+ years in Discord bot development.',
        },
        {
            name: 'Sarah Chen',
            role: 'Community Manager',
            description: 'Community expert helping Discord servers grow and thrive.',
        },
        {
            name: 'Mike Rodriguez',
            role: 'DevOps Engineer',
            description: 'Ensuring Compi runs smoothly 24/7 across all servers.',
        },
    ];

    return (
        <div className="container mx-auto px-4 py-12">
            {/* Hero Section */}
            <section className="text-center mb-20">
                <div className="max-w-4xl mx-auto">
                    <Bot className="w-20 h-20 mx-auto mb-8 text-primary" />
                    <h1 className="text-5xl font-bold mb-6">About Compi</h1>
                    <p className="text-xl text-muted-foreground leading-relaxed">
                        Born from a passion for community building, Compi started as a simple moderation bot and evolved
                        into the comprehensive Discord management solution trusted by thousands of servers worldwide.
                    </p>
                </div>
            </section>

            {/* Stats Section */}
            <section className="mb-20">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {stats.map((stat, _index) => (
                        <Card key={stat.label} className="card-gradient shadow-card border-border text-center">
                            <CardContent className="p-6">
                                <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
                                <div className="text-muted-foreground">{stat.label}</div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </section>

            {/* Mission Section */}
            <section className="mb-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-4xl font-bold mb-6">Our Mission</h2>
                        <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                            We believe that every Discord community deserves powerful, reliable tools to help them
                            thrive. Compi was built to bridge the gap between complex server management and
                            user-friendly automation.
                        </p>
                        <p className="text-lg text-muted-foreground leading-relaxed">
                            Our goal is to empower community leaders with the tools they need to create engaging, safe,
                            and fun environments for their members.
                        </p>
                    </div>

                    <Card className="card-gradient shadow-card border-border">
                        <CardContent className="p-8">
                            <div className="space-y-6">
                                <div className="flex items-start space-x-4">
                                    <Heart className="w-8 h-8 text-primary mt-1" />
                                    <div>
                                        <h3 className="text-xl font-semibold mb-2">Community First</h3>
                                        <p className="text-muted-foreground">
                                            Every feature is designed with community needs in mind.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start space-x-4">
                                    <Code className="w-8 h-8 text-primary mt-1" />
                                    <div>
                                        <h3 className="text-xl font-semibold mb-2">Open Development</h3>
                                        <p className="text-muted-foreground">
                                            We listen to feedback and iterate based on user needs.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start space-x-4">
                                    <Users className="w-8 h-8 text-primary mt-1" />
                                    <div>
                                        <h3 className="text-xl font-semibold mb-2">Inclusive Design</h3>
                                        <p className="text-muted-foreground">
                                            Built for servers of all sizes and communities.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </section>

            {/* Team Section */}
            <section>
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold mb-4">Meet the Team</h2>
                    <p className="text-xl text-muted-foreground">The passionate people behind Compi</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {team.map((member, _index) => (
                        <Card key={member.name} className="card-gradient shadow-card border-border">
                            <CardContent className="p-8 text-center">
                                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center">
                                    <span className="text-2xl font-bold text-white">
                                        {member.name
                                            .split(' ')
                                            .map((n) => n[0])
                                            .join('')}
                                    </span>
                                </div>
                                <h3 className="text-xl font-bold mb-2">{member.name}</h3>
                                <p className="text-primary font-medium mb-4">{member.role}</p>
                                <p className="text-muted-foreground">{member.description}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </section>
        </div>
    );
}
