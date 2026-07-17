const categories = ["Electronics", "Clothing", "Food", "Books", "Toys", "Sports"];
const regions = ["North", "South", "East", "West", "Central"];

// Har category ko alag weight di hai — real business jaisa (kuch categories naturally zyada bikti hain)
const categoryWeights = {
  Electronics: 2.2,
  Clothing: 1.6,
  Sports: 1.3,
  Food: 1.0,
  Books: 0.6,
  Toys: 0.5,
};

// Har region ko bhi alag weight
const regionWeights = {
  North: 1.4,
  West: 1.2,
  South: 1.0,
  Central: 0.8,
  East: 0.6,
};

function pickWeighted(items, weights) {
  const total = items.reduce((sum, item) => sum + weights[item], 0);
  let rand = Math.random() * total;
  for (const item of items) {
    rand -= weights[item];
    if (rand <= 0) return item;
  }
  return items[items.length - 1];
}

export function generateData(count = 50000) {
  const data = [];
  const startDate = new Date("2024-01-01").getTime();
  const endDate = new Date("2026-07-16").getTime();

  for (let i = 1; i <= count; i++) {
    const randomDate = new Date(
      startDate + Math.random() * (endDate - startDate)
    );

    const category = pickWeighted(categories, categoryWeights);
    const region = pickWeighted(regions, regionWeights);

    // Amount bhi category ke weight ke hisaab se scale hota hai — isliye totals me real difference aayega
    const baseAmount = Math.floor(Math.random() * 10000) + 100;
    const amount = Math.floor(baseAmount * categoryWeights[category] * 0.6);

    data.push({
      id: i,
      date: randomDate.toISOString().split("T")[0],
      category,
      region,
      amount,
      units: Math.floor(Math.random() * 50) + 1,
    });
  }
  return data;
}