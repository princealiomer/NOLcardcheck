export default function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  const { nolId } = req.query;

  if (!nolId) {
    return res.status(400).json({ error: 'NOL Tag ID is required' });
  }

  // Basic format validation (NOL IDs are usually 10 digits)
  const cleanId = nolId.replace(/\s/g, '');
  if (!/^\d{10,14}$/.test(cleanId)) {
    return res.status(400).json({ error: 'Invalid NOL Tag ID format. Please search with the 10-digit Tag ID located on the back of your card.' });
  }

  // Simulate delay
  setTimeout(() => {
    // Navigate logic for specific mock cases
    if (cleanId.endsWith('999')) {
      return res.status(404).json({ error: 'NOL Card not found. Please check the ID and try again.' });
    }

    const lastDigit = parseInt(cleanId.slice(-1));

    // Simulate a realistic balance derived from ID for consistency
    const balance = (parseInt(cleanId.slice(-3)) / 10).toFixed(2);
    const pending = (lastDigit % 2 === 0) ? '0.00' : '5.00';
    const expiryYear = 2025 + (lastDigit % 5);

    res.status(200).json({
      balance: balance,
      currency: 'AED',
      pending: pending,
      expiry: `12/${expiryYear}`,
      lastUpdated: new Date().toISOString(),
      cardType: (lastDigit > 5) ? 'Silver Card' : 'Gold Card'
    });
  }, 1000);
}
