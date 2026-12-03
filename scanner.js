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

  const products = html.match(/GuoShi.{0,500}/g) || [];

  console.log("PRODUCTS:", products.length);

  products.slice(0, 20).forEach((p, i) => {
    console.log(`\n=== PRODUCT ${i + 1} ===`);
    console.log(p);
  });
}

main();
