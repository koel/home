// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss'],
  pages: true,

  app: {
    head: {
      bodyAttrs: {
        class: 'm-0 p-0 font-sans font-light antialiased min-h-screen'
      },
      htmlAttrs: {
        class: 'scroll-smooth'
      },
      script: [
        {
          src: 'https://cdn.jsdelivr.net/npm/@polar-sh/checkout@0.6.0/dist/embed.global.js',
          defer: true,
          'data-auto-init': '',
        },
      ],
    }
  },

  compatibilityDate: '2025-03-01'
})
