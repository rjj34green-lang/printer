function openSimulation(action) {
  const input = document.getElementById('model');
  const error = document.getElementById('error');
  const model = input.value.trim();
  if (action === 'Continue' && !model) {
    error.textContent = 'Please enter a printer name or model to continue.';
    input.focus();
    return;
  }
  error.textContent = '';
  const query = new URLSearchParams();
  if (model) query.set('model', model);
  query.set('action', action);
  window.location.href = 'result.html?' + query.toString();
}

document.getElementById('continue').addEventListener('click', () => openSimulation('Continue'));
document.getElementById('model').addEventListener('keydown', (event) => {
  if (event.key === 'Enter') openSimulation('Continue');
});
document.querySelectorAll('[data-action]').forEach((button) => {
  button.addEventListener('click', () => openSimulation(button.dataset.action));
});
