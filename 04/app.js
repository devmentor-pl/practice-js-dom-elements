console.log('DOM');

// struktura do wykorzystania w pętli
const menuItems = [
    {text: 'start', url: '/'},
    {text: 'galeria', url: '/gallery'},
    {text: 'kontakt', url: '/contact'},
];

// Tworzenie elementów bez korzystania struktury forEach
const navElement = document.querySelector('nav');
const newUl = document.createElement('ul');


// 1 opcja
const newEl = `
<p>Pierwsza opcja z tekst z innerHTML</p>
<li><a href="/">start</a></li>
<li><a href="/gallery">galeria</a></li>
<li><a href="/contact">kontakt</a></li>`

navElement.appendChild(newUl);
newUl.innerHTML = newEl;

// 2 opcja
if(navElement) {
    options(newUl, 'Druga opcja bez funkcji');

    const newLi1 = document.createElement('li');
    const newA1 = document.createElement('a');

    newA1.setAttribute('href', '/');
    newA1.textContent = 'start';

    newLi1.appendChild(newA1);
    
    const newLi2 = document.createElement('li');
    const newA2 = document.createElement('a');

    newA2.setAttribute('href', '/gallery');
    newA2.textContent = 'galeria';

    newLi2.appendChild(newA2);
    
    const newLi3 = document.createElement('li');
    const newA3 = document.createElement('a');

    newA3.setAttribute('href', '/contact');
    newA3.textContent = 'kontakt';

    newLi3.appendChild(newA3);

    newUl.appendChild(newLi1);
    newUl.appendChild(newLi2);
    newUl.appendChild(newLi3);
}

// 3 opcja
if(navElement) {
    options(newUl, 'Trzecia opcja z funkcją');

    createElements('li', 'a', 'href', 'start');
    createElements('li', 'a', 'href', 'gallery');
    createElements('li', 'a', 'href', 'contact');
}

// 4 opcja
if(navElement) {
    options(newUl, 'Czwarta opcja z forEach');
    menuItems.forEach((el, i) => {   
        const newLiElement = document.createElement('li');
        const newAElement = document.createElement('a');

        newAElement.setAttribute('href', el.url);
        newAElement.textContent = el.text;
        newLiElement.appendChild(newAElement);
        newUl.appendChild(newLiElement);
    })
}
// console.log(navElement);


function createElements(el1, el2, attr, text) {
    const newLi = document.createElement(el1);
    const newA = document.createElement(el2);

    newA.setAttribute(`${attr}`, `/${text}`);
    newA.textContent = `${text}`;

    newLi.appendChild(newA);
    newUl.appendChild(newLi);
}

function options(ulEl, text) {
    const p = document.createElement('p');
    p.textContent = text;
    ulEl.appendChild(p);
}