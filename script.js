import { loadNavbar } from './navbar.js';
loadNavbar();

document.addEventListener("DOMContentLoaded", () => {
  const searchBox = document.getElementById("searchBox");
  const sortSelect = document.getElementById("sortSelect");
  const container = document.querySelector(".grid-container");

  
  let products = Array.from(document.querySelectorAll(".grid-item"));

  // search function
  searchBox.addEventListener("keyup", () => {
    const searchValue = searchBox.value.toLowerCase();

    products.forEach(product => {
      const text = product.innerText.toLowerCase();
      product.style.display = text.includes(searchValue) ? "block" : "none";
    });
  });

  //sort by price
  sortSelect.addEventListener("change", () => {
    const sortOrder = sortSelect.value;

    if (sortOrder === "") return; 

    // Sort product cards based on price value
    const sortedProducts = [...products].sort((a, b) => {
      const priceA = parseFloat(a.querySelector("h1").innerText.replace(/[^\d.]/g, ""));
      const priceB = parseFloat(b.querySelector("h1").innerText.replace(/[^\d.]/g, ""));
      return sortOrder === "asc" ? priceA - priceB : priceB - priceA;
    });

    // Remove all products and re-append sorted ones
    container.innerHTML = "";
    sortedProducts.forEach(product => container.appendChild(product));
  });
});
