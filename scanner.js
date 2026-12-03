const axios = require("axios");

async function main() {
  const url = "https://mall.iopenmall.tw/001928/index.php";

  const res = await axios.get(url, {
    headers: {
      "User-Agent": "Mozilla/5.0"
    }
  });

  console.log("STATUS:", res.status);
  console.log("HTML LENGTH:", res.data.length);
}

main();
