// The Mathematical Challenge problem bank, one module per discipline.
import { PROBLEMS as calculus } from './calculus.js';
import { PROBLEMS as linear } from './linear.js';
import { PROBLEMS as probability } from './probability.js';
import { PROBLEMS as discrete } from './discrete.js';
import { PROBLEMS as logic } from './logic.js';
import { PROBLEMS as algebra } from './algebra.js';
import { PROBLEMS as puzzles } from './puzzles.js';

// Some sets give an alternative approach as a bare paragraph; give every one a heading.
const tidy = (p) => ({
  ...p,
  alternatives: (p.alternatives || []).map((a) => (typeof a === 'string' ? { title: 'Another approach', text: a } : a)),
});

export const PROBLEMS = [...calculus, ...linear, ...probability, ...discrete, ...logic, ...algebra, ...puzzles].map(tidy);
