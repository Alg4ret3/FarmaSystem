// src/main.js
import { Header } from './Components/Header.js';
import { Content } from './Components/Content.js';
import { Footer } from './Components/Footer.js';
import { callChatAPI } from './services/ChatService.js';

import './style.css';

document.addEventListener('DOMContentLoaded', () => {
  const app = document.getElementById('app');

  // Añadir componentes de la interfaz
  app.appendChild(Header());
  app.appendChild(Content());
  app.appendChild(Footer());

  // Referencias al DOM
  const sendBtn = document.getElementById('sendBtn');
  const chatInput = document.getElementById('chatInput');
  const chatOutput = document.getElementById('chatOutput');

  // Manejo del evento click
  sendBtn.addEventListener('click', async () => {
    const prompt = chatInput.value;
    chatInput.value = 'Cargando...';

    if (!prompt.trim()) {
      chatOutput.innerText = 'Por favor, escribe una pregunta antes de enviar.';
      chatInput.value = '';
      return;
    }

    try {
      const response = await callChatAPI(prompt);
      chatOutput.innerText = response || 'Sin respuesta';
    } catch (err) {
      chatOutput.innerText = 'Error al conectar con el chatbot';
    }

    chatInput.value = ''; // limpiar el input al terminar
  });
});
