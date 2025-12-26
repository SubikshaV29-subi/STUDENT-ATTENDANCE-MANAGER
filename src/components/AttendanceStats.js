// src/components/AttendanceStats.js
import React from 'react';
import { useAttendance } from '../context/AttendanceContext';

const AttendanceStats = () => {
  const { students, attendance, getAttendanceByDate } = useAttendance();
  
  const attendanceByDate = getAttendanceByDate();
  const totalAttendanceRecords = attendance.length;
  const presentRecords = attendance.filter(r => r.status === 'present').length;
  const absentRecords = attendance.filter(r => r.status === 'absent').length;
  
  const overallPercentage = totalAttendanceRecords > 0 
    ? ((presentRecords / totalAttendanceRecords) * 100).toFixed(2) 
    : 0;

  // Get top and bottom performers
  const getStudentPerformance = () => {
    return students.map(student => {
      const studentRecords = attendance.filter(record => record.studentId === student.id);
      const presentDays = studentRecords.filter(record => record.status === 'present').length;
      const percentage = studentRecords.length > 0 ? (presentDays / studentRecords.length) * 100 : 0;
      
      return {
        ...student,
        percentage: percentage.toFixed(2),
        totalDays: studentRecords.length
      };
    }).sort((a, b) => b.percentage - a.percentage);
  };

  const studentPerformance = getStudentPerformance();
  const topPerformers = studentPerformance.slice(0, 3);
  const bottomPerformers = studentPerformance.slice(-3).reverse();

  return (
    <div className="attendance-stats">
      <div className="stats-grid">
        <div className="stat-card total">
          <h3>Total Students</h3>
          <p className="stat-number">{students.length}</p>
        </div>
        
        <div className="stat-card present">
          <h3>Overall Present %</h3>
          <p className="stat-number">{overallPercentage}%</p>
        </div>
        
        <div className="stat-card records">
          <h3>Attendance Records</h3>
          <p className="stat-number">{totalAttendanceRecords}</p>
        </div>
        
        <div className="stat-card days">
          <h3>Days Tracked</h3>
          <p className="stat-number">{attendanceByDate.length}</p>
        </div>
      </div>
      
      <div className="performance-section">
        <div className="performance-list">
          <h4>🏆 Top Performers</h4>
          {topPerformers.length > 0 ? (
            <ul>
              {topPerformers.map(student => (
                <li key={student.id}>
                  <span className="student-name">{student.name}</span>
                  <span className="student-percentage">{student.percentage}%</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="empty-performance">No attendance data yet</p>
          )}
        </div>
        
        <div className="performance-list">
          <h4>📉 Needs Improvement</h4>
          {bottomPerformers.length > 0 ? (
            <ul>
              {bottomPerformers.map(student => (
                <li key={student.id}>
                  <span className="student-name">{student.name}</span>
                  <span className="student-percentage">{student.percentage}%</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="empty-performance">No attendance data yet</p>
          )}
        </div>
      </div>
      
      <div className="recent-days">
        <h4>📅 Recent Attendance Days</h4>
        {attendanceByDate.length > 0 ? (
          <ul>
            {attendanceByDate.slice(-5).reverse().map(day => (
              <li key={day.date}>
                <span className="date">{new Date(day.date).toLocaleDateString()}</span>
                <span className="day-stats">
                  <span className="present-stat">P: {day.present}</span>
                  <span className="absent-stat">A: {day.absent}</span>
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="empty-performance">No attendance marked yet</p>
        )}
      </div>
    </div>
  );
};

export default AttendanceStats;