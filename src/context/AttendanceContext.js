// src/context/AttendanceContext.js
import React, { createContext, useState, useContext, useEffect } from 'react';

const AttendanceContext = createContext();

const defaultStudents = [
  { id: 1, name: 'John Doe', rollNumber: 'CS101', email: 'john@college.edu' },
  { id: 2, name: 'Jane Smith', rollNumber: 'CS102', email: 'jane@college.edu' },
  { id: 3, name: 'Robert Johnson', rollNumber: 'CS103', email: 'robert@college.edu' },
  { id: 4, name: 'Emily Davis', rollNumber: 'CS104', email: 'emily@college.edu' },
  { id: 5, name: 'Michael Brown', rollNumber: 'CS105', email: 'michael@college.edu' },
];

export const AttendanceProvider = ({ children }) => {
  const [students, setStudents] = useState(() => {
    const savedStudents = localStorage.getItem('attendanceStudents');
    return savedStudents ? JSON.parse(savedStudents) : defaultStudents;
  });
  
  const [attendance, setAttendance] = useState(() => {
    const savedAttendance = localStorage.getItem('attendanceRecords');
    return savedAttendance ? JSON.parse(savedAttendance) : [];
  });
  
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  // Save to localStorage whenever students or attendance changes
  useEffect(() => {
    localStorage.setItem('attendanceStudents', JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem('attendanceRecords', JSON.stringify(attendance));
  }, [attendance]);

  const addStudent = (student) => {
    const newStudent = {
      ...student,
      id: students.length > 0 ? Math.max(...students.map(s => s.id)) + 1 : 1,
    };
    setStudents([...students, newStudent]);
  };

  const updateStudent = (id, updatedStudent) => {
    setStudents(students.map(student => 
      student.id === id ? { ...student, ...updatedStudent } : student
    ));
  };

  const deleteStudent = (id) => {
    setStudents(students.filter(student => student.id !== id));
    // Also remove attendance records for this student
    setAttendance(attendance.filter(record => record.studentId !== id));
  };

  const markAttendance = (studentId, status) => {
    // Check if attendance already marked for this student on selected date
    const existingIndex = attendance.findIndex(
      record => record.studentId === studentId && record.date === selectedDate
    );

    if (existingIndex >= 0) {
      // Update existing record
      const updatedAttendance = [...attendance];
      updatedAttendance[existingIndex] = { ...updatedAttendance[existingIndex], status };
      setAttendance(updatedAttendance);
    } else {
      // Add new record
      const newRecord = {
        id: attendance.length + 1,
        studentId,
        date: selectedDate,
        status,
      };
      setAttendance([...attendance, newRecord]);
    }
  };

  const getAttendanceForDate = (date) => {
    return attendance.filter(record => record.date === date);
  };

  const getStudentAttendanceStats = (studentId) => {
    const studentRecords = attendance.filter(record => record.studentId === studentId);
    const totalDays = studentRecords.length;
    const presentDays = studentRecords.filter(record => record.status === 'present').length;
    const percentage = totalDays > 0 ? (presentDays / totalDays) * 100 : 0;
    
    return {
      totalDays,
      presentDays,
      absentDays: totalDays - presentDays,
      percentage: percentage.toFixed(2)
    };
  };

  const getAttendanceByDate = () => {
    const dates = [...new Set(attendance.map(record => record.date))].sort();
    return dates.map(date => {
      const records = attendance.filter(record => record.date === date);
      const presentCount = records.filter(record => record.status === 'present').length;
      return {
        date,
        total: records.length,
        present: presentCount,
        absent: records.length - presentCount
      };
    });
  };

  return (
    <AttendanceContext.Provider
      value={{
        students,
        attendance,
        selectedDate,
        setSelectedDate,
        addStudent,
        updateStudent,
        deleteStudent,
        markAttendance,
        getAttendanceForDate,
        getStudentAttendanceStats,
        getAttendanceByDate
      }}
    >
      {children}
    </AttendanceContext.Provider>
  );
};

export const useAttendance = () => useContext(AttendanceContext);