// src/App.js
import React from 'react';
import { AttendanceProvider } from './context/AttendanceContext';
import StudentForm from './components/StudentForm';
import StudentList from './components/StudentList';
import AttendanceTable from './components/AttendanceTable';
import AttendanceStats from './components/AttendanceStats';
import DateSelector from './components/DateSelector';
import './styles/App.css';

function App() {
  return (
    <AttendanceProvider>
      <div className="App">
        <header className="header">
          <h1>🎓 Student Attendance Manager</h1>
          <p className="subtitle">Perfect for college projects – Track and manage student attendance efficiently</p>
        </header>
        
        <div className="container">
          <div className="sidebar">
            <div className="card">
              <h2>📋 Add New Student</h2>
              <StudentForm />
            </div>
            
            <div className="card">
              <h2>📊 Attendance Statistics</h2>
              <AttendanceStats />
            </div>
            
            <div className="card">
              <h2>📅 Select Date</h2>
              <DateSelector />
            </div>
          </div>
          
          <div className="main-content">
            <div className="card">
              <h2>👥 Student List</h2>
              <StudentList />
            </div>
            
            <div className="card">
              <h2>✅ Mark Attendance</h2>
              <AttendanceTable />
            </div>
          </div>
        </div>
        
        <footer className="footer">
          <p>Student Attendance Manager – Perfect for College Projects | CRUD Operations + Tables | Easy to Explain</p>
        </footer>
      </div>
    </AttendanceProvider>
  );
}

export default App;