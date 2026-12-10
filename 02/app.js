const linkElements = document.querySelectorAll('a');
if(linkElements.length) {
  linkElements.forEach(el => {
    if(el.hasAttribute('data-url')) {
      const attrEl = el.getAttribute('data-url');
      el.setAttribute('href', attrEl);
      el.setAttribute('target', '_blank');
      el.removeAttribute('data-url');
      console.log(el);
    }
  })
}
console.log('DOM');