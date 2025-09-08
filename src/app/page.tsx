
'use client';

import { useState } from 'react';
import { Calendar, MapPin, Trophy } from 'lucide-react';
import { RegistrationForm } from '@/components/registration-form';
import type { RegistrationData } from '@/lib/schemas';
import { ConfirmationPage } from '@/components/confirmation-page';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

export default function Home() {
  const [submission, setSubmission] = useState<RegistrationData | null>(null);
  const [isInteracted, setIsInteracted] = useState(false);

  const handleSuccess = (data: RegistrationData) => {
    setSubmission(data);
  };

  const handleReset = () => {
    setSubmission(null);
    setIsInteracted(false);
  };

  const handleInteraction = () => {
    setIsInteracted(true);
  };

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gray-900 via-background to-background">
      <header className="container mx-auto px-4 py-8 md:py-12 text-center">
        <div className="relative inline-block">
          <h1 className="text-5xl md:text-7xl font-headline font-bold text-primary text-glow-primary tracking-tighter">
            RC car competition 25'
          </h1>
          <p className="mt-4 text-lg md:text-xl text-accent text-glow-accent">
            The ultimate showdown of speed and skill.
          </p>
        </div>
      </header>

      <main className="flex-grow container mx-auto px-4 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
          {/* Main Content: Registration/Confirmation */}
          <div className="lg:col-span-2 space-y-8">
            <section id="registration" className="relative">
              {isInteracted && (
                <div
                  className="absolute -inset-1 rounded-xl bg-gradient-to-r from-primary via-accent to-primary opacity-75 blur-lg animate-pulse"
                  aria-hidden="true"
                ></div>
              )}
               <div className="relative">
                {!submission ? (
                  <RegistrationForm onSuccess={handleSuccess} onInteraction={handleInteraction} />
                ) : (
                  <ConfirmationPage submission={submission} onReset={handleReset} />
                )}
              </div>
            </section>
          </div>

          {/* Sidebar-like Info column */}
          <div className="lg:col-span-1 space-y-8">
            <Card className="bg-card/50 backdrop-blur-sm border-accent/20">
              <CardHeader>
                <CardTitle className="font-headline text-2xl text-accent flex items-center gap-2">
                  <Calendar /> Event Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 mt-1 text-primary flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold">Location</h4>
                    <p className="text-muted-foreground">Cyberdyne Racetrack, Neo-Kyoto</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Calendar className="h-5 w-5 mt-1 text-primary flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold">Date & Time</h4>
                    <p className="text-muted-foreground">October 25, 2025 - 8:00 AM JST</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card/50 backdrop-blur-sm border-accent/20">
              <CardHeader>
                <CardTitle className="font-headline text-2xl text-accent flex items-center gap-2">
                  <Trophy /> Race Schedule
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-sm">
                  <li className="flex justify-between">
                    <span>08:00 AM - Check-in</span> <span className="text-primary font-semibold">Open</span>
                  </li>
                  <li className="flex justify-between">
                    <span>09:00 AM - Junior Class</span>{' '}
                    <span className="text-muted-foreground">Heats</span>
                  </li>
                  <li className="flex justify-between">
                    <span>10:00 AM - Senior Class</span>{' '}
                    <span className="text-muted-foreground">Qualifiers</span>
                  </li>
                  <li className="flex justify-between">
                    <span>11:00 AM - Open Class</span> <span className="text-muted-foreground">Finals</span>
                  </li>
                  <li className="flex justify-between">
                    <span>12:00 PM - Finals (All Classes)</span>
                  </li>
                  <li className="flex justify-between">
                    <span>01:00 PM - Awards Ceremony</span>{' '}
                    <span className="text-accent font-semibold">Podium</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <footer className="w-full py-6">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>&copy; 2025 RC car competition 25'. All rights reserved.</p>
          <p>Powered by Neon and Adrenaline.</p>
        </div>
      </footer>
    </div>
  );
}
