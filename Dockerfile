# Dockerfile para NodePY Frontend - Otimizado para Produção
FROM node:18-alpine as builder

# Definir diretório de trabalho
WORKDIR /app

# Copiar arquivos de dependências
COPY package*.json ./

# Instalar todas as dependências (incluindo dev para build)
RUN npm ci --silent

# Copiar código fonte
COPY . .

# Definir variáveis de ambiente para build de produção
ENV NODE_ENV=production
ENV VITE_APP_BASE_URL=http://200.247.18.122:3000
ENV VITE_API_BASE_URL=http://200.247.18.122:3000
ENV VITE_LOGIN_URL=http://200.247.18.122:8080/login

# Build da aplicação
RUN npm run build

# Stage 2: Servidor NGINX para servir a aplicação
FROM nginx:alpine

# Remover arquivos padrão do nginx
RUN rm -rf /usr/share/nginx/html/*

# Copiar arquivos buildados
COPY --from=builder /app/dist /usr/share/nginx/html

# Copiar configuração customizada do nginx
COPY nginx.conf /etc/nginx/nginx.conf

# Expor porta 3000 (conforme especificado)
EXPOSE 3000

# Comando para iniciar o nginx
CMD ["nginx", "-g", "daemon off;"]
