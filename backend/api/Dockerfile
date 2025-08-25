# Imagen base con Python
FROM python:3.10

# Definir directorio de trabajo
WORKDIR /code

# Copiar dependencias primero
COPY requirements.txt .

# Instalar dependencias
RUN pip install --no-cache-dir -r requirements.txt

# Copiar todo el código al contenedor
COPY . .

# Exponer el puerto (Hugging Face lo setea como PORT)
EXPOSE 7860

# Comando para correr la app
CMD ["python", "app.py"]
