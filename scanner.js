const axios = require("axios");
const cheerio = require("cheerio");

const STORE_URL =
  "https://mall.iopenmall.tw/001928/index.php";

const MIN_PRICE = 350;
const MAX_PRICE = 450;

async function getProductLinks() {
  const res = await axios.get(STORE_URL, {
    headers: {
      "User-Agent": "Mozilla/5.0"
    }
  });

  const $ = cheerio.load(res.data);

  const links = new Set();

  $("a[href*='prod_no=']").each((i, el) => {
    let href = $(el).attr("href");

    if (!href) return;

    if (!href.startsWith("http")) {
      href = "https://mall.iopenmall.tw" + href;
    }

    links.add(href);
  });

  return [...links];
}

async function getProductInfo(url) {
  try {
    const res = await axios.get(url, {
      headers: {
        "User-Agent": "Mozilla/5.0"
      }
    });

    const html = res.data;

    const $ = cheerio.load(html);

    const title =
      $("title").text().split("-")[0].trim();

    const priceMatch =
      html.match(/"price":"(\d+)"/);

    if (!priceMatch) {
      return null;
    }

    const price = Number(priceMatch[1]);

    return {
      title,
      price,
      url
    };
  } catch (err) {
    return null;
  }
}

async function main() {
  const links = await getProductLinks();

  console.log(
    `Found ${links.length} product links`
  );

  const results = [];

  for (const url of links) {
    const product =
      await getProductInfo(url);

    if (!product) continue;

    if (
      product.price >= MIN_PRICE &&
      product.price <= MAX_PRICE
    ) {
      results.push(product);
    }
  }

  console.log("");
  console.log("===== RESULT =====");

  console.table(results);
}

main();
