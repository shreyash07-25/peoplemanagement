const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors()); // lets the Next.js frontend (port 3000) call this API

// ---------- Sample data (plain JavaScript arrays, no database) ----------
const employees = [
  { id: 'EMP001', name: 'Aarav Sharma', department: 'Engineering', designation: 'Senior Software Engineer', email: 'aarav.sharma@peoplecore.com' },
  { id: 'EMP002', name: 'Priya Nair', department: 'Human Resources', designation: 'HR Manager', email: 'priya.nair@peoplecore.com' },
  { id: 'EMP003', name: 'Rohan Mehta', department: 'Engineering', designation: 'Frontend Developer', email: 'rohan.mehta@peoplecore.com' },
  { id: 'EMP004', name: 'Ananya Iyer', department: 'Design', designation: 'UI/UX Designer', email: 'ananya.iyer@peoplecore.com' },
  { id: 'EMP005', name: 'Vikram Singh', department: 'Sales', designation: 'Sales Executive', email: 'vikram.singh@peoplecore.com' },
  { id: 'EMP006', name: 'Neha Gupta', department: 'Finance', designation: 'Accountant', email: 'neha.gupta@peoplecore.com' },
  { id: 'EMP007', name: 'Arjun Reddy', department: 'Engineering', designation: 'Backend Developer', email: 'arjun.reddy@peoplecore.com' },
  { id: 'EMP008', name: 'Kavya Menon', department: 'Marketing', designation: 'Marketing Specialist', email: 'kavya.menon@peoplecore.com' },
  { id: 'EMP009', name: 'Rahul Verma', department: 'Operations', designation: 'Operations Manager', email: 'rahul.verma@peoplecore.com' },
  { id: 'EMP010', name: 'Sneha Patil', department: 'Customer Support', designation: 'Support Lead', email: 'sneha.patil@peoplecore.com' },
  { id: 'EMP011', name: 'Imran Khan', department: 'Sales', designation: 'Regional Sales Manager', email: 'imran.khan@peoplecore.com' },
  { id: 'EMP012', name: 'Divya Joshi', department: 'Human Resources', designation: 'Recruiter', email: 'divya.joshi@peoplecore.com' },
];

// Each row: [employee id, date, check-in, check-out, status]
const attendanceRows = [
  ['EMP001', '2026-12-08', '09:02', '18:10', 'Present'],
  ['EMP002', '2026-12-08', '08:55', '17:45', 'Present'],
  ['EMP003', '2026-12-08', '09:48', '18:30', 'Late'],
  ['EMP004', '2026-12-08', '09:00', '17:50', 'Present'],
  ['EMP005', '2026-12-08', null, null, 'Absent'],
  ['EMP006', '2026-12-08', '09:10', '18:05', 'Present'],
  ['EMP007', '2026-12-08', '08:58', '18:20', 'Present'],
  ['EMP008', '2026-12-08', null, null, 'On Leave'],
  ['EMP009', '2026-12-08', '09:05', '18:00', 'Present'],
  ['EMP010', '2026-12-08', '08:50', '17:55', 'Present'],
  ['EMP011', '2026-12-08', null, null, 'On Leave'],
  ['EMP012', '2026-12-08', '09:12', '18:15', 'Present'],
  ['EMP001', '2026-12-07', '09:00', '18:00', 'Present'],
  ['EMP002', '2026-12-07', '09:15', '17:40', 'Present'],
  ['EMP003', '2026-12-07', '09:05', '18:10', 'Present'],
  ['EMP005', '2026-12-07', '09:40', '18:20', 'Late'],
  ['EMP008', '2026-12-07', null, null, 'On Leave'],
  ['EMP011', '2026-12-07', null, null, 'On Leave'],
];
const attendance = attendanceRows.map(([employeeId, date, checkIn, checkOut, status], i) => ({
  id: i + 1,
  employeeId,
  employeeName: employees.find((e) => e.id === employeeId).name,
  date,
  checkIn,
  checkOut,
  status,
}));

const leaves = [
  { id: 1, employeeName: 'Kavya Menon', leaveType: 'Annual Leave', startDate: '2026-12-07', endDate: '2026-12-09', status: 'Approved' },
  { id: 2, employeeName: 'Imran Khan', leaveType: 'Casual Leave', startDate: '2026-12-07', endDate: '2026-12-09', status: 'Approved' },
  { id: 3, employeeName: 'Vikram Singh', leaveType: 'Sick Leave', startDate: '2026-12-08', endDate: '2026-12-08', status: 'Pending' },
  { id: 4, employeeName: 'Aarav Sharma', leaveType: 'Annual Leave', startDate: '2026-12-21', endDate: '2026-12-26', status: 'Pending' },
  { id: 5, employeeName: 'Ananya Iyer', leaveType: 'Casual Leave', startDate: '2026-12-15', endDate: '2026-12-15', status: 'Pending' },
  { id: 6, employeeName: 'Rohan Mehta', leaveType: 'Sick Leave', startDate: '2026-11-24', endDate: '2026-11-25', status: 'Approved' },
  { id: 7, employeeName: 'Neha Gupta', leaveType: 'Annual Leave', startDate: '2026-11-10', endDate: '2026-11-14', status: 'Rejected' },
  { id: 8, employeeName: 'Arjun Reddy', leaveType: 'Paternity Leave', startDate: '2026-12-28', endDate: '2027-01-08', status: 'Approved' },
];

// ---------- The 3 GET APIs ----------
app.get('/api/employees', (req, res) => res.json(employees));
app.get('/api/attendance', (req, res) => res.json(attendance));
app.get('/api/leaves', (req, res) => res.json(leaves));

// ---------- Basic error handling ----------
app.use((req, res) => res.status(404).json({ error: 'Route not found' }));
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Something went wrong on the server' });
});

app.listen(PORT, () => console.log(`PeopleCore API running on http://localhost:${PORT}`));
