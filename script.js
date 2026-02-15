// Smooth Scroll Animation
document.addEventListener("scroll", function() {
    const cards = document.querySelectorAll(".card");
    cards.forEach(card => {
        const position = card.getBoundingClientRect().top;
        const screenHeight = window.innerHeight;

        if(position < screenHeight - 100){
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }
    });
});



        // pointer events handle both mouse and touch
        card.addEventListener('pointerdown', () => card.classList.add('is-pressed'));
        card.addEventListener('pointerup', () => card.classList.remove('is-pressed'));
        card.addEventListener('pointerleave', () => card.classList.remove('is-pressed'));

        // keyboard activation (Enter / Space)
        card.addEventListener('keydown', (ev) => {
            if(ev.key === 'Enter' || ev.key === ' '){
                ev.preventDefault();
                card.classList.add('is-pressed');
                setTimeout(() => card.classList.remove('is-pressed'), 160);
                const a = card.querySelector('.card-cta');
                if(a) a.click();
            }
        });
  
