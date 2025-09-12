# Configuração de Variáveis de Ambiente - NodePY

## 📝 Como Configurar

### Para Desenvolvimento Local:
Crie um arquivo `.env` na raiz do projeto com o seguinte conteúdo:

```bash
# Configurações de desenvolvimento local
VITE_APP_BASE_URL=http://localhost:3000
VITE_API_BASE_URL=https://app.nodepy.com.br
VITE_LOGIN_URL=http://200.247.18.122:8080/login
NODE_ENV=development
PORT=8080
```

### Para Produção:
Crie um arquivo `.env` na raiz do projeto com o seguinte conteúdo:

```bash
# Configurações de produção
VITE_APP_BASE_URL=http://200.247.18.122:3000
VITE_API_BASE_URL=http://200.247.18.122:3000
VITE_LOGIN_URL=http://200.247.18.122:8080/login
NODE_ENV=production
PORT=3000
```

## 🔧 Sistema Inteligente

O sistema foi configurado para funcionar automaticamente:

- **Sem arquivo .env**: Usa configurações padrões baseadas no ambiente (dev/prod)
- **Com arquivo .env**: Usa as configurações personalizadas do arquivo
- **Detecção automática**: Identifica se está em desenvolvimento ou produção

## 🚀 Variáveis Disponíveis

- `VITE_APP_BASE_URL`: URL base da aplicação
- `VITE_API_BASE_URL`: URL base da API
- `VITE_LOGIN_URL`: URL específica para login
- `NODE_ENV`: Ambiente (development/production)
- `PORT`: Porta do servidor

## 📋 Exemplo de Docker

Para usar com Docker, passe as variáveis no `docker run`:

```bash
docker run -d \
  -p 3000:3000 \
  -e VITE_APP_BASE_URL=http://200.247.18.122:3000 \
  -e VITE_API_BASE_URL=http://200.247.18.122:3000 \
  -e VITE_LOGIN_URL=http://200.247.18.122:8080/login \
  -e NODE_ENV=production \
  nodepy-app
```
