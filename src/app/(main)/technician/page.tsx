
'use client';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { extinguishers, inspections, users } from "@/lib/data";
import { InspectionStatus } from "@/lib/types";
import { AlertCircle, CheckCircle, FlameKindling, Wind, Droplets, SprayCan, Wrench, Map } from "lucide-react";
import type { ExtinguisherType } from "@/lib/types";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { UserNav } from "@/components/user-nav";
import Image from "next/image";

const ExtinguisherTypeIcon = ({ type }: { type: ExtinguisherType }) => {
  const icons: Record<ExtinguisherType, React.ElementType> = {
    'CO2': Wind,
    'Powder': SprayCan,
    'Water': Droplets,
  };
  const Icon = icons[type] || FlameKindling;
  return <Icon className="h-4 w-4 text-muted-foreground" />;
};

export default function TechnicianPage() {
  // Mocking a logged-in technician. In a real app, this would come from auth.
  const technician = users.find(u => u.role === 'technician');
  
  if (!technician) {
    return <div className="p-4">Technician user not found.</div>;
  }

  const technicianInspections = inspections.filter(i => i.technician_uid === technician.uid);
  const overdueInspections = technicianInspections.filter(i => {
      const ext = extinguishers.find(e => e.extinguisher_id === i.extinguisher_id);
      return ext?.status === 'Overdue';
  }).length;
  const passedInspections = technicianInspections.filter(i => i.status === 'Passed').length;

  const summaryCards = [
    { title: "Assigned Inspections", value: technicianInspections.length, icon: Wrench, color: "text-blue-500" },
    { title: "Overdue", value: overdueInspections, icon: AlertCircle, color: "text-red-500" },
    { title: "Recently Passed", value: passedInspections, icon: CheckCircle, color: "text-green-500" },
  ];
  
  const getExtinguisher = (id: string) => extinguishers.find(e => e.extinguisher_id === id);

  return (
    <div className="flex flex-col gap-8">
       <div className="flex items-center justify-between">
         <div className="grid gap-2">
            <h1 className="text-3xl font-bold">Welcome, {technician.name}!</h1>
            <p className="text-muted-foreground">Here are your assigned tasks and recent activity.</p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {summaryCards.map((card) => (
          <Card key={card.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{card.title}</CardTitle>
              <card.icon className={`h-4 w-4 text-muted-foreground ${card.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{card.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>
      
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Your Assigned Inspections</CardTitle>
            <CardDescription>
              A list of all fire extinguishers assigned to you for inspection.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Extinguisher</TableHead>
                  <TableHead className="hidden sm:table-cell">Type</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="hidden md:table-cell">Last Inspected</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {extinguishers
                  .filter(ext => inspections.some(i => i.extinguisher_id === ext.extinguisher_id && i.technician_uid === technician.uid))
                  .map((extinguisher) => (
                  <TableRow key={extinguisher.extinguisher_id}>
                    <TableCell>
                      <div className="font-medium">{extinguisher?.extinguisher_id}</div>
                      <div className="hidden text-sm text-muted-foreground md:inline">
                        {extinguisher?.location}
                      </div>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">
                      {extinguisher && <ExtinguisherTypeIcon type={extinguisher.type} />}
                    </TableCell>
                    <TableCell>
                      <Badge variant={extinguisher.status === 'Passed' ? 'default': extinguisher.status === 'Failed' ? 'destructive' : 'secondary'}>
                        {extinguisher.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">{extinguisher.last_inspection_date}</TableCell>
                    <TableCell className="text-right">
                      <Button asChild size="sm">
                          <Link href={`/inspections/${extinguisher.extinguisher_id}`}>Inspect</Link>
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <div className="grid gap-2">
                    <CardTitle>Extinguisher Locations</CardTitle>
                    <CardDescription>
                    A map of your assigned extinguisher locations.
                    </CardDescription>
                </div>
                <Map className="h-6 w-6 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="relative w-full h-80 rounded-lg overflow-hidden">
                    <Image 
                        src="https://picsum.photos/seed/map/800/600" 
                        alt="Map of extinguisher locations" 
                        layout="fill" 
                        objectFit="cover"
                        data-ai-hint="site map"
                    />
                </div>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
