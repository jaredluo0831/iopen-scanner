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

  const html = res.data;

  console.log(
    html
      .replace(/\n/g, " ")
      .match(/GuoShi.{0,300}/g)
      ?.slice(0, 20)
  );
}

main();
