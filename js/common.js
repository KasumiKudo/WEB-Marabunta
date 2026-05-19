document.addEventListener('DOMContentLoaded', function() { // Ждёт, пока весь HTML-документ загрузится и построится DOM-дерево
  
    const animatedElements = document.querySelectorAll('.card, .gallery-item, .feature-item, .trainer-card'); 
    
    const observer = new IntersectionObserver((entries) => {//создает новый обьект, который следит за появлением в зону видимости новых обьектов
         // Перебираем все элементы, у которых изменилась видимость
        entries.forEach(entry => {
              // Если элемент стал видимым
            if (entry.isIntersecting) {
                 
                entry.target.style.opacity = '1';
                   
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 }); // Срабатывает, когда 10% элемента видно на экране
      
    animatedElements.forEach(el => {
        el.style.opacity = '0'; // прозрачный
        el.style.transform = 'translateY(20px)';  // Начальное состояние: смещён вниз на 20px
        el.style.transition = 'opacity 0.5s ease, transform 0.4s ease'; // Плавные переходы для анимации
        observer.observe(el);// Начинаем следить за этим элементом
    });
});