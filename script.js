// Student Marketplace JavaScript

// Sample marketplace listings

const listings = [
    {
        id: 1,
        title: "Software Engineering",
        price: 45,
        condition: "Like New",
        category: "Textbooks",
        isbn: "9780133943030",
        course: "Software Engineering II",
        professor: "Professor Smith",
        seller: "Jerry",
        description: "Used for one semester. No writing or highlighting.",
        image: "📘"
    },
    {
        id: 2,
        title: "Operating System Concepts",
        price: 60,
        condition: "Good",
        category: "Textbooks",
        isbn: "9781119800361",
        course: "Operating Systems",
        professor: "Dr. Jones",
        seller: "Jerry",
        description: "Some highlighting but otherwise good condition.",
        image: "📕"
    },
    {
        id: 3,
        title: "Introduction to Algorithms",
        price: 55,
        condition: "Like New",
        category: "Textbooks",
        isbn: "9780262046305",
        course: "Data Structures",
        professor: "Professor Johnson",
        seller: "Balthazar",
        description: "Excellent condition.",
        image: "📗"
    },
    {
        id: 4,
        title: "Database System Concepts",
        price: 35,
        condition: "Good",
        category: "Textbooks",
        isbn: "9780078022159",
        course: "Introduction to Databases",
        professor: "Professor Williams",
        seller: "Jerry",
        description: "Previously used for a database course.",
        image: "📙"
    },
    {
        id: 5,
        title: "Scientific Calculator",
        price: 20,
        condition: "Like New",
        category: "Supplies",
        isbn: "",
        course: "",
        professor: "",
        seller: "Balthazar",
        description: "Only used for 1 year.",
        image: "🧮"
    },
    {
        id: 6,
        title: "Womens Jacket",
        price: 50,
        condition: "New",
        category: "Clothing",
        isbn: "",
        course: "",
        professor: "",
        seller: "Janet Fashion Designer",
        description: "Custom made jacket with hand embroidered designs. Size small. Designed and made by me.",
        image: "🧥"
    }
];

// Display marketplace listings

function displayListings(items) {
    const container = document.getElementById("listing-container");
    const resultCount = document.getElementById("result-count");

    if (!container) return;

    container.innerHTML = "";
    resultCount.textContent = `Showing ${items.length} results`;

    if (items.length === 0) {
        container.textContent = "No matching listings found.";
        return;
    }

    items.forEach(item => {
        const card = document.createElement("article");
        card.className = "listing-card";

        card.innerHTML = `
            <div class="listing-image">${item.image}</div>

            <div class="listing-info">
                <h3>${item.title}</h3>
                <p>
                    <span class="listing-price">$${item.price}</span>
                    - ${item.condition}
                </p>
                <p>${item.course}</p>
                <p>Seller: ${item.seller}</p>
            </div>

            <a href="listing.html?id=${item.id}"
                class="btn-outline">View Details</a>
        `;

        container.appendChild(card);
    });
}

// Search and filter listings

function filterListings() {
    const searchInput = document.getElementById("search-input");
    const searchTerm = searchInput.value.toLowerCase().trim();

    const selectedCategories = Array.from(
        document.querySelectorAll(".category-filter:checked")
    ).map(filter => filter.value);

    const results = listings.filter(item => {
        const searchableText = [
            item.title,
            item.isbn,
            item.course,
            item.professor
        ].join(" ").toLowerCase();

        const matchesSearch = searchableText.includes(searchTerm);

        const matchesCategory =
            selectedCategories.length === 0 ||
            selectedCategories.includes(item.category);

        return matchesSearch && matchesCategory;
    });

    displayListings(results);
}

// Initialize the browse page

const browseSearch = document.getElementById("browse-search");

if (browseSearch) {
    const params = new URLSearchParams(window.location.search);

    document.getElementById("search-input").value =
        params.get("search") || "";

    browseSearch.addEventListener("submit", function(event) {
        event.preventDefault();
        filterListings();
    });

    document.querySelectorAll(".category-filter").forEach(filter => {
        filter.addEventListener("change", filterListings);
    });

    filterListings();
}

console.log("Student Marketplace loaded");

// Display individual listing details

const listingDetails = document.getElementById("listing-details");

if (listingDetails) {
    const params = new URLSearchParams(window.location.search);
    const listingId = Number(params.get("id"));

    const item = listings.find(listing => listing.id === listingId);

    if (item) {
        listingDetails.innerHTML = `
            <div class="details-card">

                <div class="details-image">
                    ${item.image}
                </div>

                <div class="details-info">

                    <h1>${item.title}</h1>

                    <p class="details-price">
                        $${item.price.toFixed(2)}
                    </p>

                    <p><strong>Condition:</strong> ${item.condition}</p>
                    <p><strong>Category:</strong> ${item.category}</p>

                    ${item.isbn ?
                        `<p><strong>ISBN:</strong> ${item.isbn}</p>` : ""}

                    ${item.course ?
                        `<p><strong>Course:</strong> ${item.course}</p>` : ""}

                    ${item.professor ?
                        `<p><strong>Professor:</strong> ${item.professor}</p>` : ""}

                    <h3>Description</h3>
                    <p>${item.description}</p>

                    <div class="seller-card">
                        <h3>About the Seller</h3>

                        <p>${item.seller}</p>

                        <p class="verified-label">
                            ✓ Verified Student
                        </p>

                        <div class="seller-actions">

                            <a class="btn"
                                href="messages.html?seller=${encodeURIComponent(item.seller)}">
                                Message Seller
                            </a>

                            <a class="btn-outline"
                                href="profile.html?seller=${encodeURIComponent(item.seller)}">
                                View Profile
                            </a>

                        </div>
                    </div>
                </div>
            </div>
        `;
    } else {
        listingDetails.textContent = "Listing not found.";
    }
}