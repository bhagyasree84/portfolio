/* =========================================
   1. Menu Show Y Hidden
   ========================================= */
const navMenu = document.getElementById('nav-menu'),
      navToggle = document.querySelector('.hamburger'), // Keeping hamburger logic simple for now
      navClose = document.getElementById('nav-close'), // In case we add a close button, but we handle logic below
      navLinks = document.querySelectorAll('.nav-link'),
      hamburger = document.querySelector('.hamburger');

/* Validate if constant exists */
if(hamburger){
    hamburger.addEventListener('click', () =>{
        // We actually need to target the .nav-menu div
        // based on HTML structure: <div class="nav-menu"> inside <nav>
        const menu = document.querySelector('.nav-menu');
        menu.classList.toggle('show');
        hamburger.classList.toggle('active');
    });
}

/* =========================================
   2. Remove Menu Mobile on Link Click
   ========================================= */
navLinks.forEach(n => n.addEventListener('click', () =>{
    const menu = document.querySelector('.nav-menu');
    menu.classList.remove('show');
    if(hamburger) hamburger.classList.remove('active');
}));


/* =========================================
   3. Dark Light Theme
   ========================================= */
const themeButton = document.getElementById('theme-toggle');
const darkTheme = 'dark-theme';
const iconTheme = 'fa-sun'; // When dark mode is on, showing sun (to switch to light) means current icon should be moon

// Previously selected topic (if user selected)
const selectedTheme = localStorage.getItem('selected-theme');
const selectedIcon = localStorage.getItem('selected-icon');

// We obtain the current theme that the interface has by validating the dark-theme class
const getCurrentTheme = () => document.body.classList.contains(darkTheme) ? 'dark' : 'light';
const getCurrentIcon = () => themeButton.querySelector('i').classList.contains('fa-moon') ? 'fa-moon' : 'fa-sun';

// If we choose to toggle the theme
if (selectedTheme) {
  // If the validation is fulfilled, we ask what the issue was to know if we activated or deactivated the dark
  document.body.classList[selectedTheme === 'dark' ? 'add' : 'remove'](darkTheme);
  
  // Logic for icon: if stored was dark, we probably want to see the Sun, so we toggle logic accordingly
  // But let's keep it simple: Just toggle the class on the icon
  if (selectedIcon === 'fa-moon') {
      themeButton.querySelector('i').classList.add('fa-moon');
      themeButton.querySelector('i').classList.remove('fa-sun');
  } else {
      themeButton.querySelector('i').classList.add('fa-sun');
      themeButton.querySelector('i').classList.remove('fa-moon');
  }
}

themeButton.addEventListener('click', () => {
    // Add or remove the dark / icon theme
    document.body.classList.toggle(darkTheme);
    
    // Toggle icon
    const icon = themeButton.querySelector('i');
    if(icon.classList.contains('fa-moon')){
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }

    // We save the theme and the current icon that the user chose
    localStorage.setItem('selected-theme', getCurrentTheme());
    localStorage.setItem('selected-icon', icon.classList.contains('fa-moon') ? 'fa-moon' : 'fa-sun');
});
