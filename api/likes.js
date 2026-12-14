export default async function handler(req, res) {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

  if (!url || !token) {
    return res.status(500).json({ error: "Upstash Redis is not connected in Vercel Storage." });
  }

  const headers = { Authorization: `Bearer ${token}` };

  if (req.method === "GET") {
    const response = await fetch(`${url}/get/bhevin-likes`, { headers });
    const data = await response.json();
    return res.status(200).json({ likes: Number(data.result) || 0 });
  }

  if (req.method === "POST") {
    const response = await fetch(`${url}/incr/bhevin-likes`, {
      method: "POST",
      headers
    });
    const data = await response.json();
    return res.status(200).json({ likes: Number(data.result) || 0 });
  }

  return res.status(405).json({ error: "Method not allowed" });
}
