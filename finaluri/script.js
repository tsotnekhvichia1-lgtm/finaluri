/* =============================================
   UFC FIGHTERS & STATISTICS - script.js
   აღწერა: საიტის მთავარი JavaScript ფაილი
   შენიშვნა: გამოყენებულია მხოლოდ მარტივი Vanilla JS
             (DOM Manipulation, Event Listeners, Alert,
             Search, Sort). API/Fetch არ გამოიყენება.
   ============================================= */


/* =============================================
   1. მონაცემები მებრძოლების სტატისტიკის შესახებ
   ეს არის უბრალო JavaScript მასივი (Array),
   რომელშიც თითოეული მებრძოლი არის ობიექტი (Object).
   ============================================= */
const fightersData = [
    { name: "Conor McGregor", wins: 22, losses: 6, knockouts: 19, submissions: 1, championships: 2 },
    { name: "Khabib Nurmagomedov", wins: 29, losses: 0, knockouts: 8, submissions: 11, championships: 1 },
    { name: "Jon Jones", wins: 27, losses: 1, knockouts: 10, submissions: 7, championships: 3 },
    { name: "Islam Makhachev", wins: 26, losses: 1, knockouts: 4, submissions: 11, championships: 1 },
    { name: "Alex Pereira", wins: 12, losses: 2, knockouts: 10, submissions: 0, championships: 2 },
    { name: "Sean O'Malley", wins: 18, losses: 2, knockouts: 12, submissions: 1, championships: 1 },
    { name: "Israel Adesanya", wins: 24, losses: 4, knockouts: 16, submissions: 0, championships: 1 },
    { name: "Charles Oliveira", wins: 34, losses: 10, knockouts: 11, submissions: 21, championships: 1 }
];


/* =============================================
   2. STATISTICS TABLE - ცხრილის ავტომატური შევსება
   ეს ფუნქცია ქმნის ცხრილის მწკრივებს fightersData
   მასივიდან და ათავსებს მათ HTML-ში.
   ============================================= */
function renderStatsTable(data) {
    // ვპოულობთ ცხრილის <tbody> ელემენტს (თუ გვერდზე არსებობს)
    const tableBody = document.getElementById("statsTableBody");

    // თუ ამ გვერდზე ცხრილი არ არსებობს, ფუნქცია აქ ჩერდება
    if (!tableBody) {
        return;
    }

    // ვასუფთავებთ ცხრილს ხელახლა შევსებამდე
    tableBody.innerHTML = "";

    // forEach loop-ის საშუალებით ვქმნით თითოეულ მწკრივს
    data.forEach(function (fighter) {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${fighter.name}</td>
            <td>${fighter.wins}</td>
            <td>${fighter.losses}</td>
            <td>${fighter.knockouts}</td>
            <td>${fighter.submissions}</td>
            <td>${fighter.championships}</td>
        `;

        tableBody.appendChild(row);
    });
}


/* =============================================
   3. SORT FUNCTION - ალაგებს მებრძოლებს
   გამარჯვებების (wins) რაოდენობის მიხედვით,
   კლებადობით (ყველაზე მეტიდან უმცირესამდე).
   ============================================= */
function sortFightersByWins() {
    // ვქმნით მასივის ასლს (copy), რომ არ შევცვალოთ ორიგინალი მონაცემები პირდაპირ
    const sortedFighters = [...fightersData].sort(function (a, b) {
        return b.wins - a.wins;
    });

    // ვავსებთ ცხრილს დალაგებული მონაცემებით
    renderStatsTable(sortedFighters);
}


/* =============================================
   4. SEARCH FUNCTION - Fighters გვერდზე
   ეძებს ბარათებს სახელის მიხედვით და მალავს
   მათ, ვინც არ ემთხვევა საძიებო სიტყვას.
   ============================================= */
function searchFighters() {
    const searchInput = document.getElementById("searchInput");
    const noResultsMessage = document.getElementById("noResults");

    // თუ ეს ელემენტები არ არსებობს გვერდზე, ვჩერდებით
    if (!searchInput) {
        return;
    }

    // ვიღებთ ტექსტს, ვშლით ზედმეტ სფეისებს და ვაქცევთ პატარა ასოებად
    const searchTerm = searchInput.value.trim().toLowerCase();

    // ვიღებთ ყველა ბარათს
    const fighterCards = document.querySelectorAll(".fighter-card");
    let matchesFound = 0;

    fighterCards.forEach(function (card) {
        // ვპოულობთ მებრძოლის სახელს ბარათის შიგნით
        const fighterName = card.querySelector("h3").textContent.toLowerCase();

        if (fighterName.includes(searchTerm)) {
            card.classList.remove("hidden-card");
            matchesFound++;
        } else {
            card.classList.add("hidden-card");
        }
    });

    // თუ არაფერი მოიძებნა, ვაჩვენებთ შესაბამის შეტყობინებას
    if (matchesFound === 0) {
        noResultsMessage.style.display = "block";
    } else {
        noResultsMessage.style.display = "none";
    }
}


/* =============================================
   5. SCROLL TO TOP - ღილაკის ლოგიკა
   ღილაკი ჩნდება, როცა მომხმარებელი დაბლა
   ჩამოსქროლავს გვერდზე.
   ============================================= */
function setupScrollToTop() {
    const scrollTopBtn = document.getElementById("scrollTopBtn");

    if (!scrollTopBtn) {
        return;
    }

    // ვისმენთ scroll ივენთს - თუ 300px-ზე მეტია ჩამოსქროლილი, ღილაკი გამოჩნდება
    window.addEventListener("scroll", function () {
        if (window.scrollY > 300) {
            scrollTopBtn.style.display = "block";
        } else {
            scrollTopBtn.style.display = "none";
        }
    });

    // ღილაკზე დაჭერისას ვაბრუნებთ გვერდს თავში (smooth scrolling)
    scrollTopBtn.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}


/* =============================================
   6. მობილურის ნავიგაციის მენიუ (Hamburger Menu)
   ============================================= */
function setupMobileMenu() {
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (!menuToggle || !navLinks) {
        return;
    }

    menuToggle.addEventListener("click", function () {
        navLinks.classList.toggle("open");
    });
}


/* =============================================
   7. EVENT LISTENERS - ღილაკებზე დაჭერის მოვლენები
   ============================================= */
function setupEventListeners() {

    /* --- Fighters გვერდის Search ღილაკი --- */
    const searchBtn = document.getElementById("searchBtn");
    if (searchBtn) {
        searchBtn.addEventListener("click", searchFighters);
    }

    // ასევე search გავხადოთ live - ანუ იმუშაოს ტექსტის აკრეფისას
    const searchInput = document.getElementById("searchInput");
    if (searchInput) {
        searchInput.addEventListener("keyup", searchFighters);
    }

    /* --- Statistics გვერდის Sort ღილაკი --- */
    const sortWinsBtn = document.getElementById("sortWinsBtn");
    if (sortWinsBtn) {
        sortWinsBtn.addEventListener("click", sortFightersByWins);
    }

    /* --- Statistics გვერდის Alert ღილაკი --- */
    const infoBtn = document.getElementById("infoBtn");
    if (infoBtn) {
        infoBtn.addEventListener("click", function () {
            alert("UFC სტატისტიკის ცხრილში ნაჩვენებია 8 ცნობილი მებრძოლის მონაცემები: გამარჯვებები, დამარცხებები, ნოკაუტები, submission-ები და ჩემპიონობები.");
        });
    }
}


/* =============================================
   8. საწყისი გაშვება გვერდის ჩატვირთვისას
   DOMContentLoaded ივენთი გვეხმარება დავრწმუნდეთ,
   რომ მთელი HTML უკვე ჩატვირთულია, სანამ
   JavaScript-ი დაიწყებს მუშაობას.
   ============================================= */
document.addEventListener("DOMContentLoaded", function () {
    renderStatsTable(fightersData);   // ცხრილის თავდაპირველი შევსება
    setupEventListeners();            // ყველა ღილაკის listener-ების ჩართვა
    setupScrollToTop();                // Scroll to Top ღილაკის ლოგიკა
    setupMobileMenu();                 // მობილურის მენიუს ლოგიკა
});
