// Simple JS just to show DOM is connected
console.log("Home page loaded successfully");

// Example: click message
const links = document.querySelectorAll("a");

links.forEach(link => {
    link.addEventListener("click", () => {
        alert("Opening project...");
    });
});