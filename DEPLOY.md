# 🚀 Documentação de Deploy - NodePY Frontend

## 📋 Resumo

Este documento contém todas as instruções para fazer o deploy do NodePY Frontend no servidor de produção usando Docker.

## 🎯 Configuração de Produção

### Variáveis de Ambiente Configuradas

```bash
VITE_APP_BASE_URL=http://200.247.18.122:3000
VITE_API_BASE_URL=http://200.247.18.122:3000
VITE_LOGIN_URL=http://200.247.18.122:8080/login
NODE_ENV=production
PORT=3000
```

## 🐳 Deploy com Docker

### Método 1: Script Automatizado (Recomendado)

#### Linux/Mac:
```bash
# 1. Tornar o script executável
chmod +x deploy.sh

# 2. Executar o deploy
./deploy.sh
```

#### Windows (PowerShell):
```powershell
# Executar o deploy
.\deploy.ps1

# Com opções adicionais
.\deploy.ps1 -Force  # Limpeza completa
.\deploy.ps1 -NoBuild  # Sem rebuild da imagem
```

### Método 2: Comandos Manuais

```bash
# 1. Parar containers existentes
docker-compose down --remove-orphans

# 2. Build da imagem
docker-compose build --no-cache

# 3. Subir os containers
docker-compose up -d

# 4. Verificar status
docker-compose ps
```

### Método 3: Deploy Individual

```bash
# 1. Build da imagem
docker build -t nodepy-frontend .

# 2. Executar container
docker run -d \
  --name nodepy-frontend \
  -p 3000:3000 \
  -e NODE_ENV=production \
  -e VITE_APP_BASE_URL=http://200.247.18.122:3000 \
  -e VITE_API_BASE_URL=http://200.247.18.122:3000 \
  -e VITE_LOGIN_URL=http://200.247.18.122:8080/login \
  --restart unless-stopped \
  nodepy-frontend
```

## 🔧 Gerenciamento de Containers

### Comandos Úteis

```bash
# Ver logs em tempo real
docker-compose logs -f

# Ver logs de um container específico
docker-compose logs -f nodepy-frontend

# Parar todos os containers
docker-compose down

# Reiniciar containers
docker-compose restart

# Ver status dos containers
docker-compose ps

# Acessar shell do container
docker-compose exec nodepy-frontend sh

# Ver recursos utilizados
docker stats
```

### Health Check

O sistema inclui um health check automático:

```bash
# Verificar se a aplicação está respondendo
curl http://200.247.18.122:3000/health

# Deve retornar: "healthy"
```

## 📊 Monitoramento

### Logs do Sistema

```bash
# Logs do NGINX (dentro do container)
docker-compose exec nodepy-frontend tail -f /var/log/nginx/access.log
docker-compose exec nodepy-frontend tail -f /var/log/nginx/error.log
```

### Verificação de Performance

```bash
# Verificar uso de CPU e memória
docker stats nodepy-frontend

# Verificar processos rodando
docker-compose exec nodepy-frontend ps aux
```

## 🛠 Solução de Problemas

### Container não inicia

```bash
# Verificar logs detalhados
docker-compose logs nodepy-frontend

# Verificar se a porta 3000 está livre
sudo netstat -tlnp | grep 3000

# Remover container e recriar
docker-compose down
docker-compose up -d --force-recreate
```

### Problemas de Build

```bash
# Limpar cache do Docker
docker system prune -a -f

# Build forçado sem cache
docker-compose build --no-cache --pull
```

### Site não carrega

```bash
# 1. Verificar se o container está rodando
docker-compose ps

# 2. Verificar logs do NGINX
docker-compose logs nodepy-frontend

# 3. Testar conectividade
curl -I http://200.247.18.122:3000

# 4. Verificar configuração do NGINX
docker-compose exec nodepy-frontend nginx -t
```

## 🔄 Atualizações

### Para atualizar o site:

```bash
# 1. Fazer pull das mudanças
git pull origin main

# 2. Executar deploy automatizado
./deploy.sh
```

### Para rollback:

```bash
# 1. Voltar para commit anterior
git checkout HEAD~1

# 2. Executar deploy
./deploy.sh
```

## 📈 Otimizações

### Performance do NGINX

O arquivo `nginx.conf` inclui:
- ✅ Compressão Gzip habilitada
- ✅ Cache de assets estáticos
- ✅ Headers de segurança
- ✅ Otimizações de TCP

### Docker Multi-stage Build

- ✅ Build otimizado em duas fases
- ✅ Imagem final minimalista (Alpine Linux)
- ✅ Apenas arquivos necessários na produção

## 🔒 Segurança

### Headers de Segurança Configurados

```
X-Frame-Options: SAMEORIGIN
X-XSS-Protection: 1; mode=block
X-Content-Type-Options: nosniff
Content-Security-Policy: default-src 'self' http: https: data: blob: 'unsafe-inline'
```

### Recomendações Adicionais

- 🔒 Configure HTTPS com certificado SSL
- 🛡️ Use um proxy reverso (Cloudflare, etc.)
- 🔐 Configure firewall para limitar acesso às portas

## 📞 Suporte

### URLs Importantes

- 🌐 **Frontend**: http://200.247.18.122:3000
- 🔑 **Login**: http://200.247.18.122:8080/login
- ❤️ **Health Check**: http://200.247.18.122:3000/health

### Em caso de problemas

1. Verificar logs: `docker-compose logs -f`
2. Verificar status: `docker-compose ps`
3. Reiniciar: `docker-compose restart`
4. Deploy completo: `./deploy.sh`

---

**🎉 Sistema NodePY pronto para produção!**

> Documentação atualizada automaticamente em: $(date)
