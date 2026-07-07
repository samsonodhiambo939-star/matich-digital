const blogPosts = [
  {
    slug: "how-much-website-cost-kenya",
    title: "How Much Does a Website Cost in Kenya? (2025 Guide)",
    excerpt: "A complete breakdown of website costs in Kenya — from basic business sites to custom systems and mobile apps. No hidden fees.",
    date: "Apr 2025",
    readTime: "5 min read",
    content: `
      <p>If you're a business owner in Kenya looking for a website, the first question is always: <strong>how much will it cost?</strong></p>
      <p>The truth is, prices vary widely depending on what you need. Here's a realistic breakdown so you know exactly what to expect.</p>

      <h2>Basic Business Website — KES 10,000 - 25,000</h2>
      <p>A basic website with 3-5 pages, contact form, WhatsApp integration, and Google Maps. Perfect for startups, shops, hotels, and schools just getting started online. Hosting and domain are extra (KES 3,000 - 6,000/year).</p>

      <h2>Custom Web System — KES 20,000 - 80,000</h2>
      <p>Need a POS system, Chama management platform, or inventory tracker? Custom web systems with user accounts, dashboards, and databases start here. The price depends on the number of features and complexity.</p>

      <h2>Mobile App — KES 40,000+</h2>
      <p>Android or iOS app for your business. If you need both platforms, the cost is higher. Apps connected to a backend system or database cost more than standalone apps.</p>

      <h2>E-commerce & Real Estate — Custom Quote</h2>
      <p>Online stores and property listing platforms require payment integration, product management, and search functionality. We give you a custom quote after understanding your requirements.</p>

      <h2>Maintenance & SEO — KES 2,000/month</h2>
      <p>We offer free maintenance for the first year. After that, KES 2,000/month keeps your site updated, secure, and ranking on Google.</p>

      <h2>No Hidden Fees</h2>
      <p>We believe in transparency. The price we quote is the price you pay. No surprise charges. And remember — <strong>no deposit required</strong>. We deliver first, you pay when you're happy.</p>
    `,
  },
  {
    slug: "why-business-needs-website",
    title: "Why Your Business Needs a Website (Even With Social Media)",
    excerpt: "Social media is rented land. Your website is your own. Here's why every Kenyan business needs a proper online presence.",
    date: "Mar 2025",
    readTime: "4 min read",
    content: `
      <p>Many Kenyan business owners ask: <em>"I have Facebook and Instagram — why do I need a website?"</em></p>
      <p>It's a fair question. Social media is free and reaches millions. But here's the thing: <strong>social media is rented land.</strong></p>

      <h2>You Don't Own Social Media</h2>
      <p>Facebook, Instagram, and TikTok can change their algorithms anytime. Your reach can drop overnight. Accounts get hacked, pages get deleted. When that happens, you lose everything — your audience, your content, your sales.</p>
      <p>A website is <strong>yours</strong>. No algorithm controls who sees it. No platform can delete it.</p>

      <h2>Credibility Matters</h2>
      <p>Would you trust a business with only a Facebook page? Most customers won't. A professional website shows you're serious, established, and trustworthy. It's your digital storefront — open 24/7.</p>

      <h2>Social Media Drives Traffic, Your Website Converts</h2>
      <p>Use social media to attract attention. Send that traffic to your website where they can learn more, see your portfolio, and contact you. That's how the pros do it.</p>

      <h2>Zero Deposit. Zero Risk.</h2>
      <p>Not sure if a website is worth it? We build it first. You only pay when you're satisfied. Lipa Mdogo Mdogo also available.</p>
    `,
  },
  {
    slug: "lipa-mdogo-mdogo-small-businesses",
    title: "Lipa Mdogo Mdogo: How Small Businesses Can Afford Quality Software",
    excerpt: "You don't need a huge budget to go digital. Our installment plan makes web development accessible for every business.",
    date: "Mar 2025",
    readTime: "3 min read",
    content: `
      <p>Small businesses in Kenya face a real challenge: you need digital tools to grow, but the upfront cost feels too high.</p>
      <p>That's why we introduced <strong>Lipa Mdogo Mdogo</strong> — a payment plan that lets you spread the cost over 3 to 6 months.</p>

      <h2>How It Works</h2>
      <p>You choose the project — a website, POS system, or mobile app. We build it, you review it, and once you're happy, you pay in affordable monthly installments. No interest. No hidden fees.</p>

      <h2>Who Is It For?</h2>
      <p>Small business owners, startups, chamas, hotels, schools — anyone who needs software but prefers to pay as they grow. We believe access to technology shouldn't be blocked by upfront costs.</p>

      <h2>What Can You Get?</h2>
      <p>Business websites from KES 10,000, web systems from KES 20,000, mobile apps from KES 40,000. All available on Lipa Mdogo Mdogo.</p>

      <h2>No Deposit. No Risk.</h2>
      <p>We deliver first. You see the finished product. Then you decide. That's how confident we are in our work.</p>
    `,
  },
]

export function getPost(slug) {
  return blogPosts.find((p) => p.slug === slug)
}

export function getAllPosts() {
  return blogPosts
}
