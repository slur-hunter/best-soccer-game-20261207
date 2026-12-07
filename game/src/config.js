// config.js — every tunable number for MERPATI BAY CUP lives here.
// One job: constants, team sheets, colours. No logic, no drawing.
export const W = 1280;
export const H = 720;

// Pitch area (centre playfield between the side panels).
export const PITCH = { x: 208, y: 78, w: 864, h: 540 };
export const GOAL_W = 26; // goal mouth depth drawn outside the pitch lines
export const GOAL_H = 150; // goal mouth height

// Match clock: 90 match-minutes compressed into 180 real seconds.
export const MATCH_SECONDS = 180;
export const HALF_SECONDS = 90;

// Colours.
export const COL = {
  grassA: '#2e8b3a',
  grassB: '#2a7d35',
  grassEdge: '#1d5c26',
  line: '#f2f7ee',
  home: '#1e6fd9',
  homeDark: '#0d4ea6',
  away: '#d92b2b',
  awayDark: '#9c1a1a',
  ball: '#ffffff',
  panel: '#101c2e',
  panelEdge: '#2b4a6b',
  panelHi: '#ffd23e',
  text: '#eef4fa',
  dim: '#9db4c8',
  good: '#37d67a',
  bad: '#ff5d5d',
  warn: '#ffb02e',
  crowdA: '#f4c542',
  crowdB: '#e85d75',
  crowdC: '#7dd3fc',
  crowdD: '#c084fc',
};

// Teams. Original names, invented players — no commercial club or player.
export const HOME = {
  name: 'MERPATI BAY',
  short: 'MBY',
  colour: COL.home,
  dark: COL.homeDark,
  formation: '2-1-1',
  players: [
    { no: 1, name: 'DARMO', pos: 'GK', rating: 82, x: 0.06, y: 0.5, pace: 62, shot: 30, pass: 70 },
    // v10: DFs tuck in (0.28/0.72 -> 0.36/0.64) — the v9 title block hid
    // SARI/ORIN at 0.28 under its bottom edge; the v10 title card sits at
    // the TOP of the pitch, so the top DF row needs 40px+ clear of it.
    // The 2-1-1 shape is unchanged (two defenders, one mid, one forward).
    { no: 4, name: 'SARI', pos: 'DF', rating: 79, x: 0.28, y: 0.36, pace: 74, shot: 52, pass: 76 },
    { no: 5, name: 'BAYU', pos: 'DF', rating: 81, x: 0.28, y: 0.64, pace: 71, shot: 48, pass: 78 },
    { no: 8, name: 'RIZKI', pos: 'MF', rating: 85, x: 0.52, y: 0.5, pace: 80, shot: 74, pass: 88 },
    { no: 9, name: 'AGUS', pos: 'FW', rating: 88, x: 0.74, y: 0.5, pace: 88, shot: 90, pass: 72 },
  ],
};
export const AWAY = {
  name: 'KESTREL ROVERS',
  short: 'KES',
  colour: COL.away,
  dark: COL.awayDark,
  formation: '2-1-1',
  players: [
    { no: 1, name: 'VOLK', pos: 'GK', rating: 80, x: 0.94, y: 0.5, pace: 60, shot: 28, pass: 68 },
    { no: 3, name: 'ORIN', pos: 'DF', rating: 77, x: 0.72, y: 0.36, pace: 73, shot: 50, pass: 74 },
    { no: 6, name: 'MIRA', pos: 'DF', rating: 78, x: 0.72, y: 0.64, pace: 72, shot: 46, pass: 75 },
    { no: 7, name: 'JUNO', pos: 'MF', rating: 84, x: 0.42, y: 0.5, pace: 82, shot: 76, pass: 86 },
    { no: 10, name: 'KANE', pos: 'FW', rating: 87, x: 0.30, y: 0.5, pace: 87, shot: 89, pass: 70 },
  ],
};

// Stamina / feel numbers (game-feel tiers: small 0.10-0.20, medium
// 0.30-0.50, large 0.70-1.00 trauma; hit-stop 0.04-0.06 s medium).
export const FEEL = {
  sprintDrain: 9, // stamina per second while sprinting
  staminaRegen: 4, // per second while not sprinting
  sprintMult: 1.55,
  baseSpeed: 165, // px per second
  traumaPass: 0.18,
  traumaShot: 0.45,
  traumaGoal: 0.9,
  hitStopShot: 0.05,
  hitStopGoal: 0.12,
  passParticles: 8,
  goalParticles: 32,
};

// Crowd.
export const CROWD = { attendance: 12480, capacity: 15000, baseNoise: 62 };

// Wind + weather shown on the HUD.
export const WEATHER = { label: 'CLEAR 27C', windKmh: 14, windDir: 'W-E' };
