/* Datos institucionales compartidos por la pantalla y la planilla imprimible. */
window.CENSO_PRINT_CONFIG = Object.freeze({
  schoolHeading: "Escuela N.º 305 · Gral. José de San Martín · Gálvez"
});

document.addEventListener("DOMContentLoaded", () => {
  const heading = document.getElementById("institutionName");
  if (heading) heading.textContent = window.CENSO_PRINT_CONFIG.schoolHeading;
});
