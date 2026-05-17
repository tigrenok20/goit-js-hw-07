const root = document.querySelector("#categories");
const firstLevelItems = root.querySelectorAll("li.item");
console.log(`Number of categories: ${firstLevelItems.length}`);

// for (const item of firstLevelItems) {
//   const title = item.querySelector("h2");
//   const elements = item.querySelectorAll("li");
//   console.log(`Category: ${title.innerText}`);
//   console.log(`Elements: ${elements.length}`);
// }

firstLevelItems.forEach((item) => {
  const title = item.querySelector("h2");
  const elements = item.querySelectorAll("li");
  console.log(`Category: ${title.innerText}`);
  console.log(`Elements: ${elements.length}`);
});
