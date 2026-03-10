export type Banner = {
  id: string
  eyebrow: string
  title: string
  subtitle: string
  cta: string
  gradient: string
}

export const BANNERS: Banner[] = [
  {
    id: 'b1',
    eyebrow: "Today's Deals",
    title: 'Save big on top tech',
    subtitle: 'Limited-time offers. Ends tonight.',
    cta: 'Shop deals',
    gradient: 'linear-gradient(135deg, #0ea5e9 0%, #6366f1 45%, #111827 100%)',
  },
  {
    id: 'b2',
    eyebrow: 'Prime Picks',
    title: 'Fast delivery, great prices',
    subtitle: 'Everything you need, right on time.',
    cta: 'Explore Prime',
    gradient: 'linear-gradient(135deg, #f59e0b 0%, #ef4444 40%, #111827 100%)',
  },
  {
    id: 'b3',
    eyebrow: 'New Arrivals',
    title: 'Refresh your home',
    subtitle: 'Smart, modern essentials for every room.',
    cta: 'Browse home',
    gradient: 'linear-gradient(135deg, #22c55e 0%, #14b8a6 45%, #111827 100%)',
  },
]


