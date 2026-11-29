document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("add-destination-form");

    if (!form) return;

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        const newDestination = {
            name: document.getElementById("destination-name").value.trim(),
            country: document.getElementById("destination-country").value.trim(),
            image: document.getElementById("destination-image").value.trim(),
            description: document.getElementById("destination-description").value.trim(),
            category: document.getElementById("destination-category").value,
            budget: Number(document.getElementById("destination-budget").value)
        };

        let destinations = JSON.parse(
            localStorage.getItem("customDestinations") || "[]"
        );

        destinations.push(newDestination);

        localStorage.setItem(
            "customDestinations",
            JSON.stringify(destinations)
        );

        alert("Destination added successfully!");

        form.reset();

    });

});