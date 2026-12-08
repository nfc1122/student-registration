const { getSupabase } = require('../lib/supabase');

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed. Use POST.' });
  }

  const rollNo = Number(req.body?.roll_no);
  const name = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
  const studentClass = Number(req.body?.class);

  if (!Number.isSafeInteger(rollNo) || rollNo < 1 || !name || name.length > 100 ||
      !Number.isSafeInteger(studentClass) || studentClass < 1) {
    return res.status(400).json({ error: 'Please provide a valid roll number, student name, and class.' });
  }

  try {
    const supabase = getSupabase();
    const { error } = await supabase
      .from('student')
      .insert([{ roll_no: rollNo, name, class: studentClass }]);

    if (error) {
      if (error.code === '23505') {
        return res.status(409).json({ error: 'This roll number already exists. Please use a different roll number.' });
      }
      console.error('Supabase insert error:', error.message);
      return res.status(500).json({ error: 'Could not save student data. Check your Supabase table and environment variables.' });
    }

    return res.status(201).json({ message: 'Student data saved successfully!' });
  } catch (error) {
    console.error('Server configuration error:', error.message);
    return res.status(500).json({ error: error.message || 'Server configuration error.' });
  }
};
