export default function handler(req, res) {
  const token = process.env.MAPILLARY_TOKEN;
  if (!token) {
    return res.status(503).json({ error: "Mapillary token is not configured" });
  }
  // MapillaryJS runs in the visitor's browser and requires a client token.
  // Keep the token out of the public GitHub source; configure it in Vercel.
  res.setHeader("Cache-Control", "no-store");
  return res.status(200).json({ token });
}
