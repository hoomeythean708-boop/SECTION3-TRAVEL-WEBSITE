/* ===================================
    MIREDIAN DASHBOARD JAVASCRIPT
=================================== */

// ===================================
// 1. GET FEATURED DESTINATIONS
// ===================================

const dashboardFeaturedDestinations =
    (typeof allDestinations !== "undefined" ? allDestinations : [])
        .filter(function(destination) {
            return destination.featured === true;
        })
        .slice(0, 5);

// ===================================
// 2. ORGANIZE DESTINATION CATEGORIES
// ===================================

function getMainCategories(destination) {

    const category = (destination.category || "").toLowerCase();

    const mainCategories = [];

    if (category.includes("historical")) {
        mainCategories.push("historical");
    }

    if (category.includes("cultural")) {
        mainCategories.push("cultural");
    }

    if (
        category.includes("nature") ||
        category.includes("natural")
    ) {
        mainCategories.push("nature");
    }

    if (
        category.includes("beach") ||
        category.includes("coastal")
    ) {
        mainCategories.push("beach");
    }

    if (category.includes("mountain")) {
        mainCategories.push("mountain");
    }

    return mainCategories;
}

// ===================================
// 3. DASHBOARD FILTERS
// ===================================

const dashboardSearch = document.getElementById("dashboard-search");
const dashboardCategory = document.getElementById("dashboard-category-filter");

function filterDashboardDestinations() {

    const searchText = dashboardSearch
        ? dashboardSearch.value.toLowerCase().trim()
        : "";

    const selectedCategory = dashboardCategory
        ? dashboardCategory.value.toLowerCase().trim()
        : "";

    let filteredDestinations = (searchText || selectedCategory)
        ? (typeof allDestinations !== "undefined" ? allDestinations : [])
        : dashboardFeaturedDestinations;

    filteredDestinations = filteredDestinations.filter(function(destination) {

        const name = (destination.name || "").toLowerCase();
        const country = (destination.country || "").toLowerCase();
        const category = (destination.category || "").toLowerCase();

        const matchesSearch =
            !searchText ||
            name.includes(searchText) ||
            country.includes(searchText) ||
            category.includes(searchText);

        const destinationCategories = getMainCategories(destination);

        const matchesCategory =
            !selectedCategory ||
            destinationCategories.includes(selectedCategory);

        return matchesSearch && matchesCategory;

    });

    displayDestinations(
        filteredDestinations,
        "dashboard-featured-list"
    );
}

// ===================================
// 4. CONNECT SEARCH AND CATEGORY
// ===================================

if (dashboardSearch) {
    dashboardSearch.addEventListener("input", filterDashboardDestinations);
}

if (dashboardCategory) {
    dashboardCategory.addEventListener("change", filterDashboardDestinations);
}


// ===================================
// 5. INITIAL DISPLAY
// ===================================

filterDashboardDestinations();

// ===================================
// 6. DASHBOARD STATISTICS
// ===================================

const totalDestinationsElement = document.getElementById(
    "stat-total-destinations"
);

if (totalDestinationsElement) {
    totalDestinationsElement.textContent =
        typeof allDestinations !== "undefined"
            ? allDestinations.length
            : 0;
}

// ===================================
// 7. MY FAVORITES STATISTICS
// ===================================

const favoritesElement = document.getElementById("stat-favorites");

if (favoritesElement) {
    favoritesElement.textContent = getFavoriteDestinations().length;
}

// ===================================
// 8. COUNTRIES STATISTICS
// ===================================

const countriesElement = document.getElementById("stat-countries");

if (countriesElement) {
    const uniqueCountries = new Set(
        allDestinations.map(function(destination) {
            return destination.country.trim();
        })
    );

    countriesElement.textContent = uniqueCountries.size;
}

// ===================================
// 9. CATEGORIES STATISTICS
// ===================================

const categoriesElement = document.getElementById("stat-categories");

if (categoriesElement) {

    const uniqueCategories = new Set();

    allDestinations.forEach(function(destination) {

        getMainCategories(destination).forEach(function(category) {
            uniqueCategories.add(category);
        });

    });

    categoriesElement.textContent = uniqueCategories.size;
}
// ===================================
// 10. MY TRAVEL SCHEDULE
// ===================================

const scheduleDate = document.getElementById("schedule-date");
const scheduleActivity = document.getElementById("schedule-activity");
const addScheduleButton = document.getElementById("add-schedule-btn");
const scheduleList = document.getElementById("schedule-list");

let plannedActivities = [];

try {
    plannedActivities = JSON.parse(
        localStorage.getItem("miredianSchedule") || "[]"
    );
} catch (error) {
    plannedActivities = [];
}

// DISPLAY SAVED ACTIVITIES

function displaySchedule() {

    if (!scheduleList) return;

    scheduleList.innerHTML = "";

    if (plannedActivities.length === 0) {
        scheduleList.textContent = "No scheduled activities yet.";
        scheduleList.className = "text-muted";
        return;
    }

    scheduleList.className = "";

    plannedActivities.sort(function(a, b) {
        return a.date.localeCompare(b.date);
    });

    plannedActivities.forEach(function(activity, index) {

        const item = document.createElement("div");
        item.className = "d-flex justify-content-between align-items-center border-bottom py-3";

        const details = document.createElement("div");

        const title = document.createElement("strong");
        title.textContent = activity.activity;

        const date = document.createElement("p");
        date.className = "text-muted mb-0";
        date.textContent = activity.date;

        details.appendChild(title);
        details.appendChild(date);

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "btn btn-sm btn-outline-danger";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function() {
            plannedActivities.splice(index, 1);

            localStorage.setItem(
                "miredianSchedule",
                JSON.stringify(plannedActivities)
            );

            displaySchedule();
        });

        item.appendChild(details);
        item.appendChild(deleteButton);

        scheduleList.appendChild(item);
    });
}

// ADD NEW ACTIVITY

if (addScheduleButton) {

    addScheduleButton.addEventListener("click", function() {

        const date = scheduleDate.value;
        const activity = scheduleActivity.value.trim();

        if (!date || !activity) {
            alert("Please enter both a date and an activity.");
            return;
        }

        plannedActivities.push({
            date: date,
            activity: activity
        });1

        localStorage.setItem(
            "miredianSchedule",
            JSON.stringify(plannedActivities)
        );

        scheduleActivity.value = "";

        displaySchedule();
    });
}

// LOAD SAVED ACTIVITIES

displaySchedule();