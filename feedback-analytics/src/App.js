import React, { useState, useEffect } from 'react';
import FeedbackForm from './components/FeedbackForm';
import FeedbackList from './components/FeedbackList';
import FeedbackFilter from './components/FeedbackFilter';
import DashboardSummary from './components/DashboardSummary';
import Charts from './components/Charts';
import ExportReport from './components/ExportReport';
import ConfirmModal from './components/ConfirmModal';

function App() {
  const [feedbacks, setFeedbacks] = useState(() => JSON.parse(localStorage.getItem('feedbacks')) || []);
  const [roleFilter, setRoleFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    localStorage.setItem('feedbacks', JSON.stringify(feedbacks));
  }, [feedbacks]);

  const handleAddFeedback = (f) => setFeedbacks([f, ...feedbacks]);
  const handleDelete = (id) => setFeedbacks(feedbacks.filter(f => f.id !== id));
  const handleClear = () => { setFeedbacks([]); setShowModal(false); };

  const filtered = feedbacks.filter(f =>
    (roleFilter === 'All' || f.role === roleFilter) &&
    f.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app-container">
      <h1>Feedback Analytics Dashboard</h1>
      <FeedbackForm onAddFeedback={handleAddFeedback} />
      <FeedbackFilter roleFilter={roleFilter} setRoleFilter={setRoleFilter} search={search} setSearch={setSearch} />
      <DashboardSummary feedbacks={filtered} />
      <Charts feedbacks={filtered} />
      <ExportReport feedbacks={filtered} />
      <button onClick={() => setShowModal(true)}>Clear All Feedbacks</button>
      <FeedbackList feedbacks={filtered} onDelete={handleDelete} />
      {showModal && <ConfirmModal onConfirm={handleClear} onCancel={() => setShowModal(false)} />}
    </div>
  );
}

export default App;
