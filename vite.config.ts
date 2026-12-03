import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * Host allowlist for the sandbox preview.
 *
 * The preview proxy forwards requests with a `Host` of
 * `<port>-<sandbox id>.<BASE44_SANDBOX_HOST_DOMAIN>`, and the sandbox id rotates,
 * so we allow the whole domain wildcard only while BASE44_PREVIEW_MODE is "1".
 * Everywhere else the framework default (localhost) applies.
 */
const previewMode = process.env.BASE44_PREVIEW_MODE === '1'
const sandboxDomain = process.env.BASE44_SANDBOX_HOST_DOMAIN
const extraHosts = (process.env.__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS ?? '')
  .split(',')
  .map((h) => h.trim())
  .filter(Boolean)

const allowedHosts = [
  ...(previewMode && sandboxDomain ? [`.${sandboxDomain}`] : []),
  ...extraHosts,
]

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    strictPort: true,
    allowedHosts: allowedHosts.length > 0 ? allowedHosts : undefined,
    // Same-origin proxy to the WordPress + WooCommerce Store API. Keeping it on
    // the server means no store credentials ever reach the browser.
    proxy: {
      '/wc': {
        target: process.env.WC_STORE_URL || 'https://myselseleh.com',
        changeOrigin: true,
        secure: true,
        rewrite: (path) => path.replace(/^\/wc/, '/wp-json/wc/store/v1'),
      },
    },
  },
})
