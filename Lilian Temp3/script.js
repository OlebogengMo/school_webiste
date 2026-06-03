/**
 * Lilian Lehetla Special School - Site Logic Engine
 */

// Native Article Expansion Controller
function readMore(btn) {
    // Traverse DOM path upwards to target context post card structure
    const postCard = btn.closest('.post');
    
    if (!postCard) return;

    // Toggle expansion context state
    postCard.classList.toggle('expanded');

    // Dynamically shift visual label states inside target element
    if (postCard.classList.contains('expanded')) {
        btn.textContent = 'Read Less';
    } else {
        btn.textContent = 'Read More';
        
        // Soft focus view reset window back up to element position for accessibility coverage
        postCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}

// Global Lifecycle Bindings
document.addEventListener("DOMContentLoaded", function() {
    
    // Contact Form Validation and Event Handler
    const form = document.getElementById("contactForm");
    const msg = document.getElementById("formMsg");

    if (form) {
        form.addEventListener("submit", function(e) {
            e.preventDefault();

            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const message = document.getElementById("message").value.trim();

            if (name === "" || email === "" || message === "") {
                msg.textContent = "Please fill in all fields.";
                msg.style.color = "#ef4444"; // Soft error red
            } else {
                msg.textContent = "Message sent successfully!";
                msg.style.color = "#10b981"; // Fresh success green
                form.reset();
            }
        });
    }

    // Responsive Mobile Navbar Logic
    const toggle = document.getElementById("menu-toggle");
    const nav = document.querySelector(".nav-links");

    if (toggle && nav) {
        toggle.addEventListener("click", (e) => {
            e.stopPropagation();
            nav.classList.toggle("active");
            toggle.classList.toggle("open");
        });

        // Close menu dynamically when an internal anchor route is activated
        document.querySelectorAll(".nav-links a").forEach(link => {
            link.addEventListener("click", () => {
                nav.classList.remove("active");
                toggle.classList.remove("open");
            });
        });

        // Safe Fallback: Close menu frame instantly if user selects anywhere out-of-bounds
        document.addEventListener("click", (e) => {
            if (!nav.contains(e.target) && !toggle.contains(e.target)) {
                nav.classList.remove("active");
                toggle.classList.remove("open");
            }
        });
    }
});