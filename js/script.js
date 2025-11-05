function createVideoScroller() {
    let currentIndex = 0;
    let isScrolling = false;
    let scrollCount = 0;
    const maxScrolls = 1;
    const videos = ['video/1.MP4', 'video/2.MP4'];
    const videoElement = document.querySelector('.video-player');
    
    // Переменные для обработки касаний
    let startY = 0;
    let isTouchActive = false;
    
    function changeVideo(index) {
        videoElement.style.opacity = '0';
        setTimeout(function() {
            videoElement.src = videos[index];
            videoElement.play();
            videoElement.style.opacity = '1';
        }, 300);
    }
    
    function handleScroll(event) {
        if (isScrolling) return;
        
        if (scrollCount >= maxScrolls) {
            return;
        }
        
        if (event.deltaY > 0) {
            isScrolling = true;
            scrollCount++;
            
            currentIndex = Math.min(currentIndex + 1, videos.length - 1);
            changeVideo(currentIndex);
            
            setTimeout(function() {
                isScrolling = false;
            }, 500);
            
            event.preventDefault();
        }
    }
    
    // Функции для обработки touch-событий
    function handleTouchStart(event) {
        if (scrollCount >= maxScrolls) return;
        
        startY = event.touches[0].clientY;
        isTouchActive = true;
    }
    
    function handleTouchMove(event) {
        if (!isTouchActive || isScrolling || scrollCount >= maxScrolls) return;
        
        const currentY = event.touches[0].clientY;
        const deltaY = startY - currentY; // Положительное значение = скролл вниз
        
        // Проверяем, что свайп достаточно большой (чтобы избежать случайных срабатываний)
        if (deltaY > 20) {
            isScrolling = true;
            scrollCount++;
            
            currentIndex = Math.min(currentIndex + 1, videos.length - 1);
            changeVideo(currentIndex);
            
            // Сбрасываем touch для предотвращения множественных срабатываний
            isTouchActive = false;
            
            setTimeout(function() {
                isScrolling = false;
            }, 500);
            
            event.preventDefault();
        }
    }
    
    function handleTouchEnd() {
        isTouchActive = false;
    }
    
    // Запуск
    changeVideo(0);
    
    // Добавляем обработчики для десктопа и мобильных
    window.addEventListener('wheel', handleScroll, { passive: false });
    window.addEventListener('touchstart', handleTouchStart, { passive: false });
    window.addEventListener('touchmove', handleTouchMove, { passive: false });
    window.addEventListener('touchend', handleTouchEnd, { passive: false });
}

// Запускаем
document.addEventListener('DOMContentLoaded', createVideoScroller);