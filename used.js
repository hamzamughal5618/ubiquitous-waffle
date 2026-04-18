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



document.addEventListener("DOMContentLoaded", () => {

    const searchBox = document.getElementById("searchBox");
    const cars = document.querySelectorAll(".cars");
    const noResult = document.getElementById("noResult");

    // SEARCH
    searchBox.addEventListener("input", () => {
        const value = searchBox.value.toLowerCase().trim();

        let found = 0;

        cars.forEach(car => {
            const text = car.innerText.toLowerCase();

            if (text.includes(value)) {
                car.style.display = "block";
                found++;
            } else {
                car.style.display = "none";
            }
        });

        noResult.style.display = found === 0 ? "block" : "none";
    });

    // VIEW / BUY BUTTON
    cars.forEach(car => {
        const btn = car.querySelector("button");

        btn.addEventListener("click", (e) => {
            e.preventDefault();

            const carName = car.querySelector("p1")?.innerText || "Unknown Car";
            const price = car.querySelector("p2")?.innerText || "Unknown Price";
            const img = car.querySelector("img")?.src || "";

            const carData = {
                name: carName,
                price: price,
                img: img
            };

            localStorage.setItem("selectedCar", JSON.stringify(carData));

            window.location.href = "car.html";
        });
    });

});