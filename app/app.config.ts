export default defineAppConfig({
  ui: {
    colors: {
      primary: 'amber',
      secondary: 'terracotta',
      neutral: 'ink'
    }
  },
  site: {
    name: 'Ian Wataka',
    role: 'Backend-leaning Full-Stack Developer',
    location: 'Kakamega, Kenya',
    tagline: 'Building reliable systems for the African tech ecosystem.',
    email: 'ianwataka@gmail.com',
    formEndpoint: 'https://formspree.io/f/xjgnvywl',
    availability: 'Open to junior/mid backend roles',
    socials: {
      github: 'https://github.com/Watakaian',
      linkedin: 'https://linkedin.com/in/ian-wataka',
      twitter: 'https://x.com/@ian09803722'
    }
  },
  skills: [
    {
      group: 'Backend',
      items: ['Python', 'Django', 'Django REST Framework', 'Django Ninja', 'PostgreSQL', 'MySQL']
    },
    {
      group: 'Frontend',
      items: ['Vue 3', 'Nuxt', 'SvelteKit', 'TypeScript', 'Tailwind CSS']
    },
    {
      group: 'Systems & Infra',
      items: ['Docker', 'REST API design', 'CI/CD', 'Linux']
    },
    {
      group: 'Integrations',
      items: ['Safaricom Daraja API (M-Pesa)', 'JWT Auth']
    }
  ]
})
