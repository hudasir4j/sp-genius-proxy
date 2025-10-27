export default async function handler(req, res) {
  const q = req.query.q;
  const response = await fetch(
    `https://api.genius.com/search?q=${encodeURIComponent(q)}`,
    {
      headers: {
        Authorization: `Bearer ${process.env.GENIUS_TOKEN}`
      }
    }
  );
  const data = await response.json();
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.status(response.status).json(data);
}
