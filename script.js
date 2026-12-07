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
        seller: "Janet",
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
            seller: currentStudent ? currentStudent.name : "Demo Student",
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

// Load registered student account

let registeredStudent = null;

try {
    registeredStudent = JSON.parse(
        localStorage.getItem("registeredStudent") || "null"
    );
} catch (error) {
    console.log("Unable to load student account.");
}

// Load signed-in student

let currentStudent = null;

try {
    currentStudent = JSON.parse(
        localStorage.getItem("currentStudent") || "null"
    );
} catch (error) {
    console.log("Unable to load current student.");
}

// Student registration

const registerForm = document.getElementById("register-form");

if (registerForm) {

    registerForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("register-name").value.trim();

        const email = document.getElementById("register-email")
            .value.trim().toLowerCase();

        const password = document.getElementById("register-password").value;

        const confirmPassword = document.getElementById("confirm-password").value;

        const status = document.getElementById("register-status");

        // Validate student information

        if (!name) {
            status.textContent = "Please enter your name.";
            return;
        }

        if (!email.endsWith(".edu")) {
            status.textContent = "Please use a valid university email address.";
            return;
        }

        if (password !== confirmPassword) {
            status.textContent = "Passwords do not match.";
            return;
        }

        // Create simulated verified student account

        const student = {
            name: name,
            email: email,
            verified: true
        };

        try {
            localStorage.setItem(
                "registeredStudent",
                JSON.stringify(student)
            );

            alert("Account created! Student verification simulated.");

            window.location.href = "login.html";

        } catch (error) {
            status.textContent = "Unable to create account.";
        }

    });
}

// Student sign-in

const loginForm = document.getElementById("login-form");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const email = document.getElementById("login-email")
            .value.trim().toLowerCase();

        const status = document.getElementById("login-status");

        if (!registeredStudent || email !== registeredStudent.email) {
            status.textContent = "Account not found. Please register first.";
            return;
        }

        try {
            localStorage.setItem(
                "currentStudent",
                JSON.stringify(registeredStudent)
            );

            window.location.href = "index.html";

        } catch (error) {
            status.textContent = "Unable to sign in.";
        }

    });
}

// Update navigation for signed-in students

if (currentStudent) {

    const signInLink = document.querySelector(
        'nav a[href="login.html"]'
    );

    const registerLink = document.querySelector(
        'nav a[href="register.html"]'
    );

    if (signInLink) {
        signInLink.textContent = currentStudent.name;
        signInLink.href = "profile.html";
    }

    if (registerLink) {

        registerLink.textContent = "Sign Out";
        registerLink.href = "#";

        registerLink.addEventListener("click", function(event) {
            event.preventDefault();

            localStorage.removeItem("currentStudent");

            window.location.href = "index.html";
        });
    }
}

// Student profiles and reviews

const profileName = document.getElementById("profile-name");

if (profileName) {

    const params = new URLSearchParams(window.location.search);

    const sellerName = params.get("seller") ||
        (currentStudent ? currentStudent.name : "Demo Student");

    profileName.textContent = sellerName;

    const isOwnProfile = currentStudent &&
        sellerName === currentStudent.name;

    const profileMessage = document.getElementById("profile-message");

    profileMessage.href =
        "messages.html?seller=" + encodeURIComponent(sellerName);

    // Display listings belonging to this student

    const studentListings = listings.filter(item =>
        item.seller === sellerName
    );

    displayListings(studentListings);

    // Sample reviews

    const sampleReviews = [
        {
            seller: "Jerry",
            reviewer: "Balthazar",
            rating: 5,
            comment: "Textbook was in great condition. Easy to meet up with."
        },
        {
            seller: "Janet",
            reviewer: "Jerry",
            rating: 5,
            comment: "Great quality and very friendly!"
        },
        {
            seller: "Balthazar",
            reviewer: "Janet",
            rating: 4,
            comment: "Good communication and fair pricing."
        }
    ];

    let savedReviews = [];

    try {
        savedReviews = JSON.parse(
            localStorage.getItem("studentReviews") || "[]"
        );

        if (!Array.isArray(savedReviews)) {
            savedReviews = [];
        }

    } catch (error) {
        console.log("Unable to load reviews.");
    }

    // Display reviews and calculate average rating

    function displayReviews() {

        const reviews = [...sampleReviews, ...savedReviews]
            .filter(review => review.seller === sellerName);

        const container = document.getElementById("review-container");
        const ratingDisplay = document.getElementById("profile-rating");

        container.innerHTML = "";

        if (reviews.length === 0) {
            container.textContent = "No reviews yet.";
            ratingDisplay.textContent = "Not yet rated";
            return;
        }

        const total = reviews.reduce(
            (sum, review) => sum + review.rating, 0
        );

        const average = total / reviews.length;

        ratingDisplay.textContent =
            "★ " + average.toFixed(1) +
            " / 5 (" + reviews.length + " reviews)";

        reviews.forEach(review => {

            const card = document.createElement("article");

            card.className = "review-card";

            card.innerHTML = `
                <h4>${escapeHTML(review.reviewer)}</h4>

                <p class="review-stars">
                    ${"★".repeat(review.rating)}
                    ${"☆".repeat(5 - review.rating)}
                </p>

                <p>${escapeHTML(review.comment)}</p>
            `;

            container.appendChild(card);
        });
    }

    displayReviews();

    // Submit a new review

    const reviewForm = document.getElementById("review-form");

    if (isOwnProfile) {
        reviewForm.hidden = true;
        profileMessage.hidden = true;
    }

    reviewForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const status = document.getElementById("review-status");

        if (!currentStudent) {
            status.textContent = "Please sign in to leave a review.";
            return;
        }

        if (isOwnProfile) {
            return;
        }

        const rating = Number(
            document.getElementById("review-rating").value
        );

        const comment = document.getElementById("review-comment")
            .value.trim();

        if (!comment || !Number.isInteger(rating) ||
            rating < 1 || rating > 5) {
            status.textContent = "Please enter a rating and review.";
            return;
        }

        const newReview = {
            seller: sellerName,
            reviewer: currentStudent.name,
            rating: rating,
            comment: comment
        };

        try {

            const updatedReviews = [...savedReviews, newReview];

            localStorage.setItem(
                "studentReviews",
                JSON.stringify(updatedReviews)
            );

            savedReviews = updatedReviews;

            reviewForm.reset();

            displayReviews();

            status.textContent = "Review submitted successfully!";

        } catch (error) {
            status.textContent = "Unable to save review.";
        }

    });
}

// Student messaging

const messageForm = document.getElementById("message-form");

if (messageForm) {

    const contacts = document.getElementById("student-contacts");
    const chatName = document.getElementById("chat-name");
    const chatMessages = document.getElementById("chat-messages");
    const messageInput = document.getElementById("message-input");
    const messageStatus = document.getElementById("message-status");

    const params = new URLSearchParams(window.location.search);

    let selectedStudent = null;
    let savedMessages = [];

    // Load saved messages

    try {
        savedMessages = JSON.parse(
            localStorage.getItem("studentMessages") || "[]"
        );

        if (!Array.isArray(savedMessages)) {
            savedMessages = [];
        }

    } catch (error) {
        console.log("Unable to load messages.");
    }

    // Create a list of available students

    const students = [...new Set(
        listings.map(item => item.seller)
    )].filter(student =>
        !currentStudent || student !== currentStudent.name
    );

    messageInput.disabled = true;

    // Display the selected conversation

    function displayMessages() {

        chatMessages.innerHTML = "";

        if (!currentStudent) {
            chatMessages.textContent =
                "Please sign in to send and view messages.";
            return;
        }

        const conversation = savedMessages.filter(message =>
            (message.sender === currentStudent.name &&
                message.recipient === selectedStudent) ||
            (message.sender === selectedStudent &&
                message.recipient === currentStudent.name)
        );

        if (conversation.length === 0) {
            chatMessages.textContent =
                "No messages yet. Start a conversation!";
            return;
        }

        conversation.forEach(message => {

            const bubble = document.createElement("div");

            bubble.className = "message-bubble";

            if (message.sender === currentStudent.name) {
                bubble.classList.add("message-sent");
            } else {
                bubble.classList.add("message-received");
            }

            bubble.textContent = message.text;

            chatMessages.appendChild(bubble);
        });

        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // Select a student

    function selectStudent(student) {

        selectedStudent = student;

        chatName.textContent = student;

        document.getElementById("chat-verification").textContent =
            "✓ Verified Student";

        messageInput.disabled = !currentStudent;

        messageStatus.textContent = "";

        document.querySelectorAll(".contact-button").forEach(button => {
            button.classList.toggle(
                "selected",
                button.dataset.student === student
            );
        });

        displayMessages();
    }

    // Display available contacts

    students.forEach(student => {

        const button = document.createElement("button");

        button.type = "button";
        button.className = "contact-button";
        button.textContent = "👤 " + student;
        button.dataset.student = student;

        button.addEventListener("click", function() {
            selectStudent(student);
        });

        contacts.appendChild(button);
    });

    // Open seller conversation from a listing or profile

    const requestedSeller = params.get("seller");

    if (requestedSeller && students.includes(requestedSeller)) {
        selectStudent(requestedSeller);
    } else if (students.length > 0) {
        selectStudent(students[0]);
    }

    // Send a message

    messageForm.addEventListener("submit", function(event) {

        event.preventDefault();

        if (!currentStudent) {
            messageStatus.textContent =
                "Please sign in to send messages.";
            return;
        }

        if (!selectedStudent) {
            messageStatus.textContent =
                "Please select a student.";
            return;
        }

        const text = messageInput.value.trim();

        if (!text) {
            return;
        }

        const newMessage = {
            sender: currentStudent.name,
            recipient: selectedStudent,
            text: text,
            timestamp: Date.now()
        };

        try {

            const updatedMessages = [...savedMessages, newMessage];

            localStorage.setItem(
                "studentMessages",
                JSON.stringify(updatedMessages)
            );

            savedMessages = updatedMessages;

            messageInput.value = "";

            messageStatus.textContent = "";

            displayMessages();

        } catch (error) {
            messageStatus.textContent = "Unable to save message.";
        }

    });
}