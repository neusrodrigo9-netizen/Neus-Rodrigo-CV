document.addEventListener('DOMContentLoaded', () => {
    const toggles = document.querySelectorAll('.toggle-title');

    toggles.forEach(toggle => {
        toggle.addEventListener('click', () => {
            const content = toggle.nextElementSibling;
            if (content) {
                content.classList.toggle('visible');
            }
        });
    });
});
