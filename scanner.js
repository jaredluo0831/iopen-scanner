const axios = require("axios");
const cheerio = require("cheerio");

async function main() {
  const res = await axios.get(
    "https://mall.iopenmall.tw/001928/index.php",
    {
      headers: {
        "User-Agent": "Mozilla/5.0"
      }
    }
  );

  const $ = cheerio.load(res.data);

  console.log("TITLE:", $("title").text());

  $("h2").each((i, el) => {
    const text = $(el).text().trim();

    if (text.length > 0) {
      console.log(i, text);
    }
  });
}

main();
