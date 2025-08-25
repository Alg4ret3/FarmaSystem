from flask import Flask, request, jsonify
from dotenv import load_dotenv
import os
import requests
from flask_cors import CORS

# Cargar las variables de entorno
load_dotenv()
OPEN_ROUTER = os.getenv('OPEN_ROUTER')

if not OPEN_ROUTER:
    raise ValueError(" La variable de entorno OPEN_ROUTER no está configurada.")

app = Flask(__name__)
CORS(app)  # Permitir CORS para todo el app

# Ruta raíz
@app.route('/')
def home():
    return jsonify({"message": " Bienvenido a la API de Chat con DeepSeek (Flask + Hugging Face)"})

# Función para llamar a la API de DeepSeek vía OpenRouter
def call_deepseek(api_key, prompt):
    url = "https://openrouter.ai/api/v1/chat/completions"
    headers = {
        "Content-Type": "application/json",
        "Authorization": f"Bearer {api_key}"
    }
    data = {
        "model": "deepseek/deepseek-r1:free",
        "messages": [
            {"role": "user", "content": prompt}
        ],
        "temperature": 0.7,
    }

    try:
        response = requests.post(url, headers=headers, json=data, timeout=30)
        response.raise_for_status()
        return response.json()
    except requests.exceptions.RequestException as e:
        return {"error": str(e)}

# Ruta para manejar el chat
@app.route('/chat', methods=['POST'])
def chat():
    data = request.get_json(silent=True)

    if not data or "prompt" not in data:
        return jsonify({"error": " No se proporcionó un prompt"}), 400

    prompt = data["prompt"].strip()
    if not prompt:
        return jsonify({"error": " El prompt está vacío"}), 400

    response_text = get_response(prompt)
    return jsonify({"response": response_text})

# Función auxiliar para extraer la respuesta de la API externa
def get_response(prompt):
    api_response = call_deepseek(OPEN_ROUTER, prompt)

    if "choices" in api_response:
        return api_response["choices"][0]["message"]["content"]
    else:
        return f"⚠️ Error: {api_response.get('error', 'No se pudo obtener la respuesta')}"

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 7860))
    app.run(host="0.0.0.0", port=port, debug=False)
