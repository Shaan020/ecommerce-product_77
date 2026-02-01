const products = [
    { name: "Laptop", price: 50000, rating: 4.5, category: "Electronics" },
    { name: "Mobile Phone", price: 20000, rating: 4.2, category: "Electronics" },
    { name: "Headphones", price: 3000, rating: 4.0, category: "Electronics" },
    { name: "Smart Watch", price: 7000, rating: 4.1, category: "Electronics" },
    { name: "Bluetooth Speaker", price: 2500, rating: 3.9, category: "Electronics" },

    { name: "T-Shirt", price: 800, rating: 4.0, category: "Clothing" },
    { name: "Jeans", price: 1500, rating: 4.3, category: "Clothing" },
    { name: "Jacket", price: 3500, rating: 4.6, category: "Clothing" },
    { name: "Shoes", price: 2800, rating: 4.2, category: "Clothing" },
    { name: "Cap", price: 400, rating: 3.8, category: "Clothing" },

    { name: "Novel Book", price: 500, rating: 4.7, category: "Books" },
    { name: "Science Book", price: 700, rating: 4.5, category: "Books" },
    { name: "Math Book", price: 600, rating: 4.1, category: "Books" },
    { name: "History Book", price: 550, rating: 3.9, category: "Books" },
    { name: "Comics", price: 300, rating: 4.0, category: "Books" },

    { name: "Chair", price: 2500, rating: 4.2, category: "Home" },
    { name: "Table", price: 4500, rating: 4.4, category: "Home" },
    { name: "Lamp", price: 1200, rating: 3.9, category: "Home" },
    { name: "Curtains", price: 1800, rating: 4.1, category: "Home" },
    { name: "Wall Clock", price: 900, rating: 4.0, category: "Home" }
];
const productList = document.getElementById("productList");
const categoryFilter = document.getElementById("categoryFilter");
const sortOption = document.getElementById("sortOption");
function renderProducts(list) {
    productList.innerHTML = "";

    list.forEach(p => {
        const div = document.createElement("div");
        div.className = "product";
        div.innerHTML = `
            <strong>${p.name}</strong><br>
            Price: ₹${p.price}<br>
            Rating: ${p.rating}<br>
            Category: ${p.category}
        `;
        productList.appendChild(div);
    });
}
function updateProducts() {
    let result = [...products];
    if (categoryFilter.value !== "all") {
        result = result.filter(p => p.category === categoryFilter.value);
    }
    switch (sortOption.value) {
        case "price-asc":
            result.sort((a, b) => a.price - b.price);
            break;
        case "price-desc":
            result.sort((a, b) => b.price - a.price);
            break;
        case "name-asc":
            result.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case "name-desc":
            result.sort((a, b) => b.name.localeCompare(a.name));
            break;
        case "rating-asc":
            result.sort((a, b) => a.rating - b.rating);
            break;
        case "rating-desc":
            result.sort((a, b) => b.rating - a.rating);
            break;
    }
    renderProducts(result);
}
categoryFilter.onchange = updateProducts;
sortOption.onchange = updateProducts;
renderProducts(products);
