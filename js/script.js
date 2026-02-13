const headerMenuBurger = document.querySelector('.menu__burger');
const burgerMenu = document.querySelector('.burger__menu');
const menuList = document.querySelector('.menu__list');
const colorCard = document.querySelector('.colour__card');
const compositionInfo = document.querySelector('.composition__info');
const footerInfo = document.querySelector('.footer__info');
const burgerList = document.querySelector('.burger__list');
const burgerOverlay = document.getElementById('burgerOverlay');

elementsToToggle = [burgerMenu, menuList];

headerMenuBurger.addEventListener('click', function(){
	headerMenuBurger.classList.toggle('activeMenu');
	elementsToToggle.forEach(element => element.classList.toggle('activeMenu'));
})

// Вывод меню
const menuItemsList = [
	{
		name: 'Info',
		href: 'javascript:void(0);',
		id: 1,
	},
	{
		name: 'Product',
		href: 'javascript:void(0);',
		id: 2,
	},
	{
		name: 'Contacts',
		href: 'javascript:void(0);',
		id: 3,
	},
	{
		name: 'BUY',
		href: 'javascript:void(0);',
		id: 4,
		attribute: 'button',
	},
];

function createList({ name, href, attribute }) {
    const menuItem = document.createElement('li');
	menuItem.classList.add(window.innerWidth <= 967 ? 'burger__item' : 'menu__item');

    const menuLink = document.createElement('a');
	menuLink.classList.add(window.innerWidth <= 967 ? 'burger__link' : 'menu__link');
    menuLink.textContent = name;
    menuLink.href = href;

	if (attribute === 'button') {
		menuLink.classList.replace('menu__link', 'menu__btn');
		menuLink.classList.replace('burger__link', 'burger__btn');
	}

    menuItem.appendChild(menuLink);
    return menuItem;
}

function renderList(menuItems, targetList) {
    targetList.innerHTML = '';
    menuItems.forEach(item => {
        const menuElement = createList(item);
        targetList.appendChild(menuElement);
    });
}

headerMenuBurger.addEventListener('click', () => {
    burgerMenu.classList.toggle('active');
	burgerOverlay.classList.toggle('active');
});

burgerOverlay.addEventListener('click', () => {
    burgerMenu.classList.remove('activeMenu');
    burgerOverlay.classList.remove('active');
});

function initializeMenus() {
    if (window.innerWidth <= 967) {

        renderList(menuItemsList, burgerList);
        menuList.innerHTML = '';
    } else {
        renderList(menuItemsList, menuList);
        burgerList.innerHTML = '';
        burgerMenu.classList.remove('active');
		burgerOverlay.classList.remove('active');
    }
}

window.addEventListener('resize', initializeMenus);

let lastScrollTop = 0;
let timeout;
const headerTop = document.querySelector('.header__top');

window.addEventListener('scroll', function() {
    
    const scrollTop = window.scrollY;

	if (window.innerWidth <= 967) {
        return;
    }

    if (scrollTop > 20) {
        clearTimeout(timeout);
        headerTop.classList.remove('hiddenMenu');
		headerTop.style.backgroundColor = '#fafafa3d';

        if (scrollTop > lastScrollTop) {
            // Скроллим вниз
            timeout = setTimeout(() => {
				headerTop.style.animation = 'slideOut 0.5s forwards';
                setTimeout(() => headerTop.classList.add('hiddenMenu'), 500);
            }, 1500);
        } else {
			headerTop.style.animation = 'slideIn 0.5s forwards';
            headerTop.classList.remove('hiddenMenu');
        }
    } else {
		headerTop.style.animation = 'slideIn 0.5s forwards';
        headerTop.classList.remove('hiddenMenu');
		headerTop.style.backgroundColor = 'transparent';
    }

    lastScrollTop = scrollTop;
});

headerTop.addEventListener('mouseenter', function() {

	if (window.innerWidth <= 967) {
        return;
    }

    clearTimeout(timeout);
    headerTop.classList.remove('hiddenMenu');
	headerTop.style.animation = 'slideIn 0.5s forwards';
});

let isMenuOpen = false;

function toggleMenuBackground() {
	if (window.innerWidth <= 967) {
		const scrollTop = window.scrollY;

		if (scrollTop > 20 && !isMenuOpen) {
			headerTop.style.backgroundColor = '#fafafa3d';
		} else {
			headerTop.style.backgroundColor = 'transparent';
		}
	}
}

headerMenuBurger.addEventListener('click', () => {
	isMenuOpen = !isMenuOpen;
	if (isMenuOpen) {
		document.body.style.overflow = 'hidden';
        headerTop.style.backgroundColor = 'transparent';
    } else {
		document.body.style.overflow = '';
	}
});

window.addEventListener('scroll', toggleMenuBackground);

toggleMenuBackground();

initializeMenus();

// Вывод описывающего текста
const descriptionsList = [
	{
		text: 'The headband is made of breathable mesh, distributing the weight to reduce pressure on the head.',
	},
	{
		text: 'The stainless steel structure is wrapped in a soft-touch material to provide a remarkable harmony between resistance, flexibility and comfort.',
	},
	{
		text: 'The telescoping arms expand and stay in any position you want, allowing you to maintain fit and isolation.',
	},
];

const slideTextElement = document.getElementById('slideText');
const sliderElement = document.querySelector('.composition__slider');
const compositionText = document.querySelector('.composition__text');

let currentIndex = 0;

function createDescriptions({ text }) {
    const textDescription = document.createElement('p');
    textDescription.classList.add('info__description');
    textDescription.textContent = text;
    return textDescription;
}

function renderDescriptions(menuItems) {
    compositionText.innerHTML = '';
    menuItems.forEach(item => {
        const menuElement = createDescriptions(item);
        compositionText.appendChild(menuElement);
    });
}

function updateSliderText() {
    slideTextElement.textContent = descriptionsList[currentIndex].text;
}

function checkScreenWidth() {
    if (window.innerWidth <= 720) {
        sliderElement.style.display = 'flex';
        compositionText.style.display = 'none';
        renderSlider();
    } else {
        sliderElement.style.display = 'none';
        compositionText.style.display = 'flex';
        renderDescriptions(descriptionsList);
    }
}

function renderSlider() {
    updateSliderText();
}

document.querySelector('.button__left').addEventListener('click', () => {
    currentIndex = (currentIndex > 0) ? currentIndex - 1 : descriptionsList.length - 1;
    updateSliderText();
});

document.querySelector('.button__right').addEventListener('click', () => {
    currentIndex = (currentIndex < descriptionsList.length - 1) ? currentIndex + 1 : 0;
    updateSliderText();
});

checkScreenWidth();

window.addEventListener('resize', checkScreenWidth);

// 

// Вывод информации в футер
const infoList = [
	{
		text: 'Copyright © 2023 Apple Inc.',
		href: 'javascript:void(0);',
	},
	{
		text: 'All rights reserved.',
		href: 'javascript:void(0);',
	},
	{
		text: 'Legal Notices',
		href: 'javascript:void(0);',
	},
	{
		text: 'Site Map',
		href: 'javascript:void(0);',
	},
	{
		text: 'Privacy Policy',
		href: 'javascript:void(0);',
	},
];

function createInfo({text, href}) {

	const menuInfo = document.createElement('a');
	menuInfo.classList.add('menu__info');
	menuInfo.textContent = text;
	menuInfo.href = href;

	return menuInfo;
}

function renderInfo(footerItems) {
	footerInfo.innerHTML = '';
	footerItems.forEach(item => {
		const footerElement = createInfo(item);
		footerInfo.appendChild(footerElement);
	});
}

renderInfo(infoList);
//

//Смена цвета текста, иконок при темных и светлых тонах фона

// function getBackgroundColor() {
// 	const scrollPosition = window.scrollY;
// 	// Генерируем цвет фона в зависимости от позиции скролла
// 	return <code>rgb(${52 + scrollPosition / 10}, ${152 - scrollPosition / 10}, ${219 - scrollPosition / 10})</code>;
// }

// function updateLogoColor() {
// 	const scrollArea = document.getElementById('scrollArea');
// 	const backgroundColor = getBackgroundColor();
// 	scrollArea.style.backgroundColor = backgroundColor;

// 	// Извлекаем RGB значения из строки цвета
// 	const rgb = backgroundColor.match(/\d+/g).map(Number);
// 	// Вычисляем яркость (luminance)
// 	const luminance = (0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2]) / 255;

// 	// Устанавливаем фильтр на логотип в зависимости от яркости
// 	document.getElementById('logo').style.filter = luminance > 0.5 ? 'invert(0)' : 'invert(1)';
// }

// window.addEventListener('scroll', updateLogoColor);
// // Вызываем функцию при загрузке страницы, чтобы установить начальный цвет
// updateLogoColor();

// 