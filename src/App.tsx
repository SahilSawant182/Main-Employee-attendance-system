import { useState } from 'react';
import { AuthPage } from './components/AuthPage';
import { LandingPage } from './components/LandingPage';
import { Navbar } from './components/Navbar';
import { AttendanceForm } from './components/AttendanceForm';
import { AttendanceDashboard } from './components/AttendanceDashboard';
import { AttendanceTable } from './components/AttendanceTable';
import { AttendanceChart } from './components/AttendanceChart';

export interface Worker {
  id: string;
  name: string;
  employeeId: string;
  shift: 'Morning' | 'Afternoon' | 'Night';
}

export interface AttendanceRecord {
  id: string;
  workerId: string;
  workerName: string;
  employeeId: string;
  date: string;
  shift: 'Morning' | 'Afternoon' | 'Night';
  status: 'Present' | 'Absent';
  checkIn?: string;
  checkOut?: string;
  workingHours?: number;
}

// Mock data for demonstration
const initialWorkers: Worker[] = [
  { id: '1', name: 'Sahil Sawant', employeeId: 'EMP001', shift: 'Morning' },
  { id: '2', name: 'Farhan Khan', employeeId: 'EMP002', shift: 'Morning' },
  { id: '3', name: 'Sanket Patil', employeeId: 'EMP003', shift: 'Afternoon' },
  { id: '4', name: 'Saurabh Sharma', employeeId: 'EMP004', shift: 'Afternoon' },
  { id: '5', name: 'Rohan Mehta', employeeId: 'EMP005', shift: 'Night' },
  { id: '6', name: 'Priya Iyer', employeeId: 'EMP006', shift: 'Night' },
  { id: '7', name: 'Amit Verma', employeeId: 'EMP007', shift: 'Morning' },
  { id: '8', name: 'Neha Gupta', employeeId: 'EMP008', shift: 'Afternoon' },
  { id: '9', name: 'Arjun Reddy', employeeId: 'EMP009', shift: 'Night' },
  { id: '10', name: 'Kavya Nair', employeeId: 'EMP010', shift: 'Morning' },
];


// Generate mock attendance data for the last 30 days
const generateMockAttendance = (): AttendanceRecord[] => {
  const records: AttendanceRecord[] = [];
  const today = new Date();
  
  for (let i = 29; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];
    
    initialWorkers.forEach((worker) => {
      // Different attendance patterns for different workers
      let attendanceRate = 0.85;
      if (worker.id === '1') attendanceRate = 0.95; // Most present
      if (worker.id === '5') attendanceRate = 0.65; // Least present
      
      const isPresent = Math.random() < attendanceRate;
      const record: AttendanceRecord = {
        id: `${worker.id}-${dateStr}`,
        workerId: worker.id,
        workerName: worker.name,
        employeeId: worker.employeeId,
        date: dateStr,
        shift: worker.shift,
        status: isPresent ? 'Present' : 'Absent',
      };
      
      if (isPresent) {
        let checkInHour = 0;
        let checkOutHour = 0;
        let expectedCheckIn = 0;
        let expectedCheckOut = 0;
        
        if (worker.shift === 'Morning') {
          expectedCheckIn = 6;
          expectedCheckOut = 14;
          checkInHour = 6 + Math.floor(Math.random() * 2); // Can be late
          checkOutHour = 14 - Math.floor(Math.random() * 2); // Can leave early
        } else if (worker.shift === 'Afternoon') {
          expectedCheckIn = 14;
          expectedCheckOut = 22;
          checkInHour = 14 + Math.floor(Math.random() * 2);
          checkOutHour = 22 - Math.floor(Math.random() * 2);
        } else {
          expectedCheckIn = 22;
          expectedCheckOut = 6;
          checkInHour = 22 + Math.floor(Math.random() * 2);
          checkOutHour = 6 - Math.floor(Math.random() * 2);
        }
        
        const checkInMin = Math.floor(Math.random() * 60);
        const checkOutMin = Math.floor(Math.random() * 60);
        
        record.checkIn = `${String(checkInHour % 24).padStart(2, '0')}:${String(checkInMin).padStart(2, '0')}`;
        record.checkOut = `${String(checkOutHour % 24).padStart(2, '0')}:${String(checkOutMin).padStart(2, '0')}`;
        record.workingHours = 8 + (Math.random() * 0.5 - 0.25);
      }
      
      records.push(record);
    });
  }
  
  return records;
};

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showAuthPage, setShowAuthPage] = useState(false);
  const [currentPage, setCurrentPage] = useState<'landing' | 'dashboard' | 'mark-attendance' | 'records' | 'analytics'>('landing');
  const [workers] = useState<Worker[]>(initialWorkers);
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>(generateMockAttendance());

  const handleLogin = (credentials: { email: string; password: string }) => {
    console.log('Logged in as:', credentials.email);
    setShowAuthPage(false);
    setIsLoggedIn(true);
    setCurrentPage('dashboard');
  };

  const handleStartClick = () => {
    setShowAuthPage(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setShowAuthPage(false);
    setCurrentPage('landing');
  };

  const handleAddAttendance = (record: AttendanceRecord) => {
    setAttendanceRecords([record, ...attendanceRecords]);
  };

  const handleUpdateAttendance = (updatedRecord: AttendanceRecord) => {
    setAttendanceRecords(records =>
      records.map(r => r.id === updatedRecord.id ? updatedRecord : r)
    );
  };

  if (showAuthPage) {
    return <AuthPage onLogin={handleLogin} />;
  }

  if (!isLoggedIn) {
    return <LandingPage onLogin={handleStartClick} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      <Navbar 
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        onLogout={handleLogout}
      />
      
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {currentPage === 'dashboard' && (
          <AttendanceDashboard 
            attendanceRecords={attendanceRecords}
            workers={workers}
          />
        )}

        {currentPage === 'mark-attendance' && (
          <AttendanceForm 
            workers={workers}
            onSubmit={handleAddAttendance}
          />
        )}

        {currentPage === 'records' && (
          <AttendanceTable 
            attendanceRecords={attendanceRecords}
            workers={workers}
            onUpdateRecord={handleUpdateAttendance}
          />
        )}

        {currentPage === 'analytics' && (
          <AttendanceChart 
            attendanceRecords={attendanceRecords}
            workers={workers}
          />
        )}
      </div>
    </div>
  );
}
