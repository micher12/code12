/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.NEXT_PUBLIC_DOMAIN || "https://code12.vercel.app",
  generateRobotsTxt: true,
  exclude: ["/api/*"],
};
