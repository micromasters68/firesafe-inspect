# **App Name**: FireSafe Inspect

## Core Features:

- Extinguisher Registry: Register and manage fire extinguishers with details like type, location, and photo using data stored in Firestore.
- Inspection Logging: Log inspection events with checklist results, photos, and technician notes stored in Firestore.
- Role-Based Access: Implement role-based access control (technician, supervisor, admin) via Firebase Authentication and custom claims to protect the Firestore documents.
- Dynamic Checklist Generation: Dynamically generate inspection checklists based on extinguisher type (CO2, Powder, Water) based on the IS 2190:2024 standard.
- Weekly PDF Report Generation: Automatically generate weekly PDF reports of inspections and email them to supervisors via a scheduled Cloud Function that triggers via HTTP GET.
- Dashboard Summaries: Display summary cards with key metrics like 'Due Today', 'Overdue', 'Passed', and 'Failed' inspections.
- Compliance Check Tool: An AI powered tool which will use fire safety knowledge to identify potential compliance issues, like weighing an extinguisher and based on the information from IS 2190:2024 making suggestions and notes

## Style Guidelines:

- Primary color: Deep orange (#E64A19) to represent fire safety and urgency.
- Background color: Light beige (#F5F5DC) to provide a neutral and clean backdrop.
- Accent color: Dark gray (#424242) for a professional look on interactive elements and important information.
- Body and headline font: 'Inter' (sans-serif) for clear and professional readability.
- Note: currently only Google Fonts are supported.
- Use recognizable icons for extinguisher types and inspection statuses.
- Maintain a clear and consistent layout with well-defined sections for easy navigation.
- Incorporate subtle animations for interactive feedback and to enhance user engagement.