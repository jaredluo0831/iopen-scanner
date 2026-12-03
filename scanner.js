const axios = require("axios");
const cheerio = require("cheerio");

async function main() {
  const url = "https://mall.iopenmall.tw/001928/index.php";

  const res = await axios.get(url, {
    headers: {
      "User-Agent": "Mozilla/5.0"
    }
  });

  const $ = cheerio.load(res.data);

  const prices = [];

  $("body *").each((i, el) => {
    const text = $(el).text().trim();

    if (/^\$\s?[\d,]+$/.test(text)) {
      prices.push(text);
    }
  });

  console.log("PRICE COUNT:", prices.length);

  prices.slice(0, 100).forEach(p => {
    console.log(p);
  });
}

main();
