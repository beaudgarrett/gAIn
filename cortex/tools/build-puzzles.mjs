// Builds js/data/puzzles.js from the Lichess open puzzle database (CC0).
// usage: node tools/build-puzzles.mjs path/to/lichess_db_puzzle.csv
// Every puzzle is re-verified with our own rules engine before inclusion.
import fs from 'node:fs';
import { parseFen, findUci, make, status } from '../js/lib/chess.js';

const KEEP = ['fork', 'pin', 'skewer', 'sacrifice', 'discoveredAttack', 'doubleCheck', 'deflection', 'attraction',
  'hangingPiece', 'trappedPiece', 'backRankMate', 'smotheredMate', 'mateIn1', 'mateIn2', 'mateIn3', 'clearance',
  'interference', 'xRayAttack', 'zugzwang', 'quietMove', 'intermezzo', 'promotion', 'capturingDefender', 'exposedKing'];
const PER_BUCKET = 80, buckets = new Map();
const lines = fs.readFileSync(process.argv[2], 'utf8').split('\n').slice(1);
for (const line of lines) {
  const [id, fen, moves, rating, rd, pop, plays, themes] = line.split(',');
  if (!themes || +rd > 85 || +pop < 88 || +plays < 1500) continue;
  const r = +rating;
  if (r < 600 || r >= 2400) continue;
  const mv = moves.split(' ');
  if (mv.length < 2 || mv.length > 6 || mv.length % 2) continue;
  const th = themes.split(' ').filter((t) => KEEP.includes(t));
  if (!th.length) continue;
  const key = Math.floor(r / 100);
  const bucket = buckets.get(key) || buckets.set(key, []).get(key);
  if (bucket.length >= PER_BUCKET) continue;
  // cap one-move mates so each band has tactical variety
  if (th.includes('mateIn1') && bucket.filter((p) => p.includes('mateIn1')).length >= 12) continue;
  let st = parseFen(fen), ok = true;
  for (const u of mv) { const m = findUci(st, u); if (!m) { ok = false; break; } st = make(st, m); }
  if (!ok) continue;
  if (themes.includes('mate') && th.some((t) => /mate/i.test(t)) && !status(st).mate) continue;
  bucket.push([id, fen, moves, r, th.join(' ')].join('|'));
}
const all = [...buckets.keys()].sort((a, b) => a - b).flatMap((k) => buckets.get(k));
fs.writeFileSync(new URL('../js/data/puzzles.js', import.meta.url),
  `// ${all.length} tactical puzzles sampled from the Lichess open puzzle database (CC0, database.lichess.org).\n// Format: id|FEN|moves (UCI; first move is the opponent's)|rating|themes\nexport const PUZZLES = \`\n${all.join('\n')}\n\`.trim().split('\\n');\n`);
console.log(all.length, [...buckets].map(([k, v]) => k + ':' + v.length).join(' '));
