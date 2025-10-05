import type { Extinguisher, Inspection, User, Report } from './types';
import { subDays, format } from 'date-fns';

export const users: User[] = [
  { uid: 'supervisor_anjana', name: 'Anjana Sharma', role: 'supervisor', email: 'anjana.sharma@micromasters.io', avatar: 'https://picsum.photos/seed/anjana/40/40' },
  { uid: 'tech_rajkumar', name: 'Raj Kumar', role: 'technician', email: 'raj.kumar@micromasters.io', avatar: 'https://picsum.photos/seed/raj/40/40' },
  { uid: 'tech_priya', name: 'Priya Singh', role: 'technician', email: 'priya.singh@micromasters.io', avatar: 'https://picsum.photos/seed/priya/40/40' },
];

export const extinguishers: Extinguisher[] = [
  {
    extinguisher_id: 'EXT-001',
    type: 'CO2',
    location: 'Server Room, 1st Floor',
    capacity: '5 kg',
    rating: '5B:C',
    rechargeable: true,
    photo_url: 'https://picsum.photos/seed/ext1/200/200',
    created_by: 'tech_rajkumar',
    created_at: format(subDays(new Date(), 90), 'yyyy-MM-dd'),
    last_inspection_date: format(subDays(new Date(), 5), 'yyyy-MM-dd'),
    status: 'Passed',
  },
  {
    extinguisher_id: 'EXT-002',
    type: 'Powder',
    location: 'Electrical Panel, Ground Floor',
    capacity: '2.5 kg',
    rating: 'ABC',
    rechargeable: true,
    photo_url: 'https://picsum.photos/seed/ext2/200/200',
    created_by: 'tech_rajkumar',
    created_at: format(subDays(new Date(), 120), 'yyyy-MM-dd'),
    last_inspection_date: format(subDays(new Date(), 35), 'yyyy-MM-dd'),
    status: 'Overdue',
  },
  {
    extinguisher_id: 'EXT-003',
    type: 'Water',
    location: 'Office Area, 2nd Floor',
    capacity: '9 L',
    rating: '2A',
    rechargeable: true,
    photo_url: 'https://picsum.photos/seed/ext3/200/200',
    created_by: 'tech_priya',
    created_at: format(subDays(new Date(), 60), 'yyyy-MM-dd'),
    last_inspection_date: format(subDays(new Date(), 2), 'yyyy-MM-dd'),
    status: 'Passed',
  },
  {
    extinguisher_id: 'EXT-004',
    type: 'Powder',
    location: 'Pantry, 1st Floor',
    capacity: '1 kg',
    rating: '1A:10B:C',
    rechargeable: false,
    photo_url: 'https://picsum.photos/seed/ext4/200/200',
    created_by: 'tech_priya',
    created_at: format(subDays(new Date(), 200), 'yyyy-MM-dd'),
    last_inspection_date: format(subDays(new Date(), 10), 'yyyy-MM-dd'),
    status: 'Failed',
  },
    {
    extinguisher_id: 'EXT-005',
    type: 'CO2',
    location: 'Data Center, Wing B',
    capacity: '5 kg',
    rating: '5B:C',
    rechargeable: true,
    photo_url: 'https://picsum.photos/seed/ext5/200/200',
    created_by: 'tech_rajkumar',
    created_at: format(subDays(new Date(), 45), 'yyyy-MM-dd'),
    last_inspection_date: format(subDays(new Date(), 1), 'yyyy-MM-dd'),
    status: 'Due',
  },
];

export const inspections: Inspection[] = [
    ...extinguishers.map((ext, index) => ({
        inspection_id: `INS-${format(subDays(new Date(), [5, 35, 2, 10, 1][index]), 'yyyyMMdd')}-${ext.extinguisher_id}`,
        extinguisher_id: ext.extinguisher_id,
        date: ext.last_inspection_date,
        status: ext.status === 'Passed' || ext.status === 'Failed' ? ext.status : 'Passed',
        technician_uid: index % 2 === 0 ? 'tech_rajkumar' : 'tech_priya',
        notes: ext.status === 'Failed' ? 'Pressure gauge in red zone. Needs replacement.' : 'All checks passed. No issues found.'
    }))
];

export const reports: Report[] = [
    { report_id: `weekly-${format(subDays(new Date(), 7), 'yyyyMMdd')}`, generated_by: 'system', date: format(subDays(new Date(), 7), 'yyyy-MM-dd'), technician: 'All', pdf_url: '#' },
    { report_id: `weekly-${format(subDays(new Date(), 14), 'yyyyMMdd')}`, generated_by: 'system', date: format(subDays(new Date(), 14), 'yyyy-MM-dd'), technician: 'All', pdf_url: '#' },
    { report_id: `weekly-${format(subDays(new Date(), 21), 'yyyyMMdd')}`, generated_by: 'system', date: format(subDays(new Date(), 21), 'yyyy-MM-dd'), technician: 'tech_rajkumar', pdf_url: '#' },
];
