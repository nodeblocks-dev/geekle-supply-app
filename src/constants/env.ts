export const serviceEndpoints = {
  domain: {
    user: import.meta.env.VITE_USER_ADMIN_SERVICE || 'https://user-supply-service-u4q6fb7vaq-an.a.run.app',
    auth: import.meta.env.VITE_AUTH_SERVICE || 'https://auth-supply-service-u4q6fb7vaq-an.a.run.app',
    organization: import.meta.env.VITE_ORGANIZATION_SERVICE || 'https://organization-service-u4q6fb7vaq-an.a.run.app',
    catalog: import.meta.env.VITE_CATALOG_SERVICE || 'https://catalog-service-u4q6fb7vaq-an.a.run.app',
    chat: import.meta.env.VITE_CHAT_SERVICE || 'https://chat-service-u4q6fb7vaq-an.a.run.app',
    order: import.meta.env.VITE_ORDER_SERVICE || 'https://order-service-u4q6fb7vaq-an.a.run.app',
    additionalServices: {
      user: import.meta.env.VITE_USER_DEMAND_SERVICE || 'https://user-demand-service-u4q6fb7vaq-an.a.run.app',
    },
  },
  additionalServices: {
    demand: import.meta.env.VITE_DEMAND_APP || 'https://geekle-demand-app-u4q6fb7vaq-an.a.run.app',
  },
};

export const STRIPE_PORTAL_URL =
  import.meta.env.VITE_STRIPE_PORTAL_URL || 'https://billing.stripe.com/p/login/test_aEU5kI8oadZCdm83cc';
