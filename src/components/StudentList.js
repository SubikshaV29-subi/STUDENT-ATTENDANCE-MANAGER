// src/components/StudentList.js
import React, { useState } from 'react';
import { useAttendance } from '../context/AttendanceContext';

const StudentList = () => {
  const { students, deleteStudent, getStudentAttendanceStats } = useAttendance();
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ name: '', rollNumber: '', email: '' });
  const { updateStudent } = useAttendance();

  const handleEdit = (student) => {
    setEditingId(student.id);
    setEditForm({ name: student.name, rollNumber: student.rollNumber, email: student.email });
  };

  const handleSave = (id) => {
    if (editForm.name && editForm.rollNumber && editForm.email) {
      updateStudent(id, editForm);
      setEditingId(null);
      alert('Student updated successfully!');
    }
  };

  const handleCancel = () => {
    setEditingId(null);
  };

  return (
    <div className="student-list">
      {students.length === 0 ? (
        <p className="empty-message">No students added yet. Add your first student using the form!</p>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Roll Number</th>
                <th>Email</th>
                <th>Attendance %</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map(student => {
                const stats = getStudentAttendanceStats(student.id);
                
                return (
                  <tr key={student.id}>
                    <td>{student.id}</td>
                    <td>
                      {editingId === student.id ? (
                        <input
                          type="text"
                          value={editForm.name}
                          onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                          className="edit-input"
                        />
                      ) : (
                        student.name
                      )}
                    </td>
                    <td>
                      {editingId === student.id ? (
                        <input
                          type="text"
                          value={editForm.rollNumber}
                          onChange={(e) => setEditForm({...editForm, rollNumber: e.target.value})}
                          className="edit-input"
                        />
                      ) : (
                        student.rollNumber
                      )}
                    </td>
                    <td>
                      {editingId === student.id ? (
                        <input
                          type="email"
                          value={editForm.email}
                          onChange={(e) => setEditForm({...editForm, email: e.target.value})}
                          className="edit-input"
                        />
                      ) : (
                        student.email
                      )}
                    </td>
                    <td>
                      <div className="percentage-bar">
                        <div className="percentage-text">{stats.percentage}%</div>
                        <div className="percentage-track">
                          <div 
                            className="percentage-fill" 
                            style={{ width: `${Math.min(stats.percentage, 100)}%` }}
                          ></div>
                        </div>
                      </div>
                    </td>
                    <td>
                      {editingId === student.id ? (
                        <div className="action-buttons">
                          <button onClick={() => handleSave(student.id)} className="btn-success btn-small">
                            ✓
                          </button>
                          <button onClick={handleCancel} className="btn-warning btn-small">
                            ✗
                          </button>
                        </div>
                      ) : (
                        <div className="action-buttons">
                          <button onClick={() => handleEdit(student)} className="btn-info btn-small">
                            ✏️
                          </button>
                          <button onClick={() => {
                            if (window.confirm(`Delete ${student.name}?`)) {
                              deleteStudent(student.id);
                            }
                          }} className="btn-danger btn-small">
                            🗑️
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default StudentList;