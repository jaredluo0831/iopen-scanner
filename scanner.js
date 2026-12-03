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

  $("a[href*='prod_no']").each((i, el) => {
    const href = $(el).attr("href");
    const text = $(el).text().trim();

    console.log("-----");
    console.log(text);
    console.log(href);
  });
}

main();
