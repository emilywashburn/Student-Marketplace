// Student Marketplace JavaScript

// Sample marketplace listings

const listings = [
    {
        id: 1,
        title: "Software Engineering",
        price: 45,
        condition: "Like New",
        category: "Textbooks",
        isbn: "123456789",
        course: "Software Engineering II",
        professor: "Professor Smith",
        seller: "Jerry",
        description: "Bought new. Used for one semester. No writing or highlighting.",
        image: "📘"
    },
    {
        id: 2,
        title: "Operating System Concepts",
        price: 60,
        condition: "Good",
        category: "Textbooks",
        isbn: "0123456789",
        course: "Operating Systems",
        professor: "Dr. Jones",
        seller: "Jerry",
        description: "Some highlighting but otherwise good condition.",
        image: "📕"
    },
    {
        id: 3,
        title: "Intro to database",
        price: 55,
        condition: "Like New",
        category: "Textbooks",
        isbn: "2345678901",
        course: "Intro to Databases",
        professor: "Professor Johnson",
        seller: "Balthazar",
        description: "",
        image: "📗"
    },
    {
        id: 4,
        title: "Mens Jacket",
        price: 50,
        condition: "New",
        category: "Clothing",
        isbn: "",
        course: "",
        professor: "",
        seller: "Janet",
        description: "Custom made jacket with hand embriodered design. Size large. Designed and made by me.",
        image: "🧥"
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

// Load listings created by users

let savedListings = [];

try {
    const stored = JSON.parse(
        localStorage.getItem("userListings") || "[]"
    );

    if (Array.isArray(stored)) {
        savedListings = stored;
    }
} catch (error) {
    console.log("Unable to load saved listings.");
}

listings.push(...savedListings);

// Prevent user-entered text from being interpreted as HTML

function escapeHTML(value) {
    const element = document.createElement("div");
    element.textContent = String(value);
    return element.innerHTML;
}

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
            <div class="listing-image">
                ${escapeHTML(item.image)}
            </div>

            <div class="listing-info">
                <h3>${escapeHTML(item.title)}</h3>
                <p>
                    <span class="listing-price">
                        $${Number(item.price).toFixed(2)}
                    </span>
                    - ${escapeHTML(item.condition)}
                </p>
                <p>${escapeHTML(item.course)}</p>
                <p>Seller: ${escapeHTML(item.seller)}</p>
            </div>

            <a href="listing.html?id=${Number(item.id)}"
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
                    ${escapeHTML(item.image)}
                </div>

                <div class="details-info">

                    <h1>${escapeHTML(item.title)}</h1>

                    <p class="details-price">
                        $${Number(item.price).toFixed(2)}
                    </p>

                    <p>
                        <strong>Condition:</strong>
                        ${escapeHTML(item.condition)}
                    </p>

                    <p>
                        <strong>Category:</strong>
                        ${escapeHTML(item.category)}
                    </p>

                    ${item.isbn ?
                        `<p><strong>ISBN:</strong> ${escapeHTML(item.isbn)}</p>` : ""}

                    ${item.course ?
                        `<p><strong>Course:</strong> ${escapeHTML(item.course)}</p>` : ""}

                    ${item.professor ?
                        `<p><strong>Professor:</strong> ${escapeHTML(item.professor)}</p>` : ""}

                    <h3>Description</h3>
                    <p>${escapeHTML(item.description)}</p>

                    <div class="seller-card">
                        <h3>About the Seller</h3>

                        <p>${escapeHTML(item.seller)}</p>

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

// Create a new marketplace listing

const sellForm = document.getElementById("sell-form");

if (sellForm) {

    const categoryInput = document.getElementById("item-category");
    const textbookFields = document.getElementById("textbook-fields");
    const sellStatus = document.getElementById("sell-status");

    // Show additional fields when Textbooks is selected

    textbookFields.hidden = categoryInput.value !== "Textbooks";

    categoryInput.addEventListener("change", function() {
        textbookFields.hidden = categoryInput.value !== "Textbooks";
    });

    // Handle listing submission

    sellForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const category = categoryInput.value;

        const categoryImages = {
            Textbooks: "📚",
            Supplies: "✏️",
            Clothing: "👕",
            Other: "📦"
        };

        const newListing = {
            id: Date.now(),
            title: document.getElementById("item-title").value.trim(),
            price: Number(document.getElementById("item-price").value),
            condition: document.getElementById("item-condition").value,
            category: category,
            description: document.getElementById("item-description").value.trim(),
            isbn: category === "Textbooks" ?
                document.getElementById("item-isbn").value : "",
            course: category === "Textbooks" ?
                document.getElementById("item-course").value : "",
            professor: category === "Textbooks" ?
                document.getElementById("item-professor").value : "",
            seller: "Demo Student",
            image: categoryImages[category] || "📦"
        };

        // Validate listing information

        if (!newListing.title || !newListing.description) {
            sellStatus.textContent = "Please complete all required fields.";
            return;
        }

        if (!Number.isFinite(newListing.price) || newListing.price < 0) {
            sellStatus.textContent = "Please enter a valid price.";
            return;
        }

        // Save the new listing

        try {
            const updatedListings = [...savedListings, newListing];

            localStorage.setItem(
                "userListings",
                JSON.stringify(updatedListings)
            );

            window.location.href = "browse.html";

        } catch (error) {
            sellStatus.textContent = "Unable to save listing.";
        }
    });
}

console.log("Student Marketplace loaded");