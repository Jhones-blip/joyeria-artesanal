const grid = document.getElementById('product-grid');
const whatsappNumber = '573106733072';

// cargar productos
fetch('products.json')
  .then(res => res.json())
  .then(products => {
    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'card';

        const mensaje = 
        'Hola!\n\n' +
        'Me interesa el producto:\n' +
        '- ' + product.nombre + '\n' +
        '- Precio: ' + product.precio + '\n\n' +
        '¿Me podrías dar más información?';


        card.innerHTML = `
            <img src="${product.imagen}" 
                alt="${product.nombre}" 
                class="producto-img">

            <h3>${product.nombre}</h3>
            <p class="precio">${product.precio}</p>

            <a 
            href="https://wa.me/${whatsappNumber}?text=${encodeURIComponent(mensaje)}" 
            target="_blank"
            class="btn-whatsapp"
            >
            Pedir por WhatsApp
            </a>
        `;
        grid.appendChild(card);
    });

    activarLightbox();
  });

// lightbox
function activarLightbox() {
  const images = document.querySelectorAll('.producto-img');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');

  images.forEach(img => {
    img.addEventListener('click', () => {
      lightboxImg.src = img.src;
      lightbox.style.display = 'flex';
    });
  });

  lightbox.addEventListener('click', () => {
    lightbox.style.display = 'none';
    lightboxImg.src = '';
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      lightbox.style.display = 'none';
      lightboxImg.src = '';
    }
  });
}
