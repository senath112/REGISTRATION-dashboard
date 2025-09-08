
'use client';

import { useEffect, useState } from 'react';
import { collectionGroup, getDocs } from 'firebase/firestore';
import { firestore } from '@/lib/firebase';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Loader2 } from 'lucide-react';
import type { RegistrationData } from '@/lib/schemas';

interface RegistrationEntry extends RegistrationData {
  id: string;
  competition: string;
}

export function AdminDashboard() {
  const [registrations, setRegistrations] = useState<RegistrationEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRegistrations = async () => {
      setLoading(true);
      try {
        const querySnapshot = await getDocs(collectionGroup(firestore, 'registrations'));
        const fetchedRegistrations = querySnapshot.docs.map(doc => {
            const parentPath = doc.ref.parent.parent?.path;
            const competition = parentPath ? parentPath.split('/')[0].replace('-',' ') : 'Unknown';
            return {
                id: doc.id,
                ...doc.data(),
                competition: competition,
            } as RegistrationEntry
        });
        setRegistrations(fetchedRegistrations);
      } catch (error) {
        console.error('Error fetching registrations:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchRegistrations();
  }, []);

  const renderTable = (data: RegistrationEntry[]) => (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Email</TableHead>
          <TableHead>School</TableHead>
          <TableHead>RC Car Model</TableHead>
          <TableHead>Competition</TableHead>
          <TableHead>Class</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.length > 0 ? (
          data.map(reg => (
            <TableRow key={reg.id}>
              <TableCell>{reg.fullName}</TableCell>
              <TableCell>{reg.email}</TableCell>
              <TableCell>{reg.school}</TableCell>
              <TableCell>{reg.rcCarModel}</TableCell>
              <TableCell className="capitalize">{reg.competition}</TableCell>
              <TableCell>{reg.raceClass}</TableCell>
            </TableRow>
          ))
        ) : (
          <TableRow>
            <TableCell colSpan={6} className="text-center">
              No registrations found.
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );

  const juniorRegistrations = registrations.filter(r => r.raceClass === 'Junior');
  const seniorRegistrations = registrations.filter(r => r.raceClass === 'Senior');
  const openRegistrations = registrations.filter(r => r.raceClass === 'Open');

  return (
    <div className="min-h-screen bg-background p-4 sm:p-8">
      <header className="mb-8">
        <h1 className="text-4xl font-headline font-bold text-primary">Admin Dashboard</h1>
        <p className="text-muted-foreground">View all competition registrations.</p>
      </header>

      <main>
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : (
          <Card>
            <CardHeader>
              <CardTitle>All Registrations ({registrations.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="all">
                <TabsList>
                  <TabsTrigger value="all">All ({registrations.length})</TabsTrigger>
                  <TabsTrigger value="junior">Junior ({juniorRegistrations.length})</TabsTrigger>
                  <TabsTrigger value="senior">Senior ({seniorRegistrations.length})</TabsTrigger>
                  <TabsTrigger value="open">Open ({openRegistrations.length})</TabsTrigger>
                </TabsList>
                <TabsContent value="all">{renderTable(registrations)}</TabsContent>
                <TabsContent value="junior">{renderTable(juniorRegistrations)}</TabsContent>
                <TabsContent value="senior">{renderTable(seniorRegistrations)}</TabsContent>
                <TabsContent value="open">{renderTable(openRegistrations)}</TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
}
