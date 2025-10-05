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
import { AlertCircle, CalendarClock, CheckCircle, XCircle, FlameKindling, Wind, Droplets, SprayCan } from "lucide-react";
import type { ExtinguisherType } from "@/lib/types";
import { cn } from "@/lib/utils";

const statusMetrics = extinguishers.reduce(
  (acc, ext) => {
    acc[ext.status] = (acc[ext.status] || 0) + 1;
    return acc;
  },
  {} as Record<InspectionStatus, number>
);

const summaryCards = [
  { title: "Overdue", value: statusMetrics.Overdue || 0, icon: AlertCircle, color: "text-red-500" },
  { title: "Due Today", value: statusMetrics.Due || 0, icon: CalendarClock, color: "text-yellow-500" },
  { title: "Passed", value: statusMetrics.Passed || 0, icon: CheckCircle, color: "text-green-500" },
  { title: "Failed", value: statusMetrics.Failed || 0, icon: XCircle, color: "text-destructive" },
];

const ExtinguisherTypeIcon = ({ type }: { type: ExtinguisherType }) => {
  const icons: Record<ExtinguisherType, React.ElementType> = {
    'CO2': Wind,
    'Powder': SprayCan,
    'Water': Droplets,
  };
  const Icon = icons[type] || FlameKindling;
  return <Icon className="h-4 w-4 text-muted-foreground" />;
};


export default function DashboardPage() {
  const recentInspections = inspections.slice(0, 5);

  const statusVariant: Record<InspectionStatus, "default" | "secondary" | "destructive" | "outline"> = {
    Passed: "default",
    Failed: "destructive",
    Due: "outline",
    Overdue: "secondary",
  };
  
  const getExtinguisher = (id: string) => extinguishers.find(e => e.extinguisher_id === id);
  const getTechnician = (uid: string) => users.find(u => u.uid === uid);

  return (
    <div className="flex flex-col gap-8">
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        {summaryCards.map((card) => (
          <Card key={card.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{card.title}</CardTitle>
              <card.icon className={cn("h-4 w-4 text-muted-foreground", card.color)} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{card.value}</div>
              <p className="text-xs text-muted-foreground">
                inspections require attention
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Recent Inspections</CardTitle>
          <CardDescription>
            A log of the most recent fire extinguisher inspections.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Extinguisher</TableHead>
                <TableHead className="hidden sm:table-cell">Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="hidden md:table-cell">Technician</TableHead>
                <TableHead className="text-right">Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentInspections.map((inspection) => {
                const extinguisher = getExtinguisher(inspection.extinguisher_id);
                const technician = getTechnician(inspection.technician_uid);
                return (
                <TableRow key={inspection.inspection_id}>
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
                    <Badge variant={inspection.status === 'Passed' ? 'default': 'destructive'}>
                      {inspection.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">{technician?.name}</TableCell>
                  <TableCell className="text-right">{inspection.date}</TableCell>
                </TableRow>
              )})}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
