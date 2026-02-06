document.addEventListener('DOMContentLoaded', function() {
    // 例如，当点击导航链接时滚动到相应部分
    const navLinks = document.querySelectorAll('nav a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            window.scrollTo({
                top: targetSection.offsetTop - 70, // 减去header的高度
                behavior: 'smooth'
            });
        });
    });
});
