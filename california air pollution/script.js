console.log("Welcome to California Air Watch!");
document.querySelectorAll('nav a').forEach(link => {
link.addEventListener('click', () => {
console.log("Navigating to " + link.textContent);
});
});
