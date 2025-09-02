import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Bot } from 'lucide-react';

export function SignupForm() {
  return (
    <Card className="mx-auto max-w-sm w-full">
       <CardHeader className="text-center">
        <Link href="/" className="inline-block mb-4">
            <Bot className="h-10 w-10 text-primary mx-auto" />
        </Link>
        <CardTitle className="text-xl font-headline">
            Create your CreditAgent account
        </CardTitle>
        <CardDescription>
            Enter your information to get 20 free credits.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="full-name">Full name</Label>
            <Input id="full-name" placeholder="Max Robinson" required />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="m@example.com"
              required
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" />
          </div>
           <Link href="/dashboard" passHref>
            <Button type="submit" className="w-full">
              Create an account
            </Button>
          </Link>
          <Button variant="outline" className="w-full">
            Sign up with Google
          </Button>
        </div>
        <div className="mt-4 text-center text-sm">
          Already have an account?{' '}
          <Link href="/login" className="underline text-muted-foreground hover:text-primary">
            Login
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
