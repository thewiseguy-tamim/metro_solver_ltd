// src/data/posts.js
// Sample posts/case studies/blog items
// Reuses provided GIFs as cover images.
import imgA from '../Materiel/Frame.gif';
import imgB from '../Materiel/Frame3.gif';
import imgC from '../Materiel/Frame1229.gif';
import imgD from '../Materiel/Frame_1.gif';

const covers = [imgA, imgB, imgC, imgD];

const posts = [
  {
    image: covers[0],
    title: 'DTC Beauty: 50M+ Views from UGC Scaling',
    excerpt:
      'How we turned modular UGC into a compounding asset engine across TikTok and Reels.',
    metrics: [
      { label: 'Views', value: '50M+' },
      { label: 'Lower CPA', value: '39%' },
      { label: 'Incremental Revenue', value: '$2M+' },
    ],
    date: 'Mar 11, 2025',
  },
  {
    image: covers[1],
    title: 'Fintech CAC Down 32% with Creative Iteration',
    excerpt:
      'Systematic thumb-stopping creative sprints drove down CAC while scaling to new geos.',
    metrics: [
      { label: 'Lower CAC', value: '32%' },
      { label: 'ROAS', value: '3.1x' },
      { label: 'Geo Launches', value: '4' },
    ],
    date: 'Feb 26, 2025',
  },
  {
    image: covers[2],
    title: 'B2B SaaS: Pipeline +64% via Offer Testing',
    excerpt:
      'Landing page offers and narrative angles that unlocked qualified demos at scale.',
    metrics: [
      { label: 'SQLs', value: '+64%' },
      { label: 'CPL', value: '-28%' },
      { label: 'Win Rate', value: '+12%' },
    ],
    date: 'Jan 30, 2025',
  },
  {
    image: covers[3],
    title: 'Marketplace: $1.4M Q4 from Paid Social',
    excerpt:
      'Creative + audience mixing with incrementality checks to drive profitable growth.',
    metrics: [
      { label: 'Revenue', value: '$1.4M' },
      { label: 'ROAS', value: '2.8x' },
      { label: 'New Buyers', value: '+22k' },
    ],
    date: 'Dec 14, 2024',
  },
  {
    image: covers[1],
    title: 'Consumer App: Onboarding Lift with CRO',
    excerpt:
      'A 3-step onboarding, value props, and social proof to improve activation.',
    metrics: [
      { label: 'Activation', value: '+19%' },
      { label: 'CPI', value: '-17%' },
      { label: 'Sessions', value: '+27%' },
    ],
    date: 'Nov 19, 2024',
  },
  {
    image: covers[0],
    title: 'eCom: Creative Templates that Print',
    excerpt:
      'A template library that scaled across 12 SKUs with consistent outcomes.',
    metrics: [
      { label: 'CPA', value: '-24%' },
      { label: 'AOV', value: '+9%' },
      { label: 'Velocity', value: '3x' },
    ],
    date: 'Oct 08, 2024',
  },
  {
    image: covers[2],
    title: 'DTC Health: UGC + Influencer Collabs',
    excerpt:
      'Narrative-driven UGC + influencers that translated into real performance.',
    metrics: [
      { label: 'Views', value: '18M' },
      { label: 'ROAS', value: '3.4x' },
      { label: 'CAC', value: '-21%' },
    ],
    date: 'Sep 22, 2024',
  },
  {
    image: covers[3],
    title: 'SaaS PLG: Pricing Page CRO Wins',
    excerpt:
      'Reducing friction and showcasing value tiers that increased trial starts.',
    metrics: [
      { label: 'Trials', value: '+31%' },
      { label: 'Bounce', value: '-15%' },
      { label: 'LTV', value: '+8%' },
    ],
    date: 'Aug 05, 2024',
  },
  {
    image: covers[1],
    title: 'Local Services: Geo Expansion Playbook',
    excerpt:
      'Replicable launch framework to enter and dominate adjacent markets.',
    metrics: [
      { label: 'Leads', value: '+42%' },
      { label: 'CPL', value: '-19%' },
      { label: 'New Markets', value: '6' },
    ],
    date: 'Jul 18, 2024',
  },
];

export default posts;