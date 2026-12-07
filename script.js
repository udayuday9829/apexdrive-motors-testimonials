
const reviews = [
    {
        name: "Ishita Patel",
        date: "Dec 07, 2026",
        rating: "★★★★★",
        message: "Loved the test drive experience and the helpful sales team."
    },
    {
        name: "Dev Mehta",
        date: "Dec 07, 2026",
        rating: "★★★★☆",
        message: "Quick delivery and a smooth experience buying my first car."
    },
    {
        name: "Anaya Rao",
        date: "Dec 06, 2026",
        rating: "★★★★★",
        message: "Excellent vehicle inspection and friendly customer support."
    },
    {
        name: "Yash Thakkar",
        date: "Dec 06, 2026",
        rating: "★★★★★",
        message: "Very satisfied with the car servicing and maintenance team."
    },
    {
        name: "Tanya Kapoor",
        date: "Dec 05, 2026",
        rating: "★★★★☆",
        message: "Good showroom experience and clear explanation of car features."
    },
    {
        name: "Arnav Joshi",
        date: "Dec 05, 2026",
        rating: "★★★★★",
        message: "A comfortable buying journey from test drive to final delivery."
    }
];

let currentPage = 1;

const grid = document.getElementById("communityGrid");

function showReviews() {

    grid.innerHTML = "";

    let start = (currentPage - 1) * 3;

    let selected = reviews.slice(start, start + 3);

    selected.forEach(review => {

        let card = document.createElement("div");

        card.className = "small-card";

        card.innerHTML = `
            <div class="top">
                <strong>${review.name}</strong>
                <small>${review.date}</small>
            </div>

            <div class="stars">${review.rating}</div>

            <p>${review.message}</p>
        `;

        grid.appendChild(card);

    });

    document.getElementById("pageNumber").textContent =
        currentPage + " / 2";

    document.getElementById("prevBtn").disabled =
        currentPage === 1;

    document.getElementById("nextBtn").disabled =
        currentPage === 2;
}

// Next page

document.getElementById("nextBtn").addEventListener("click", () => {

    if (currentPage < 2) {
        currentPage++;
        showReviews();
    }

});

// Previous page

document.getElementById("prevBtn").addEventListener("click", () => {

    if (currentPage > 1) {
        currentPage--;
        showReviews();
    }

});

// Helpful buttons

document.querySelectorAll(".helpful").forEach(button => {

    button.addEventListener("click", () => {

        let count = Number(button.dataset.count) + 1;

        button.dataset.count = count;

        button.textContent = "👍 Helpful (" + count + ")";

        button.disabled = true;

    });

});

// Report buttons

document.querySelectorAll(".report").forEach(button => {

    button.addEventListener("click", () => {

        alert("Thank you! Your report has been received.");

    });

});

// Load reviews

showReviews();
