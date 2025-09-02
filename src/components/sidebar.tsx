"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Bot, LogOut, Package, LayoutDashboard, CreditCard, Sparkles } from 'lucide-react';
import { useUser } from '@/contexts/user-context';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { PLANS } from '@/lib/constants';

export function AppSidebar() {
  const pathname = usePathname();
  const { user } = useUser();

  const navItems = [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/pricing', label: 'Plans & Billing', icon: CreditCard },
  ];

  if (!user) return null;
  
  const currentPlan = PLANS.find(p => p.name === user.plan.name) || PLANS[0];
  const maxCredits = currentPlan.credits;
  const creditPercentage = maxCredits > 0 ? (user.credits / maxCredits) * 100 : 0;

  return (
    <aside className="fixed inset-y-0 left-0 z-10 hidden w-64 flex-col border-r bg-background lg:flex">
      <div className="flex flex-col gap-y-5 h-full">
        <div className="flex h-16 items-center border-b px-6">
          <Link href="/dashboard" className="flex items-center gap-2 font-semibold font-headline">
            <Bot className="h-6 w-6 text-primary" />
            <span>CreditAgent</span>
          </Link>
        </div>
        <nav className="flex-1 px-4 text-sm font-medium">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
                pathname === item.href && "bg-muted text-primary"
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="mt-auto p-4 space-y-4">
            <Card className="bg-secondary border-none">
                <CardContent className="p-4">
                    <div className="mb-2 flex justify-between items-center">
                        <h3 className="text-sm font-medium">Credits</h3>
                        <Sparkles className="h-4 w-4 text-accent" />
                    </div>
                    <p className="text-2xl font-bold">{user.credits}</p>
                    <Progress value={creditPercentage} className="mt-2 h-2" aria-label={`${creditPercentage}% of credits used`} />
                    <p className="text-xs text-muted-foreground mt-1">{user.credits} of {maxCredits} credits from plan</p>
                    {user.plan.topUp && (
                        <Button className="w-full mt-4" size="sm" variant="outline">
                            Buy More Credits
                        </Button>
                    )}
                </CardContent>
            </Card>

            <div className="flex items-center justify-between">
                <div className='flex items-center gap-2'>
                    <span className="relative flex h-8 w-8 shrink-0 overflow-hidden rounded-full">
                        <span className="flex h-full w-full items-center justify-center rounded-full bg-muted">{user.name.charAt(0)}</span>
                    </span>
                    <span className="text-sm font-medium">{user.name}</span>
                </div>
                <Link href="/login">
                    <Button variant="ghost" size="icon" className="rounded-full">
                        <LogOut className="h-4 w-4" />
                        <span className="sr-only">Logout</span>
                    </Button>
                </Link>
            </div>
        </div>
      </div>
    </aside>
  );
}
