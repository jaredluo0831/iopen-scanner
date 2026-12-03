const axios = require("axios");

async function main() {
  const res = await axios.get(
    "https://mall.iopenmall.tw/001928/index.php?action=product_detail&prod_no=P0192810115083",
    {
      headers: {
        "User-Agent": "Mozilla/5.0"
      }
    }
  );

  const html = res.data;

  const keywords = [
    "price",
    "selling_price",
    "sale_price",
    "market_price",
    "discount"
  ];

  keywords.forEach(k => {
    if (html.includes(k)) {
      console.log("FOUND:", k);
    }
  });
}

main();
