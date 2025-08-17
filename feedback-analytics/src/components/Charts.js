import React from 'react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, LineChart, Line } from 'recharts';
import { format } from 'date-fns';

const COLORS = ['#8884d8', '#82ca9d'];

function Charts({ feedbacks }) {
  const roleData = [
    { name: 'Student', value: feedbacks.filter(f => f.role === 'Student').length },
    { name: 'Teacher', value: feedbacks.filter(f => f.role === 'Teacher').length },
  ];

  const ratingData = [1, 2, 3, 4, 5].map(r => ({
    rating: `${r}⭐`,
    count: feedbacks.filter(f => f.rating === r).length
  }));

  const timelineData = feedbacks.map(f => ({
    time: format(new Date(f.time), 'dd/MM HH:mm'),
    rating: f.rating
  }));

  return (
    <div className="charts-container">
      <h3>Role Distribution</h3>
      <PieChart width={300} height={200}>
        <Pie data={roleData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={60}>
          {roleData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
        </Pie>
      </PieChart>

      <h3>Ratings Breakdown</h3>
      <BarChart width={300} height={200} data={ratingData}>
        <XAxis dataKey="rating" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="count" fill="#8884d8" />
      </BarChart>

      <h3>Feedback Timeline</h3>
      <LineChart width={300} height={200} data={timelineData}>
        <XAxis dataKey="time" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="rating" stroke="#82ca9d" />
      </LineChart>
    </div>
  );
}

export default Charts;
