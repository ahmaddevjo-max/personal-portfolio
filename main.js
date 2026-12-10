
var typed = new Typed(".text", {
    strings: ["Software Engineer", "BackEnd Developer"],
    typeSpeed: 100,
    backSpeed: 100,
    backDelay: 1000,
    loop: true
});

const contactForm = document.getElementById("contactForm");

if (contactForm) {
    const formStatus = document.getElementById("formStatus");
    const sendButton = document.getElementById("sendButton");
    let statusTimeout;

    const setButtonText = (text) => {
        if (!sendButton) return;
        if (sendButton.tagName === "INPUT") {
            sendButton.value = text;
        } else {
            sendButton.textContent = text;
        }
    };

    contactForm.addEventListener("submit", async function (e) {
        e.preventDefault();
        clearTimeout(statusTimeout);

        if (sendButton) sendButton.disabled = true;
        setButtonText("Sending...");
        if (formStatus) formStatus.textContent = "";

        try {
            const response = await fetch(contactForm.action, {
                method: "POST",
                body: new FormData(contactForm),
                headers: {
                    "Accept": "application/json"
                }
            });

            if (response.ok) {
                if (formStatus) {
                    formStatus.textContent = "Message sent successfully! I'll get back to you soon.";
                    formStatus.style.color = "#00e5ff";
                }
                contactForm.reset();

                statusTimeout = setTimeout(() => {
                    if (formStatus) formStatus.textContent = "";
                }, 15000);
            } else {
                const data = await response.json().catch(() => null);
                const errorMsg = data?.errors?.[0]?.message || "Something went wrong. Please try again.";
                if (formStatus) {
                    formStatus.textContent = errorMsg;
                    formStatus.style.color = "#ff5555";
                }
            }
        } catch (error) {
            if (formStatus) {
                formStatus.textContent = "Network error. Please check your connection and try again.";
                formStatus.style.color = "#ff5555";
            }
        } finally {
            if (sendButton) sendButton.disabled = false;
            setButtonText("Send Message");
        }
    });
}