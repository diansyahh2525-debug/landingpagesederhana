// Lookbook Gallery JavaScript Functionality

document.addEventListener('DOMContentLoaded', function() {
    // Filter functionality
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            const filterValue = this.getAttribute('data-filter');
            
            galleryItems.forEach(item => {
                const itemCategory = item.getAttribute('data-category');
                
                if (filterValue === 'all' || itemCategory === filterValue) {
                    item.classList.remove('hide');
                    item.style.display = 'block';
                } else {
                    item.classList.add('hide');
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
    
    // Modal functionality
    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById('modalImage');
    const modalTitle = document.getElementById('modalTitle');
    const modalSubtitle = document.getElementById('modalSubtitle');
    const closeModal = document.getElementsByClassName('close-modal')[0];
    const viewButtons = document.querySelectorAll('.view-btn');
    
    viewButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            const galleryItem = this.closest('.gallery-item');
            const img = galleryItem.querySelector('img');
            const title = galleryItem.querySelector('.overlay-content h3').textContent;
            const subtitle = galleryItem.querySelector('.overlay-content p').textContent;
            
            modal.style.display = 'block';
            modalImg.src = img.src;
            modalTitle.textContent = title;
            modalSubtitle.textContent = subtitle;
            
            // Prevent body scroll when modal is open
            document.body.style.overflow = 'hidden';
        });
    });
    
    // Close modal when clicking the X
    closeModal.addEventListener('click', function() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });
    
    // Close modal when clicking outside the image
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
    
    // Gallery item click functionality (alternative to view button)
    galleryItems.forEach(item => {
        item.addEventListener('click', function(e) {
            // Only trigger if not clicking the view button
            if (!e.target.closest('.view-btn')) {
                const img = this.querySelector('img');
                const title = this.querySelector('.overlay-content h3').textContent;
                const subtitle = this.querySelector('.overlay-content p').textContent;
                
                modal.style.display = 'block';
                modalImg.src = img.src;
                modalTitle.textContent = title;
                modalSubtitle.textContent = subtitle;
                
                document.body.style.overflow = 'hidden';
            }
        });
    });
    
    // Smooth animations for gallery items
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe all gallery items
    galleryItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(item);
    });
    
    // Add smooth scroll to lookbook section if accessed via navigation
    const lookbookLink = document.querySelector('a[href="#lookbook"]');
    if (lookbookLink) {
        lookbookLink.addEventListener('click', function(e) {
            e.preventDefault();
            const lookbookSection = document.getElementById('lookbook');
            if (lookbookSection) {
                lookbookSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    }
});