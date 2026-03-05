
window.onload = function() {
    let loader = document.getElementById("loader");
    setTimeout(function() {
        loader.style.display = "none";
    }, 3000);
};




let hamburger = document.getElementById("hamburger");
let navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", function() {
    navLinks.classList.toggle("active");
});




const orderButtons = document.querySelectorAll('.order-btn');

orderButtons.forEach(button => {
    button.addEventListener('click', function() {
        // Card ke andar se dish ka naam nikalne ke liye:
        const itemName = this.parentElement.querySelector('h3').innerText;
        alert(itemName + " added to cart!");
    });
});




const cards = document.querySelectorAll('.card');

cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = "translateY(-10px)";
        this.style.transition = "0.3s";
        this.style.boxShadow = "0px 10px 20px rgba(0,0,0,0.2)";
    });

    card.addEventListener('mouseleave', function() {
        this.style.transform = "translateY(0)";
        this.style.boxShadow = "none";
    });
});