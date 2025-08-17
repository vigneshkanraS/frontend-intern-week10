import React, { useState } from 'react';

function FeedbackForm({ onAddFeedback }) {
  const [name, setName] = useState('');
  const [role, setRole] = useState('Student');
  const [comment, setComment] = useState('');
  const [rating, setRating] = useState(5);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !comment) return alert("Name and Comment required!");
    const newFeedback = {
      id: Date.now(),
      name,
      role,
      comment,
      rating: parseInt(rating),
      time: new Date().toISOString()
    };
    onAddFeedback(newFeedback);
    setName('');
    setComment('');
    setRating(5);
  };

  return (
    <form onSubmit={handleSubmit} className="feedback-form">
      <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} required />
      <select value={role} onChange={e => setRole(e.target.value)}>
        <option>Student</option>
        <option>Teacher</option>
      </select>
      <textarea placeholder="Comment" value={comment} onChange={e => setComment(e.target.value)} required />
      <input type="number" min="1" max="5" value={rating} onChange={e => setRating(e.target.value)} />
      <button type="submit">Submit Feedback</button>
    </form>
  );
}

export default FeedbackForm;
