// 1. التحقق من نموذج التواصل
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm && formStatus) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("customerName").value.trim();
        const email = document.getElementById("customerEmail").value.trim();
        const message = document.getElementById("customerMessage").value.trim();

        if (name.length < 3) {
            formStatus.textContent = "اكتب الاسم الكامل (3 أحرف على الأقل).";
            formStatus.className = "form-status error";
            return;
        }

        if (!email.includes("@") || !email.includes(".")) {
            formStatus.textContent = "اكتب بريد إلكتروني صحيح.";
            formStatus.className = "form-status error";
            return;
        }

        if (message.length < 5) {
            formStatus.textContent = "اكتب رسالتك بشكل أوضح.";
            formStatus.className = "form-status error";
            return;
        }

        formStatus.textContent = "تم إرسال رسالتك بنجاح.";
        formStatus.className = "form-status success";
        contactForm.reset();
    });
}

// 2. فلترة بطاقات القائمة حسب الفئة
const filterButtons = document.querySelectorAll(".filter-btn");
const menuCards = document.querySelectorAll(".menu-section .card");

if (filterButtons.length && menuCards.length) {
    filterButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            const category = button.dataset.category;

            filterButtons.forEach(function (btn) {
                btn.classList.remove("active");
            });
            button.classList.add("active");

            menuCards.forEach(function (card) {
                const match = category === "all" || card.dataset.category === category;
                card.style.display = match ? "" : "none";
            });
        });
    });
}