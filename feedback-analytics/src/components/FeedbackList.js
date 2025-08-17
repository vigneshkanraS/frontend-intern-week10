import React from 'react';

function FeedbackList({ feedbacks, onDelete }) {
  return (
    <div>
      {feedbacks.map(f => (
        <div key={f.id} className="feedback-item">
          <h4>{f.name} ({f.role}) ⭐{f.rating}</h4>
          <p>{f.comment}</p>
          <small>{new Date(f.time).toLocaleString()}</small>
          <button onClick={() => onDelete(f.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default FeedbackList;
