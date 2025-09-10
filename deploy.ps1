# Script de Deploy do NodePY Frontend para Windows PowerShell
# Autor: Sistema NodePY
# Descrição: Script automatizado para deploy em produção no Windows

param(
    [switch]$Force,
    [switch]$NoBuild
)

# Configurações
$ErrorActionPreference = "Stop"

# Cores para output no PowerShell
function Write-ColorOutput($ForegroundColor) {
    $fc = $host.UI.RawUI.ForegroundColor
    $host.UI.RawUI.ForegroundColor = $ForegroundColor
    if ($args) {
        Write-Output $args
    }
    $host.UI.RawUI.ForegroundColor = $fc
}

function Log-Info($message) {
    Write-ColorOutput Blue "[INFO] $message"
}

function Log-Success($message) {
    Write-ColorOutput Green "[SUCCESS] $message"
}

function Log-Warning($message) {
    Write-ColorOutput Yellow "[WARNING] $message"
}

function Log-Error($message) {
    Write-ColorOutput Red "[ERROR] $message"
}

Write-Host "🚀 Iniciando deploy do NodePY Frontend..." -ForegroundColor Cyan

try {
    # Verificar se Docker está instalado
    Log-Info "Verificando Docker..."
    if (-not (Get-Command docker -ErrorAction SilentlyContinue)) {
        Log-Error "Docker não está instalado!"
        exit 1
    }

    # Verificar se Docker está rodando
    $dockerInfo = docker info 2>$null
    if ($LASTEXITCODE -ne 0) {
        Log-Error "Docker não está rodando!"
        exit 1
    }

    # Verificar Docker Compose
    $composeCmd = $null
    if (Get-Command docker-compose -ErrorAction SilentlyContinue) {
        $composeCmd = "docker-compose"
    } elseif ((docker compose version 2>$null) -and ($LASTEXITCODE -eq 0)) {
        $composeCmd = "docker compose"
    } else {
        Log-Error "Docker Compose não está disponível!"
        exit 1
    }

    Log-Success "Docker está rodando corretamente ✓"

    # Parar containers existentes
    Log-Info "Parando containers existentes..."
    & $composeCmd.Split() down --remove-orphans 2>$null
    
    if ($Force) {
        # Limpeza completa
        Log-Info "Limpando sistema Docker..."
        docker system prune -f --volumes 2>$null
    }

    if (-not $NoBuild) {
        # Build da nova imagem
        Log-Info "Construindo nova imagem do NodePY Frontend..."
        & $composeCmd.Split() build --no-cache
        
        if ($LASTEXITCODE -ne 0) {
            Log-Error "Falha no build da imagem!"
            exit 1
        }
    }

    # Subir containers
    Log-Info "Iniciando containers..."
    & $composeCmd.Split() up -d
    
    if ($LASTEXITCODE -ne 0) {
        Log-Error "Falha ao iniciar containers!"
        exit 1
    }

    # Aguardar containers
    Log-Info "Aguardando containers ficarem prontos..."
    Start-Sleep -Seconds 10

    # Verificar se containers estão rodando
    $status = & $composeCmd.Split() ps
    if ($status -match "Up") {
        Log-Success "✅ Deploy concluído com sucesso!"
        Log-Info "📱 Frontend disponível em: http://200.247.18.122:3000"
        Log-Info "🔍 Para ver logs: $composeCmd logs -f"
        Log-Info "🛑 Para parar: $composeCmd down"
        
        # Mostrar status
        Log-Info "Status dos containers:"
        & $composeCmd.Split() ps
        
        Write-Host ""
        Log-Success "🎉 Deploy do NodePY Frontend finalizado!"
        Write-Host "Sistema disponível em: http://200.247.18.122:3000" -ForegroundColor Green
    } else {
        Log-Error "❌ Falha no deploy! Verificando logs..."
        & $composeCmd.Split() logs
        exit 1
    }

} catch {
    Log-Error "Erro durante o deploy: $_"
    exit 1
}
