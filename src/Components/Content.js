export function Content() {
    const section = document.createElement('section');
    section.className = 'container-fluid px-4 px-md-5 py-5 py-md-6';

    section.innerHTML = `
      <!-- Hero -->
      <div class="text-center mb-5 mb-md-6 pb-md-4 border-bottom">
        <div class="mb-4">
          <span class="badge bg-transparent border px-4 py-2 rounded-0 text-uppercase letter-spacing-sm small text-dark">Asistente Médico Especializado</span>
        </div>
        <h1 class="display-4 display-md-2 fw-bold mb-4 mb-md-5 lh-sm">Orientación médica confiable en segundos</h1>
        <p class="text-muted mx-auto mb-5" style="max-width: 650px; font-size: 1.125rem;">
          Nuestro chatbot está diseñado para brindarte respuestas claras sobre medicamentos, síntomas y bienestar.
        </p>
      </div>

      <!-- Servicios Principales -->
      <div class="mb-5 mb-md-6">
        <h2 class="h4 text-uppercase letter-spacing-sm mb-4 mb-md-4 text-center">Nuestros Servicios</h2>
        <div class="row g-4 g-lg-5 justify-content-center">
          <div class="col-lg-4">
            <div class="p-4 p-md-5 border text-center h-100">
              <h3 class="h6 text-uppercase letter-spacing-sm mb-3">Medicamentos</h3>
              <p class="text-muted mb-0 small">Información sobre dosis, contraindicaciones y efectos secundarios de medicamentos comunes.</p>
            </div>
          </div>
          <div class="col-lg-4">
            <div class="p-4 p-md-5 border text-center h-100">
              <h3 class="h6 text-uppercase letter-spacing-sm mb-3">Síntomas</h3>
              <p class="text-muted mb-0 small">Orientación sobre síntomas comunes y recomendaciones iniciales de manejo.</p>
            </div>
          </div>
          <div class="col-lg-4">
            <div class="p-4 p-md-5 border text-center h-100">
              <h3 class="h6 text-uppercase letter-spacing-sm mb-3">Bienestar</h3>
              <p class="text-muted mb-0 small">Consejos prácticos para una vida más saludable y equilibrada.</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Chatbot -->
      <div class="mb-5 mb-md-6 border-top border-bottom py-5 py-md-6">
        <h2 class="h3 text-uppercase letter-spacing-sm mb-4 mb-md-4 text-center">Pregunta a nuestro Asistente</h2>
        <p class="text-muted text-center mx-auto mb-4 mb-md-5" style="max-width: 500px;">
          Obtén respuestas inmediatas sobre tus dudas de salud. Nuestro chatbot está disponible 24/7.
        </p>
        <div class="border p-4 p-md-5 mx-auto" style="max-width: 700px;">
          <div class="d-flex flex-column flex-md-row gap-3 gap-md-4 mb-4">
            <input type="text" id="chatInput" class="form-control form-control-lg border-dark rounded-0 px-4 py-3" placeholder="Escribe tu pregunta sobre salud..." />
            <button id="sendBtn" class="btn btn-dark btn-lg rounded-0 px-5 py-3 text-uppercase letter-spacing-sm">Enviar</button>
          </div>
          <div id="chatOutput" class="border p-4 p-md-5 bg-white" style="min-height: 120px; max-height: 200px; overflow-y: auto;">
            <p class="text-muted mb-0">Escribe tu pregunta y recibe orientación médica inmediata...</p>
          </div>
        </div>
      </div>

      <!-- Contacto -->
      <div>
        <h2 class="h4 text-uppercase letter-spacing-sm mb-4 mb-md-4 text-center">Contacto</h2>
        <div class="row g-4 justify-content-center">
          <div class="col-md-6 col-lg-5">
            <div class="p-4 p-md-5 border h-100 text-center">
              <h3 class="h6 text-uppercase letter-spacing-sm mb-3">Dirección</h3>
              <p class="text-muted small mb-0">Av. Salud 123, Centro Médico<br>Ciudad de México, CP 06000</p>
            </div>
          </div>
          <div class="col-md-6 col-lg-5">
            <div class="p-4 p-md-5 border h-100 text-center">
              <h3 class="h6 text-uppercase letter-spacing-sm mb-3">Teléfono</h3>
              <p class="text-muted small mb-0">(555) 123-4567<br>Lunes a Viernes: 8:00 - 20:00</p>
            </div>
          </div>
        </div>
      </div>
    `;

    return section;
}