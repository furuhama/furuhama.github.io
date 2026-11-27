const isDarkCookieEnabled = () => {
  return document.cookie
    .split(';')
    .some((item) => item.trim().indexOf('dark=true') === 0);
};

const toggleColorToDark = () => {
  document.body.classList.add('dark');
};

const toggleColorToLight = () => {
  document.body.classList.remove('dark');
};

document.addEventListener('DOMContentLoaded', () => {
  const checkbox =
    document.getElementById('theme-toggle') ||
    document.querySelector('input[type="checkbox"]');

  if (isDarkCookieEnabled()) {
    toggleColorToDark();
    if (checkbox) {
      checkbox.checked = true;
    }
  }

  if (!checkbox) {
    return;
  }

  checkbox.addEventListener('change', () => {
    if (checkbox.checked) {
      document.cookie = 'dark=true; path=/; SameSite=Lax';
      toggleColorToDark();
    } else {
      document.cookie = 'dark=false; path=/; SameSite=Lax';
      toggleColorToLight();
    }
  });
});
