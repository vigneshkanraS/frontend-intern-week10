import React from 'react';
import { CSVLink } from 'react-csv';

function ExportReport({ feedbacks }) {
  const headers = [
    { label: "Name", key: "name" },
    { label: "Role", key: "role" },
    { label: "Comment", key: "comment" },
    { label: "Rating", key: "rating" },
    { label: "Time", key: "time" },
  ];

  return (
    <div>
      <CSVLink data={feedbacks} headers={headers} filename="feedbacks.csv">
        <button>Export CSV</button>
      </CSVLink>
      <button onClick={() => {
        const blob = new Blob([JSON.stringify(feedbacks, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'feedbacks.json';
        a.click();
      }}>
        Export JSON
      </button>
    </div>
  );
}

export default ExportReport;
