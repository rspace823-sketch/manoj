// Hamburger menu functionality
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('nav ul');
hamburger.onclick = () => {
    navLinks.classList.toggle('active');
};
navLinks.querySelectorAll('a').forEach(link => {
    link.onclick = () => navLinks.classList.remove('active');
});

// Contact form validation
document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('form');
    if (!form) return;

    // Create feedback message element
    let feedback = document.createElement('div');
    feedback.style.marginTop = '1em';
    feedback.style.fontWeight = 'bold';
    form.appendChild(feedback);

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        const name = form.elements['name'].value.trim();
        const email = form.elements['email'].value.trim();
        const message = form.elements['message'].value.trim();

        if (!name || !email || !message) {
            feedback.style.color = 'red';
            feedback.textContent = '⚠️ Please fill in all fields.';
        } else {
            feedback.style.color = 'green';
            feedback.textContent = '✔️ Successfully submitted!';
            form.reset();
        }
    });
});