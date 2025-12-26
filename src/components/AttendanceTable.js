// src/components/AttendanceTable.js
import React from 'react';
import { useAttendance } from '../context/AttendanceContext';

const AttendanceTable = () => {
  const { students, selectedDate, getAttendanceForDate, markAttendance } = useAttendance();
  
  const todayAttendance = getAttendanceForDate(selectedDate);
  
  const handleStatusChange = (studentId, status) => {
    markAttendance(studentId, status);
  };

  const getStatusForStudent = (studentId) => {
    const record = todayAttendance.find(record => record.studentId === studentId);
    return record ? record.status : 'unmarked';
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <div className="attendance-table">
      <div className="table-header">
        <h3>Attendance for {formatDate(selectedDate)}</h3>
        <div className="legend">
          <div className="legend-item">
            <span className="status-indicator present"></span> Present
          </div>
          <div className="legend-item">
            <span className="status-indicator absent"></span> Absent
          </div>
          <div className="legend-item">
            <span className="status-indicator unmarked"></span> Unmarked
          </div>
        </div>
      </div>
      
      {students.length === 0 ? (
        <p className="empty-message">No students to mark attendance for. Add students first.</p>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Roll Number</th>
                <th>Status</th>
                <th>Mark</th>
              </tr>
            </thead>
            <tbody>
              {students.map(student => {
                const status = getStatusForStudent(student.id);
                
                return (
                  <tr key={student.id} className={`status-${status}`}>
                    <td>{student.id}</td>
                    <td>{student.name}</td>
                    <td>{student.rollNumber}</td>
                    <td>
                      <span className={`status-badge ${status}`}>
                        {status.charAt(0).toUpperCase() + status.slice(1)}
                      </span>
                    </td>
                    <td>
                      <div className="attendance-buttons">
                        <button 
                          onClick={() => handleStatusChange(student.id, 'present')}
                          className={`btn-present ${status === 'present' ? 'active' : ''}`}
                        >
                          Present
                        </button>
                        <button 
                          onClick={() => handleStatusChange(student.id, 'absent')}
                          className={`btn-absent ${status === 'absent' ? 'active' : ''}`}
                        >
                          Absent
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          
          <div className="summary">
            <p>
              Total Students: <strong>{students.length}</strong> | 
              Present: <strong className="present-count">
                {todayAttendance.filter(r => r.status === 'present').length}
              </strong> | 
              Absent: <strong className="absent-count">
                {todayAttendance.filter(r => r.status === 'absent').length}
              </strong> | 
              Unmarked: <strong className="unmarked-count">
                {students.length - todayAttendance.length}
              </strong>
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default AttendanceTable;