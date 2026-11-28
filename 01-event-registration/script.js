const form = document.getElementById('registration');
const message = document.getElementById('message');
form.addEventListener('submit', function (event) {
  event.preventDefault();
  const data = new FormData(form);
  const name = data.get('name').trim();
  if (!name || !data.get('email').trim() || !data.get('mobile').trim() || !data.get('event') || !data.get('year')) {
    message.textContent = 'Please fill in all fields.';
    message.className = 'error';
  } else if (!form.checkValidity()) {
    message.textContent = 'Enter a valid email and a 10-digit mobile number.';
    message.className = 'error';
  } else {
    message.textContent = `Registration successful for ${name}`;
    message.className = 'success';
    form.reset();
  }
});
