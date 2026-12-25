// Shared navigation and footer behaviour for all three pages.
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
    });
  });
}

document.querySelectorAll('.year').forEach((element) => {
  element.textContent = new Date().getFullYear();
});

// Contact form validation: Name and Email are required by the task.
const contactForm = document.querySelector('#contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = contactForm.elements.name.value.trim();
    const email = contactForm.elements.email.value.trim();
    const status = document.querySelector('#formStatus');

    if (name === '' || email === '') {
      alert('Name and Email must be filled out!');
      status.textContent = 'Please enter your name and email address.';
      status.classList.add('error');
      if (name === '') contactForm.elements.name.focus();
      else contactForm.elements.email.focus();
      return;
    }

    // This front-end task has no backend, so show a local confirmation only.
    alert('Thank you! Your message has been checked successfully.');
    status.classList.remove('error');
    status.textContent = 'Thank you, ' + name + '! Your form is ready. Connect a backend to receive messages.';
    contactForm.reset();
  });
}
