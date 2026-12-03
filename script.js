
// =============================
// انتخاب عناصر HTML
// =============================

const themeBtn = document.getElementById("themeBtn");
const settingsBtn = document.getElementById("settingsBtn");
const settingsPanel = document.getElementById("settingsPanel");
const overlay = document.getElementById("overlay");
const closeSettings = document.getElementById("closeSettings");

const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

// =============================
// مدیریت پنل تنظیمات
// =============================

function openSettings() {
    settingsPanel.classList.add("active");
    overlay.classList.add("active");
}

function closePanel() {
    settingsPanel.classList.remove("active");
    overlay.classList.remove("active");
}

settingsBtn.addEventListener("click", openSettings);
closeSettings.addEventListener("click", closePanel);
overlay.addEventListener("click", closePanel);

// =============================
// حالت تاریک و روشن
// =============================

function setTheme(theme) {

    document.body.classList.toggle("dark", theme === "dark");

    localStorage.setItem("theme", theme);

}

themeBtn.addEventListener("click", () => {

    const newTheme = document.body.classList.contains("dark")
        ? "light"
        : "dark";

    setTheme(newTheme);

});

document.querySelectorAll("[data-theme]").forEach(button => {

    button.addEventListener("click", () => {

        setTheme(button.dataset.theme);

    });

});

// =============================
// تغییر رنگ اصلی سایت
// =============================

document.querySelectorAll("[data-color]").forEach(button => {

    button.addEventListener("click", () => {

        const color = button.dataset.color;

        document.documentElement.style.setProperty(
            "--primary",
            color
        );

        localStorage.setItem("primaryColor", color);

    });

});

// =============================
// تغییر اندازه نوشته‌ها
// =============================

const fontSize = document.getElementById("fontSize");
const fontValue = document.getElementById("fontValue");

fontSize.addEventListener("input", () => {

    const size = fontSize.value;

    document.documentElement.style.setProperty(
        "--font-size",
        size + "px"
    );

    fontValue.textContent = size + "px";

    localStorage.setItem("fontSize", size);

});

// =============================
// بازنشانی تنظیمات
// =============================

document.getElementById("resetSettings")
.addEventListener("click", () => {

    localStorage.removeItem("theme");
    localStorage.removeItem("primaryColor");
    localStorage.removeItem("fontSize");

    setTheme("light");

    document.documentElement.style.setProperty(
        "--primary",
        "#e82127"
    );

    document.documentElement.style.setProperty(
        "--font-size",
        "16px"
    );

    fontSize.value = 16;
    fontValue.textContent = "16px";

});

// =============================
// بارگذاری تنظیمات ذخیره شده
// =============================

const savedTheme = localStorage.getItem("theme") || "light";
const savedColor = localStorage.getItem("primaryColor") || "#e82127";
const savedFont = localStorage.getItem("fontSize") || "16";

setTheme(savedTheme);

document.documentElement.style.setProperty(
    "--primary",
    savedColor
);

document.documentElement.style.setProperty(
    "--font-size",
    savedFont + "px"
);

fontSize.value = savedFont;
fontValue.textContent = savedFont + "px";

// =============================
// منوی موبایل
// =============================

menuBtn.addEventListener("click", () => {

    nav.classList.toggle("active");

});

nav.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        nav.classList.remove("active");

    });

});

// =============================
// جستجو و فیلتر خودروها
// =============================

const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

const carCards = document.querySelectorAll(".car-card");

const emptyMessage = document.getElementById("emptyMessage");
const modelCount = document.getElementById("modelCount");

function filterCars() {

    const search = searchInput.value.trim().toLowerCase();
    const category = categoryFilter.value;

    let visibleCount = 0;

    carCards.forEach(card => {

        const name = card.dataset.name.toLowerCase();
        const type = card.dataset.category;

        const matchesSearch = name.includes(search);

        const matchesCategory =
            category === "all" || category === type;

        if (matchesSearch && matchesCategory) {

            card.style.display = "";
            visibleCount++;

        } else {

            card.style.display = "none";

        }

    });

    modelCount.textContent = visibleCount + " خودرو";

    emptyMessage.style.display =
        visibleCount === 0 ? "block" : "none";

}

searchInput.addEventListener("input", filterCars);
categoryFilter.addEventListener("change", filterCars);

// پاک کردن فیلترها

document.getElementById("resetFilter")
.addEventListener("click", () => {

    searchInput.value = "";
    categoryFilter.value = "all";

    filterCars();

});

// =============================
// علاقه‌مندی‌ها
// =============================

let favorites = JSON.parse(
    localStorage.getItem("favorites") || "[]"
);

const favoriteButtons = document.querySelectorAll(".favorite-btn");

function updateFavorites() {

    favoriteButtons.forEach((button, index) => {

        const card = button.closest(".car-card");
        const name = card.dataset.name;

        const active = favorites.includes(name);

        button.classList.toggle("active", active);
        button.textContent = active ? "♥" : "♡";

    });

}

favoriteButtons.forEach(button => {

    button.addEventListener("click", () => {

        const name = button.closest(".car-card").dataset.name;

        if (favorites.includes(name)) {

            favorites = favorites.filter(item => item !== name);

        } else {

            favorites.push(name);

        }

        localStorage.setItem(
            "favorites",
            JSON.stringify(favorites)
        );

        updateFavorites();

    });

});

updateFavorites();

// =============================
// پنجره جزئیات خودرو
// =============================

const modal = document.getElementById("carModal");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");

const carDescriptions = {

    "Camry":
        "تویوتا کمری یکی از سدان‌های شناخته‌شده این شرکت است که با تمرکز بر راحتی، کیفیت و فناوری طراحی شده است.",

    "Land Cruiser":
        "لندکروزر خودرویی شناخته‌شده در زمینه توانایی آفرود، دوام و سفرهای طولانی است.",

    "Supra":
        "سوپرا یکی از خودروهای اسپرت معروف تویوتاست که طراحی جذاب و شخصیت رانندگی اسپرت دارد.",

    "Hilux":
        "هایلوکس یک پیکاپ کاربردی است که به دوام و توانایی فعالیت در شرایط مختلف شناخته می‌شود."

};

document.querySelectorAll(".details-btn").forEach(button => {

    button.addEventListener("click", () => {

        const name = button.dataset.car;

        modalTitle.textContent = "Toyota " + name;

        modalDescription.textContent =
            carDescriptions[name] || "اطلاعات این خودرو به زودی اضافه می‌شود.";

        modal.classList.add("active");

    });

});

function closeModal() {
    modal.classList.remove("active");
}

document.getElementById("closeModal")
.addEventListener("click", closeModal);

document.getElementById("modalCloseBtn")
.addEventListener("click", closeModal);

modal.addEventListener("click", event => {

    if (event.target === modal) {
        closeModal();
    }

});

// =============================
// نمایش بزرگ تصاویر گالری
// =============================

const imageViewer = document.getElementById("imageViewer");
const viewerImage = document.getElementById("viewerImage");

document.querySelectorAll(".gallery-img").forEach(image => {

    image.addEventListener("click", () => {

        viewerImage.src = image.src;

        imageViewer.classList.add("active");

    });

});

document.getElementById("closeViewer")
.addEventListener("click", () => {

    imageViewer.classList.remove("active");

});

imageViewer.addEventListener("click", event => {

    if (event.target === imageViewer) {
        imageViewer.classList.remove("active");
    }

});

// =============================
// بستن پنجره‌ها با Escape
// =============================

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        closePanel();
        closeModal();

        imageViewer.classList.remove("active");

    }

});