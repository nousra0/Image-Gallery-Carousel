// Custom JavaScript for Image Gallery Carousel

document.addEventListener('DOMContentLoaded', function() {
    const carousel = document.querySelector('#mainCarousel');
    const carouselInstance = new bootstrap.Carousel(carousel, {
        interval: 3000,
        wrap: true,
        pause: 'hover'
    });
    
    const thumbnailItems = document.querySelectorAll('.thumbnail-item');
    const playPauseBtn = document.getElementById('playPauseBtn');
    const fullscreenBtn = document.getElementById('fullscreenBtn');
    let isPlaying = true;
    
    // Thumbnail click functionality
    thumbnailItems.forEach((item, index) => {
        item.addEventListener('click', function() {
            // Remove active class from all thumbnails
            thumbnailItems.forEach(thumb => thumb.classList.remove('active'));
            // Add active class to clicked thumbnail
            this.classList.add('active');
            // Navigate carousel to selected slide
            carouselInstance.to(index);
        });
    });
    
    // Update active thumbnail when carousel slides
    carousel.addEventListener('slid.bs.carousel', function(event) {
        const activeIndex = event.to;
        // Remove active class from all thumbnails
        thumbnailItems.forEach(thumb => thumb.classList.remove('active'));
        // Add active class to corresponding thumbnail
        if (thumbnailItems[activeIndex]) {
            thumbnailItems[activeIndex].classList.add('active');
        }
    });
    
    // Play/Pause functionality
    playPauseBtn.addEventListener('click', function() {
        if (isPlaying) {
            carouselInstance.pause();
            this.innerHTML = '<i class="bi bi-play-fill"></i> Play';
            isPlaying = false;
        } else {
            carouselInstance.cycle();
            this.innerHTML = '<i class="bi bi-pause-fill"></i> Pause';
            isPlaying = true;
        }
    });
    
    // Fullscreen functionality
    fullscreenBtn.addEventListener('click', function() {
        if (!document.fullscreenElement) {
            // Enter fullscreen
            if (carousel.requestFullscreen) {
                carousel.requestFullscreen();
            } else if (carousel.webkitRequestFullscreen) {
                carousel.webkitRequestFullscreen();
            } else if (carousel.msRequestFullscreen) {
                carousel.msRequestFullscreen();
            }
            carousel.classList.add('fullscreen');
            this.innerHTML = '<i class="bi bi-fullscreen-exit"></i> Exit Fullscreen';
        } else {
            // Exit fullscreen
            if (document.exitFullscreen) {
                document.exitFullscreen();
            } else if (document.webkitExitFullscreen) {
                document.webkitExitFullscreen();
            } else if (document.msExitFullscreen) {
                document.msExitFullscreen();
            }
            carousel.classList.remove('fullscreen');
            this.innerHTML = '<i class="bi bi-arrows-fullscreen"></i> Fullscreen';
        }
    });
    
    // Handle fullscreen change events
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
    document.addEventListener('msfullscreenchange', handleFullscreenChange);
    
    function handleFullscreenChange() {
        if (!document.fullscreenElement && !document.webkitFullscreenElement && !document.msFullscreenElement) {
            carousel.classList.remove('fullscreen');
            fullscreenBtn.innerHTML = '<i class="bi bi-arrows-fullscreen"></i> Fullscreen';
        }
    }
    
    // Keyboard navigation
    document.addEventListener('keydown', function(event) {
        if (event.key === 'ArrowLeft') {
            carouselInstance.prev();
        } else if (event.key === 'ArrowRight') {
            carouselInstance.next();
        } else if (event.key === ' ') {
            event.preventDefault();
            playPauseBtn.click();
        } else if (event.key === 'f' || event.key === 'F') {
            fullscreenBtn.click();
        }
    });
    
    // Touch swipe support for mobile
    let touchStartX = 0;
    let touchEndX = 0;
    
    carousel.addEventListener('touchstart', function(event) {
        touchStartX = event.changedTouches[0].screenX;
    }, { passive: true });
    
    carousel.addEventListener('touchend', function(event) {
        touchEndX = event.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Swipe left - next slide
                carouselInstance.next();
            } else {
                // Swipe right - previous slide
                carouselInstance.prev();
            }
        }
    }
    
    // Auto-update play/pause button when carousel is paused by hover
    carousel.addEventListener('mouseenter', function() {
        if (isPlaying) {
            playPauseBtn.innerHTML = '<i class="bi bi-play-fill"></i> Play';
        }
    });
    
    carousel.addEventListener('mouseleave', function() {
        if (isPlaying) {
            playPauseBtn.innerHTML = '<i class="bi bi-pause-fill"></i> Pause';
        }
    });
    
    // Mouse tracking for background shapes
    const shapes = document.querySelectorAll('.shape');
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let mouseOffsets = {};
    
    // Initialize offsets
    shapes.forEach((shape, index) => {
        mouseOffsets[index] = { x: 0, y: 0 };
    });
    
    // Function to update shape positions based on mouse
    function updateShapesPosition() {
        shapes.forEach((shape, index) => {
            const rect = shape.getBoundingClientRect();
            const shapeX = rect.left + rect.width / 2;
            const shapeY = rect.top + rect.height / 2;
            
            // Calculate distance from cursor to shape center
            const deltaX = mouseX - shapeX;
            const deltaY = mouseY - shapeY;
            const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
            
            // Maximum interaction distance (in pixels)
            const maxDistance = 250;
            
            // Calculate movement strength (shapes move away from cursor)
            let moveStrength = 0;
            if (distance < maxDistance && distance > 0) {
                moveStrength = (1 - distance / maxDistance) * 40; // Max 40px movement
            }
            
            // Calculate angle from shape to cursor
            const angle = Math.atan2(deltaY, deltaX);
            
            // Move shape away from cursor
            const targetX = -Math.cos(angle) * moveStrength;
            const targetY = -Math.sin(angle) * moveStrength;
            
            // Smooth interpolation
            mouseOffsets[index].x += (targetX - mouseOffsets[index].x) * 0.15;
            mouseOffsets[index].y += (targetY - mouseOffsets[index].y) * 0.15;
            
            // Apply transform using CSS custom properties
            shape.style.setProperty('--mouse-x', mouseOffsets[index].x + 'px');
            shape.style.setProperty('--mouse-y', mouseOffsets[index].y + 'px');
        });
        
        requestAnimationFrame(updateShapesPosition);
    }
    
    // Track mouse position
    document.addEventListener('mousemove', function(event) {
        mouseX = event.clientX;
        mouseY = event.clientY;
    });
    
    // Start the animation loop
    updateShapesPosition();
    
    // Reset shapes when mouse leaves the window
    document.addEventListener('mouseleave', function() {
        shapes.forEach((shape, index) => {
            mouseOffsets[index].x = 0;
            mouseOffsets[index].y = 0;
        });
    });
});
