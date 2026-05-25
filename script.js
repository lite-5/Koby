// Wait until everything loads
window.addEventListener("load", () => {

    const text = document.querySelector(".hero-details");
    const image = document.querySelector(".hero-image");

    // small delay = smoother feel 
    setTimeout(() => {
        text.classList.add("show");
    }, 200);

    setTimeout(() => {
        image.classList.add("show");
    }, 400);

});


// Navbar para smooth shadown on scroll
const header = document.querySelector("header");

window.addEventListener("scroll", () => {
    if (window.scrollY > 20) {
        header.style.boxShadow = "0 4px 15px rgba(0,0,0,0.5)";
    } else {
        header.style.boxShadow = "none";
    }
});



const images = document.querySelectorAll(".gallery-img");
const popup = document.querySelector(".popup");
const popupImg = document.querySelector(".popup-img");
const closeBtn = document.querySelector(".close-btn");
const nextBtn = document.querySelector(".next-btn");
const prevBtn = document.querySelector(".prev-btn");

let currentIndex = 0;

// open pop pag tinap ang image — only runs on Gallery page
if (popup && popupImg) {

    images.forEach((img, index) => {
        img.addEventListener("click", () => {
            popup.style.display = "flex";
            popupImg.src = img.src;
            currentIndex = index;
        });
    });

    // CLOSE x button
    if (closeBtn) {
        closeBtn.addEventListener("click", () => {
            popup.style.display = "none";
        });
    }

    // NEXT button
    if (nextBtn) {
        nextBtn.addEventListener("click", () => {
            currentIndex++;
            if(currentIndex >= images.length){ currentIndex = 0; }
            popupImg.src = images[currentIndex].src;
        });
    }

    // PREVIOUs button
    if (prevBtn) {
        prevBtn.addEventListener("click", () => {
            currentIndex--;
            if(currentIndex < 0){ currentIndex = images.length - 1; }
            popupImg.src = images[currentIndex].src;
        });
    }

    // close pag pinodot yung labas ng image
    popup.addEventListener("click", (e) => {
        if(e.target === popup){
            popup.style.display = "none";
        }
    });

}

// ===== SCROLL TO TOP BUTTON =====
const scrollTopBtn = document.getElementById("scrollTopBtn");

if (scrollTopBtn) {
    window.addEventListener("scroll", () => {
        if (window.scrollY > 400) {
            scrollTopBtn.classList.add("visible");
        } else {
            scrollTopBtn.classList.remove("visible");
        }
    });

    scrollTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

// ===== ANIMATED STAT COUNTERS =====
function animateCounters() {
    const counters = document.querySelectorAll(".stat-num");
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute("data-target"));
        const duration = 1800;
        const step = target / (duration / 16);
        let current = 0;

        const update = () => {
            current += step;
            if (current < target) {
                counter.textContent = Math.floor(current).toLocaleString();
                requestAnimationFrame(update);
            } else {
                counter.textContent = target.toLocaleString();
            }
        };
        update();
    });
}

// Trigger counters when stats section comes into view
const statsGrid = document.querySelector(".stats-grid");
if (statsGrid) {
    let counted = false;
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !counted) {
                counted = true;
                animateCounters();
            }
        });
    }, { threshold: 0, rootMargin: "0px 0px -50px 0px" });
    observer.observe(statsGrid);
}

// ===== KEYBOARD NAVIGATION FOR GALLERY POPUP =====
document.addEventListener("keydown", (e) => {
    const popup = document.querySelector(".popup");
    if (!popup || popup.style.display !== "flex") return;

    if (e.key === "ArrowRight") {
        document.querySelector(".next-btn")?.click();
    } else if (e.key === "ArrowLeft") {
        document.querySelector(".prev-btn")?.click();
    } else if (e.key === "Escape") {
        document.querySelector(".close-btn")?.click();
    }
});

// ===== SMOOTH FADE-IN ON SCROLL =====
// Note: .stat-box excluded here — handled separately after counter animation
const fadeEls = document.querySelectorAll(".block, .award-card, .timeline-item, .quote-card, .jersey-card, .pillar");
fadeEls.forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(24px)";
    el.style.transition = "opacity .5s ease, transform .5s ease";
});

const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }, 80);
            fadeObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

fadeEls.forEach(el => fadeObserver.observe(el));