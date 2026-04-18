let hamburger = document.getElementById("hamburger");
let navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});



const buttons = document.querySelectorAll(".btn1");
const cards = document.querySelectorAll(".cars");

buttons.forEach((btn, index) => {

    btn.addEventListener("click", function (e) {
        e.preventDefault();

        let card = cards[index];

        let img = card.querySelector("img").src;
        let desc = card.querySelector("p2").innerText;
        let name = card.querySelector("p").innerText.replace("Car Name:", "").trim();
        let price = card.querySelector("p1").innerText.replace("Price:", "").trim();

        localStorage.setItem("carImg", img);
        localStorage.setItem("carDesc", desc);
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

        // Car name p tag ke andar hai, span hata ke clean text lo
        let nameText = card.querySelector("p").innerText.toLowerCase();

        if (nameText.includes(value)) {
            card.style.display = "block";
            found = true;
        } else {
            card.style.display = "none";
        }

    });

    // empty search → sab wapas show
    if (value === "") {
        cars.forEach(card => card.style.display = "block");
        noResult.style.display = "none";
        return;
    }

    // result message
    if (found) {
        noResult.style.display = "none";
    } else {
        noResult.style.display = "block";
    }

});