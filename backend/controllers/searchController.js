const axios = require('axios');
const Search = require('../models/Search');

// @desc    Perform a search
exports.postSearch = async (req, res) => {
  const { term } = req.body;
  if (!term) {
    return res.status(400).json({ msg: 'Search term is required' });
  }

  try {
    // 1. Store the search
    const newSearch = new Search({
      user: req.user.id,
      term: term
    });
    await newSearch.save();

    // 2. Call Unsplash API
    const unsplashUrl = `https://api.unsplash.com/search/photos`;
    const response = await axios.get(unsplashUrl, {
      params: { query: term, per_page: 20 }, // Get 20 images
      headers: {
        Authorization: `Client-ID ${process.env.UNSPLASH_ACCESS_KEY}`
      }
    });

    // 3. Return image results
    res.status(200).json(response.data);

  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Get top 5 searches
exports.getTopSearches = async (req, res) => {
  try {
    const topSearches = await Search.aggregate([
      { $group: { _id: '$term', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 5 }
    ]);
    
    // Convert from { _id: 'term', count: X } to 'term'
    const terms = topSearches.map(search => search._id);
    res.status(200).json(terms);

  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Get user's search history
exports.getHistory = async (req, res) => {
  try {
    const history = await Search.find({ user: req.user.id })
      .sort({ timestamp: -1 }) // Newest first
      .limit(20); // Get last 20
      
    res.status(200).json(history);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};