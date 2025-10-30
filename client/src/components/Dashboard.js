import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import TopSearches from './TopSearches';
import SearchHistory from './SearchHistory';
import ImageGrid from './ImageGrid';

// Configure axios to send cookies with requests
axios.defaults.withCredentials = true;

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [term, setTerm] = useState('');
  const [images, setImages] = useState([]);
  const [searchMessage, setSearchMessage] = useState('');
  const [selectedImages, setSelectedImages] = useState([]);
  const [historyKey, setHistoryKey] = useState(0); // To force re-fetch
  const navigate = useNavigate();

  // 1. Check if user is authenticated
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/auth/me');
        setUser(res.data);
      } catch (err) {
        console.log('Not authenticated');
        navigate('/'); // Redirect to login
      }
    };
    fetchUser();
  }, [navigate]);

  // 2. Handle Search
  const handleSearch = async (e, searchTerm = term) => {
    e?.preventDefault(); // Optional preventDefault if called from form
    if (!searchTerm) return;

    try {
      const res = await axios.post('http://localhost:5000/api/search', { term: searchTerm });
      setImages(res.data.results);
      setSearchMessage(`You searched for "${searchTerm}" -- ${res.data.total} results.`);
      setSelectedImages([]); // Clear selection on new search
      setHistoryKey(prevKey => prevKey + 1); // Trigger history re-fetch
      setTerm(''); // Clear input
    } catch (err) {
      console.error(err);
      setSearchMessage('Search failed. Please try again.');
    }
  };

  // 3. Handle Logout
  const handleLogout = async () => {
    try {
      await axios.get('http://localhost:5000/api/auth/logout');
      setUser(null);
      navigate('/');
    } catch (err) {
      console.error('Logout failed', err);
    }
  };

  // 4. Handle Image Selection
  const handleSelectImage = (image) => {
    setSelectedImages(prevSelected => {
      if (prevSelected.find(img => img.id === image.id)) {
        // Deselect
        return prevSelected.filter(img => img.id !== image.id);
      } else {
        // Select
        return [...prevSelected, image];
      }
    });
  };

  if (!user) return <div>Loading...</div>; // Or a spinner

  return (
    <div className="container">
      <header className="header">
        <h1>Welcome, {user.displayName}</h1>
        <button onClick={handleLogout}>Logout</button>
      </header>

      <TopSearches onSearchClick={(term) => handleSearch(null, term)} />

      <form className="search-bar" onSubmit={handleSearch}>
        <input
          type="text"
          value={term}
          onChange={(e) => setTerm(e.target.value)}
          placeholder="Search for images..."
        />
        <button type="submit">Search</button>
      </form>

      {searchMessage && (
        <div className="search-status">
          <span>{searchMessage}</span>
          <strong>Selected: {selectedImages.length} images</strong>
        </div>
      )}

      <ImageGrid
        images={images}
        selectedImages={selectedImages}
        onSelect={handleSelectImage}
      />

      <SearchHistory refreshKey={historyKey} />
    </div>
  );
};

export default Dashboard;