"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Switch } from "../ui/switch";
import { Label } from "../ui/label";
import { useState } from "react";
import { useToast } from "../../hooks/use-toast";

export function MfaCard() {
    const [mfaEnabled, setMfaEnabled] = useState(false);
    const { toast } = useToast();

    const handleToggle = () => {
        // In a real app, this would trigger a setup flow
        setMfaEnabled(!mfaEnabled);
        toast({
            title: `Multi-Factor Authentication ${!mfaEnabled ? 'Enabled' : 'Disabled'}`,
            description: `MFA has been updated on your account.`,
        });
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Multi-Factor Authentication</CardTitle>
                <CardDescription>
                    Add an extra layer of security to your account.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex items-center justify-between rounded-lg border p-4">
                    <div className="space-y-0.5">
                        <Label htmlFor="mfa-switch" className="text-base">Enable MFA</Label>
                        <p className="text-sm text-muted-foreground">
                            Use an authenticator app to get security codes.
                        </p>
                    </div>
                    <Switch
                        id="mfa-switch"
                        checked={mfaEnabled}
                        onCheckedChange={handleToggle}
                    />
                </div>
                {mfaEnabled && (
                    <div className="mt-4">
                        <p className="text-sm text-muted-foreground mb-2">
                           Scan this QR code with your authenticator app.
                        </p>
                        <div className="p-4 bg-white rounded-md inline-block">
                           <img src="https://placehold.co/150x150" alt="QR Code Placeholder" data-ai-hint="QR code" />
                        </div>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
