// src/components/DateSelector.js
import React, { useState } from 'react';
import { useAttendance } from '../context/AttendanceContext';

const DateSelector = () => {
  const { selectedDate, setSelectedDate, getAttendanceByDate } = useAttendance();
  const [showCalendar, setShowCalendar] = useState(false);
  
  const attendanceByDate = getAttendanceByDate();
  
  const handleDateChange = (e) => {
    setSelectedDate(e.target.value);
  };

  const handleTodayClick = () => {
    const today = new Date().toISOString().split('T')[0];
    setSelectedDate(today);
  };

  const handlePreviousDay = () => {
    const date = new Date(selectedDate);
    date.setDate(date.getDate() - 1);
    setSelectedDate(date.toISOString().split('T')[0]);
  };

  const handleNextDay = () => {
    const date = new Date(selectedDate);
    date.setDate(date.getDate() + 1);
    setSelectedDate(date.toISOString().split('T')[0]);
  };

  const formatDateDisplay = (dateString) => {
    const date = new Date(dateString);
    const today = new Date();
    const tomorrow = new Date();
    tomorrow.setDate(today.getDate() + 1);
    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);
    
    if (date.toDateString() === today.toDateString()) return 'Today';
    if (date.toDateString() === tomorrow.toDateString()) return 'Tomorrow';
    if (date.toDateString() === yesterday.toDateString()) return 'Yesterday';
    
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const getAttendanceForSelectedDate = () => {
    const day = attendanceByDate.find(d => d.date === selectedDate);
    return day ? { present: day.present, absent: day.absent } : { present: 0, absent: 0 };
  };

  const dayAttendance = getAttendanceForSelectedDate();

  return (
    <div className="date-selector">
      <div className="current-date-display">
        <h3>{formatDateDisplay(selectedDate)}</h3>
        <p className="date-full">{new Date(selectedDate).toLocaleDateString('en-US', { 
          year: 'numeric', 
          month: 'long', 
          day: 'numeric' 
        })}</p>
        
        <div className="date-navigation">
          <button onClick={handlePreviousDay} className="btn-nav">
            ◀ Previous
          </button>
          <button onClick={handleTodayClick} className="btn-today">
            Today
          </button>
          <button onClick={handleNextDay} className="btn-nav">
            Next ▶
          </button>
        </div>
      </div>
      
      <div className="date-input-section">
        <label htmlFor="attendance-date">Select Attendance Date:</label>
        <div className="date-input-wrapper">
          <input
            type="date"
            id="attendance-date"
            value={selectedDate}
            onChange={handleDateChange}
            max={new Date().toISOString().split('T')[0]}
          />
          <button 
            onClick={() => setShowCalendar(!showCalendar)}
            className="btn-calendar"
          >
            📅
          </button>
        </div>
      </div>
      
      <div className="date-stats">
        <div className="date-stat present">
          <span className="stat-label">Present</span>
          <span className="stat-value">{dayAttendance.present}</span>
        </div>
        <div className="date-stat absent">
          <span className="stat-label">Absent</span>
          <span className="stat-value">{dayAttendance.absent}</span>
        </div>
        <div className="date-stat total">
          <span className="stat-label">Marked</span>
          <span className="stat-value">{dayAttendance.present + dayAttendance.absent}</span>
        </div>
      </div>
      
      <div className="recent-dates">
        <h4>Recent Dates with Attendance:</h4>
        {attendanceByDate.length > 0 ? (
          <div className="date-chips">
            {attendanceByDate.slice(-4).reverse().map(day => (
              <button
                key={day.date}
                onClick={() => setSelectedDate(day.date)}
                className={`date-chip ${selectedDate === day.date ? 'active' : ''}`}
              >
                {new Date(day.date).getDate()}/{new Date(day.date).getMonth() + 1}
                <span className="chip-present">{day.present}P</span>
              </button>
            ))}
          </div>
        ) : (
          <p className="no-dates-message">No attendance marked for any date yet</p>
        )}
      </div>
    </div>
  );
};

export default DateSelector;