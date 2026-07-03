document.addEventListener('DOMContentLoaded', () => {
    const burgerBtn = document.getElementById('burgerBtn');
    const navMenu = document.getElementById('navMenu');

    burgerBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        burgerBtn.classList.toggle('toggle');
    });
    const userContainer = document.getElementById('userContainer');

    async function loadManagers() {
        try {
            const response = await fetch('https://randomuser.me/api/?results=3');
            const data = await response.json();
            userContainer.innerHTML = '';

            data.results.forEach(user => {
                const card = document.createElement('div');
                card.classList.add('user-card');
                
                card.innerHTML = `
                    <img src="${user.picture.medium}" alt="Manager">
                    <h3>${user.name.first} ${user.name.last}</h3>
                    <p>Tech Recruiter</p>
                    <p style="font-size: 0.8rem; color:#718096;">${user.email}</p>
                `;
                userContainer.appendChild(card);
            });
        } catch (error) {
            userContainer.innerHTML = '<p>Error loading data from server.</p>';
        }
    }
    loadManagers();
    const navbar = document.getElementById('myNavbar');
    const scrollTopBtn = document.getElementById('scrollTopBtn');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
            scrollTopBtn.style.display = "block";
        } else {
            navbar.classList.remove('scrolled');
            scrollTopBtn.style.display = "none";
        }
    });

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    const cookieNotice = document.getElementById('cookieNotice');
    const acceptCookiesBtn = document.getElementById('acceptCookies');

    if (localStorage.getItem('cookiesAccepted') === 'true') {
        cookieNotice.style.display = 'none';
    }

    acceptCookiesBtn.addEventListener('click', () => {
        localStorage.setItem('cookiesAccepted', 'true');
        cookieNotice.style.display = 'none';
    });
    document.getElementById('contactForm').addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you! Your message has been sent to the tech network.');
    });
});