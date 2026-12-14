import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * DEV ONLY mock of the auth API described in the README, so login/signup work locally
 * without a real backend. In-memory and NOT secure: it exists for demos and the viva.
 */
function mockAuthApi() {
  const users = new Map();

  return {
    name: 'mock-auth-api',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/api/auth', (req, res, next) => {
        if (req.method !== 'POST') return next();

        let body = '';
        req.on('data', (chunk) => {
          body += chunk;
        });
        req.on('end', () => {
          let data = {};
          try {
            data = JSON.parse(body || '{}');
          } catch {
            data = {};
          }
          const send = (status, payload) => {
            res.statusCode = status;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify(payload));
          };
          const email = (data.email || '').trim().toLowerCase();

          if (req.url === '/signup') {
            if (users.has(email)) {
              return send(409, { message: 'An account with this email already exists.' });
            }
            users.set(email, { name: data.name, email, password: data.password });
            return send(201, { user: { name: data.name, email } });
          }

          if (req.url === '/login') {
            const account = users.get(email);
            if (!account || account.password !== data.password) {
              return send(401, { message: 'Email or password is incorrect.' });
            }
            return send(200, { user: { name: account.name, email } });
          }

          return next();
        });
      });
    }
  };
}

export default defineConfig({
  plugins: [react(), mockAuthApi()],
  server: {
    port: 3000,
    open: false
  }
});
