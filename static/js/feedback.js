
document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("feedbackForm");
    const stars = document.querySelectorAll(".star");
    const ratingText = document.getElementById("ratingText");
    const successMessage = document.getElementById("successMessage");
    const submitButton = document.getElementById("submitButton");

    let selectedRating = 0;


    stars.forEach((star) => {
    star.addEventListener("click", function () {

     selectedRating = Number(this.dataset.rating);

        stars.forEach((item) => {

                const value = Number(item.dataset.rating);

                item.classList.toggle(
                    "text-yellow-400",
                    value <= selectedRating
                );

                item.classList.toggle(
                    "text-gray-600",
                    value > selectedRating
                );

            });

            ratingText.textContent =
                selectedRating + " out of 5 stars selected";

            ratingText.classList.remove("text-red-400");
            ratingText.classList.add("text-gray-500");

        });

    });

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        successMessage.classList.add("hidden");

        const category = document.getElementById("category").value;

        if (!category) {
            alert("Please select a feedback category.");
            return;
        }

        if (selectedRating === 0) {

            ratingText.textContent = "Please select a star rating.";

            ratingText.classList.add("text-red-400");

            return;
        }


        const feedback = document.getElementById("feedback").value.trim();

        if (feedback.length < 5) {
            alert("Please write at least 5 characters of feedback.");
            return;
        }

        const feedbackData = {

            category: category,

            rating: selectedRating,

            title: document.getElementById("feedbackTitle").value.trim(),

            feedback: feedback,

            suggestions: document.getElementById("suggestions").value.trim(),

            anonymous: document.getElementById("anonymous").checked

        };

        console.log("Feedback Data:", feedbackData);
        
        submitButton.disabled = true;
        submitButton.textContent = "Submitting...";
        


        setTimeout(function () {

            successMessage.classList.remove("hidden");

            form.reset();

            selectedRating = 0;

            stars.forEach((star) => {

                star.classList.remove("text-yellow-400");
                star.classList.add("text-gray-600");

            });

            ratingText.textContent =
                "Select a rating from 1 to 5 stars";

            ratingText.classList.remove("text-red-400");
            ratingText.classList.add("text-gray-500");

            submitButton.disabled = false;
            submitButton.textContent = "Submit Feedback";

        }, 600);

    });

});
