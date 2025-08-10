// FILE: script.js

// Dark/Light Mode Toggle
const themeToggle = document.getElementById('theme-toggle');
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const newTheme = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  });
  // Load saved theme
  const savedTheme = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
}

// Contact Form handling
const form = document.getElementById('contact-form');
const statusDiv = document.getElementById('form-status');

if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = new FormData(form);

    try {
      const res = await fetch(form.action, {
        method: form.method,
        body: data,
        headers: { 'Accept': 'application/json' }
      });

      if (res.ok) {
        statusDiv.textContent = "✅ Message sent successfully!";
        form.reset();
      } else {
        statusDiv.textContent = "❌ There was a problem sending your message. Please try again or email directly.";
      }
    } catch (error) {
      statusDiv.textContent = "❌ There was a problem sending your message. Please try again or email directly.";
    }
  });
}
