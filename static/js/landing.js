// landing.js — "See how it works" video modal (vanilla JS, no dependencies)

(function () {
    const openBtn = document.getElementById("how-it-works-btn");
    const modal = document.getElementById("video-modal");
    const closeBtn = document.getElementById("video-modal-close");
    const frame = document.getElementById("video-modal-frame");

    if (!openBtn || !modal || !closeBtn || !frame) return;

    function openModal(event) {
        event.preventDefault();
        // Load the video only when the modal opens, so nothing plays in the background.
        frame.src = frame.dataset.videoSrc;
        modal.showModal();
        document.body.style.overflow = "hidden";
    }

    function closeModal() {
        if (modal.open) modal.close();
    }

    openBtn.addEventListener("click", openModal);
    closeBtn.addEventListener("click", closeModal);

    // A click on the dialog element itself (not its content) is a click on the backdrop.
    modal.addEventListener("click", function (event) {
        if (event.target === modal) closeModal();
    });

    // Fires for every way the dialog closes: close button, backdrop click, or Escape.
    modal.addEventListener("close", function () {
        // Unloading the iframe is what actually stops the video.
        frame.removeAttribute("src");
        document.body.style.overflow = "";
        openBtn.focus();
    });
})();
