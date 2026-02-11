import fetch from "node-fetch";
import * as cheerio from "cheerio";

export default async function handler(req, res) {
  try {
    const response = await fetch("https://jftna.org/jft/");
    const html = await response.text();

    const $ = cheerio.load(html);

    const date = $("h2").first().text().trim();
    const title = $("h1").first().text().trim();

    const content = $("p")
      .map((_, el) => $(el).text().trim())
      .get()
      .filter(Boolean);

    res.status(200).json({ date, title, content });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch JFT" });
  }
}
