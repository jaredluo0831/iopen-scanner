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

  const matches = html.match(/page=\d+/g) || [];

  console.log([...new Set(matches)]);
}

main();
