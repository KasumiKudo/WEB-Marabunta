document.addEventListener('DOMContentLoaded', function() { 
    const form = document.getElementById('callback-form');
    const statusDiv = document.getElementById('form-status');
    
    
        form.addEventListener('submit', function(event) {
            event.preventDefault();//чтобы форма не отправлялась на сервер и сразу выводить сообщение

            
            const name = document.getElementById('name').value.trim();//trim - удаляем пробелы
            const phone = document.getElementById('phone').value.trim();
            
        
            if (name === '' || phone === '') {
                statusDiv.innerHTML = '<span style="color: #f5b042;">Пожалуйста, заполните имя и телефон!</span>';
                return;
            }
            
           //через 1с выводит сообщение
            setTimeout(() => {
                statusDiv.innerHTML = '<span style="color: #6fcf97;">Спасибо! Мы свяжемся с вами в ближайшее время.</span>';
                form.reset();
                setTimeout(() => statusDiv.innerHTML = '', 4000);
            }, 1000);
        });
    
});