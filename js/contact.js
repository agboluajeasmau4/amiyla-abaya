/* =========================================
   AMIYLA ABAYA
   CONTACT PAGE FUNCTIONALITY
========================================= */


// 1. WHATSAPP CONFIGURATION

const CONTACT_WHATSAPP_NUMBER = "2347081026981";


// 2. GET FORM

const contactForm = document.getElementById("contact-form");


// 3. HANDLE FORM SUBMISSION

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    // Get form values
    const name = document.getElementById("contact-name").value.trim();

    const email = document.getElementById("contact-email").value.trim();

    const subject = document.getElementById("contact-subject").value;

    const message = document.getElementById("contact-message").value.trim();


    // Validate required fields
    if (!name || !subject || !message) {

        alert("Please complete all required fields.");

        return;

    }


    // Prepare WhatsApp message
    const whatsappMessage = `Hello AMIYLA Abaya! ♡

My name is ${name}.

Enquiry: ${subject}

${message}

${email ? `Email address: ${email}\n` : ""}I look forward to hearing from you.

Thank you!`;


    // Create WhatsApp URL
    const whatsappURL =
        `https://wa.me/${CONTACT_WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;


    // Open WhatsApp
    window.open(whatsappURL, "_blank", "noopener,noreferrer");

});