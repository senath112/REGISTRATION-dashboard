'use client';

import { PartyPopper, User, Mail, Car, Trophy, Gamepad2, School, KeyRound } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import type { RegistrationData } from '@/lib/schemas';

interface ConfirmationPageProps {
  submission: RegistrationData;
  onReset: () => void;
}

export function ConfirmationPage({ submission, onReset }: ConfirmationPageProps) {
  return (
    <Card className="w-full animate-in fade-in-50 zoom-in-95 duration-500 bg-card/50 backdrop-blur-sm border-accent/30">
      <CardHeader className="items-center text-center">
        <PartyPopper className="h-16 w-16 text-primary text-glow-primary" />
        <CardTitle className="text-3xl font-headline text-primary">Registration Confirmed!</CardTitle>
        <CardDescription>You're all set. We're excited to see you at the starting line!</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <h3 className="text-lg font-semibold text-center">Your Race Details</h3>
        <div className="rounded-lg border bg-background/50 p-4 space-y-3 text-sm">
           <div className="flex items-center">
            <KeyRound className="h-4 w-4 mr-3 text-accent" />
            <strong>Contestant Key:</strong>
            <span className="ml-2 font-mono text-primary">{submission.id}</span>
          </div>
           <div className="flex items-center">
            <Gamepad2 className="h-4 w-4 mr-3 text-accent" />
            <strong>Competitions:</strong>
            <span className="ml-2 capitalize">{submission.competitions.map(c => c.replace('-', ' ')).join(', ')}</span>
          </div>
          <div className="flex items-center">
            <User className="h-4 w-4 mr-3 text-accent" />
            <strong>Name:</strong>
            <span className="ml-2">{submission.fullName}</span>
          </div>
           <div className="flex items-center">
            <School className="h-4 w-4 mr-3 text-accent" />
            <strong>School:</strong>
            <span className="ml-2">{submission.school}</span>
          </div>
          <div className="flex items-center">
            <Mail className="h-4 w-4 mr-3 text-accent" />
            <strong>Email:</strong>
            <span className="ml-2">{submission.email}</span>
          </div>
          <div className="flex items-center">
            <Car className="h-4 w-4 mr-3 text-accent" />
            <strong>Car Model/Name:</strong>
            <span className="ml-2">{submission.rcCarModel}</span>
          </div>
          <div className="flex items-center">
            <Trophy className="h-4 w-4 mr-3 text-accent" />
            <strong>Class:</strong>
            <span className="ml-2 capitalize">{submission.raceClass}</span>
          </div>
        </div>
        <p className="text-xs text-muted-foreground text-center">
          A confirmation email with further instructions has been sent to {submission.email}.
        </p>
      </CardContent>
      <CardFooter>
        <Button onClick={onReset} className="w-full" variant="outline">
          Register Another Participant
        </Button>
      </CardFooter>
    </Card>
  );
}
