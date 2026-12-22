import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

function normalizeSiteUrl(value) {
  if (!value) return ''
  const url = new URL(value.includes('://') ? value : `https://${value}`)
  if (!url.pathname.endsWith('/')) url.pathname += '/'
  return url.href
}

function getPagesUrl(repository) {
  if (!repository) return ''
  const [owner, name] = repository.split('/')
  if (!owner || !name) return ''
  return name.toLowerCase() === `${owner.toLowerCase()}.github.io`
    ? `https://${owner}.github.io/`
    : `https://${owner}.github.io/${name}/`
}

export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const configuredUrl = process.env.VITE_SITE_URL || env.VITE_SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
  const siteUrl = normalizeSiteUrl(configuredUrl) || getPagesUrl(process.env.GITHUB_REPOSITORY)

  return {
    base: './',
    plugins: [
      react(),
      {
        name: 'social-sharing-metadata',
        transformIndexHtml(html, context) {
          const canonicalUrl = siteUrl || context.server?.resolvedUrls?.local?.[0]
          if (!canonicalUrl) {
            throw new Error('Set VITE_SITE_URL or build in GitHub Actions to generate absolute social sharing URLs.')
          }
          const normalizedUrl = normalizeSiteUrl(canonicalUrl)
          const imageUrl = new URL('monogram.png', normalizedUrl).href
          return html
            .replaceAll('__SITE_URL__', normalizedUrl)
            .replaceAll('__OG_IMAGE_URL__', imageUrl)
        }
      }
    ]
  }
})
