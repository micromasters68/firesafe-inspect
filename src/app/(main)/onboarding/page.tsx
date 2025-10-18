
'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
    Stepper,
    StepperItem,
    StepperContent,
    StepperTrigger,
    StepperIndicator,
    StepperSeparator,
    StepperNumber,
    StepperTitle,
    StepperDescription,
} from '@/components/ui/stepper';
import { Button } from "@/components/ui/button";
import { Shield, FlameKindling, Settings, Rocket } from "lucide-react";
import Link from "next/link";


const steps = [
    {
      icon: Settings,
      title: "Configure Your App",
      description: "Customize the app with your company's name and logo. This will personalize the experience for your team.",
      link: "/settings",
      linkLabel: "Go to Settings"
    },
    {
      icon: Shield,
      title: "Add Your Team",
      description: "Head to the Admin view to add supervisors and technicians. Assign roles to manage who does what.",
      link: "/admin",
      linkLabel: "Go to Admin View"
    },
    {
      icon: FlameKindling,
      title: "Register Extinguishers",
      description: "Start populating your extinguisher registry. You can add them one-by-one or prepare for a bulk import.",
      link: "/extinguishers/new",
      linkLabel: "Register First Extinguisher"
    },
  ];

export default function OnboardingPage() {
  return (
    <div className="flex flex-col gap-8">
       <div className="flex items-center justify-between">
         <div className="grid gap-2">
            <h1 className="text-3xl font-bold flex items-center gap-2">
                <Rocket className="h-8 w-8 text-primary"/>
                Welcome to FireSafe Inspect!
            </h1>
            <p className="text-muted-foreground">Let's get your account set up in just a few steps.</p>
        </div>
      </div>
      <Card>
        <CardHeader>
            <CardTitle>Onboarding Checklist</CardTitle>
            <CardDescription>Follow these steps to get the most out of the platform.</CardDescription>
        </CardHeader>
        <CardContent>
            <Stepper>
                {steps.map((step, index) => (
                    <StepperItem key={index}>
                        <StepperTrigger>
                            <StepperIndicator>
                                <StepperNumber>{index + 1}</StepperNumber>
                            </StepperIndicator>
                            <div>
                                <StepperTitle>{step.title}</StepperTitle>
                                <StepperDescription>{step.description}</StepperDescription>
                            </div>
                        </StepperTrigger>
                        <StepperContent>
                           <Button asChild>
                                <Link href={step.link}>
                                    <step.icon className="mr-2 h-4 w-4"/>
                                    {step.linkLabel}
                                </Link>
                           </Button>
                        </StepperContent>
                        {index < steps.length - 1 && <StepperSeparator />}
                    </StepperItem>
                ))}
            </Stepper>
        </CardContent>
      </Card>
    </div>
  );
}
