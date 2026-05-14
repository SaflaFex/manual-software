// Función para navegar entre páginas
function navigateTo(pageId) {
    // Obtener todas las páginas
    const pages = document.querySelectorAll('.page');
    
    // Ocultar todas las páginas
    pages.forEach(page => {
        page.classList.remove('active');
    });
    
    // Mostrar la página seleccionada
    const selectedPage = document.getElementById(pageId);
    if (selectedPage) {
        selectedPage.classList.add('active');
        // Scroll hacia el top
        window.scrollTo(0, 0);
    }
}

// Agregar eventos a los enlaces de navegación
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const pageId = link.getAttribute('data-page');
            navigateTo(pageId);
        });
    });
});