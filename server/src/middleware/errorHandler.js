export const errorHandler = (err, req, res, next) => {
  console.error('Error:', err);

  if (err.name === 'ValidationError') {
    return res.status(400).json({
      success: false,
      error: err.message
    });
  }

  if (err.code === 'ENOENT') {
    return res.status(500).json({
      success: false,
      error: 'Data file not found'
    });
  }

  return res.status(500).json({
    success: false,
    error: 'Internal server error'
  });
};