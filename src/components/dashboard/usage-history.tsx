"use client";

import { useUser } from '@/contexts/user-context';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { formatDistanceToNow } from 'date-fns';
import { Bot } from 'lucide-react';

export default function UsageHistory() {
    const { usageHistory } = useUser();

    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Usage History</CardTitle>
                <CardDescription>Your 5 most recent AI interactions.</CardDescription>
            </CardHeader>
            <CardContent>
                {usageHistory.length === 0 ? (
                    <div className="text-center text-muted-foreground py-10 flex flex-col items-center">
                        <Bot className="h-12 w-12 mb-4" />
                        <p>No usage history yet.</p>
                        <p>Perform a search to get started!</p>
                    </div>
                ) : (
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Type</TableHead>
                                <TableHead>Query</TableHead>
                                <TableHead className="text-right">Credits</TableHead>
                                <TableHead className="text-right">Time</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {usageHistory.slice(0, 5).map(item => (
                                <TableRow key={item.id}>
                                    <TableCell>
                                        <Badge variant="outline" className="capitalize">{item.type}</Badge>
                                    </TableCell>
                                    <TableCell className="font-medium truncate max-w-[200px]">{item.query}</TableCell>
                                    <TableCell className="text-right font-mono">{item.creditsUsed}</TableCell>
                                    <TableCell className="text-right text-xs text-muted-foreground">{formatDistanceToNow(item.timestamp, { addSuffix: true })}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                )}
            </CardContent>
        </Card>
    );
}
