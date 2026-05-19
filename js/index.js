document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.card');
    cards.forEach((card, index) => {//forEach - выполняетф-ию для каждого элемента 
        card.style.transitionDelay = `${index * 0.1}s`;//transition-delay 1 картоска без задержки, второй 0.1 и тд
    });
});