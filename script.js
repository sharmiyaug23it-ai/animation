// Display welcome alert on page load
window.addEventListener("load", function() {
    alert("Welcome to My Portfolio!");
});

// Array of colors for theme change
const themeColors = ["#4CAF50", "#FF6F61", "#3F51B5", "#FF9800"];

// Function to change hero section color and text
function changeHeroTheme() {
    const heroSection = document.getElementById("hero-section");
    const heroText = document.getElementById("hero-text");

    // Pick a random color from the array
    const randomColor = themeColors[Math.floor(Math.random() * themeColors.length)];
    
    // Apply new background color
    heroSection.style.backgroundColor = randomColor;
    heroText.textContent = "Theme color changed to " + randomColor;
}

// Add click event to the button
document.getElementById("color-btn").addEventListener("click", changeHeroTheme);

// Loop through portfolio cards and add hover effect with JS
document.querySelectorAll(".card").forEach(card => {
    card.addEventListener("mouseenter", () => {
        card.classList.add("highlight");
    });
    card.addEventListener("mouseleave", () => {
        card.classList.remove("highlight");
    });
});

// Create new portfolio card dynamically
function addNewCard(title, imgUrl) {
    const newCard = document.createElement("div");
    newCard.classList.add("card");
    newCard.innerHTML = `<img src="${imgUrl}" alt="${title}"><h4>${title}</h4>`;
    document.getElementById("portfolio-section").appendChild(newCard);
}
addNewCard("Project Four", "https://via.placeholder.com/300");

// Form validation
document.getElementById("contact-form").addEventListener("submit", function(e) {
    e.preventDefault(); // Stop form from submitting immediately

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();

    if (name === "" || email === "") {
        alert("Please fill out all fields.");
        return;
    }

    if (!email.includes("@")) {
        alert("Please enter a valid email.");
        return;
    }

    alert("Form submitted successfully!");
});
