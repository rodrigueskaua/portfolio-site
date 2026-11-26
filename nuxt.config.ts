const baseURL = process.env.NUXT_APP_BASE_URL || '/'
const siteURL = 'https://rodrigueskaua.github.io/portfolio-site/'
const titulo = 'Kauã Rodrigues · Desenvolvedor Full Stack'
const descricao = 'Desenvolvedor Full Stack com PHP (Laravel), Python e Vue.js. Integrações fiscais, automações e produtos web.'

export default defineNuxtConfig({
  runtimeConfig: { public: { cvUrl: '' } },
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],
  app: {
    baseURL,
    head: {
      script: [
        {
          innerHTML: "try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark')document.documentElement.setAttribute('data-theme',t)}catch(e){}"
        }
      ],
      htmlAttrs: { lang: 'pt-BR' },
      title: titulo,
      link: [{ rel: 'icon', type: 'image/jpeg', href: `${baseURL}me.jpg` }],
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: descricao },
        { property: 'og:type', content: 'website' },
        { property: 'og:title', content: titulo },
        { property: 'og:description', content: descricao },
        { property: 'og:url', content: siteURL },
        { property: 'og:image', content: `${siteURL}me.jpg` },
        { name: 'twitter:card', content: 'summary' }
      ]
    }
  },
  nitro: { prerender: { routes: ['/'] } }
})
