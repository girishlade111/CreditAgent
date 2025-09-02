import { Button } from '@/components/ui/button';
import { ArrowRight, Bot } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <header className="absolute top-0 left-0 w-full p-4 flex justify-between items-center container mx-auto">
          <Link href="/" className="flex items-center gap-2">
            <Bot className="h-6 w-6 text-primary" />
            <h1 className="text-2xl font-bold font-headline">CreditAgent</h1>
          </Link>
          <nav className="hidden md:flex gap-2 items-center">
            <Link href="/pricing" passHref>
              <Button variant="ghost">Pricing</Button>
            </Link>
            <Link href="/login" passHref>
                <Button variant="ghost">Login</Button>
            </Link>
             <Link href="/signup" passHref>
                <Button>Sign Up</Button>
            </Link>
          </nav>
      </header>
      <main className="container mx-auto flex flex-col items-center justify-center flex-1 px-4 text-center">
        <h2 className="text-4xl md:text-6xl font-bold font-headline mb-4">
          Unleash the Power of AI
        </h2>
        <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl">
          Your intelligent partner for deep research, image generation, and smart searches. Get started with 20 free credits.
        </p>
        <div className="flex gap-4">
          <Link href="/signup">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Get Started <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </main>
    </div>
  );
}
