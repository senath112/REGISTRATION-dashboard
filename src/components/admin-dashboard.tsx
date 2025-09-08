
'use client';

import { useEffect, useState } from 'react';
import { collection, getDocs } from 'firebase/firestore';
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
import { Download, Loader2 } from 'lucide-react';
import type { RegistrationFormData } from '@/lib/schemas';
import { Button } from './ui/button';

interface RegistrationEntry extends RegistrationFormData {
  id: string;
}

export function AdminDashboard() {
  const [registrations, setRegistrations] = useState<RegistrationEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRegistrations = async () => {
      setLoading(true);
      try {
        const querySnapshot = await getDocs(collection(firestore, 'registrations'));
        const fetchedRegistrations = querySnapshot.docs.map(doc => {
            return {
                id: doc.id,
                ...(doc.data() as Omit<RegistrationEntry, 'id'>),
            }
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

  const getContestantKey = (id: string) => id.substring(0, 8).toUpperCase();

  const convertToCSV = (data: RegistrationEntry[]) => {
    if (data.length === 0) return '';
    const headers = ['Contestant Key', 'Name', 'Email', 'School', 'RC Car Model', 'Competitions', 'Class'];
    const csvRows = [headers.join(',')];

    data.forEach(reg => {
      const competitions = `"${reg.competitions.map(c => c.replace('-', ' ')).join(', ')}"`;
      const values = [
        `"${getContestantKey(reg.id)}"`,
        `"${reg.fullName}"`,
        `"${reg.email}"`,
        `"${reg.school}"`,
        `"${reg.rcCarModel}"`,
        competitions,
        `"${reg.raceClass}"`
      ];
      csvRows.push(values.join(','));
    });

    return csvRows.join('\n');
  };

  const downloadCSV = () => {
    const csvData = convertToCSV(registrations);
    if (!csvData) return;

    const blob = new Blob([csvData], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', 'registrations.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const renderTable = (data: RegistrationEntry[]) => (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Contestant Key</TableHead>
          <TableHead>Name</TableHead>
          <TableHead>Email</TableHead>
          <TableHead>School</TableHead>
          <TableHead>RC Car Model</TableHead>
          <TableHead>Competitions</TableHead>
          <TableHead>Class</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.length > 0 ? (
          data.map(reg => (
            <TableRow key={reg.id}>
              <TableCell className="font-mono">{getContestantKey(reg.id)}</TableCell>
              <TableCell>{reg.fullName}</TableCell>
              <TableCell>{reg.email}</TableCell>
              <TableCell>{reg.school}</TableCell>
              <TableCell>{reg.rcCarModel}</TableCell>
              <TableCell className="capitalize">{reg.competitions.map(c => c.replace('-', ' ')).join(', ')}</TableCell>
              <TableCell>{reg.raceClass}</TableCell>
            </TableRow>
          ))
        ) : (
          <TableRow>
            <TableCell colSpan={7} className="text-center">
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
      <header className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-headline font-bold text-primary">Admin Dashboard</h1>
          <p className="text-muted-foreground">View all competition registrations.</p>
        </div>
        <Button onClick={downloadCSV} disabled={registrations.length === 0}>
          <Download className="mr-2" />
          Download as CSV
        </Button>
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
