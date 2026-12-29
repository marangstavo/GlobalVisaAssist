(function ($) {
    "use strict";

    // Spinner
    var spinner = function () {
        setTimeout(function () {
            if ($('#spinner').length > 0) {
                $('#spinner').removeClass('show');
            }
        }, 1);
    };
    spinner();
    
    
    // Initiate the wowjs
    new WOW().init();


    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 1500, 'easeInOutExpo');
        return false;
    });


    // Header carousel
    $(".header-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1000,
        loop: true,
        dots: true,
        items: 1
    });

    
})(jQuery);

document.getElementById("visaEnquiryForm")
.addEventListener("submit", async function(event) {

    event.preventDefault();

    const form = this;
    const submitBtn = document.getElementById("submitBtn");

    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    // Update reply-to email
    document.getElementById("replyto").value =
        form.querySelector('[name="Email"]').value;

    // Disable button during submission
    submitBtn.disabled = true;
    submitBtn.textContent = "Submitting Enquiry...";

    try {

        const response = await fetch(form.action, {
            method: "POST",
            body: new FormData(form),
            headers: {
                "Accept": "application/json"
            }
        });

        if (response.ok) {

            alert(
                "Thank you for trusting Global Visa Assist!\n\n" +
                "Your enquiry has been successfully submitted.\n\n" +
                "We appreciate your confidence in us. " +
                "Our consultants will be in touch with you shortly."
            );

            // Return to homepage
            window.location.href = "index.html";

        } else {

            throw new Error("Submission failed");

        }

    } catch (error) {

        alert(
            "We are sorry! Your enquiry could not be submitted.\n\n" +
            "Please check your internet connection and try again."
        );

        submitBtn.disabled = false;
        submitBtn.textContent = "Submit Enquiry →";

    }

});

