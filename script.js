// Tạo các ngôi sao lấp lánh
function createStars() {
    const starsContainer = document.getElementById('stars');
    const starCount = 80; // Giảm số sao cho mobile
    
    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.classList.add('star');
        
        // Kích thước ngẫu nhiên
        const size = Math.random() * 2 + 1;
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        
        // Vị trí ngẫu nhiên
        star.style.left = `${Math.random() * 100}%`;
        star.style.top = `${Math.random() * 100}%`;
        
        // Độ trễ animation ngẫu nhiên
        star.style.animationDelay = `${Math.random() * 5}s`;
        
        starsContainer.appendChild(star);
    }
}

// Điều khiển nhạc nền
function setupMusicControl() {
    const musicControl = document.getElementById('musicControl');
    const backgroundMusic = document.getElementById('backgroundMusic');
    const playIcon = musicControl.querySelector('i');
    
    let isPlaying = false;
    
    // Tối ưu cho touch devices
    musicControl.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        
        if (isPlaying) {
            backgroundMusic.pause();
            playIcon.classList.remove('fa-pause');
            playIcon.classList.add('fa-play');
        } else {
            backgroundMusic.play().catch(function(error) {
                console.log('Lỗi phát nhạc:', error);
            });
            playIcon.classList.remove('fa-play');
            playIcon.classList.add('fa-pause');
        }
        isPlaying = !isPlaying;
    });
    
    // Tự động phát khi có tương tác
    function initAudio() {
        if (!isPlaying) {
            backgroundMusic.play().catch(function(error) {
                console.log('Không thể phát nhạc tự động:', error);
            });
            playIcon.classList.remove('fa-play');
            playIcon.classList.add('fa-pause');
            isPlaying = true;
        }
        // Remove listeners sau khi đã kích hoạt
        document.removeEventListener('click', initAudio);
        document.removeEventListener('touchstart', initAudio);
    }
    
    document.addEventListener('click', initAudio);
    document.addEventListener('touchstart', initAudio);
}

// Xử lý upload ảnh
function setupPhotoUpload() {
    const photoUpload = document.getElementById('photoUpload');
    const photoDisplay = document.getElementById('photoDisplay');
    
    photoUpload.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            // Kiểm tra loại file
            if (!file.type.match('image.*')) {
                alert('Vui lòng chọn file ảnh!');
                return;
            }
            
            // Kiểm tra kích thước file (tối đa 3MB cho mobile)
            if (file.size > 3 * 1024 * 1024) {
                alert('File ảnh quá lớn! Vui lòng chọn ảnh nhỏ hơn 3MB.');
                return;
            }
            
            const reader = new FileReader();
            reader.onload = function(event) {
                // Xóa placeholder
                const placeholder = photoDisplay.querySelector('.placeholder-content');
                if (placeholder) {
                    placeholder.remove();
                }
                
                // Tạo và thêm ảnh mới
                const img = document.createElement('img');
                img.src = event.target.result;
                img.alt = "Ảnh của bạn";
                photoDisplay.appendChild(img);
                photoDisplay.classList.add('has-image');
                
                // Thêm hiệu ứng
                photoDisplay.style.transform = 'scale(1.03)';
                setTimeout(() => {
                    photoDisplay.style.transform = 'scale(1)';
                }, 300);
                
                console.log('✅ Ảnh đã được tải lên thành công!');
            };
            reader.onerror = function() {
                alert('Có lỗi xảy ra khi đọc file!');
            };
            reader.readAsDataURL(file);
        }
    });
}

// Tối ưu hiệu suất cho mobile
function optimizePerformance() {
    // Giảm bớt animation khi scroll
    let ticking = false;
    
    function updateAnimations() {
        const elements = document.querySelectorAll('.lantern, .rabbit, .cute-image');
        elements.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                el.style.animationPlayState = 'running';
            } else {
                el.style.animationPlayState = 'paused';
            }
        });
        ticking = false;
    }
    
    function requestTick() {
        if (!ticking) {
            requestAnimationFrame(updateAnimations);
            ticking = true;
        }
    }
    
    window.addEventListener('scroll', requestTick, { passive: true });
}

// Khởi tạo tất cả chức năng khi trang được tải
document.addEventListener('DOMContentLoaded', function() {
    createStars();
    setupMusicControl();
    setupPhotoUpload();
    optimizePerformance();
    
    console.log('🎉 Trang web Trung Thu đã được khởi tạo thành công!');
    console.log('📱 Đã tối ưu cho điện thoại di động');
    console.log('📸 Chạm vào khung ảnh để upload ảnh của bạn');
    console.log('🎵 Nhạc sẽ tự động phát khi bạn tương tác với trang');
});

// Xử lý resize cho mobile
window.addEventListener('resize', function() {
    // Đảm bảo layout không bị vỡ
    const container = document.querySelector('.container');
    if (container) {
        container.style.minHeight = window.innerHeight + 'px';
    }
});

// Xử lý orientation change
window.addEventListener('orientationchange', function() {
    setTimeout(() => {
        window.scrollTo(0, 0);
    }, 100);
});