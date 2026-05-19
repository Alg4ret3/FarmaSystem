import { Header } from './Components/Header.js';
import { Content } from './Components/Content.js';
import { Footer } from './Components/Footer.js';
import { callChatAPIStreaming } from './services/ChatService.js';
import './style.css';

document.addEventListener('DOMContentLoaded', () => {
  const app = document.getElementById('app');
  app.appendChild(Header());
  app.appendChild(Content());
  app.appendChild(Footer());

  const sendBtn = document.getElementById('sendBtn');
  const chatInput = document.getElementById('chatInput');
  const chatOutput = document.getElementById('chatOutput');

  sendBtn.addEventListener('click', async () => {
    const prompt = chatInput.value.trim();
    if (!prompt) return;

    sendBtn.disabled = true;
    chatOutput.innerHTML = '<p class="text-muted mb-0">Procesando tu consulta...</p>';

    try {
      await callChatAPIStreaming(prompt, (chunk) => {
        chatOutput.innerText = chunk;
        chatOutput.classList.add('typing-done');
      });
    } catch {
      chatOutput.innerHTML = '<p class="text-muted mb-0">Error de conexión. Inténtalo de nuevo.</p>';
    } finally {
      sendBtn.disabled = false;
      chatInput.value = '';
    }
  });

  chatInput.addEventListener('keypress', (e) => e.key === 'Enter' && sendBtn.click());
});