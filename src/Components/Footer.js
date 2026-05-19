export function Footer() {
    const footer = document.createElement('footer');
    footer.className = 'bg-black text-white mt-auto';

    footer.innerHTML = `
      <div class="container-fluid px-4 px-md-5">
        <div class="d-flex flex-column flex-md-row justify-content-between align-items-center py-4 py-md-5 gap-3">
          <p class="small mb-0 text-white-50">&copy; 2025 Droguería Salud Total. Todos los derechos reservados.</p>
          <p class="small mb-0 text-white-50">Servicio de orientación médica - No sustituye consulta profesional</p>
        </div>
      </div>
    `;

    return footer;
}