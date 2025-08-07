// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', (event) => {

    // Get the header element
    const header = document.getElementById('main-header');

    // Listen for the scroll event on the window
    window.addEventListener('scroll', () => {
        // Check if the user has scrolled more than 50 pixels from the top
        if (window.scrollY > 50) {
            // If scrolled, add the 'scrolled' class to the header
            header.classList.add('scrolled');
        } else {
            // If at the top, remove the 'scrolled' class
            header.classList.remove('scrolled');
        }
    });

});