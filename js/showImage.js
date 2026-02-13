// // Вывод изображений наушников в полный экран

// const cards = [
//     green = {
//         id: 1,
//         big_src: '../images/blue/hero-skyblue.png',		                
//         card_src: '../images/green/airpods-card-green.png',		                    
//         side_src: '../images/green/airpods-composition-green.jpg',                     
//         case_src: '../images/green/airpods-battery-green.jpg',           
//         color: 'green',
//         alt: 'airpods-green',
//     },
//     green = {
//         id: 1,
//         big_src: '../images/blue/hero-skyblue.png',		                
//         card_src: '../images/green/airpods-card-green.png',		                    
//         side_src: '../images/green/airpods-composition-green.jpg',
//         case_src: '../images/green/airpods-battery-green.jpg',
//         color: 'green',
//         alt: 'airpods-green',
//     },
//     green = {
//         id: 1,
//         big_src: '../images/blue/hero-skyblue.png',		                
//         card_src: '../images/green/airpods-card-green.png',		                    
//         side_src: '../images/green/airpods-composition-green.jpg',                     
//         case_src: '../images/green/airpods-battery-green.jpg',           
//         color: 'green',
//         alt: 'airpods-green',
//     },
//     green = {
//         id: 1,
//         big_src: '../images/blue/hero-skyblue.png',		                
//         card_src: '../images/green/airpods-card-green.png',		                    
//         side_src: '../images/green/airpods-composition-green.jpg',                     
//         case_src: '../images/green/airpods-battery-green.jpg',           
//         color: 'green',
//         alt: 'airpods-green',
//     },
//     green = {
//         id: 1,
//         big_src: '../images/blue/hero-skyblue.png',		                
//         card_src: '../images/green/airpods-card-green.png',		                    
//         side_src: '../images/green/airpods-composition-green.jpg',                     
//         case_src: '../images/green/airpods-battery-green.jpg',           
//         color: 'green',
//         alt: 'airpods-green',
//     },
// ]

const bigImagesList = [
	{
		src: '../images/blue/hero-skyblue.png',
		alt: 'airpods-skyblue',
		color: 'blue',
	},
	{
		src: '../images/green/hero-green.png',
		alt: 'airpods-green',
		color: 'green',
	},
	{
		src: '../images/white/hero-white.png',
		alt: 'airpods-white',
		color: 'white',
	},
	{
		src: '../images/red/hero-red.png',
		alt: 'airpods-red',
		color: 'red',
	},
	{
		src: '../images/black/hero-black.png',
		alt: 'airpods-black',
		color: 'black',
	},
]

// Вывод карточек наушников

const cardsList = [
	{
		src: '../images/green/airpods-card-green.png',
		alt: 'green-airpods',
		color: 'green',
        backgroundColor: 'linear-gradient(180deg, #DDEAD9 0%, rgba(235, 235, 235, 0.00) 100%)',
	},
	{
		src: '../images/white/airpods-card-white.png',
		alt: 'white-airpods',
		color: 'white',
        backgroundColor: 'linear-gradient(180deg, #FAFAFA 0%, rgba(235, 235, 235, 0.00) 100%)',
	},
	{
		src: '../images/red/airpods-card-pink.png',
		alt: 'pink-airpods',
		color: 'red',
        backgroundColor: 'linear-gradient(180deg, #F3D6D1 0%, rgba(235, 235, 235, 0.00) 100%)',
	},
	{
		src: '../images/black/airpods-card-spacegray.png',
		alt: 'spacegray-airpods',
		color: 'black',
        backgroundColor: 'linear-gradient(180deg, #B6B6B6 0%, rgba(235, 235, 235, 0.00) 100%)',
	},
	{
		src: '../images/blue/airpods-card-skyblue.png',
		alt: 'skyblue-airpods',
		color: 'blue',
        backgroundColor: 'linear-gradient(180deg, #CADBEB 0%, rgba(235, 235, 235, 0.00) 100%)',
	},
];

//

// Вывод наушников вид сбоку
const sideList = [
    {
        src: '../images/green/airpods-composition-green.jpg',
        alt: 'airpods-green',
        color: 'green',
    },
    {
        src: '../images/white/airpods-composition-white.jpg',
        alt: 'airpods-white',
        color: 'white',
    },
    {
        src: '../images/red/airpods-composition-red.jpg',
        alt: 'airpods-red',
        color: 'red',
    },
    {
        src: '../images/black/airpods-composition-black.jpg',
        alt: 'airpods-black',
        color: 'black',
    },
    {
        src: '../images/blue/airpods-composition-skyblue.jpg',
        alt: 'airpods-skyblue',
        color: 'blue',
    },
]
// 

// Вывод наушников в чехле
const caseList = [
    {
        src: '../images/green/airpods-battery-green.jpg',
        alt: 'airpods-green',
        color: 'green',
    },
    {
        src: '../images/white/airpods-battery-white.jpg',
        alt: 'airpods-white',
        color: 'white',
    },
    {
        src: '../images/red/airpods-battery-red.jpg',
        alt: 'airpods-red',
        color: 'red',
    },
    {
        src: '../images/black/airpods-battery-black.jpg',
        alt: 'airpods-black',
        color: 'black',
    },
    {
        src: '../images/blue/airpods-battery-skyblue.jpg',
        alt: 'airpods-skyblue',
        color: 'blue',
    },
]
// 

function displayProducts(excludeColor = null) {
    const productContainer = document.querySelector('.colour__card');
    const header = document.querySelector('.header');
    productContainer.innerHTML = '';

    cardsList.forEach(product => {

        if (excludeColor && product.color === excludeColor) {
            header.style.background = product.backgroundColor;
            return true;
        }

        const productDiv = document.createElement('div');
        productDiv.classList.add('card__wrapper');

        const productImage = document.createElement('img');
        productImage.classList.add('card__image');
        productImage.src = product.src;
        productImage.alt = product.alt;
        // header.style.background = product.backgroundColor;
        productImage.onclick = () => handleProductClick(product.color);

        productDiv.appendChild(productImage);
        productContainer.appendChild(productDiv);
    });
}

    function createImageElement(src, alt) {
        const img = document.createElement('img');
        img.src = src;
        img.textContent = alt;
        img.classList.add('variation__image');
        return img;
}

    function clearVariationContainers() {
    ['.header__bigImage', '.composition__block-image', '.battery__block-image'].forEach(containerId => {
        document.querySelector(containerId).innerHTML = '';
    });
}

function updateVariationImages(selectedColor) {
    clearVariationContainers();    

    const variationsArrays = [bigImagesList, sideList, caseList];
    const variationContainers = ['.header__bigImage', '.composition__block-image', '.battery__block-image'];

    variationsArrays.forEach((variationArray, index) => {
        const variation = variationArray.find(v => v.color === selectedColor);
        if (variation) {
            const variationImage = createImageElement(variation.src, variation.alt);

            if (index === 1) {
                variationImage.classList.add('composition__image');
            }

            document.querySelector(variationContainers[index]).appendChild(variationImage);
        }
    });

    displayProducts(selectedColor);
}

function handleProductClick(color) {
    updateVariationImages(color);
}

function displayDefaultVariations() {
    const defaultColor = 'blue';
    updateVariationImages(defaultColor);
}

displayProducts();
displayDefaultVariations();