import { Bot, LogOut } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';

export default function Header() {
    const location = useLocation();
    const navigate = useNavigate();
    const isLoggedIn = location.pathname.startsWith('/servers') || location.pathname.startsWith('/dashboard');

    const handleLogout = () => {
        // Simulate logout
        navigate('/');
    };

    const handleLogin = () => {
        // Simulate Discord OAuth - in real app this would redirect to Discord
        navigate('/servers');
    };

    return (
        <header className="border-b border-border bg-card/50 backdrop-blur-md">
            <div className="container mx-auto px-4 py-4">
                <nav className="flex items-center justify-between">
                    <Link to="/" className="flex items-center space-x-2 text-2xl font-bold">
                        <img src={'/compi-logo-125-transparent.png'} alt={'Compi Bot Logo'}  width={100} height={100}/>
                        <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                            Compi
                        </span>
                    </Link>

                    <div className="flex items-center space-x-6">
                        <Link
                            to="/"
                            className={`hover:text-primary transition-smooth ${
                                location.pathname === '/' ? 'text-primary' : 'text-muted-foreground'
                            }`}
                        >
                            Home
                        </Link>

                        {isLoggedIn && (
                            <Link
                                to="/servers"
                                className={`hover:text-primary transition-smooth ${
                                    location.pathname === '/servers' || location.pathname.startsWith('/dashboard')
                                        ? 'text-primary'
                                        : 'text-muted-foreground'
                                }`}
                            >
                                Servers
                            </Link>
                        )}

                        <Link
                            to="/about"
                            className={`hover:text-primary transition-smooth ${
                                location.pathname === '/about' ? 'text-primary' : 'text-muted-foreground'
                            }`}
                        >
                            About
                        </Link>
                        <Link
                            to="/contact"
                            className={`hover:text-primary transition-smooth ${
                                location.pathname === '/contact' ? 'text-primary' : 'text-muted-foreground'
                            }`}
                        >
                            Contact
                        </Link>

                        {isLoggedIn ? (
                            <Button variant="outline" onClick={handleLogout} className="flex items-center space-x-2">
                                <LogOut className="w-4 h-4" />
                                <span>Logout</span>
                            </Button>
                        ) : (
                            <Button onClick={handleLogin} className="flex items-center space-x-2">
                                <Bot className="w-4 h-4" />
                                <span>Login with Discord</span>
                            </Button>
                        )}
                    </div>
                </nav>
            </div>
        </header>
    );
}
