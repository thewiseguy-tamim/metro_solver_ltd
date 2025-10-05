// src/data/team.js
// Simple team list; reuses provided GIF as placeholder portrait
import photoA from '../Materiel/Frame_1.gif';
import photoB from '../Materiel/Frame3.gif';

const team = [
  { image: photoA, name: 'Alex Carter', role: 'Head of Growth', verified: true },
  { image: photoB, name: 'Maya Lin', role: 'Creative Director', verified: true },
  { image: photoA, name: 'Jordan Lee', role: 'Performance Lead', verified: false },
  { image: photoB, name: 'Priya Singh', role: 'CRO Strategist', verified: true },
  { image: photoA, name: 'Diego Alvarez', role: 'Data Analyst', verified: false },
  { image: photoB, name: 'Hana Kim', role: 'Automation Engineer', verified: true },
];

export default team;