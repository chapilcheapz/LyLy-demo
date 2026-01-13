// ========================================
// Products Page JavaScript
// ========================================

document.addEventListener('DOMContentLoaded', function () {
    // Filter functionality
    const filterBtns = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card-full');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');

            const filter = this.dataset.filter;

            productCards.forEach(card => {
                if (filter === 'all' || card.dataset.category === filter) {
                    card.style.display = 'block';
                    card.style.animation = 'fadeIn 0.5s ease forwards';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // Quick view hover effect
    productCards.forEach(card => {
        card.addEventListener('mouseenter', function () {
            this.querySelector('.quick-view')?.classList.add('visible');
        });

        card.addEventListener('mouseleave', function () {
            this.querySelector('.quick-view')?.classList.remove('visible');
        });
    });
});
