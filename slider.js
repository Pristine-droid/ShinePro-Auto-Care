// Select the slider elements
const slider = document.querySelector(".comparison-slider");
const afterImage = document.querySelector(".after-image");
const sliderButton = document.querySelector(".slider-button");

if (slider && afterImage && sliderButton) {

    let isDragging = false;

    function moveSlider(event) {

        const rect = slider.getBoundingClientRect();

        let position = event.clientX - rect.left;

        // Keep slider within its boundaries
        position = Math.max(0, Math.min(position, rect.width));

        const percentage = (position / rect.width) * 100;

        afterImage.style.clipPath = `inset(0 ${100 - percentage}% 0 0)`;

        sliderButton.style.left = `${percentage}%`;
    }

    slider.addEventListener("pointerdown", function(event) {
        isDragging = true;
        slider.setPointerCapture(event.pointerId);
        moveSlider(event);
    });

    slider.addEventListener("pointermove", function(event) {
        if (isDragging) {
            moveSlider(event);
        }
    });

    slider.addEventListener("pointerup", function() {
        isDragging = false;
    });

    slider.addEventListener("pointercancel", function() {
        isDragging = false;
    });
}