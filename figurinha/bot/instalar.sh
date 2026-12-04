#!/bin/sh
# Instala (ou atualiza) o bot de figurinha com som em ~/bot-figurinha.
# Uso: curl -fsSL https://eduardodocouto02-debug.github.io/figurinha/bot/instalar.sh | sh
set -e

URL="${BOT_URL:-https://eduardodocouto02-debug.github.io/figurinha/bot/bot-figurinha.tar.gz}"
DIR="${BOT_PASTA:-$HOME/bot-figurinha}"

# Android (Termux): instala o que falta.
if [ -n "${TERMUX_VERSION:-}" ] || [ -d /data/data/com.termux/files ]; then
  command -v node >/dev/null 2>&1 || pkg install -y nodejs-lts
  command -v ffmpeg >/dev/null 2>&1 || pkg install -y ffmpeg
fi

if ! command -v node >/dev/null 2>&1; then
  echo "❌ Falta o Node.js (22.18 ou mais novo): https://nodejs.org"
  exit 1
fi
if ! node -e 'const [a,b]=process.versions.node.split(".").map(Number);process.exit(a>22||(a===22&&b>=18)?0:1)'; then
  echo "❌ Seu Node.js é $(node --version). O bot precisa do 22.18 ou mais novo."
  exit 1
fi
if ! command -v ffmpeg >/dev/null 2>&1; then
  echo "❌ Falta o FFmpeg (Mac: brew install ffmpeg · Linux: sudo apt install ffmpeg)."
  exit 1
fi

mkdir -p "$DIR"
cd "$DIR"
echo "⬇️  Baixando o bot…"
# Atualizar mantém a pasta dados/ (configuração e conexão com o WhatsApp).
curl -fsSL "$URL" | tar xz
echo "📦 Instalando dependências…"
npm install --omit=dev --no-audit --no-fund
echo ""
echo "✅ Pronto! Para ligar o bot:"
echo "   cd $DIR && npm start"
