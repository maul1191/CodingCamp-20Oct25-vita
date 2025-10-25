// Home Page: Welcoming Speech with Name
if (document.getElementById('greeting')) {
    let userName = prompt('Enter your name:') || 'Guest';
    document.getElementById('greeting').textContent = `Hi ${userName}!`;
}

// Contact Page: Form Validation and Display Values
const form = document.getElementById('contactForm');
const output = document.getElementById('formOutput');

if (form) {
    form.addEventListener('submit', function(event) {
        event.preventDefault(); // Prevent actual submit

        // Get values
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const message = document.getElementById('message').value.trim();

        // Validation
        let isValid = true;
        let errors = [];

        if (name.length < 2) {
            errors.push('Name must be at least 2 characters.');
            isValid = false;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            errors.push('Please enter a valid email.');
            isValid = false;
        }

        if (phone.length < 2) {
            errors.push('Phone must be at least 2 characters.');
            isValid = false;
        }

        if (message.length < 10) {
            errors.push('Message must be at least 10 characters.');
            isValid = false;
        }

        if (!isValid) {
            alert('Validation Errors:\n' + errors.join('\n'));
            return;
        }

        // Show values on page and alert
        const formData = `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nMessage: ${message}`;
        alert('Form Submitted Successfully!\n' + formData);

        output.innerHTML = `<strong>Submitted Details:</strong><br>${formData.replace(/\n/g, '<br>')}`;
        output.style.display = 'block';

        // Reset form
        form.reset();
    });
}

// Navbar Active Link (on page load)
document.addEventListener('DOMContentLoaded', function() {
    const links = document.querySelectorAll('.nav-link');
    links.forEach(link => {
        if (link.href === window.location.href) {
            link.classList.add('active');
        }
    });
});