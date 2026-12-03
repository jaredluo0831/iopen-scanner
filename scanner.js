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

  const lines = html
    .split("\n")
    .filter(
      line =>
        line.includes("selling_price") ||
        line.includes("price") ||
        line.includes("discount")
    );

  lines.forEach(line => console.log(line));
}

main();
