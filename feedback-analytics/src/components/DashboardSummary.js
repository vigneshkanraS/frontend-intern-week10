
import React from 'react';

function DashboardSummary({ feedbacks }) {
  const total = feedbacks.length;
  const avgRating = (feedbacks.reduce((sum, f) => sum + f.rating, 0) / total || 0).toFixed(2);
  const students = feedbacks.filter(f => f.role === 'Student').length;
  const teachers = feedbacks.filter(f => f.role === 'Teacher').length;

  return (
    <div className="summary-cards">
      <div>Total Feedback: {total}</div>
      <div>Average Rating: {avgRating}</div>
      <div>Students: {students}</div>
      <div>Teachers: {teachers}</div>
    </div>
  );
}

export default DashboardSummary;
