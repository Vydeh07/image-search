exports.getMe = (req, res) => {
  if (req.user) {
    res.status(200).json(req.user);
  } else {
    res.status(401).json({ msg: 'Not authenticated' });
  }
};

exports.logout = (req, res, next) => {
  req.logout((err) => {
    if (err) { return next(err); }
    req.session.destroy(() => {
      res.clearCookie('connect.sid'); // Clear the session cookie
      res.status(200).json({ msg: 'Logged out successfully' });
    });
  });
};