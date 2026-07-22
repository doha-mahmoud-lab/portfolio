// ^ Write your JavaScript code here

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;

        if (window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight) {

            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});

const themeToggleButton = document.getElementById("theme-toggle-button");
const html = document.documentElement;

// تحميل آخر Theme محفوظ
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    html.classList.add("dark");
} else if (savedTheme === "light") {
    html.classList.remove("dark");
}

// تغيير الـ Theme
themeToggleButton.addEventListener("click", () => {

    html.classList.toggle("dark");

    const isDark = html.classList.contains("dark");

    localStorage.setItem("theme", isDark ? "dark" : "light");

    themeToggleButton.setAttribute(
        "aria-label",
        isDark ? "تفعيل الوضع الفاتح" : "تفعيل الوضع الداكن"
    );

    themeToggleButton.setAttribute(
        "aria-pressed",
        isDark
    );

});

const isDark = html.classList.contains("dark");

themeToggleButton.setAttribute(
    "aria-label",
    isDark ? "تفعيل الوضع الفاتح" : "تفعيل الوضع الداكن"
);

themeToggleButton.setAttribute(
    "aria-pressed",
    isDark
);

const filterButtons = document.querySelectorAll(".portfolio-filter");
const portfolioItems = document.querySelectorAll(".portfolio-item");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        const filter = button.dataset.filter;

        // Active Button
        filterButtons.forEach(btn => {

            btn.classList.remove(
                "active",
                "from-primary",
                "to-secondary",
                "text-white"
            );

            btn.classList.add(
                "bg-white",
                "dark:bg-slate-800",
                "text-slate-600",
                "dark:text-slate-300"
            );

        });

        button.classList.add(
            "active",
            "from-primary",
            "to-secondary",
            "text-white"
        );

        button.classList.remove(
            "bg-white",
            "dark:bg-slate-800",
            "text-slate-600",
            "dark:text-slate-300"
        );

        // Filter Cards
        portfolioItems.forEach(item => {

            if (
                filter === "all" ||
                item.dataset.category === filter
            ) {

                item.style.display = "block";

            } else {

                item.style.display = "none";

            }

        });

    });

});

// ================= Testimonials Carousel =================

const carousel = document.getElementById("testimonials-carousel");
const cards = document.querySelectorAll(".testimonial-card");
const indicators = document.querySelectorAll(".carousel-indicator");

const nextButton = document.getElementById("next-testimonial");
const prevButton = document.getElementById("prev-testimonial");

let currentSlide = 0;

function getCardsPerView() {
    if (window.innerWidth >= 1024) return 3;
    if (window.innerWidth >= 640) return 2;
    return 1;
}

function updateCarousel() {

    const perView = getCardsPerView();
    const maxSlide = cards.length - perView;

    if (currentSlide > maxSlide) {
        currentSlide = maxSlide;
    }

    if (currentSlide < 0) {
        currentSlide = 0;
    }

    const move =
        (carousel.parentElement.offsetWidth / perView) * currentSlide;

    carousel.style.transform = `translateX(${move}px)`;

    indicators.forEach((indicator, index) => {

        indicator.classList.remove("bg-accent");
        indicator.classList.add("bg-slate-400");

        if (index === currentSlide) {
            indicator.classList.remove("bg-slate-400");
            indicator.classList.add("bg-accent");
        }

    });

}

function nextSlide() {

    const maxSlide = cards.length - getCardsPerView();

    currentSlide++;

    if (currentSlide > maxSlide) {
        currentSlide = 0;
    }

    updateCarousel();

}

function prevSlide() {

    const maxSlide = cards.length - getCardsPerView();

    currentSlide--;

    if (currentSlide < 0) {
        currentSlide = maxSlide;
    }

    updateCarousel();

}

nextButton.addEventListener("click", nextSlide);
prevButton.addEventListener("click", prevSlide);

indicators.forEach((indicator, index) => {

    indicator.addEventListener("click", () => {

        currentSlide = index;
        updateCarousel();

    });

});

setInterval(nextSlide, 4000);

window.addEventListener("resize", updateCarousel);

updateCarousel();

// ================= Scroll To Top =================

const scrollTopButton = document.getElementById("scroll-to-top");

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        scrollTopButton.classList.remove("opacity-0", "invisible");
        scrollTopButton.classList.add("opacity-100", "visible");

    } else {

        scrollTopButton.classList.add("opacity-0", "invisible");
        scrollTopButton.classList.remove("opacity-100", "visible");

    }

});

scrollTopButton.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// ================= Settings Sidebar =================

const settingsToggle = document.getElementById("settings-toggle");
const settingsSidebar = document.getElementById("settings-sidebar");
const closeSettings = document.getElementById("close-settings");

function openSidebar() {

    settingsSidebar.classList.remove("translate-x-full");
    settingsSidebar.classList.add("translate-x-0");

    settingsSidebar.setAttribute("aria-hidden", "false");
    settingsToggle.setAttribute("aria-expanded", "true");

}

function closeSidebar() {

    settingsSidebar.classList.remove("translate-x-0");
    settingsSidebar.classList.add("translate-x-full");

    settingsSidebar.setAttribute("aria-hidden", "true");
    settingsToggle.setAttribute("aria-expanded", "false");

}

settingsToggle.addEventListener("click", openSidebar);

closeSettings.addEventListener("click", closeSidebar);

document.addEventListener("click", (e) => {

    if (
        !settingsSidebar.contains(e.target) &&
        !settingsToggle.contains(e.target)
    ) {
        closeSidebar();
    }

});

// ================= Theme Colors & Fonts =================

const colorsGrid = document.getElementById("theme-colors-grid");
const fontOptions = document.querySelectorAll(".font-option");
const resetButton = document.getElementById("reset-settings");

const themeColors = [
    "#6366f1",
    "#8b5cf6",
    "#ec4899",
    "#06b6d4",
    "#10b981",
    "#f97316"
];

// إنشاء دوائر الألوان
themeColors.forEach(color => {

    const button = document.createElement("button");

    button.className =
        "w-10 h-10 rounded-full border-2 border-white shadow hover:scale-110 transition";

    button.style.background = color;

    button.addEventListener("click", () => {

        document.documentElement.style.setProperty("--color-primary", color);

        localStorage.setItem("primary-color", color);

    });

    colorsGrid.appendChild(button);

});

// تحميل اللون المحفوظ
const savedColor = localStorage.getItem("primary-color");

if (savedColor) {

    document.documentElement.style.setProperty(
        "--color-primary",
        savedColor
    );

}

// تغيير الخط
fontOptions.forEach(option => {

    option.addEventListener("click", () => {

        const font = option.dataset.font;

        document.body.style.fontFamily = font;

        localStorage.setItem("font-family", font);

        fontOptions.forEach(btn =>
            btn.classList.remove("border-primary")
        );

        option.classList.add("border-primary");

    });

});

// تحميل الخط المحفوظ
const savedFont = localStorage.getItem("font-family");

if (savedFont) {

    document.body.style.fontFamily = savedFont;

    fontOptions.forEach(option => {

        if (option.dataset.font === savedFont) {
            option.classList.add("border-primary");
        }

    });

}

// Reset
resetButton.addEventListener("click", () => {

    document.documentElement.style.removeProperty("--color-primary");

    document.body.style.fontFamily = "";

    localStorage.removeItem("primary-color");
    localStorage.removeItem("font-family");

    fontOptions.forEach(btn =>
        btn.classList.remove("border-primary")
    );

});