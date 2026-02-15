document.addEventListener("DOMContentLoaded", function() {
    const faqQuestions = document.querySelectorAll(".faq-question");

    faqQuestions.forEach(question => {
        question.addEventListener("click", function() {
            const answer = this.nextElementSibling;
            const plusMinus = this.querySelector("span");

            if (answer.style.display === "block") {
                answer.style.display = "none";
                plusMinus.textContent = "+";
            } else {
                answer.style.display = "block";
                plusMinus.textContent = "-";
            }
        });
    });
});
