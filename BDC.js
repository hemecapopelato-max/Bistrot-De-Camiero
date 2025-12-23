// Attende che il DOM sia completamente caricato
document.addEventListener('DOMContentLoaded', () => {
    
    const header = document.getElementById('navbar');
    const mobileMenuIcon = document.querySelector('.mobile-menu-icon');
    
    // Logica per cambiare lo stile della navbar durante lo scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Smooth scroll fallback per browser datati (anche se CSS lo gestisce)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if(targetElement){
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Qui potresti aggiungere la logica per aprire il menu mobile se necessario
    if(mobileMenuIcon) {
        mobileMenuIcon.addEventListener('click', () => {
            alert("Qui puoi implementare l'apertura del menu laterale!");
            // Da programmatore, ti lascio il divertimento di creare il toggle della classe ;)
        });
    }
});