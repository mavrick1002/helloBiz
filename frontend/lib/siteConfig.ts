export const siteConfig = {
  productName: "HelloBIZ",
  productTagline: "The modern cloud platform for secure scaling",
  productSubTagline:
    "Remove friction from cloud operations with automated security, observability, and cost controls.",
  hero: {
    staticTextBefore: "The modern cloud platform for",
    rotatingTexts: [
      "secure scaling",
      "rapid deployment",
      "cost optimization",
      "team collaboration",
      "unified operations"
    ],
    rotatingInterval: 3000, // 3 seconds
  },
  heroPill: "Cloud on your terms",
  primaryCTA: {
    label: "Get started",
    href: "/signup",
  },
  secondaryCTA: {
    label: "Book a demo",
    href: "/demo",
  },
  navLinks: [
    { label: "Product", href: "#product" },
    { label: "Security", href: "#security" },
    { label: "Pricing", href: "#pricing" },
    { label: "Resources", href: "#resources" },
  ],
  stats: [
    {
      value: "4+",
      label: "Years Experience",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop", // Team collaboration
    },
    {
      value: "100+",
      label: "Projects",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop", // Analytics dashboard
    },
    {
      value: "100+",
      label: "Happy Clients",
      image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800&h=600&fit=crop", // Handshake/clients
    },
    {
      value: "5+",
      label: "Countries",
      image: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=800&h=600&fit=crop", // Global/world
    },
    {
      value: "4.9",
      label: "Review Rating",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop", // Charts/metrics
    },
  ],
  logos: ["Amazon", "HubSpot", "Airbnb", "Canon", "Fastly"],
  featureAccordion: {
    title: "Simplify your cloud with our services",
    description:
      "Unify monitoring, security, and automation in a single cloud control plane.",
    items: [
      {
        label: "Security insights",
        description:
          "Real-time risk scoring for every service, cluster, and environment.",
      },
      {
        label: "Knowledge transfer",
        description:
          "Readable runbooks generated from real production incidents.",
      },
      {
        label: "Incident guardrails",
        description:
          "Prebuilt workflows that roll back bad deploys in seconds.",
      },
    ],
  },
  featureGrid: {
    title: "Faster. Smarter.",
    description:
      "Use opinionated workflows and deep integrations to ship safely at scale.",
    items: [
      {
        label: "Cloud-native by design",
        description:
          "Works with AWS, GCP, Azure, and Kubernetes out of the box.",
      },
      {
        label: "Secure by default",
        description:
          "Zero-trust access, SSO, and audit logging in every plan.",
      },
      {
        label: "Automation everywhere",
        description:
          "From policy checks to approvals, reduce manual toil.",
      },
    ],
  },
  highlightSection: {
    id: "security",
    eyebrow: "Optimized for security",
    title: "Security you can actually understand",
    description:
      "Robust encryption, regular security reviews, and opinionated defaults keep your data safe without slowing teams down.",
    ctaLabel: "Learn more",
    ctaHref: "/security",
  },
  pricing: {
    title: "Plans that scale with you",
    description:
      "Simple, transparent pricing. No hidden fees, no surprise bills.",
    plans: [
      {
        name: "Starter",
        price: "$29",
        cadence: "month",
        badge: "Best for solo builders",
        features: [
          "Up to 3 environments",
          "Single cloud provider",
          "Email support",
        ],
        highlighted: false,
      },
      {
        name: "Growth",
        price: "$99",
        cadence: "month",
        badge: "Most popular",
        features: [
          "Unlimited environments",
          "Multi-cloud support",
          "Priority chat support",
        ],
        highlighted: true,
      },
      {
        name: "Enterprise",
        price: "Talk to us",
        cadence: "",
        badge: "Custom at scale",
        features: [
          "Dedicated CSM",
          "Custom SLAs",
          "On-prem and private cloud",
        ],
        highlighted: false,
      },
    ],
  },
  testimonials: {
    title: "Loved by modern teams",
    items: [
      {
        quote:
          "We cut incident response time in half without adding headcount.",
        name: "Alex Rivera",
        role: "Head of Platform, Northwind",
      },
      {
        quote:
          "Our security reviews finally fit on a single page. That alone sold the team.",
        name: "Jamie Chen",
        role: "CTO, Acme Corp",
      },
    ],
  },
  cta: {
    title: "Ready to transform your cloud operations?",
    description: "Join thousands of teams shipping faster with confidence.",
    ctaLabel: "Start free trial",
    ctaHref: "/signup",
  },
  footer: {
    copyrightName: "HelloBIZ Inc.",
    links: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
      { label: "Status", href: "https://status.example.com" },
    ],
  },
} as const;
