const container = document.querySelector('div');
container.addEventListener('click', handleClick, false);

function handleClick(e) {

  // If the clicked element is an image
  if (e.target.matches('img')) {
  
    // Get its parentNode (figure)
    const parent = e.target.parentNode;
    
    // Get the `figcaption`
    const caption = parent.querySelector('figcaption');
    
    // Toggle its `showcaption` class
    caption.classList.toggle('showcaption');
  }
}

