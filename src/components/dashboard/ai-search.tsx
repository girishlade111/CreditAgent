"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { aiSearchAnswering } from '@/ai/flows/ai-search-answering';
import { useUser } from '@/contexts/user-context';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from "@/hooks/use-toast";
import { Bot, Loader2, Sparkles } from 'lucide-react';
import { CREDIT_USAGE } from '@/lib/constants';

const formSchema = z.object({
  query: z.string().min(10, 'Please enter a query of at least 10 characters.'),
});

export default function AiSearch() {
  const [isLoading, setIsLoading] = useState(false);
  const [answer, setAnswer] = useState('');
  const { user, deductCredits } = useUser();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { query: '' },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (!user) {
        toast({ variant: 'destructive', title: 'Error', description: 'You must be logged in.' });
        return;
    }

    if (user.credits < CREDIT_USAGE.NORMAL_SEARCH) {
        toast({ variant: 'destructive', title: 'Insufficient Credits', description: 'You do not have enough credits for a search.' });
        return;
    }
    
    setIsLoading(true);
    setAnswer('');

    try {
      const result = await aiSearchAnswering({ query: values.query });
      const creditsDeducted = deductCredits('NORMAL_SEARCH', values.query);
      if (!creditsDeducted) {
          toast({ variant: 'destructive', title: 'Insufficient Credits', description: 'Could not perform search.' });
          setIsLoading(false);
          return;
      }
      setAnswer(result.answer);
      toast({ title: 'Search Complete', description: `${CREDIT_USAGE.NORMAL_SEARCH} credit used.` });
    } catch (error) {
      console.error(error);
      setAnswer('Sorry, an error occurred while fetching the answer.');
      toast({ variant: 'destructive', title: 'Error', description: 'An unexpected error occurred.' });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card className="w-full">
        <CardHeader>
            <CardTitle className="font-headline text-2xl">AI Search</CardTitle>
            <CardDescription>Use your credits to interact with our AI. A normal search costs {CREDIT_USAGE.NORMAL_SEARCH} credit.</CardDescription>
        </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="query"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="sr-only">Query</FormLabel>
                  <Textarea placeholder="Ask anything... for example, 'What are the latest trends in renewable energy?'" {...field} rows={4} className="bg-secondary border-none" />
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isLoading} className="bg-primary hover:bg-primary/90">
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isLoading ? 'Searching...' : `Ask Question`}
            </Button>
          </form>
        </Form>
        {isLoading && !answer && (
            <div className="mt-6 flex flex-col items-center justify-center text-muted-foreground p-8 border rounded-lg bg-secondary">
                <Loader2 className="mr-2 h-8 w-8 animate-spin text-primary" />
                <span className="mt-2">AI is thinking...</span>
            </div>
        )}
        {answer && (
          <Card className="mt-6 bg-secondary border-none">
            <CardHeader className="flex flex-row items-center gap-2 pb-2">
                <Bot className="h-5 w-5 text-primary" />
                <CardTitle className="text-lg">Answer</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-foreground/90 whitespace-pre-wrap">{answer}</p>
            </CardContent>
          </Card>
        )}
      </CardContent>
    </Card>
  );
}
