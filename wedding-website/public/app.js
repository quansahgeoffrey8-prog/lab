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

// Countdown to the wedding.
const countdownSection = document.getElementById('countdown');
if (countdownSection) {
  const target = new Date(countdownSection.dataset.weddingDatetime).getTime();
  const els = {
    days: countdownSection.querySelector('[data-unit="days"]'),
    hours: countdownSection.querySelector('[data-unit="hours"]'),
    minutes: countdownSection.querySelector('[data-unit="minutes"]'),
    seconds: countdownSection.querySelector('[data-unit="seconds"]'),
  };

  function pad(n) {
    return String(n).padStart(2, '0');
  }

  function tick() {
    const diff = target - Date.now();
    if (diff <= 0) {
      countdownSection.querySelector('.countdown-grid').innerHTML = '<p class="countdown-arrived">Today\'s the day!</p>';
      clearInterval(timer);
      return;
    }
    const totalSeconds = Math.floor(diff / 1000);
    els.days.textContent = pad(Math.floor(totalSeconds / 86400));
    els.hours.textContent = pad(Math.floor((totalSeconds % 86400) / 3600));
    els.minutes.textContent = pad(Math.floor((totalSeconds % 3600) / 60));
    els.seconds.textContent = pad(totalSeconds % 60);
  }

  tick();
  const timer = setInterval(tick, 1000);
}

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
