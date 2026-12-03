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

  console.log("TITLE:", $("title").text());

  $("body")
    .text()
    .split("\n")
    .map(x => x.trim())
    .filter(x => x.length > 20)
    .slice(0, 50)
    .forEach(x => {
      console.log(x);
    });
}

main();
