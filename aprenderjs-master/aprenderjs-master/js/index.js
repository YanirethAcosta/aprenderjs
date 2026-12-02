  // Bloquear clic derecho
  document.addEventListener('contextmenu', function(event) {
    event.preventDefault(); // Prevenir el menú contextual
    alert("¡Clic derecho deshabilitado! No puedes copiar desde aquí.");
});

// Bloquear la acción de copiar
document.addEventListener('copy', function(event) {
    alert("¡Copiar está deshabilitado en esta página!");
    event.preventDefault(); // Prevenir la acción de copiar
});