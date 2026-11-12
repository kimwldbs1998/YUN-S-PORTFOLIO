/*!
* Start Bootstrap - Agency v7.0.10 (https://startbootstrap.com/theme/agency)
* Copyright 2013-2021 Start Bootstrap
* Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-agency/blob/master/LICENSE)
*/
//
// Scripts
// 

window.addEventListener('DOMContentLoaded', event => {

    // Navbar shrink function
    var navbarShrink = function () {
        const navbarCollapsible = document.body.querySelector('#mainNav');
        if (!navbarCollapsible) {
            return;
        }
        if (window.scrollY === 0) {
            navbarCollapsible.classList.remove('navbar-shrink')
        } else {
            navbarCollapsible.classList.add('navbar-shrink')
        }

    };

    // Shrink the navbar 
    navbarShrink();

    // Shrink the navbar when page is scrolled
    document.addEventListener('scroll', navbarShrink);

    // Activate Bootstrap scrollspy on the main nav element
    const mainNav = document.body.querySelector('#mainNav');
    if (mainNav) {
        new bootstrap.ScrollSpy(document.body, {
            target: '#mainNav',
            offset: 74,
        });
    };

    // Collapse responsive navbar when toggler is visible
    const navbarToggler = document.body.querySelector('.navbar-toggler');
    const responsiveNavItems = [].slice.call(
        document.querySelectorAll('#navbarResponsive .nav-link')
    );
    responsiveNavItems.map(function (responsiveNavItem) {
        responsiveNavItem.addEventListener('click', () => {
            if (window.getComputedStyle(navbarToggler).display !== 'none') {
                navbarToggler.click();
            }
        });
    });

    initCareerTotal();
    initSliders();

});

// 총 경력 계산: #careerList li 의 data-start / data-end(YYYY-MM)를 합산 (data-end 없으면 이번 달까지)
function initCareerTotal() {
    const target = document.getElementById('careerTotal');
    const items = document.querySelectorAll('#careerList li[data-start]');
    if (!target || !items.length) {
        return;
    }
    const toMonthIndex = (ym) => {
        const [y, m] = ym.split('-').map(Number);
        return y * 12 + (m - 1);
    };
    const now = new Date();
    const thisMonth = now.getFullYear() * 12 + now.getMonth();

    let months = 0;
    items.forEach((li) => {
        const start = toMonthIndex(li.dataset.start);
        const end = li.dataset.end ? toMonthIndex(li.dataset.end) : thisMonth;
        months += Math.max(0, end - start + 1);
    });

    const years = Math.floor(months / 12);
    const rest = months % 12;
    target.textContent = `(총 ${years}년${rest ? ` ${rest}개월` : ''})`;
}

// 모달 이미지 슬라이더: 이전/다음 버튼, 인디케이터, 자동 넘김(마우스 올리면 멈춤)
function initSliders() {
    document.querySelectorAll('.slider').forEach((slider) => {
        const slides = Array.from(slider.querySelectorAll('img'));
        if (slides.length === 0) {
            return;
        }
        let current = 0;
        let paused = false;

        const dots = document.createElement('div');
        dots.className = 'sliderDots';
        slides.forEach((_, i) => {
            const dot = document.createElement('button');
            dot.type = 'button';
            dot.setAttribute('aria-label', `${i + 1}번째 화면`);
            dot.addEventListener('click', () => show(i));
            dots.appendChild(dot);
        });

        const show = (index) => {
            current = (index + slides.length) % slides.length;
            slides.forEach((img, i) => img.classList.toggle('active', i === current));
            Array.from(dots.children).forEach((d, i) => d.classList.toggle('active', i === current));
        };

        if (slides.length > 1) {
            const prev = document.createElement('button');
            prev.type = 'button';
            prev.className = 'sliderBtn prev';
            prev.setAttribute('aria-label', '이전 화면');
            prev.innerHTML = '&#8249;';
            prev.addEventListener('click', () => show(current - 1));

            const next = document.createElement('button');
            next.type = 'button';
            next.className = 'sliderBtn next';
            next.setAttribute('aria-label', '다음 화면');
            next.innerHTML = '&#8250;';
            next.addEventListener('click', () => show(current + 1));

            slider.append(prev, next);
            slider.after(dots);

            slider.addEventListener('mouseenter', () => { paused = true; });
            slider.addEventListener('mouseleave', () => { paused = false; });

            setInterval(() => {
                // 모달이 열려 있어 화면에 보일 때만 넘김
                if (!paused && slider.offsetParent !== null) {
                    show(current + 1);
                }
            }, 3500);
        }

        // 모달을 열 때마다 첫 화면부터
        const modal = slider.closest('.modal');
        if (modal) {
            modal.addEventListener('show.bs.modal', () => show(0));
        }

        show(0);
    });
}
