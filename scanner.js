const axios = require("axios");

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

  const products =
    html.match(/prod_no=P\d+/g) || [];

  const unique =
    [...new Set(products)];

  console.log(
    "TOTAL PROD_NO:",
    unique.length
  );

  unique.forEach(x => console.log(x));
}

main();
