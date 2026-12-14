// Bacarıq sistemi visuals (approved mockup, 2 Dec 2026):
// • SkillRing — the ring split into 4 arcs (Dinləmə, Danışıq, Oxu, Yazı, clockwise from the top right), each filled
//   by that skill; faded skills are drawn lighter. Same drawing as the old part ring (gap 7, round caps).
// • SignalBars — the Bilik siqnalı: 4 bars, 0–4 lit; a weakened bar is outlined.
import Svg, { Circle, Rect } from 'react-native-svg';
import { SKILLS, type Skill } from '../../utils/skills';

export const RING = '#2BA68C';

export function SkillRing({ size, fills, faded, stroke = 4, track = '#EEF0F4', color = RING }: {
  size: number; fills: Partial<Record<Skill, number>>; faded?: Partial<Record<Skill, boolean>>; stroke?: number; track?: string; color?: string;
}) {
  const r = size / 2 - stroke / 2 - 1; const c = 2 * Math.PI * r; const gap = 7; const seg = c / 4 - gap;
  return <Svg width={size} height={size} style={{ position: 'absolute', left: 0, top: 0 }}>
    {SKILLS.map((k, i) => {
      const f = Math.max(0, Math.min(1, fills[k] ?? 0));
      const rot = `rotate(${-90 + i * 90} ${size / 2} ${size / 2})`;
      return [
        <Circle key={`${k}t`} cx={size / 2} cy={size / 2} r={r} stroke={track} strokeWidth={stroke} fill="none" strokeDasharray={`${seg} ${c}`} strokeDashoffset={-gap / 2} transform={rot} />,
        f > 0 ? <Circle key={`${k}f`} cx={size / 2} cy={size / 2} r={r} stroke={color} strokeOpacity={faded?.[k] ? 0.4 : 1} strokeWidth={stroke} strokeLinecap="round" fill="none"
          strokeDasharray={`${seg * f} ${c}`} strokeDashoffset={-gap / 2} transform={rot} /> : null,
      ];
    })}
  </Svg>;
}

export function SignalBars({ level, size = 16, faded = false, dim = '#D9DCE5' }: { level: number; size?: number; faded?: boolean; dim?: string }) {
  const w = size / 5.2; const gap = w * .4; const W = 4 * w + 3 * gap;
  return <Svg width={W} height={size} accessibilityLabel={`Bilik siqnalı ${level}/4`}>
    {[0, 1, 2, 3].map(k => {
      const h = size * (.35 + .65 * (k + 1) / 4); const x = k * (w + gap); const y = size - h;
      if (faded && k === level) return <Rect key={k} x={x + .6} y={y + .6} width={w - 1.2} height={h - 1.2} rx={w / 3} fill="none" stroke={RING} strokeWidth={1.2} strokeDasharray="2 1.5" />;
      return <Rect key={k} x={x} y={y} width={w} height={h} rx={w / 3} fill={k < level ? RING : dim} />;
    })}
  </Svg>;
}
