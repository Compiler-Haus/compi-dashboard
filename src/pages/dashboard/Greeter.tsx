import { Eye, MessageSquarePlus, Save } from 'lucide-react';
import { useId, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

export default function Greeter() {
    const { toast } = useToast();
    const enabledId = useId();
    const messageId = useId();
    const dmEnabledId = useId();
    const dmMessageId = useId();
    const embedEnabledId = useId();
    const embedTitleId = useId();
    const embedColorId = useId();
    const [settings, setSettings] = useState({
        enabled: true,
        channel: 'general',
        message:
            "Welcome to **{server}**, {user}! 🎉\n\nWe're glad to have you here. Please read our rules in #rules and don't hesitate to introduce yourself!",
        dmEnabled: false,
        dmMessage: 'Welcome to {server}! Thanks for joining our community.',
        embedEnabled: true,
        embedColor: '#5865F2',
        embedTitle: 'Welcome!',
        roleToAssign: 'member',
    });

    const channels = [
        { id: 'general', name: 'general' },
        { id: 'welcome', name: 'welcome' },
        { id: 'lobby', name: 'lobby' },
        { id: 'announcements', name: 'announcements' },
    ];

    const roles = [
        { id: 'member', name: 'Member' },
        { id: 'newcomer', name: 'Newcomer' },
        { id: 'verified', name: 'Verified' },
        { id: 'none', name: 'No role' },
    ];

    const handleSave = () => {
        // Simulate API call to save settings
        toast({
            title: 'Settings Saved!',
            description: 'Your greeter configuration has been updated.',
        });
    };

    const previewMessage = settings.message
        .replace('{server}', 'Gaming Paradise')
        .replace('{user}', '@NewUser')
        .replace('**', '');

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold mb-2">Greeter Settings</h1>
                <p className="text-muted-foreground">Configure welcome messages for new members joining your server</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Settings Form */}
                <div className="space-y-6">
                    {/* Basic Settings */}
                    <Card className="card-gradient shadow-card border-border">
                        <CardHeader>
                            <CardTitle className="flex items-center space-x-2">
                                <MessageSquarePlus className="w-5 h-5" />
                                <span>Basic Settings</span>
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <Label htmlFor={enabledId}>Enable Greeter</Label>
                                    <p className="text-sm text-muted-foreground">
                                        Send welcome messages to new members
                                    </p>
                                </div>
                                <Switch
                                    id={enabledId}
                                    checked={settings.enabled}
                                    onCheckedChange={(checked) =>
                                        setSettings((prev) => ({ ...prev, enabled: checked }))
                                    }
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="channel">Welcome Channel</Label>
                                <Select
                                    value={settings.channel}
                                    onValueChange={(value) => setSettings((prev) => ({ ...prev, channel: value }))}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select a channel" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {channels.map((channel) => (
                                            <SelectItem key={channel.id} value={channel.id}>
                                                #{channel.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor={messageId}>Welcome Message</Label>
                                <Textarea
                                    id={messageId}
                                    value={settings.message}
                                    onChange={(e) => setSettings((prev) => ({ ...prev, message: e.target.value }))}
                                    placeholder="Enter your welcome message..."
                                    rows={4}
                                    className="bg-background"
                                />
                                <p className="text-xs text-muted-foreground">
                                    Use {'{user}'} for the user mention and {'{server}'} for the server name
                                </p>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Advanced Settings */}
                    <Card className="card-gradient shadow-card border-border">
                        <CardHeader>
                            <CardTitle>Advanced Settings</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <Label htmlFor={dmEnabledId}>Send DM to User</Label>
                                    <p className="text-sm text-muted-foreground">
                                        Also send a direct message to the new member
                                    </p>
                                </div>
                                <Switch
                                    id={dmEnabledId}
                                    checked={settings.dmEnabled}
                                    onCheckedChange={(checked) =>
                                        setSettings((prev) => ({ ...prev, dmEnabled: checked }))
                                    }
                                />
                            </div>

                            {settings.dmEnabled && (
                                <div className="space-y-2">
                                    <Label htmlFor={dmMessageId}>DM Message</Label>
                                    <Textarea
                                        id={dmMessageId}
                                        value={settings.dmMessage}
                                        onChange={(e) =>
                                            setSettings((prev) => ({ ...prev, dmMessage: e.target.value }))
                                        }
                                        placeholder="Enter your DM message..."
                                        rows={3}
                                        className="bg-background"
                                    />
                                </div>
                            )}

                            <div className="space-y-2">
                                <Label htmlFor="roleToAssign">Auto-assign Role</Label>
                                <Select
                                    value={settings.roleToAssign}
                                    onValueChange={(value) => setSettings((prev) => ({ ...prev, roleToAssign: value }))}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select a role" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {roles.map((role) => (
                                            <SelectItem key={role.id} value={role.id}>
                                                {role.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="flex items-center justify-between">
                                <div>
                                    <Label htmlFor={embedEnabledId}>Use Embed Format</Label>
                                    <p className="text-sm text-muted-foreground">
                                        Display welcome message as a rich embed
                                    </p>
                                </div>
                                <Switch
                                    id={embedEnabledId}
                                    checked={settings.embedEnabled}
                                    onCheckedChange={(checked) =>
                                        setSettings((prev) => ({ ...prev, embedEnabled: checked }))
                                    }
                                />
                            </div>

                            {settings.embedEnabled && (
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor={embedTitleId}>Embed Title</Label>
                                        <Input
                                            id={embedTitleId}
                                            value={settings.embedTitle}
                                            onChange={(e) =>
                                                setSettings((prev) => ({ ...prev, embedTitle: e.target.value }))
                                            }
                                            className="bg-background"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor={embedColorId}>Embed Color</Label>
                                        <Input
                                            id={embedColorId}
                                            type="color"
                                            value={settings.embedColor}
                                            onChange={(e) =>
                                                setSettings((prev) => ({ ...prev, embedColor: e.target.value }))
                                            }
                                            className="bg-background h-10"
                                        />
                                    </div>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    <Button
                        onClick={handleSave}
                        className="w-full bg-gradient-to-r from-primary to-accent hover:opacity-90"
                    >
                        <Save className="w-4 h-4 mr-2" />
                        Save Configuration
                    </Button>
                </div>

                {/* Preview */}
                <div className="space-y-6">
                    <Card className="card-gradient shadow-card border-border">
                        <CardHeader>
                            <CardTitle className="flex items-center space-x-2">
                                <Eye className="w-5 h-5" />
                                <span>Preview</span>
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            {settings.embedEnabled ? (
                                <div
                                    className="border-l-4 rounded p-4 bg-card/50"
                                    style={{ borderLeftColor: settings.embedColor }}
                                >
                                    <h3 className="font-bold mb-2" style={{ color: settings.embedColor }}>
                                        {settings.embedTitle}
                                    </h3>
                                    <p className="whitespace-pre-wrap">{previewMessage}</p>
                                </div>
                            ) : (
                                <div className="bg-card/50 rounded p-4">
                                    <p className="whitespace-pre-wrap">{previewMessage}</p>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Usage Stats */}
                    <Card className="card-gradient shadow-card border-border">
                        <CardHeader>
                            <CardTitle>Usage Statistics</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Messages sent this month:</span>
                                    <span className="font-medium">147</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">New members welcomed:</span>
                                    <span className="font-medium">147</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Success rate:</span>
                                    <span className="font-medium text-online">98.6%</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Auto-roles assigned:</span>
                                    <span className="font-medium">142</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
