const { getSupabase } = require('../lib/supabase');

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed. Use GET.' });
  }

  const rollNo = Number(req.query.roll_no);
  if (!Number.isSafeInteger(rollNo) || rollNo < 1) {
    return res.status(400).json({ error: 'Please enter a valid roll number.' });
  }

  try {
    const supabase = getSupabase();
    const { data, error } = await supabase
      .from('student')
      .select('roll_no, name, class')
      .eq('roll_no', rollNo)
      .maybeSingle();

    if (error) {
      console.error('Supabase search error:', error.message);
      return res.status(500).json({ error: 'Could not search student records. Check your Supabase table and environment variables.' });
    }

    if (!data) {
      return res.status(404).json({ error: 'No student found with this roll number.' });
    }

    return res.status(200).json({ student: data });
  } catch (error) {
    console.error('Server configuration error:', error.message);
    return res.status(500).json({ error: error.message || 'Server configuration error.' });
  }
};
