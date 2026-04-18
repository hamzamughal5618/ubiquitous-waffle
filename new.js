let hamburger = document.getElementById("hamburger");
let navLinks = document.getElementById("navLinks");
hamburger.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});


const buttons = document.querySelectorAll(".btn");
const cards = document.querySelectorAll(".cars");

buttons.forEach((button, index) => {

    button.addEventListener("click", function (e) {

        e.preventDefault();

        let card = cards[index];

        let image = card.querySelector("img").src;
        let description = card.querySelector("p").innerText;
        let name = card.querySelector("p1").innerText.replace("Car Name:", "").trim();
        let price = card.querySelector("p2").innerText.replace("Price:", "").trim();

        localStorage.setItem("carImg", image);
        localStorage.setItem("carDesc", description);
        localStorage.setItem("carName", name);
        localStorage.setItem("carPrice", price);

        window.location.href = "car.html";

    });

});




const searchBox = document.getElementById("searchBox");
const cars = document.querySelectorAll(".cars");
const noResult = document.getElementById("noResult");

searchBox.addEventListener("input", function () {

    let value = this.value.toLowerCase().trim();
    let found = false;

    cars.forEach(card => {

        // new.html me car name p1 ke andar hai
        let name = card.querySelector("p1").innerText.toLowerCase();

        if (name.includes(value)) {
            card.style.display = "block";
            found = true;
        } else {
            card.style.display = "none";
        }

    });

    // empty search → reset
    if (value === "") {
        cars.forEach(card => card.style.display = "block");
        noResult.style.display = "none";
        return;
    }

    // message handling
    if (found) {
        noResult.style.display = "none";
    } else {
        noResult.style.display = "block";
    }

});