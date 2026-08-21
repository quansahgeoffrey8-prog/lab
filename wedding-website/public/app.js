// Graceful fallback: if a photo hasn't been added to /images yet, show a
// soft placeholder with the alt text instead of a broken image icon.
document.querySelectorAll('img').forEach((img) => {
  img.addEventListener('error', () => {
    const wrapper = document.createElement('div');
    wrapper.className = 'img-placeholder';
    wrapper.style.width = '100%';
    wrapper.style.height = img.closest('.hero-photo, footer') ? '100%' : '';
    wrapper.textContent = img.alt || 'Photo coming soon';
    img.replaceWith(wrapper);
  }, { once: true });
});

const form = document.getElementById('rsvp-form');
const message = document.getElementById('rsvp-message');

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const name = document.getElementById('name').value;
  const attendingValue = form.querySelector('input[name="attending"]:checked');

  if (!attendingValue) {
    return;
  }

  const payload = {
    name,
    attending: attendingValue.value === 'yes',
  };

  message.textContent = 'Sending...';
  message.className = '';

  try {
    const res = await fetch('/api/rsvp', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      throw new Error(body.error || 'Something went wrong.');
    }

    message.textContent = payload.attending
      ? `Thank you, ${name}! We can't wait to see you there.`
      : `Thanks for letting us know, ${name}. You'll be missed!`;
    message.className = 'success';
    form.reset();
  } catch (err) {
    message.textContent = err.message || 'Something went wrong. Please try again.';
    message.className = 'error';
  }
});
