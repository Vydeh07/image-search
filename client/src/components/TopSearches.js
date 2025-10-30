import React, { useState, useEffect } from 'react';
import axios from 'axios';

const TopSearches = ({ onSearchClick }) => {
  const [topTerms, setTopTerms] = useState([]);

  useEffect(() => {
    const fetchTop = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/top-searches');
        setTopTerms(res.data);
      } catch (err) {
        console.error('Could not fetch top searches', err);
      }
    };
    fetchTop();
  }, []); // Runs once on component mount

  return (
    <div className="top-searches">
      <span>Top Searches:</span>
      {topTerms.map(term => (
        <button key={term} onClick={() => onSearchClick(term)}>
          {term}
        </button>
      ))}
    </div>
  );
};

export default TopSearches;