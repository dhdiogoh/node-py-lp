#!/bin/bash

# Script de Deploy do NodePY Frontend
# Autor: Sistema NodePY
# Descrição: Script automatizado para deploy em produção

set -e

echo "🚀 Iniciando deploy do NodePY Frontend..."

# Cores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Função para log colorido
log_info() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

log_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

log_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

log_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Verificar se Docker está instalado e rodando
if ! command -v docker &> /dev/null; then
    log_error "Docker não está instalado!"
    exit 1
fi

if ! docker info &> /dev/null; then
    log_error "Docker não está rodando!"
    exit 1
fi

# Verificar se Docker Compose está disponível
if ! command -v docker-compose &> /dev/null && ! docker compose version &> /dev/null; then
    log_error "Docker Compose não está disponível!"
    exit 1
fi

# Definir comando do Docker Compose
if command -v docker-compose &> /dev/null; then
    DOCKER_COMPOSE="docker-compose"
else
    DOCKER_COMPOSE="docker compose"
fi

log_info "Docker está rodando corretamente ✓"

# Parar containers existentes (se houver)
log_info "Parando containers existentes..."
$DOCKER_COMPOSE down --remove-orphans 2>/dev/null || true

# Remover imagens antigas (limpeza)
log_info "Limpando imagens antigas..."
docker system prune -f --volumes 2>/dev/null || true

# Build da nova imagem
log_info "Construindo nova imagem do NodePY Frontend..."
$DOCKER_COMPOSE build --no-cache

# Subir os containers
log_info "Iniciando containers..."
$DOCKER_COMPOSE up -d

# Aguardar containers ficarem prontos
log_info "Aguardando containers ficarem prontos..."
sleep 10

# Verificar se os containers estão rodando
if $DOCKER_COMPOSE ps | grep -q "Up"; then
    log_success "✅ Deploy concluído com sucesso!"
    log_info "📱 Frontend disponível em: http://200.247.18.122:3000"
    log_info "🔍 Para ver logs: $DOCKER_COMPOSE logs -f"
    log_info "🛑 Para parar: $DOCKER_COMPOSE down"
else
    log_error "❌ Falha no deploy! Verificando logs..."
    $DOCKER_COMPOSE logs
    exit 1
fi

# Mostrar status dos containers
log_info "Status dos containers:"
$DOCKER_COMPOSE ps

echo ""
log_success "🎉 Deploy do NodePY Frontend finalizado!"
echo -e "${GREEN}Sistema disponível em: http://200.247.18.122:3000${NC}"
