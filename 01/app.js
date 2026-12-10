const liComment = document.querySelector('.comments__item.comments__item--newest');
if(liComment !== null) {
  const infoElements = liComment.querySelectorAll('[data-info]');
  console.log(infoElements);
  console.log('Elementów zostało znalezionych to: ' + infoElements.length);
}



console.log('DOM');