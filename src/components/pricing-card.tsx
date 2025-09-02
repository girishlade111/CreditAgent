"use client";

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';
import type { Plan } from '@/lib/types';
import Link from 'next/link';
import { useUser } from '@/contexts/user-context';
import { cn } from '@/lib/utils';

export default function PricingCard({ plan }: { plan: Plan }) {
    const { user } = useUser();
    const isCurrentPlan = user?.plan.name === plan.name;

    return (
        <Card className={cn('flex flex-col', isCurrentPlan ? 'border-primary ring-2 ring-primary' : 'border-border')}>
            <CardHeader className="pb-4">
                <CardTitle className="font-headline">{plan.name}</CardTitle>
                <div className="text-4xl font-bold">
                    ₹{plan.price}
                    <span className="text-sm font-normal text-muted-foreground">/month</span>
                </div>
            </CardHeader>
            <CardContent className="flex-1 space-y-4">
                 <CardDescription>{plan.credits} credits included per month.</CardDescription>
                <ul className="space-y-2">
                    {plan.features.map(feature => (
                        <li key={feature} className="flex items-center gap-2 text-sm">
                            <Check className="h-4 w-4 text-primary" />
                            <span>{feature}</span>
                        </li>
                    ))}
                </ul>
            </CardContent>
            <CardFooter>
                <Link href="/signup" className="w-full">
                    <Button className="w-full" disabled={isCurrentPlan}>
                        {isCurrentPlan ? 'Current Plan' : 'Choose Plan'}
                    </Button>
                </Link>
            </CardFooter>
        </Card>
    );
}
