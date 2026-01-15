// Открытие/закрытие блока со списком красок
document.addEventListener('DOMContentLoaded', function() {
    const paintsCard = document.querySelector('[data-material="paints"]');
    const paintsListBlock = document.getElementById('paintsListBlock');
    
    if (paintsCard && paintsListBlock) {
        paintsCard.addEventListener('click', function(e) {
            e.stopPropagation();
            // Переключаем видимость блока
            if (paintsListBlock.style.display === 'none' || paintsListBlock.style.display === '') {
                paintsListBlock.style.display = 'block';
            } else {
                paintsListBlock.style.display = 'none';
            }
        });
        
        // Закрытие блока при клике вне его
        document.addEventListener('click', function(e) {
            if (!paintsCard.contains(e.target) && !paintsListBlock.contains(e.target)) {
                paintsListBlock.style.display = 'none';
            }
        });
    }
});

// Бургер-меню (мобильная версия)
document.addEventListener('DOMContentLoaded', function() {
    const burger = document.querySelector('.burger_btn');
    const menu = document.querySelector('.header_nav');

    if (!burger || !menu) return;

    function closeMenu() {
        burger.classList.remove('is-open');
        menu.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
    }

    burger.addEventListener('click', function(e) {
        e.stopPropagation();
        const willOpen = !menu.classList.contains('is-open');
        burger.classList.toggle('is-open', willOpen);
        menu.classList.toggle('is-open', willOpen);
        burger.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    });

    // закрыть по клику на ссылку
    menu.querySelectorAll('a').forEach(function(a) {
        a.addEventListener('click', closeMenu);
    });

    // закрыть по клику вне меню
    document.addEventListener('click', function(e) {
        if (!menu.contains(e.target) && !burger.contains(e.target)) closeMenu();
    });

    // закрыть при ресайзе на десктоп
    window.addEventListener('resize', function() {
        if (window.innerWidth > 575) closeMenu();
    });
});

// Аккордион FAQ: стрелка справа + анимация раскрытия/сворачивания
document.addEventListener('DOMContentLoaded', function() {
    const items = document.querySelectorAll('.accordion_item');

    items.forEach(function(item) {
        const question = item.querySelector('.acc_vopros');
        const answer = item.querySelector('.acc_otvet');
        if (!question || !answer) return;

        // на старте всё закрыто
        item.classList.remove('open');
        answer.style.maxHeight = '0px';

        question.addEventListener('click', function() {
            const isOpen = item.classList.contains('open');

            if (isOpen) {
                // закрыть
                answer.style.maxHeight = answer.scrollHeight + 'px';
                // форсим reflow чтобы сработала анимация
                void answer.offsetHeight;
                answer.style.maxHeight = '0px';
                item.classList.remove('open');
            } else {
                // открыть
                item.classList.add('open');
                answer.style.maxHeight = answer.scrollHeight + 'px';
            }
        });

        // корректировка высоты при ресайзе, если пункт открыт
        window.addEventListener('resize', function() {
            if (item.classList.contains('open')) {
                answer.style.maxHeight = answer.scrollHeight + 'px';
            }
        });
    });
});

// jQuery: переключение цен в блоке тарифов по курсу 70 руб = 1$
$(function() {
    var rate = 70; // 70 рублей за 1$

    // Сохраняем исходные рублёвые цены в data-атрибутах
    $('.tarifs_block .card_tarif').each(function() {
        var $card = $(this);
        var $prev = $card.find('.prev_price');
        var $next = $card.find('.new_price');

        [$prev, $next].forEach(function($el) {
            if ($el.length && !$el.data('rub')) {
                var text = $el.text().replace(/\s+/g, '');
                var match = text.match(/([\d]+)/);
                if (match) {
                    var rub = parseInt(match[1], 10);
                    $el.data('rub', rub);
                }
            }
        });
    });

    // Клик по кнопке долларов
    $('.tarifs_block .valuts_block .valute').on('click', function() {
        var $btn = $(this);
        var currency = $btn.text().trim();
        var $card = $btn.closest('.card_tarif');
        var $prev = $card.find('.prev_price');
        var $next = $card.find('.new_price');

        if (currency === '$') {
            [$prev, $next].forEach(function($el) {
                if ($el.length) {
                    var rub = $el.data('rub');
                    if (!rub) return;
                    var usd = (rub / rate).toFixed(0);
                    $el.text(usd + ' $');
                }
            });
        } else {
            [$prev, $next].forEach(function($el) {
                if ($el.length) {
                    var rub = $el.data('rub');
                    if (!rub) return;
                    // Форматируем с пробелом как в макете
                    var rubText = rub.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
                    $el.text(rubText + ' ₽');
                }
            });
        }
    });
});

// Показ иконки поддержки только при попадании на футер
document.addEventListener('DOMContentLoaded', function() {
    const helpIcon = document.querySelector('.help_icon');
    const footer = document.querySelector('footer');
    
    if (helpIcon && footer) {
        function checkFooterVisibility() {
            const footerRect = footer.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            
            // Проверяем, виден ли футер на экране
            if (footerRect.top < windowHeight && footerRect.bottom > 0) {
                helpIcon.classList.add('visible');
            } else {
                helpIcon.classList.remove('visible');
            }
        }
        
        // Проверяем при загрузке страницы
        checkFooterVisibility();
        
        // Проверяем при прокрутке
        window.addEventListener('scroll', checkFooterVisibility);
        
        // Проверяем при изменении размера окна
        window.addEventListener('resize', checkFooterVisibility);
    }
});
