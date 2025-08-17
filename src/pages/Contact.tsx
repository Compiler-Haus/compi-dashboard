import { HelpCircle, Mail, MessageSquare } from 'lucide-react';
import { useId, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

export default function Contact() {
    const { toast } = useToast();
    const nameId = useId();
    const emailId = useId();
    const messageId = useId();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate form submission
        toast({
            title: 'Message Sent!',
            description: "Thank you for reaching out. We'll get back to you soon.",
        });
        setFormData({ name: '', email: '', message: '' });
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.id]: e.target.value,
        }));
    };

    const contactMethods = [
        {
            icon: Mail,
            title: 'Email Support',
            description: 'Get help with technical issues or billing questions',
            contact: 'support@compi.bot',
        },
        {
            icon: MessageSquare,
            title: 'Discord Server',
            description: 'Join our community server for real-time support',
            contact: 'discord.gg/compi',
        },
        {
            icon: HelpCircle,
            title: 'Knowledge Base',
            description: 'Find answers to common questions and tutorials',
            contact: 'docs.compi.bot',
        },
    ];

    return (
        <div className="container mx-auto px-4 py-12">
            {/* Hero Section */}
            <section className="text-center mb-16">
                <h1 className="text-5xl font-bold mb-6">Get in Touch</h1>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                    Have questions about Compi? We're here to help! Reach out to our team and we'll get back to you as
                    soon as possible.
                </p>
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Contact Form */}
                <Card className="card-gradient shadow-card border-border">
                    <CardHeader>
                        <CardTitle className="text-2xl">Send us a Message</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor={nameId}>Name</Label>
                                <Input
                                    id={nameId}
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Your name"
                                    required
                                    className="bg-background"
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor={emailId}>Email</Label>
                                <Input
                                    id={emailId}
                                    type="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="your.email@example.com"
                                    required
                                    className="bg-background"
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor={messageId}>Message</Label>
                                <Textarea
                                    id={messageId}
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="How can we help you?"
                                    required
                                    rows={6}
                                    className="bg-background"
                                />
                            </div>

                            <Button
                                type="submit"
                                className="w-full bg-gradient-to-r from-primary to-accent hover:opacity-90 text-lg py-6"
                            >
                                Send Message
                            </Button>
                        </form>
                    </CardContent>
                </Card>

                {/* Contact Methods */}
                <div className="space-y-8">
                    <div>
                        <h2 className="text-3xl font-bold mb-6">Other Ways to Reach Us</h2>
                        <p className="text-muted-foreground mb-8">
                            Choose the method that works best for you. Our team is standing by to help!
                        </p>
                    </div>

                    <div className="space-y-6">
                        {contactMethods.map((method, _index) => {
                            const IconComponent = method.icon;
                            return (
                                <Card
                                    key={method.title}
                                    className="card-gradient shadow-card border-border hover:scale-105 transition-smooth"
                                >
                                    <CardContent className="p-6">
                                        <div className="flex items-start space-x-4">
                                            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center">
                                                <IconComponent className="w-6 h-6 text-white" />
                                            </div>
                                            <div className="flex-1">
                                                <h3 className="text-xl font-semibold mb-2">{method.title}</h3>
                                                <p className="text-muted-foreground mb-3">{method.description}</p>
                                                <a
                                                    href={`mailto:${method.contact}`}
                                                    className="text-primary hover:text-accent transition-smooth font-medium"
                                                >
                                                    {method.contact}
                                                </a>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            );
                        })}
                    </div>

                    {/* Response Time */}
                    <Card className="card-gradient shadow-card border-border">
                        <CardContent className="p-6 text-center">
                            <h3 className="text-xl font-semibold mb-2">Response Time</h3>
                            <p className="text-muted-foreground">
                                We typically respond to all inquiries within{' '}
                                <span className="text-primary font-semibold">24 hours</span>. For urgent issues, please
                                join our Discord server for faster support.
                            </p>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
