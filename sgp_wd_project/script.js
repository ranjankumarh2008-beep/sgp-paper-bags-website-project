(function () {
  'use strict';

  const yearTargets = document.querySelectorAll('[data-year]');
  yearTargets.forEach((node) => { node.textContent = String(new Date().getFullYear()); });

  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#primary-nav');
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!isOpen));
      nav.classList.toggle('is-open', !isOpen);
      menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
    });
    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.setAttribute('aria-label', 'Open navigation');
        nav.classList.remove('is-open');
      });
    });
  }

  const params = new URLSearchParams(window.location.search);
  const requestedProduct = params.get('product');
  const productField = document.querySelector('#product');
  if (requestedProduct && productField) {
    const matchingOption = Array.from(productField.options).find((option) => option.value === requestedProduct || option.text === requestedProduct);
    if (matchingOption) productField.value = matchingOption.value;
  }

  const form = document.querySelector('#enquiry-form');
  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;

      const data = new FormData(form);
      const message = [
        'Hello Shree Guruprasad Paper Bags LLP,',
        '',
        'I would like to enquire about custom paper bags.',
        '',
        `Name: ${data.get('name')}`,
        `Business: ${data.get('business')}`,
        `Phone: ${data.get('phone')}`,
        `Email: ${data.get('email') || 'Not provided'}`,
        `Bag type: ${data.get('product')}`,
        `Approximate quantity: ${data.get('quantity')}`,
        `Requirement: ${data.get('message')}`
      ].join('\n');
      const whatsappUrl = `https://wa.me/919606021444?text=${encodeURIComponent(message)}`;
      const status = document.querySelector('#form-status');
      if (status) status.textContent = 'Opening WhatsApp. Review the enquiry and press Send there to contact the business.';
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    });
  }
})();
