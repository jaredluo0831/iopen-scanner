const axios = require("axios");
const cheerio = require("cheerio");

async function main() {
  const url =
    "https://mall.iopenmall.tw/001928/index.php?action=product_detail&prod_no=P0192810115083";

  const res = await axios.get(url, {
    headers: {
      "User-Agent": "Mozilla/5.0"
    }
  });

  const $ = cheerio.load(res.data);

  console.log("TITLE:", $("title").text());

  const text = $("body").text();

  const prices = text.match(/\$[\d,]+/g) || [];

  console.log(prices);
}

main();
