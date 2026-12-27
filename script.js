document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if (toggle && nav) toggle.addEventListener('click', () => nav.classList.toggle('open'));

  const countdown = document.querySelector('[data-countdown]');
  if (countdown) {
    // Opening countdown target: 1 January 2027, 00:00 Greece time (UTC+02:00).
    const target = new Date('2027-01-01T00:00:00+02:00').getTime();
    const fields = {
      days: countdown.querySelector('[data-days]'),
      hours: countdown.querySelector('[data-hours]'),
      minutes: countdown.querySelector('[data-minutes]'),
      seconds: countdown.querySelector('[data-seconds]')
    };
    const update = () => {
      const remaining = Math.max(0, target - Date.now());
      const values = {
        days: Math.floor(remaining / 86400000),
        hours: Math.floor((remaining % 86400000) / 3600000),
        minutes: Math.floor((remaining % 3600000) / 60000),
        seconds: Math.floor((remaining % 60000) / 1000)
      };
      Object.entries(values).forEach(([key, value]) => {
        if (fields[key]) fields[key].textContent = String(value).padStart(2, '0');
      });
      if (remaining === 0) {
        const note = document.querySelector('.countdown-note');
        if (note) note.textContent = 'THE DOMINION IS NOW OPEN';
      }
    };
    update();
    setInterval(update, 1000);
  }

  document.querySelectorAll('[data-copy]').forEach(button => {
    button.addEventListener('click', async () => {
      const value = button.getAttribute('data-copy');
      try {
        await navigator.clipboard.writeText(value);
        button.textContent = 'COPIED!';
        const toast = document.querySelector('.toast');
        if (toast) {
          toast.textContent = 'Copied to clipboard';
          toast.classList.add('show');
          setTimeout(() => toast.classList.remove('show'), 1700);
        }
        setTimeout(() => button.textContent = 'COPY', 1500);
      } catch {
        button.textContent = 'SELECT IP';
        window.prompt('Copy the server IP:', value);
        setTimeout(() => button.textContent = 'COPY', 1500);
      }
    });
  });
});
