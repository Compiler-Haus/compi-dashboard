import { Bot, Github, MessageCircle, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <footer className="border-t border-border bg-card/30 mt-auto">
            <div className="container mx-auto px-4 py-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="space-y-4">
                        <div className="flex items-center space-x-2">
                            <Bot className="w-6 h-6 text-primary" />
                            <span className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                                Compi
                            </span>
                        </div>
                        <p className="text-muted-foreground text-sm">
                            The ultimate Discord bot for community management and engagement.
                        </p>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-4">Quick Links</h3>
                        <div className="space-y-2">
                            <Link to="/" className="block text-muted-foreground hover:text-primary transition-smooth">
                                Home
                            </Link>
                            <Link
                                to="/about"
                                className="block text-muted-foreground hover:text-primary transition-smooth"
                            >
                                About
                            </Link>
                            <Link
                                to="/contact"
                                className="block text-muted-foreground hover:text-primary transition-smooth"
                            >
                                Contact
                            </Link>
                        </div>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-4">Resources</h3>
                        <div className="space-y-2">
                            <a href="/" className="block text-muted-foreground hover:text-primary transition-smooth">
                                Documentation
                            </a>
                            <a href="/" className="block text-muted-foreground hover:text-primary transition-smooth">
                                Support
                            </a>
                            <a href="/" className="block text-muted-foreground hover:text-primary transition-smooth">
                                Status
                            </a>
                        </div>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-4">Connect</h3>
                        <div className="flex space-x-4">
                            <a href="/" className="text-muted-foreground hover:text-primary transition-smooth">
                                <MessageCircle className="w-5 h-5" />
                            </a>
                            <a href="/" className="text-muted-foreground hover:text-primary transition-smooth">
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a href="/" className="text-muted-foreground hover:text-primary transition-smooth">
                                <Github className="w-5 h-5" />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-border mt-8 pt-8 text-center">
                    <p className="text-muted-foreground text-sm">© 2024 Compi Bot. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
