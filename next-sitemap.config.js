/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://matich-digital.pages.dev',
  generateRobotsTxt: true,
  exclude: ['/404'],
  robotsTxtOptions: {
    policies: [
      { userAgent: '*', allow: '/' },
      { userAgent: '*', disallow: '/_next/' },
    ],
  },
}
