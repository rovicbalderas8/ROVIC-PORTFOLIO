// ===============================
// LOADER
// ===============================

window.addEventListener("load", () => {

    const loader = document.querySelector(".loader");

    if (loader) {
        loader.style.opacity = "0";

        setTimeout(() => {
            loader.style.display = "none";
        }, 500);
    }

});

// ===============================
// MOBILE MENU
// ===============================

const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

if (hamburger) {

    hamburger.addEventListener("click", () => {

        navLinks.classList.toggle("show");

        hamburger.classList.toggle("active");

    });

}

// ===============================
// CLOSE MENU ON CLICK
// ===============================

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        if (navLinks) {
            navLinks.classList.remove("show");
        }

        if (hamburger) {
            hamburger.classList.remove("active");
        }

    });

});

// ===============================
// NAVBAR SCROLL EFFECT
// ===============================

const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {

    if (!navbar) return;

    if (window.scrollY > 50) {

        navbar.style.background = "rgba(10,10,10,0.95)";
        navbar.style.backdropFilter = "blur(15px)";
        navbar.style.borderBottom =
            "1px solid rgba(255,255,255,.08)";

    } else {

        navbar.style.background = "rgba(10,10,10,0.65)";
        navbar.style.borderBottom =
            "1px solid rgba(255,255,255,.05)";
    }

});

// ===============================
// ACTIVE NAVIGATION
// ===============================

const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            current = section.getAttribute("id");
        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") === `#${current}`
        ) {
            link.classList.add("active");
        }

    });

});

// ===============================
// COUNTER ANIMATION
// ===============================

const counters = document.querySelectorAll(".counter");

const startCounter = counter => {

    const target =
        parseInt(counter.getAttribute("data-target"));

    let current = 0;

    const increment = target / 80;

    const updateCounter = () => {

        if (current < target) {

            current += increment;

            counter.innerText =
                Math.ceil(current);

            requestAnimationFrame(updateCounter);

        } else {

            counter.innerText = target + "+";

        }

    };

    updateCounter();

};

const counterObserver =
    new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                startCounter(entry.target);

                counterObserver.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.5
    });

counters.forEach(counter => {
    counterObserver.observe(counter);
});

// ===============================
// SCROLL REVEAL
// ===============================

const revealElements = document.querySelectorAll(
    ".skill-card, .project-card, .edu-item, .about-tag, .stat-item, .contact-wrap"
);

revealElements.forEach(el => {

    el.style.opacity = "0";
    el.style.transform = "translateY(40px)";
    el.style.transition =
        "all 0.7s ease";

});

const revealObserver =
    new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";
                entry.target.style.transform =
                    "translateY(0)";

            }

        });

    }, {
        threshold: 0.15
    });

revealElements.forEach(el => {
    revealObserver.observe(el);
});

// ===============================
// HERO FLOATING EFFECT
// ===============================

const imageFrame =
    document.querySelector(".hero-img-frame");

if (imageFrame) {

    let direction = 1;

    setInterval(() => {

        imageFrame.style.transform =
            `translateY(${direction * 10}px)`;

        direction *= -1;

    }, 2500);

}

// ===============================
// SMOOTH SCROLL
// ===============================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        const targetId =
            this.getAttribute("href");

        const target =
            document.querySelector(targetId);

        if (!target) return;

        e.preventDefault();

        window.scrollTo({

            top: target.offsetTop - 80,

            behavior: "smooth"

        });

    });

});

// ===============================
// TYPEWRITER EFFECT
// ===============================

const heroTitle =
    document.querySelector(".line2");

if (heroTitle) {

    const text = heroTitle.innerText;

    heroTitle.innerText = "";

    let i = 0;

    function typeWriter() {

        if (i < text.length) {

            heroTitle.innerHTML += text.charAt(i);

            i++;

            setTimeout(typeWriter, 100);

        }

    }

    setTimeout(typeWriter, 500);

}

// ===============================
// BACK TO TOP BUTTON
// ===============================

const backToTop =
    document.createElement("button");

backToTop.innerHTML =
    '<i class="fas fa-arrow-up"></i>';

backToTop.classList.add("back-to-top");

document.body.appendChild(backToTop);

backToTop.style.cssText = `
position:fixed;
bottom:25px;
right:25px;
width:50px;
height:50px;
border:none;
border-radius:50%;
background:#ff1744;
color:#fff;
font-size:18px;
cursor:pointer;
display:none;
z-index:999;
box-shadow:0 10px 25px rgba(255,23,68,.35);
transition:.3s;
`;

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        backToTop.style.display = "block";

    } else {

        backToTop.style.display = "none";

    }

});

backToTop.addEventListener("click", () => {

    window.scrollTo({

        top: 0,
        behavior: "smooth"

    });

});

// ===============================
// CURRENT YEAR FOOTER
// ===============================

const footerText =
    document.querySelector("footer div:nth-child(2)");

if (footerText) {

    footerText.innerHTML =
        `© ${new Date().getFullYear()} Rovic Jeiloh Balderas. All Rights Reserved.`;

}

// ===============================
// END
// ===============================