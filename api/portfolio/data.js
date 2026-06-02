const fs = require('fs');
const path = require('path');

module.exports = (req, res) => {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle preflight request
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  try {
    // Read JSON file from workspace
    const filePath = path.join(process.cwd(), 'data', 'portfolio.json');
    const fileContent = fs.readFileSync(filePath, 'utf8');
    const portfolioData = JSON.parse(fileContent);
    
    // Respond with JSON data
    res.status(200).json(portfolioData);
  } catch (error) {
    console.error('Error reading portfolio data:', error);
    res.status(500).json({ error: 'Failed to retrieve portfolio data' });
  }
};
