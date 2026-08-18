/* ==========================================================================
   Eazy-D Driving Academy — script.js
   Plain vanilla JavaScript, no build step, no framework. Three jobs:
     1. Smooth-scroll the hero CTA to the contact form.
     2. Turn the contact form into a pre-filled WhatsApp message.
     3. Power the simple testimonial carousel's arrow buttons.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {

  /* ------------------------------------------------------------------------
     1. Footer year
     Keeps the copyright year correct automatically, without editing HTML
     every January.
     ------------------------------------------------------------------------ */
  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* ------------------------------------------------------------------------
     2. Smooth scroll for the hero "Book your first lesson" button
     The CSS already sets `scroll-behavior: smooth` on <html>, so a normal
     anchor link (#contact) would smooth-scroll on its own. This handler is
     just here in case that CSS property isn't supported by a browser.
     ------------------------------------------------------------------------ */
  var scrollLinks = document.querySelectorAll("[data-scroll]");
  scrollLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
      var targetId = link.getAttribute("data-scroll");
      var target = document.querySelector(targetId);
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  /* ------------------------------------------------------------------------
     3. WhatsApp contact form
     Instead of sending the form to a server, we build a wa.me link that
     opens WhatsApp with a pre-filled message to David's number, and send
     the visitor there. No backend required.
     ------------------------------------------------------------------------ */
  var WHATSAPP_NUMBER = "27725376551"; // David's number, international format, no + or leading 0

  var contactForm = document.getElementById("contactForm");
  var formError = document.getElementById("formError");

  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault(); // stop the normal page-reload form submission

      var nameField = document.getElementById("name");
      var phoneField = document.getElementById("phone");
      var messageField = document.getElementById("message");

      var name = nameField.value.trim();
      var phone = phoneField.value.trim();
      var message = messageField.value.trim();

      // Validate that Name and Phone are filled in before continuing.
      if (name === "" || phone === "") {
        formError.textContent = "Please fill in your name and phone number.";
        formError.hidden = false;
        return;
      }

      formError.hidden = true;

      // Build a natural-sounding pre-filled message for David.
      var text = "Hi David, my name is " + name + ". My number is " + phone + ".";
      if (message !== "") {
        text += " " + message;
      }

      // encodeURIComponent turns spaces/punctuation into URL-safe characters
      // so the message survives being placed inside a URL.
      var encodedText = encodeURIComponent(text);
      var whatsappUrl = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodedText;

      window.location.href = whatsappUrl;
    });
  }

  /* ------------------------------------------------------------------------
     4. Testimonial carousel arrows
     The testimonials scroll horizontally (CSS scroll-snap). These buttons
     just nudge that scroll position left/right by roughly one card width.
     ------------------------------------------------------------------------ */
  var track = document.getElementById("testimonialTrack");
  var prevBtn = document.getElementById("prevTestimonial");
  var nextBtn = document.getElementById("nextTestimonial");

  function scrollByCard(direction) {
    if (!track) return;
    var card = track.querySelector(".testimonial-card");
    var cardWidth = card ? card.offsetWidth + 24 : 300; // +24px matches the CSS gap
    track.scrollBy({ left: direction * cardWidth, behavior: "smooth" });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", function () {
      scrollByCard(-1);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", function () {
      scrollByCard(1);
    });
  }

});
