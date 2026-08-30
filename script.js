/* =====================================================
   MOBILE NAVIGATION
===================================================== */

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.querySelector(".nav-menu");

menuToggle.addEventListener("click", () => {

    navMenu.classList.toggle("mobile-active");

    const icon = menuToggle.querySelector("i");

    if (navMenu.classList.contains("mobile-active")) {

        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");

    } else {

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    }

});


/* CLOSE MOBILE MENU AFTER CLICK */

document.querySelectorAll(".nav-menu a").forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("mobile-active");

        const icon = menuToggle.querySelector("i");

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    });

});


/* =====================================================
   FILTER CATEGORY
===================================================== */

const categoryButtons =
    document.querySelectorAll(".category-card");

const infographicCards =
    document.querySelectorAll(".infographic-card");

const noResult =
    document.getElementById("noResult");

let currentCategory = "all";


categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

        categoryButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        currentCategory =
            button.getAttribute("data-filter");

        filterCards();

        document
            .getElementById("infografis")
            .scrollIntoView({
                behavior: "smooth"
            });

    });

});


/* =====================================================
   SEARCH
===================================================== */

const searchInput =
    document.getElementById("searchInput");

const clearSearch =
    document.getElementById("clearSearch");


searchInput.addEventListener("input", () => {

    if (searchInput.value.length > 0) {

        clearSearch.style.display = "block";

    } else {

        clearSearch.style.display = "none";

    }

    filterCards();

});


clearSearch.addEventListener("click", () => {

    searchInput.value = "";

    clearSearch.style.display = "none";

    filterCards();

    searchInput.focus();

});


/* =====================================================
   FILTER FUNCTION
===================================================== */

function filterCards() {

    const keyword =
        searchInput.value
            .toLowerCase()
            .trim();

    let visibleCount = 0;


    infographicCards.forEach(card => {

        const category =
            card.getAttribute("data-category");

        const title =
            card.getAttribute("data-title")
                .toLowerCase();

        const description =
            card.querySelector("p")
                .textContent
                .toLowerCase();


        const categoryMatch =
            currentCategory === "all" ||
            category === currentCategory;


        const searchMatch =
            title.includes(keyword) ||
            description.includes(keyword);


        if (categoryMatch && searchMatch) {

            card.style.display = "";

            visibleCount++;

        } else {

            card.style.display = "none";

        }

    });


    if (visibleCount === 0) {

        noResult.style.display = "block";

    } else {

        noResult.style.display = "none";

    }

}


/* =====================================================
   MODAL
===================================================== */

const modal =
    document.getElementById("infoModal");

const modalTitle =
    document.getElementById("modalTitle");

const modalCategory =
    document.getElementById("modalCategory");

const modalDescription =
    document.getElementById("modalDescription");

const modalLink =
    document.getElementById("modalLink");


function openModal(
    title,
    category,
    description,
    link
) {

    modalTitle.textContent = title;

    modalCategory.textContent = category;

    modalDescription.textContent = description;

    modalLink.href = link;

    modal.classList.add("show");

    document.body.style.overflow = "hidden";

}


function closeModal() {

    modal.classList.remove("show");

    document.body.style.overflow = "";

}


/* CLOSE MODAL WITH ESC */

document.addEventListener("keydown", event => {

    if (
        event.key === "Escape" &&
        modal.classList.contains("show")
    ) {

        closeModal();

    }

});


/* =====================================================
   BACK TO TOP
===================================================== */

const backTop =
    document.getElementById("backTop");


window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        backTop.classList.add("show");

    } else {

        backTop.classList.remove("show");

    }

});


backTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* =====================================================
   ACTIVE NAVIGATION ON SCROLL
===================================================== */

const sections =
    document.querySelectorAll("section[id]");

const navLinks =
    document.querySelectorAll(".nav-menu a");


window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 150;

        if (
            window.scrollY >= sectionTop
        ) {

            current =
                section.getAttribute("id");

        }

    });


    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            "#" + current
        ) {

            link.classList.add("active");

        }

    });

});


/* =====================================================
   INITIALIZE
===================================================== */

filterCards();