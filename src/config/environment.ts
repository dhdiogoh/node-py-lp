/**
 * Configurações de ambiente dinâmicas para o NodePY
 * Funciona automaticamente em desenvolvimento e produção
 */

// Detecta o ambiente atual
const isDevelopment = import.meta.env.DEV;
const isProduction = import.meta.env.PROD;

// Configurações para desenvolvimento local
const DEVELOPMENT_CONFIG = {
  APP_BASE_URL: 'http://localhost:3000',
  API_BASE_URL: 'https://app.nodepy.com.br',
  LOGIN_URL: 'http://200.247.18.122:8080/login',
};

// Configurações para produção
const PRODUCTION_CONFIG = {
  APP_BASE_URL: 'http://200.247.18.122:3000',
  API_BASE_URL: 'http://200.247.18.122:3000', 
  LOGIN_URL: 'http://200.247.18.122:8080/login',
};

// Função para obter configurações do ambiente ou usar padrões
const getConfig = () => {
  const baseConfig = isProduction ? PRODUCTION_CONFIG : DEVELOPMENT_CONFIG;
  
  return {
    // URLs principais
    APP_BASE_URL: import.meta.env.VITE_APP_BASE_URL || baseConfig.APP_BASE_URL,
    API_BASE_URL: import.meta.env.VITE_API_BASE_URL || baseConfig.API_BASE_URL,
    LOGIN_URL: import.meta.env.VITE_LOGIN_URL || baseConfig.LOGIN_URL,
    
    // URLs derivadas para diferentes endpoints da API
    AUTH: {
      LOGIN: (import.meta.env.VITE_LOGIN_URL || baseConfig.LOGIN_URL),
      REGISTER: `${import.meta.env.VITE_API_BASE_URL || baseConfig.API_BASE_URL}/auth/cadastro`,
    },
    
    // Informações do ambiente
    IS_DEVELOPMENT: isDevelopment,
    IS_PRODUCTION: isProduction,
    NODE_ENV: import.meta.env.MODE || 'development',
  };
};

// Exporta a configuração final
export const config = getConfig();

// Função utilitária para construir URLs
export const buildUrl = (path: string, baseUrl?: string): string => {
  const base = baseUrl || config.API_BASE_URL;
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  const cleanBase = base.endsWith('/') ? base.slice(0, -1) : base;
  return `${cleanBase}/${cleanPath}`;
};

// Log das configurações em desenvolvimento (para debug)
if (isDevelopment) {
  console.log('🔧 Configurações do NodePY:', config);
}

export default config;
