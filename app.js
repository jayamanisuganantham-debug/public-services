'use strict';

const menuToggle = document.querySelector('.menu-toggle');
const primaryNav = document.querySelector('#primary-nav');

if (menuToggle && primaryNav) {
  menuToggle.addEventListener('click', () => {
    const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!expanded));
    primaryNav.hidden = expanded;
  });
}

const projectDialog = document.querySelector('#new-project-dialog');
document.querySelectorAll('[data-open-dialog]').forEach((button) => {
  button.addEventListener('click', () => {
    const dialog = document.getElementById(button.dataset.openDialog);
    if (dialog instanceof HTMLDialogElement) {
      dialog.showModal();
      dialog.querySelector('input')?.focus();
    }
  });
});

const projectForm = projectDialog?.querySelector('form');
const projectName = document.querySelector('#project-name');
document.querySelector('#create-project')?.addEventListener('click', (event) => {
  if (projectName && !projectName.value.trim()) {
    event.preventDefault();
    projectName.setCustomValidity('Please enter a project name.');
    projectName.reportValidity();
    projectName.addEventListener('input', () => projectName.setCustomValidity(''), { once: true });
  }
});

projectForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  if (projectName?.value.trim()) {
    const status = document.querySelector('#form-status');
    if (status) status.textContent = `Project "${projectName.value.trim()}" is ready to be added.`;
    projectDialog.close();
    projectForm.reset();
  }
});

document.querySelector('#settings-form')?.addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (form instanceof HTMLFormElement && form.reportValidity()) {
    document.querySelector('#form-status').textContent = 'Your settings have been validated successfully.';
  }
});
