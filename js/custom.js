
  (function ($) {
  
  "use strict";

    // PRE LOADER
    $(window).on('load', function(){
      $('.preloader').fadeOut(1000); // set duration in brackets    
    });

    // CUSTOM LINK
    $('.custom-link').click(function(){
    var el = $(this).attr('href');
    var elWrapped = $(el);
    var header_height = $('.navbar').height() + 10;

    scrollToDiv(elWrapped,header_height);
    return false;

    function scrollToDiv(element,navheight){
      var offset = element.offset();
      var offsetTop = offset.top;
      var totalScroll = offsetTop-navheight;

      $('body,html').animate({
      scrollTop: totalScroll
      }, 300);
  }
});
    
  })(window.jQuery);



  (function () {
    "use strict";

    const contactForm = document.querySelector(".contact-form");

    if (!contactForm) {
      return;
    }

    const submitButton = contactForm.querySelector('button[type="submit"]');
    const formStatus = document.querySelector("#contact-form-status");

    contactForm.addEventListener("submit", async function (event) {
      event.preventDefault();

      if (submitButton.disabled) {
        return;
      }

      submitButton.disabled = true;
      submitButton.textContent = "Sending...";
      formStatus.dataset.state = "sending";
      formStatus.textContent = "Sending your request...";

      try {
        const response = await fetch(contactForm.dataset.ajaxUrl, {
          method: "POST",
          body: new FormData(contactForm),
          headers: {
            Accept: "application/json"
          }
        });
        const result = await response.json();

        if (!response.ok || String(result.success).toLowerCase() !== "true") {
          throw new Error("FormSubmit did not accept the request.");
        }

        contactForm.reset();
        formStatus.dataset.state = "success";
        formStatus.textContent = "Your request was accepted by FormSubmit. If this is your first submission, confirm the email sent to maduronald05@gmail.com (check Spam) to enable delivery.";
      } catch (error) {
        console.error("Contact form submission failed.", error);
        formStatus.dataset.state = "error";
        formStatus.textContent = "Your request could not be sent. Please try again or email maduronald05@gmail.com directly.";
      } finally {
        submitButton.disabled = false;
        submitButton.textContent = "Send";
      }
    });
  })();
