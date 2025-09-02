import PricingCard from '@/components/pricing-card';
import { PLANS } from '@/lib/constants';

export default function PricingPage() {
    return (
        <div className="flex flex-col items-center">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold font-headline mb-4">Find the perfect plan</h1>
                <p className="text-muted-foreground max-w-2xl">
                    Start for free, then upgrade to a paid plan to unlock more features and credits.
                </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 w-full max-w-7xl">
                {PLANS.map(plan => (
                    <PricingCard key={plan.name} plan={plan} />
                ))}
            </div>
        </div>
    );
}
