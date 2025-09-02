"use client";

import { useUser } from '@/contexts/user-context';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function CurrentPlan() {
    const { user } = useUser();

    if (!user) return null;

    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Current Plan</CardTitle>
                <CardDescription>You are on the {user.plan.name} plan.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex justify-between items-baseline p-4 bg-secondary rounded-lg">
                    <span className="text-muted-foreground">Plan</span>
                    <span className="text-2xl font-bold">{user.plan.name}</span>
                </div>
                 <div className="flex justify-between items-baseline p-4 bg-secondary rounded-lg">
                    <span className="text-muted-foreground">Price</span>
                    <span className="text-xl font-bold">₹{user.plan.price}/mo</span>
                </div>
                <Link href="/pricing" passHref>
                    <Button className="w-full">
                        {user.plan.name === 'Free' ? 'Upgrade Plan' : 'Manage Plan'}
                    </Button>
                </Link>
            </CardContent>
        </Card>
    );
}
