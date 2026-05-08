#!/bin/bash

# Render.com build script
# Installs Ollama and sets up the application

echo "=== Installing Ollama ==="
curl -fsSL https://ollama.com/install.sh | sh

echo "=== Starting Ollama ==="
ollama serve &
sleep 5

echo "=== Pulling LLM model ==="
ollama pull llava

echo "=== Setup complete ==="