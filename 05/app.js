console.log('DOM');

const curr = document.querySelector('.js-curr');
if(curr) {
  //1.
  const articleParent = curr.parentElement;
  const parent = articleParent.parentElement;
  const removeBtn = document.createElement('button');
  removeBtn.textContent = 'Usuń z koszyka';
  articleParent.appendChild(removeBtn);

 
  //2.
  const articleChildren = articleParent.children;
  for(let i=0; i<articleChildren.length; i++) {
    if(articleChildren[i] !== curr) {
      articleChildren[i].classList.add('siblings');
    }
  }

  //3.
  const titleParent = articleParent.nextElementSibling;
  if(titleParent) {
    titleParent.setAttribute('title', 'nextElementSibling');
  }

  //4.
  const lastArticle = parent ? parent.lastElementChild : null;
  if(lastArticle) {
    const pEl = document.createElement('p');
    pEl.textContent = 'Jakiś tam paragraph';
    lastArticle.appendChild(pEl);
  }

  //5.
  if(parent) {

    const newArt = document.createElement('article');
    newArt.classList.add('articles__item', 'article');

    const newHeader = document.createElement('h1');
    newHeader.classList.add('article__title');
    newHeader.textContent = "JS - Nowy Utworzony Elementy DOM";
    
    const newParagraph = document.createElement('p');
    newParagraph.classList.add('article__description');
    newParagraph.textContent = "Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequatur quo quibusdam, nemo neque consequuntur pariatur totam? Facere quaerat molestias hic";
    
    const newButton = document.createElement('button');
    newButton.classList.add('article__btn');
    newButton.textContent = "Kupuję!";
    
    newArt.appendChild(newHeader);
    newArt.appendChild(newParagraph);
    newArt.appendChild(newButton);
    
    const firstEl = parent.firstElementChild;
    parent.insertBefore(newArt, firstEl);
  }
}