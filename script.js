document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const mainNav = document.querySelector('.main-nav');
    const headerActions = document.querySelector('.header-actions');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
            menuToggle.setAttribute('aria-expanded', !isExpanded);

            // Simple display toggle for demo purposes
            // In a real app we might toggle classes for animation
            if (mainNav.style.display === 'block') {
                mainNav.style.display = 'none';
                if (window.innerWidth <= 768) headerActions.style.display = 'none';
            } else {
                mainNav.style.display = 'block';
                // Also show search/login on mobile when menu is open
                headerActions.style.display = 'flex';

                // Style overrides for mobile menu positioning
                mainNav.style.position = 'absolute';
                mainNav.style.top = '100%';
                mainNav.style.left = '0';
                mainNav.style.right = '0';
                mainNav.style.background = '#fff';
                mainNav.style.padding = '1rem';
                mainNav.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';

                const ul = mainNav.querySelector('ul');
                ul.style.flexDirection = 'column';
                ul.style.alignItems = 'center';
            }
        });
    }

    // Dynamic Weather Update (Simulation)
    const weatherConditions = ['Sunny', 'Cloudy', 'Rainy', 'partly cloudy'];
    const weatherTemp = document.querySelector('.weather-widget .temp');
    const weatherCond = document.querySelector('.weather-widget .condition');

    // Simulate updating weather randomly on load to make it feel "live"
    if (weatherTemp && weatherCond) {
        // Just for fun/demo
        // In reality, this would fetch from an API
        const randomTemp = Math.floor(Math.random() * (25 - 5) + 5);
        weatherTemp.textContent = `${randomTemp}°C`;
        // weatherCond.textContent = weatherConditions[Math.floor(Math.random() * weatherConditions.length)];
    }
});
