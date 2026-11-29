import helmet from 'helmet';

export const helmetMiddleware = helmet();

// swagger-ui-express renders an inline bootstrap script; the default CSP blocks it.
export const swaggerCspMiddleware = helmet({ contentSecurityPolicy: false });
