// script.js
onload = () => {
  document.body.classList.remove("container");
  startTypedMessage();
};

function startTypedMessage() {
  // evitar duplicados
  if (document.getElementById('mensaje-dayana')) return;

  // crear contenedor del mensaje
  const cont = document.createElement('div');
  cont.id = 'mensaje-dayana';
  cont.innerHTML = '<h2 id="typed-text"></h2>';
  
  // posicionamos arriba (sin tapar el centro)
  cont.style.position = 'absolute';
  cont.style.top = '20px';   // arriba
  cont.style.left = '50%';
  cont.style.transform = 'translateX(-50%)';
  cont.style.zIndex = '999';
  cont.style.textAlign = 'center';
  document.body.appendChild(cont);

  const h = document.getElementById('typed-text');
  h.style.color = '#fff';
  h.style.fontSize = '2em';  // un poco más pequeño
  h.style.fontFamily = "'Segoe UI', cursive, sans-serif";
  h.style.textShadow = '0 0 10px #ff0080, 0 0 20px #ff0080';
  h.style.whiteSpace = 'nowrap';
  h.style.overflow = 'hidden';
  h.style.borderRight = '2px solid #ff0080';

  const texto = "Con cariño para Dayana ❤️";
  let i = 0;
  const speed = 100; // velocidad en ms por caracter

  // cursor parpadeante
  const blinkInterval = setInterval(() => {
    h.style.borderColor = h.style.borderColor === 'transparent' ? '#ff0080' : 'transparent';
  }, 700);

  // animación de escribir
  (function escribir(){
    if (i < texto.length) {
      h.innerHTML += texto.charAt(i);
      i++;
      setTimeout(escribir, speed);
    } else {
      clearInterval(blinkInterval);
      h.style.borderRight = 'none';
    }
  })();
}
