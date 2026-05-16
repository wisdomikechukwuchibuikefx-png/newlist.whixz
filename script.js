document.addEventListener('DOMContentLoaded', () => {
  const popoverTriggerList = Array.from(document.querySelectorAll('[data-bs-toggle="popover"]'));
  popoverTriggerList.forEach((trigger) => new bootstrap.Popover(trigger));

  const progressBars = document.querySelectorAll('.progress-bar');
  progressBars.forEach((bar, index) => {
    const value = (index + 1) * 25;
    bar.style.width = '0%';
    setTimeout(() => {
      bar.style.width = value + '%';
    }, 300 + index * 200);
  });

  const alertBox = document.querySelector('.alert');
  if (alertBox) {
    const alertButton = document.createElement('button');
    alertButton.type = 'button';
    alertButton.className = 'btn btn-warning mb-3';
    alertButton.textContent = 'Change Alert Text';
    alertButton.addEventListener('click', () => {
      alertBox.textContent = 'Fun JS is active! Click again to refresh.';
      alertBox.classList.toggle('alert-danger');
      alertBox.classList.toggle('alert-success');
    });
    alertBox.parentElement.insertBefore(alertButton, alertBox);
  }

  document.querySelectorAll('.card').forEach((card, index) => {
    const img = card.querySelector('img');
    if (img) {
      img.src = `https://picsum.photos/seed/card${index}/640/300`;
    }
  });

  document.querySelectorAll('.accordion-button').forEach((button) => {
    button.addEventListener('click', () => {
      if (button.textContent.includes('👏')) {
        button.textContent = button.textContent.replace(' 👏', '');
      } else {
        button.textContent = button.textContent + ' 👏';
      }
    });
  });

  document.querySelectorAll('.pagination .page-link').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      const toastWrapper = document.createElement('div');
      toastWrapper.className = 'position-fixed bottom-0 end-0 p-3';
      toastWrapper.style.zIndex = '1080';
      toastWrapper.innerHTML = `
        <div class="toast align-items-center text-bg-dark border-0 show" role="alert" aria-live="assertive" aria-atomic="true">
          <div class="d-flex">
            <div class="toast-body">Navigation clicked: ${link.textContent.trim()}</div>
            <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
          </div>
        </div>`;
      document.body.appendChild(toastWrapper);
      const toastEl = toastWrapper.querySelector('.toast');
      const bsToast = new bootstrap.Toast(toastEl, { delay: 2000 });
      bsToast.show();
      toastEl.addEventListener('hidden.bs.toast', () => toastWrapper.remove());
    });
  });
});
