import React, { useState, useEffect } from 'react';
import axios from 'axios';

const SearchHistory = ({ refreshKey }) => {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/history');
        setHistory(res.data);
      } catch (err) {
        console.error('Could not fetch history', err);
      }
    };
    fetchHistory();
  }, [refreshKey]); // Re-fetches when refreshKey changes

  return (
    <div className="search-history">
      <h3>Your Search History</h3>
      <ul>
        {history.map(item => (
          <li key={item._id}>
            <strong>{item.term}</strong> - {new Date(item.timestamp).toLocaleString()}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SearchHistory;