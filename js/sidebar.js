// ===================================
// MIREDIAN SIDEBAR FUNCTIONALITY
// ===================================

const menuBtn = document.getElementById("miredian-menu-btn");
const closeBtn = document.getElementById("miredian-close-btn");
const sidebar = document.getElementById("miredian-sidebar");
const overlay = document.getElementById("miredian-overlay");

// Open Sidebar
function openMiredianSidebar() {
    if (sidebar && overlay) {
        sidebar.classList.add("active");
        overlay.classList.add("active");
    }
}

// Close Sidebar
function closeMiredianSidebar() {
    if (sidebar && overlay) {
        sidebar.classList.remove("active");
        overlay.classList.remove("active");
    }
}

// Sidebar Events
if (menuBtn && closeBtn && sidebar && overlay) {
    menuBtn.addEventListener("click", openMiredianSidebar);
    closeBtn.addEventListener("click", closeMiredianSidebar);
    overlay.addEventListener("click", closeMiredianSidebar);
}

// Highlight Current Page
const currentPage = window.location.pathname
    .split("/")
    .pop()
    .toLowerCase();

document.querySelectorAll("#miredian-sidebar nav a").forEach(function(link) {
    const linkPage = link.getAttribute("href");

    if (linkPage && linkPage !== "#" &&
        linkPage.toLowerCase() === currentPage) {
        link.classList.add("active");
    }
});