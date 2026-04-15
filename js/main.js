
document.addEventListener('DOMContentLoaded', () => {
    initMenu();
    initScrollReveal();
});

function initMenu() {
    const menuBtn = document.querySelector('#mobile-menu');
    const navList = document.querySelector('.nav-list');

    if (menuBtn) {
        menuBtn.addEventListener('click', () => {
        
            menuBtn.classList.toggle('is-active');
            navList.classList.toggle('active');
        });
    }
}


const btnLabiales = document.querySelector('.btn');
if (btnLabiales) {
    btnLabiales.addEventListener('click', () => {
        alert('¡Próximamente verás nuestra colección de Labiales!');
    
    });
}