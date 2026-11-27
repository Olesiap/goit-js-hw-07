const form = document.querySelector('.login-form');
form.addEventListener('submit', event => {
  event.preventDefault();

  const formData = new FormData(event.target);
  const email = formData.get('email').trim();
  const password = formData.get('password').trim();
  if (!email || !password || email.length === 0 || password.length === 0) {
    alert('All form fields must be filled in');
    return;
  }

  const formDataStored = { email, password };
  console.log(formDataStored);

  form.reset();
});
