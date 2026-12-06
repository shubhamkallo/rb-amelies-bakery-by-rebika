// RB Amelie's Bakery by Rebika: script.js
// One script for every page. Each part first checks that its
// elements exist on the current page, so nothing breaks on other pages.


// ---------- 1. Mobile menu toggle (every page) ----------

const menuButton = document.getElementById("menu-toggle");
const mainNav = document.getElementById("main-nav");

if (menuButton !== null && mainNav !== null) {
    menuButton.addEventListener("click", function () {
        // "open" shows the links on phones (see style.css)
        mainNav.classList.toggle("open");
    });
}


// ---------- 2. Testimonials slider (home page) ----------

const quoteText = document.getElementById("quote-text");
const quoteName = document.getElementById("quote-name");
const prevButton = document.getElementById("prev-quote");
const nextButton = document.getElementById("next-quote");

// Short, real lines from Google reviews
const testimonials = [
    {
        text: "Absolutely loved the custom cakes. Taste was amazing.",
        name: "Monalisa B., Google review"
    },
    {
        text: "The cakes were handcrafted so nicely, the quality and quantity was so good.",
        name: "Siddhangana D., Google review"
    },
    {
        text: "She always makes it perfect, every little detail.",
        name: "Subhashree, Google review"
    },
    {
        text: "Quality stuff with courteous service.",
        name: "Google review"
    },
    {
        text: "We ordered a red velvet cake, it was a well made cake and flavorful.",
        name: "Google review"
    }
];

let quoteIndex = 0;

// Shows the testimonial at position "index"
function showQuote(index) {
    quoteText.textContent = `"${testimonials[index].text}"`;
    quoteName.textContent = testimonials[index].name;
}

// Moves forward or back. The % keeps the index inside the array.
function changeQuote(step) {
    quoteIndex = (quoteIndex + step + testimonials.length) % testimonials.length;
    showQuote(quoteIndex);
}

if (quoteText !== null && quoteName !== null) {
    showQuote(quoteIndex);

    nextButton.addEventListener("click", function () {
        changeQuote(1);
    });

    prevButton.addEventListener("click", function () {
        changeQuote(-1);
    });

    // Change the quote by itself every 6 seconds
    setInterval(function () {
        changeQuote(1);
    }, 6000);
}


// ---------- 3. Menu filter buttons (menu page) ----------

const filterButtons = document.querySelectorAll(".filter-btn");
const menuCards = document.querySelectorAll(".menu-card");

for (const button of filterButtons) {
    button.addEventListener("click", function () {
        // The button's value is the category, for example "bento"
        const category = button.getAttribute("value");

        // Move the highlight to the clicked button
        for (const otherButton of filterButtons) {
            otherButton.classList.remove("active");
        }
        button.classList.add("active");

        // Show matching cards and hide the rest
        for (const card of menuCards) {
            if (category === "all" || card.classList.contains(category)) {
                card.classList.remove("hidden");
            } else {
                card.classList.add("hidden");
            }
        }
    });
}


// ---------- 4. Gallery lightbox (gallery page) ----------

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxClose = document.getElementById("lightbox-close");
const galleryGrid = document.querySelector(".gallery-grid");

if (lightbox !== null && galleryGrid !== null) {
    // Event delegation: one listener on the grid handles every photo
    galleryGrid.addEventListener("click", function (e) {
        const clickedImage = e.target;

        // Only photos have a src attribute, so captions are ignored
        if (clickedImage.getAttribute("src") !== null) {
            lightboxImage.setAttribute("src", clickedImage.getAttribute("src"));
            lightboxImage.setAttribute("alt", clickedImage.getAttribute("alt"));
            lightboxCaption.textContent = clickedImage.getAttribute("alt");
            lightbox.classList.add("open");
        }
    });

    lightboxClose.addEventListener("click", function () {
        lightbox.classList.remove("open");
    });

    // Clicking the dark area outside the photo also closes it
    lightbox.addEventListener("click", function (e) {
        if (e.target === lightbox) {
            lightbox.classList.remove("open");
        }
    });
}


// ---------- 5. Order form to WhatsApp message (contact page) ----------

const orderForm = document.getElementById("order-form");

// Returns the value of the checked radio button in a group.
// Every radio in a group shares one class, for example "occasion-option".
function getCheckedValue(groupClass) {
    const options = document.getElementsByClassName(groupClass);
    for (const option of options) {
        if (option.checked) {
            return option.value;
        }
    }
    return "Not given";
}

// Returns the typed text, or "Not given" if the box is empty
function getText(id) {
    const typed = document.getElementById(id).value.trim();
    if (typed === "") {
        return "Not given";
    }
    return typed;
}

if (orderForm !== null) {
    // The browser checks the "required" fields first.
    // Then this runs, builds one message, and the form goes to wa.me.
    orderForm.addEventListener("submit", function () {
        const weight = getText("cake-weight");
        let weightText = weight;
        if (weight !== "Not given") {
            weightText = `${weight} grams`;
        }

        // A text field cannot hold line breaks, so " | " separates each detail
        const message =
            `Hi Rebika! I would like to place an order. | ` +
            `Name: ${getText("customer-name")} | ` +
            `Phone: ${getText("customer-phone")} | ` +
            `Occasion: ${getCheckedValue("occasion-option")} | ` +
            `Item: ${getCheckedValue("type-option")} | ` +
            `Flavour: ${getText("cake-flavour")} | ` +
            `Weight: ${weightText} | ` +
            `Date needed: ${getText("cake-date")} | ` +
            `Main colour: ${getText("cake-colour").toUpperCase()} | ` +
            `Design idea: ${getText("cake-idea")}`;

        // wa.me puts whatever is in the field named "text" into the chat
        document.getElementById("whatsapp-message").value = message;
    });
}
