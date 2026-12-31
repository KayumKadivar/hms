// Static hardcoded mock data for Dashboard visual widgets.
// Replace with live API responses when summary/analytics endpoints are added.

export const DASHBOARD_KPIS = [
  {
    key: 'branches',
    label: 'Total Branches',
    value: 5,
    trend: '+1 this quarter',
    trendType: 'success',
    subtitle: 'Across 5 cities',
  },
  {
    key: 'users',
    label: 'Active Users',
    value: 28,
    trend: '+4 this month',
    trendType: 'info',
    subtitle: 'Doctors, nurses & staff',
  },
  {
    key: 'patients',
    label: 'Total Patients',
    value: '1,482',
    trend: '+12.4%',
    trendType: 'success',
    subtitle: 'Registered across network',
  },
  {
    key: 'appointments',
    label: "Today's Appointments",
    value: 64,
    trend: '18 pending',
    trendType: 'warning',
    subtitle: 'OPD & specialist visits',
  },
];

export const RECENT_ACTIVITY_MOCK = [
  {
    id: 'act-1',
    title: 'New specialist onboarded',
    description: 'Dr. Neha Parmar (Doctor) assigned to Rajkot HMS',
    time: '12 mins ago',
    tag: 'User',
    color: 'cyan',
  },
  {
    id: 'act-2',
    title: 'Branch record verified',
    description: 'Main Hospital (Ahmedabad) operational capacity updated',
    time: '45 mins ago',
    tag: 'Branch',
    color: 'blue',
  },
  {
    id: 'act-3',
    title: 'Staff profile updated',
    description: 'Consultation fee & qualification added for Dr. Rohan Mehta',
    time: '2 hours ago',
    tag: 'Profile',
    color: 'green',
  },
  {
    id: 'act-4',
    title: 'Shift roster published',
    description: 'Surat Care nursing & pharmacy roster synced',
    time: '4 hours ago',
    tag: 'Operations',
    color: 'purple',
  },
];

export const BRANCH_STATUS_MOCK = [
  {
    id: 'br-1',
    name: 'Main Hospital',
    city: 'Ahmedabad',
    staffCount: 14,
    status: 'Operational',
    statusColor: 'success',
  },
  {
    id: 'br-2',
    name: 'Rajkot HMS',
    city: 'Rajkot',
    staffCount: 9,
    status: 'Operational',
    statusColor: 'success',
  },
  {
    id: 'br-3',
    name: 'Surat Care',
    city: 'Surat',
    staffCount: 8,
    status: 'Operational',
    statusColor: 'success',
  },
  {
    id: 'br-4',
    name: 'Vadodara Med',
    city: 'Vadodara',
    staffCount: 7,
    status: 'Maintenance',
    statusColor: 'warning',
  },
  {
    id: 'br-5',
    name: 'Mumbai Central',
    city: 'Mumbai',
    staffCount: 11,
    status: 'Operational',
    statusColor: 'success',
  },
];
