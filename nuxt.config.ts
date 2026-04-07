// https://nuxt.com/docs/api/configuration/nuxt-config

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  ssr: true,
  nitro: {
    prerender: {
      routes: ['/']
    }
  },
  
  // App configuration
  app: {
    baseURL: '/portfolio/',
    buildAssetsDir: 'assets/',
    head: {
      title: 'Frontend Developer - Portfolio',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { 
          name: 'description', 
          content: 'Portfolio de desarrolladora Frontend especializada en Vue.js con más de 5 años de experiencia en aplicaciones web modernas.' 
        },
        { name: 'keywords', content: 'Vue.js, TypeScript, Frontend Developer, Barcelona, JavaScript' },
        { name: 'author', content: 'Frontend Developer' },
        { property: 'og:title', content: 'Frontend Developer - Portfolio' },
        { 
          property: 'og:description', 
          content: 'Desarrolladora Frontend especializada en Vue.js con experiencia en microservicios y aplicaciones en tiempo real.' 
        },
        { property: 'og:type', content: 'website' },
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
      ]
    }
  },

  // CSS configuration 
  css: [],

  // SEO optimization
  experimental: {
    payloadExtraction: true
  }
})