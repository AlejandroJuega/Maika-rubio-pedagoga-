function reservarClase(horario) {
  document.getElementById("clase-seleccionada").value = horario;
  document.getElementById("formulario-reserva").style.display = "flex";
}

function cerrarFormulario() {
  document.getElementById("formulario-reserva").style.display = "none";
}

function copiarTelefono() {
  const telefono = document.getElementById("telefono").innerText;
  navigator.clipboard.writeText(telefono).then(() => {
    alert("Número copiado: " + telefono);
  });
}

function toggleMenu() {
  const menu = document.getElementById("menu");
  if (menu.style.display === "flex" || menu.style.display === "block") {
    menu.style.display = "none";
  } else {
    // show as column on small screens
    if (window.innerWidth <= 768) {
      menu.style.display = "flex";
      menu.style.flexDirection = "column";
    } else {
      menu.style.display = "flex";
    }
  }
}

// Close the mobile menu when clicking a link (better UX)
document.addEventListener('click', function(e) {
  const menu = document.getElementById('menu');
  if (!e.target.closest('.hamburger') && e.target.closest('#menu a')) {
    if (window.innerWidth <= 768) {
      menu.style.display = 'none';
    }
  }
});
