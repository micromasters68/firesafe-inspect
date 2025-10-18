
'use client';
import React, { useState, useMemo } from 'react';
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Badge } from "@/components/ui/badge";
import { extinguishers, inspections, users } from "@/lib/data";
import { InspectionStatus } from "@/lib/types";
import { File, AlertCircle, CalendarClock, CheckCircle, XCircle, FlameKindling, Wind, Droplets, SprayCan, Package, ClipboardCheck, Calendar as CalendarIcon, Hourglass, Beaker, TestTube, Map, Flame, Building, MapPin } from "lucide-react";
import type { ExtinguisherType } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LabelList,
} from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import Image from "next/image";
import {
    Tooltip as UITooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
  } from "@/components/ui/tooltip"

const totalExtinguishers = extinguishers.length;
const passedInspections = extinguishers.filter(e => e.status === 'Passed').length;
const failedInspections = extinguishers.filter(e => e.status === 'Failed').length;
const dueInspections = extinguishers.filter(e => e.status === 'Due').length;
const overdueInspections = extinguishers.filter(e => e.status === 'Overdue').length;


const summaryCards = [
  { title: "Total Extinguishers", value: totalExtinguishers, icon: Package, color: "text-blue-500", status: 'all' },
  { title: "Passed", value: passedInspections, icon: CheckCircle, color: "text-green-500", status: 'Passed' },
  { title: "Failed", value: failedInspections, icon: XCircle, color: "text-destructive", status: 'Failed' },
  { title: "Due", value: dueInspections, icon: Hourglass, color: "text-gray-500", status: 'Due' },
  { title: "Overdue", value: overdueInspections, icon: AlertCircle, color: "text-red-800", status: 'Overdue' },
];

const ExtinguisherTypeIcon = ({ type }: { type: ExtinguisherType }) => {
  const icons: Record<ExtinguisherType, React.ElementType> = {
    'CO2': Wind,
    'Powder': SprayCan,
    'Water': Droplets,
    'Wet Chemical': TestTube,
    'Foam': Beaker,
  };
  const Icon = icons[type] || FlameKindling;
  return <Icon className="h-4 w-4 text-muted-foreground" />;
};

const chartData = [
  { name: 'Passed', value: passedInspections, fill: "hsl(var(--chart-2))" },
  { name: 'Failed', value: failedInspections, fill: "hsl(var(--destructive))" },
  { name: 'Due', value: dueInspections, fill: "hsl(var(--secondary-foreground))" },
  { name: 'Overdue', value: overdueInspections, fill: "hsl(var(--chart-5))" },
];

const chartConfig = {
  value: {
    label: "Count",
  },
  Passed: {
    label: "Passed",
    color: "hsl(var(--chart-2))",
  },
  Failed: {
    label: "Failed",
    color: "hsl(var(--destructive))",
  },
  Due: {
    label: "Due",
    color: "hsl(var(--secondary-foreground))",
  },
   Overdue: {
    label: "Overdue",
    color: "hsl(var(--chart-5))",
  },
}

const statusIndicatorClasses: Record<InspectionStatus, string> = {
    Passed: 'bg-green-500 border-green-700',
    Failed: 'bg-destructive border-red-800 animate-pulse',
    Due: 'bg-gray-500 border-gray-700',
    Overdue: 'bg-red-800 border-red-900 animate-pulse',
};


export default function DashboardPage() {
  const recentInspections = inspections.slice(0, 5);
  const [selectedFloor, setSelectedFloor] = useState('All');
  const [selectedZone, setSelectedZone] = useState('All');

  const floors = useMemo(() => ['All', ...Array.from(new Set(extinguishers.map(e => e.floor)))], []);
  const zones = useMemo(() => ['All', ...Array.from(new Set(extinguishers.map(e => e.zone)))], []);

  const filteredExtinguishers = useMemo(() => {
    return extinguishers.filter(ext => {
      const floorMatch = selectedFloor === 'All' || ext.floor === selectedFloor;
      const zoneMatch = selectedZone === 'All' || ext.zone === selectedZone;
      return floorMatch && zoneMatch;
    });
  }, [selectedFloor, selectedZone]);
  
  const getExtinguisher = (id: string) => extinguishers.find(e => e.extinguisher_id === id);
  const getTechnician = (uid: string) => users.find(u => u.uid === uid);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold md:text-2xl">Facility Manager Dashboard</h1>
        <div className="flex items-center gap-2">
            <Select>
                <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="This Week" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="weekly">This Week</SelectItem>
                    <SelectItem value="monthly">This Month</SelectItem>
                    <SelectItem value="quarterly">This Quarter</SelectItem>
                    <SelectItem value="all">All Time</SelectItem>
                </SelectContent>
            </Select>
            <Button asChild>
                <Link href="/reports">
                <File className="h-4 w-4 mr-2" />
                Generate Report
                </Link>
            </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-5">
        {summaryCards.map((card) => (
          <Link key={card.title} href={`/extinguishers?status=${card.status}`}>
            <Card className="hover:bg-card/80 transition-colors">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{card.title}</CardTitle>
                <card.icon className={cn("h-4 w-4 text-muted-foreground", card.color)} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{card.value}</div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <div className="grid gap-4 auto-rows-fr md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-2">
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

        <Card>
          <CardHeader>
            <CardTitle>Inspection Overview</CardTitle>
            <CardDescription>
              A summary of all extinguisher inspection statuses.
            </CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
              <BarChart accessibilityLayer data={chartData} layout="vertical" margin={{ left: 10, right: 30 }}>
                <YAxis
                  dataKey="name"
                  type="category"
                  tickLine={false}
                  tickMargin={10}
                  axisLine={false}
                  tickFormatter={(value) => value}
                  className="fill-muted-foreground"
                />
                <XAxis dataKey="value" type="number" hide />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent indicator="dot" />}
                />
                <Bar dataKey="value" layout="vertical" radius={5}>
                    <LabelList dataKey="value" position="right" offset={8} className="fill-foreground" fontSize={12} />
                </Bar>
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
       <Card>
            <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="grid gap-2">
                        <CardTitle>Extinguisher Locations</CardTitle>
                        <CardDescription>
                        A map showing all extinguisher locations in the facility.
                        </CardDescription>
                    </div>
                    <div className='flex items-center gap-2'>
                        <Select value={selectedFloor} onValueChange={setSelectedFloor}>
                            <SelectTrigger className="w-full sm:w-[160px]">
                                <SelectValue placeholder="Select Floor" />
                            </SelectTrigger>
                            <SelectContent>
                                {floors.map(floor => <SelectItem key={floor} value={floor}>{floor}</SelectItem>)}
                            </SelectContent>
                        </Select>
                        <Select value={selectedZone} onValueChange={setSelectedZone}>
                            <SelectTrigger className="w-full sm:w-[160px]">
                                <SelectValue placeholder="Select Zone" />
                            </SelectTrigger>
                            <SelectContent>
                                {zones.map(zone => <SelectItem key={zone} value={zone}>{zone}</SelectItem>)}
                            </SelectContent>
                        </Select>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <TooltipProvider>
                    <div className="relative w-full h-[400px] rounded-lg overflow-hidden border">
                        <Image 
                            src="/images/building-map.png" 
                            alt="A floor plan showing extinguisher locations" 
                            fill
                            style={{objectFit: 'cover'}}
                            data-ai-hint="floor plan"
                        />
                        {filteredExtinguishers.map((ext) => (
                            <UITooltip key={ext.extinguisher_id}>
                                <TooltipTrigger asChild>
                                    <Link href={`/inspections/${ext.extinguisher_id}`}>
                                        <div 
                                            className={cn(
                                                "absolute w-4 h-4 rounded-full border-2 transform -translate-x-1/2 -translate-y-1/2 cursor-pointer shadow-lg flex items-center justify-center",
                                                statusIndicatorClasses[ext.status]
                                            )}
                                            style={{ left: `${ext.map_location.x}%`, top: `${ext.map_location.y}%` }}
                                        >
                                          <Flame className="w-2 h-2 text-white" />
                                        </div>
                                    </Link>
                                </TooltipTrigger>
                                <TooltipContent>
                                    <p className="font-bold">{ext.extinguisher_id}</p>
                                    <p>{ext.location}</p>
                                    <div className="text-sm text-muted-foreground">
                                        <p className='flex items-center'><Building className="w-3 h-3 mr-1.5" />{ext.floor}</p>
                                        <p className='flex items-center'><MapPin className="w-3 h-3 mr-1.5" />Zone {ext.zone}</p>
                                    </div>
                                    <p>Status: <span className={cn("font-semibold", {
                                        'text-green-500': ext.status === 'Passed',
                                        'text-destructive': ext.status === 'Failed',
                                        'text-gray-500': ext.status === 'Due',
                                        'text-red-800': ext.status === 'Overdue'
                                    })}>{ext.status}</span></p>
                                </TooltipContent>
                            </UITooltip>
                        ))}
                    </div>
                </TooltipProvider>
            </CardContent>
        </Card>
    </div>
    );
}
