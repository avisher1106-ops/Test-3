import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({
    plugins: [react()],
    server: {
        proxy: {
            '/groups': 'http://localhost:3000',
            '/meetings': 'http://localhost:3000',
        },
    },
});
//# sourceMappingURL=vite.config.js.map