// Validación y envío del formulario
document.getElementById('contactForm').addEventListener('submit', function (event) {
    event.preventDefault(); // Evita el envío por defecto
  
    // Obtener los valores del formulario
    const nombre = document.getElementById('nombre').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensaje = document.getElementById('mensaje').value.trim();
  
    // Validar campos
    if (!nombre || !email || !mensaje) {
      alert('Por favor, completa todos los campos.');
      return;
    }
  
    // Simular envío del formulario
    alert('¡Gracias por contactarnos! Te responderemos pronto.');
  
    // Limpiar el formulario
    this.reset();
  });