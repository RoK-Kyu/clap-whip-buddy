// Draws the chibi hoodie-gamer boss in any outfit.
// Returns the inside of an <svg viewBox="0 0 200 310">. Centre x = 100, feet on y = 300.
// Class names (legL, armFront, eyesOpen, mouth-open …) are what the animations in index.html hook into.
(function (root) {
  const SKIN = '#f6c9a0', SKIN_D = '#efbb90';

  function hair(o) {
    if (o.hairStyle === 'slick') {
      return `<path d="M42 118 Q40 58 100 56 Q160 58 158 118 Q150 86 100 84 Q70 84 60 100 L100 70 L80 92 Q60 96 42 118Z" fill="${o.hair}"/>
              <path d="M100 66 L92 92 L108 92Z" fill="${o.hair}"/>`;
    }
    return `<path d="M40 122 Q36 62 100 56 Q164 62 160 122 Q154 96 142 100 Q134 80 116 92 Q104 74 90 92 Q74 78 64 100 Q50 94 40 122Z" fill="${o.hair}"/>
            <path d="M92 58 Q100 40 112 50 Q104 50 100 60Z" fill="${o.hair}"/>`;
  }

  function hat(o) {
    switch (o.hat) {
      case 'headband':
        return `<rect x="40" y="96" width="120" height="13" rx="6" fill="${o.trim}"/>
                <path d="M42 102 Q24 108 16 124 Q30 114 40 110 Q30 126 30 140 Q38 120 46 108Z" fill="${o.trim}"/>
                <rect x="92" y="97" width="16" height="11" rx="2" fill="#cbd5e1"/>`;
      case 'tricorn':
        return `<path d="M30 100 Q100 26 170 100 Q134 86 100 94 Q66 86 30 100Z" fill="#1c1917" stroke="${o.trim}" stroke-width="3"/>
                <circle cx="100" cy="74" r="8" fill="#f5f5f4"/><circle cx="97" cy="73" r="2" fill="#1c1917"/><circle cx="103" cy="73" r="2" fill="#1c1917"/>`;
      case 'crown':
        return `<path d="M62 78 L60 44 L80 62 L100 34 L120 62 L140 44 L138 78Z" fill="#facc15" stroke="#b45309" stroke-width="2.5" stroke-linejoin="round"/>
                <circle cx="100" cy="66" r="5" fill="#ef4444"/><circle cx="78" cy="70" r="3.5" fill="#3b82f6"/><circle cx="122" cy="70" r="3.5" fill="#22c55e"/>`;
      case 'wizard':
        return `<path d="M52 92 L118 2 Q124 0 124 8 L150 92Z" fill="${o.top}" stroke="${o.dark}" stroke-width="2"/>
                <ellipse cx="100" cy="92" rx="68" ry="11" fill="${o.dark}"/>
                <path d="M108 40 l3 7 7 1 -5 5 1 7 -6 -3 -6 3 1 -7 -5 -5 7 -1z" fill="${o.trim}"/>
                <circle cx="96" cy="70" r="3" fill="${o.trim}"/><circle cx="128" cy="62" r="2.5" fill="${o.trim}"/>`;
      case 'beanie':
        return `<path d="M42 108 Q42 50 100 48 Q158 50 158 108Z" fill="${o.trim}"/>
                <rect x="38" y="98" width="124" height="16" rx="8" fill="#f8fafc"/>
                <path d="M50 80 h100 M50 66 h100" stroke="#f8fafc" stroke-width="3" stroke-dasharray="6 6"/>
                <circle cx="100" cy="44" r="11" fill="#f8fafc"/>`;
      case 'santa':
        return `<path d="M44 104 Q60 40 116 40 Q160 42 174 84 L156 104Z" fill="#dc2626"/>
                <rect x="38" y="96" width="124" height="17" rx="8.5" fill="#fff"/>
                <circle cx="174" cy="86" r="11" fill="#fff"/>`;
      case 'party':
        return `<g transform="rotate(14 100 70)">
                  <path d="M80 72 L100 6 L120 72Z" fill="#ec4899"/>
                  <path d="M86 52 L114 52 M91 36 L109 36 M95 22 L105 22" stroke="#facc15" stroke-width="5"/>
                  <circle cx="100" cy="6" r="7" fill="#22d3ee"/>
                </g>`;
      case 'lunar':
        return `<path d="M58 84 Q60 46 100 44 Q140 46 142 84Z" fill="#dc2626" stroke="#facc15" stroke-width="3"/>
                <circle cx="100" cy="42" r="7" fill="#facc15"/>
                <path d="M62 78 Q100 70 138 78" stroke="#facc15" stroke-width="3" fill="none"/>`;
      case 'hearts':
        return `<path d="M44 112 Q100 30 156 112" stroke="#db2777" stroke-width="6" fill="none"/>
                <path d="M70 62 L64 44 M130 62 L136 44" stroke="#db2777" stroke-width="3"/>
                <path d="M64 46 c-4 -10 -18 -6 -12 4 l12 12 12 -12 c6 -10 -8 -14 -12 -4z" fill="#ef4444"/>
                <path d="M136 46 c-4 -10 -18 -6 -12 4 l12 12 12 -12 c6 -10 -8 -14 -12 -4z" fill="#ef4444"/>`;
      case 'straw':
        return `<ellipse cx="100" cy="90" rx="82" ry="15" fill="#e8c76a" stroke="#b8923a" stroke-width="2"/>
                <path d="M58 90 Q60 46 100 46 Q140 46 142 90Z" fill="#e8c76a" stroke="#b8923a" stroke-width="2"/>
                <path d="M60 80 Q100 72 140 80 L141 88 Q100 80 59 88Z" fill="#ef4444"/>`;
      case 'rainhat':
        return `<path d="M34 108 Q38 48 100 48 Q162 48 166 108 Q172 118 184 120 L16 120 Q28 118 34 108Z" fill="${o.top}" stroke="${o.dark}" stroke-width="2"/>`;
      default: return '';
    }
  }

  function face(o) {
    let s = '';
    if (o.face === 'sunglasses') {
      s += `<g class="facewear"><rect x="64" y="122" width="32" height="22" rx="8" fill="#111"/><rect x="104" y="122" width="32" height="22" rx="8" fill="#111"/>
            <path d="M96 130 h8" stroke="#111" stroke-width="4"/><path d="M70 128 l8 -3" stroke="#fff" stroke-width="3" opacity=".7"/></g>`;
    } else if (o.face === 'eyepatch') {
      s += `<path d="M50 104 L150 140" stroke="#111" stroke-width="3"/><ellipse cx="121" cy="134" rx="15" ry="16" fill="#111"/>`;
    } else if (o.face === 'starglasses') {
      const star = (cx) => `<path d="M${cx} 116 l6 11 12 2 -9 8 2 12 -11 -6 -11 6 2 -12 -9 -8 12 -2z" fill="#facc15" stroke="#b45309" stroke-width="2"/>`;
      s += `<g class="facewear">${star(80)}${star(120)}</g>`;
    }
    return s;
  }

  function item(o) {
    switch (o.item) {
      case 'can': return `<rect x="58" y="220" width="15" height="24" rx="3" fill="#22c55e"/><rect x="58" y="220" width="15" height="5" rx="2" fill="#d1d5db"/><path d="M62 232 l4 -4 0 6 4 -4" stroke="#111" stroke-width="1.5" fill="none"/>`;
      case 'controller': return `<rect x="48" y="228" width="36" height="17" rx="8.5" fill="#1f2937"/><circle cx="76" cy="234" r="2.4" fill="#f43f5e"/><circle cx="80" cy="239" r="2.4" fill="#22d3ee"/><path d="M55 236.5 h8 M59 232.5 v8" stroke="#9ca3af" stroke-width="2.4"/>`;
      case 'goldController': return `<rect x="48" y="228" width="36" height="17" rx="8.5" fill="#facc15" stroke="#b45309" stroke-width="2"/><circle cx="76" cy="234" r="2.4" fill="#dc2626"/><circle cx="80" cy="239" r="2.4" fill="#2563eb"/><path d="M55 236.5 h8 M59 232.5 v8" stroke="#b45309" stroke-width="2.4"/>`;
      case 'shuriken': return `<path d="M66 222 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4z" fill="#94a3b8" stroke="#475569" stroke-width="1.5"/><circle cx="66" cy="236" r="2.5" fill="#1e293b"/>`;
      case 'wand': return `<path d="M66 244 L54 206" stroke="#7c2d12" stroke-width="4" stroke-linecap="round"/><path d="M53 196 l3 6 7 1 -5 5 1 7 -6 -3 -6 3 1 -7 -5 -5 7 -1z" fill="#fde047"/>`;
      case 'cocoa': return `<rect x="57" y="224" width="18" height="20" rx="4" fill="#f8fafc"/><path d="M75 229 q8 0 8 6 q0 6 -8 6" stroke="#f8fafc" stroke-width="3" fill="none"/><rect x="57" y="224" width="18" height="5" fill="#7c2d12"/><path d="M62 218 q-3 -5 0 -9 M70 218 q3 -5 0 -9" stroke="#fff" stroke-width="2" fill="none" opacity=".7"/>`;
      case 'candycane': return `<path d="M66 248 L66 214 Q66 202 76 202 Q86 202 86 212" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M66 248 L66 214 Q66 202 76 202 Q86 202 86 212" stroke="#dc2626" stroke-width="7" fill="none" stroke-dasharray="5 5" stroke-linecap="butt"/>`;
      case 'horn': return `<path d="M64 238 L44 220 L50 214Z" fill="#22d3ee"/><path d="M50 214 l-6 6" stroke="#ec4899" stroke-width="3"/>`;
      case 'envelope': return `<rect x="54" y="222" width="24" height="18" rx="2" fill="#dc2626" stroke="#facc15" stroke-width="2"/><circle cx="66" cy="231" r="4" fill="#facc15"/>`;
      case 'balloon': return `<path d="M66 238 Q58 210 62 180" stroke="#9ca3af" stroke-width="1.5" fill="none"/><path d="M62 182 c-6 -14 -26 -8 -18 6 l18 18 18 -18 c8 -14 -12 -20 -18 -6z" fill="#ef4444"/>`;
      case 'halohalo': return `<path d="M56 222 L76 222 L72 246 L60 246Z" fill="#e9d5ff" stroke="#a855f7" stroke-width="1.5"/><circle cx="66" cy="219" r="9" fill="#a855f7"/><circle cx="62" cy="214" r="3" fill="#fde047"/><path d="M72 214 L78 198" stroke="#ef4444" stroke-width="2"/>`;
      case 'umbrella': return `<path d="M66 246 L66 196" stroke="#1d4ed8" stroke-width="4" stroke-linecap="round"/><path d="M66 246 q0 6 -6 6" stroke="#1d4ed8" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M60 200 L66 188 L72 200 L70 232 L62 232Z" fill="#1d4ed8"/>`;
      case 'pumpkin': return `<ellipse cx="66" cy="242" rx="16" ry="13" fill="#f97316"/><path d="M54 232 Q66 210 78 232" stroke="#111" stroke-width="2" fill="none"/><path d="M59 238 l3 -3 3 3z M70 238 l3 -3 3 3z" fill="#111"/><path d="M59 246 q7 5 14 0" stroke="#111" stroke-width="2" fill="none"/>`;
      default: return '';
    }
  }

  function chest(o) {
    switch (o.chest) {
      case 'play': return `<circle cx="100" cy="206" r="10" fill="${o.trim}"/><path d="M97 201 L105 206 L97 211Z" fill="#fff"/>`;
      case 'belt': return `<rect x="72" y="226" width="56" height="9" fill="${o.trim}"/><path d="M128 230 l10 10 M128 230 l12 3" stroke="${o.trim}" stroke-width="4"/>`;
      case 'buttons': return `<circle cx="100" cy="200" r="3.5" fill="${o.trim}"/><circle cx="100" cy="216" r="3.5" fill="${o.trim}"/><circle cx="100" cy="232" r="3.5" fill="${o.trim}"/><path d="M100 184 v80" stroke="${o.dark}" stroke-width="2"/>`;
      case 'patch': return `<rect x="104" y="196" width="18" height="12" rx="2" fill="${o.trim}"/><circle cx="86" cy="204" r="7" fill="#ef4444"/><rect x="88" y="222" width="24" height="12" rx="3" fill="#9ca3af"/>`;
      case 'stars': return `<path d="M90 204 l2 5 5 1 -4 3 1 5 -4 -3 -4 3 1 -5 -4 -3 5 -1z M110 230 l2 5 5 1 -4 3 1 5 -4 -3 -4 3 1 -5 -4 -3 5 -1z" fill="${o.trim}"/><path d="M84 250 l2 4 4 1 -3 3 1 4 -4 -2 -4 2 1 -4 -3 -3 4 -1z" fill="${o.trim}"/>`;
      case 'tree': return `<path d="M100 194 L114 222 L86 222Z" fill="#22c55e" stroke="#fff" stroke-width="1.5"/><circle cx="96" cy="214" r="2.5" fill="#facc15"/><circle cx="105" cy="208" r="2.5" fill="#dc2626"/><path d="M100 190 l2 4 -4 0z" fill="#facc15"/><path d="M76 238 h48" stroke="#fff" stroke-width="3" stroke-dasharray="4 4"/>`;
      case 'fluff': return `<rect x="94" y="184" width="12" height="66" fill="#fff"/><rect x="70" y="240" width="60" height="12" rx="6" fill="#fff"/><rect x="88" y="226" width="24" height="9" fill="#111827"/><rect x="96" y="227" width="8" height="7" fill="#facc15"/>`;
      case 'sparkle': return `<path d="M100 196 l3 9 9 3 -9 3 -3 9 -3 -9 -9 -3 9 -3z" fill="${o.trim}"/><circle cx="86" cy="230" r="2" fill="${o.trim}"/><circle cx="116" cy="224" r="2" fill="${o.trim}"/>`;
      case 'frogs': return `<path d="M88 198 h24 M88 212 h24 M88 226 h24" stroke="${o.trim}" stroke-width="3" stroke-linecap="round"/><circle cx="100" cy="198" r="3" fill="${o.trim}"/><circle cx="100" cy="212" r="3" fill="${o.trim}"/><circle cx="100" cy="226" r="3" fill="${o.trim}"/>`;
      case 'heart': return `<path d="M100 222 l-12 -12 c-7 -9 6 -18 12 -8 c6 -10 19 -1 12 8z" fill="#ef4444" stroke="#fff" stroke-width="2"/>`;
      case 'flowers': return [[84, 200], [112, 210], [92, 232], [118, 238], [80, 222]].map(([x, y]) =>
        `<circle cx="${x}" cy="${y}" r="5" fill="${o.trim}"/><circle cx="${x}" cy="${y}" r="2" fill="#fff"/>`).join('');
      case 'bat': return `<path d="M100 214 q-6 -8 -18 -6 q6 4 4 8 q6 -2 8 4 q2 -4 6 -2 q4 -2 6 2 q2 -6 8 -4 q-2 -4 4 -8 q-12 -2 -18 6z" fill="${o.trim}"/>`;
      default: return '';
    }
  }

  function bossSVG(o) {
    const long = !!o.long;
    const bodyH = long ? 96 : 70;
    let s = '';

    // cape (behind everything)
    if (o.cape) s += `<path d="M70 186 Q54 240 46 290 Q100 300 154 290 Q146 240 130 186Z" fill="${o.cape}"/>`;
    if (o.collar === 'vampire') s += `<path d="M66 196 L38 140 Q60 160 84 178Z" fill="${o.trim}" stroke="${o.cape}" stroke-width="3"/><path d="M134 196 L162 140 Q140 160 116 178Z" fill="${o.trim}" stroke="${o.cape}" stroke-width="3"/>`;
    // hood behind the head
    if (o.hood) s += `<ellipse cx="100" cy="186" rx="44" ry="16" fill="${o.dark}"/>`;

    // legs (rotate around the hips for walking)
    const leg = (cls, x, hipX) => `<g class="${cls}" style="transform-origin:${hipX}px 246px">
        <rect x="${x}" y="240" width="14" height="50" rx="6" fill="${o.pants}"/>
        <ellipse cx="${x + 6}" cy="292" rx="12" ry="6.5" fill="${o.shoes}" stroke="#0003" stroke-width="1"/>
        <path d="M${x - 2} 290 h14" stroke="${o.trim}" stroke-width="2"/></g>`;
    s += leg('legL', 84, 91) + leg('legR', 102, 109);

    // back arm with held item
    s += `<g class="armBack">
        <path d="M76 198 L66 234" stroke="${o.top}" stroke-width="13" stroke-linecap="round"/>
        ${item(o)}
        <circle cx="66" cy="237" r="7.5" fill="${SKIN}"/></g>`;

    // body
    s += `<g class="torso">`;
    if (long) s += `<path d="M74 186 Q72 182 80 182 L120 182 Q128 182 126 186 L136 276 Q100 284 64 276Z" fill="${o.top}"/>
                    <path d="M64 276 Q100 284 136 276 L135 268 Q100 276 65 268Z" fill="${o.dark}"/>`;
    else s += `<rect x="72" y="182" width="56" height="${bodyH}" rx="20" fill="${o.top}"/>
               <rect x="72" y="242" width="56" height="10" rx="5" fill="${o.dark}"/>`;
    if (o.hood) s += `<rect x="84" y="222" width="32" height="15" rx="6" fill="${o.dark}"/>
                      <path d="M94 186 L92 208 M106 186 L108 208" stroke="#f8fafc" stroke-width="2.5" stroke-linecap="round"/>
                      <circle cx="92" cy="209" r="2.5" fill="#f8fafc"/><circle cx="108" cy="209" r="2.5" fill="#f8fafc"/>`;
    s += chest(o);
    if (o.collar === 'fur') s += `<path d="M64 192 Q100 176 136 192 Q132 204 120 198 Q110 206 100 198 Q90 206 80 198 Q68 204 64 192Z" fill="#f8fafc"/>
                                  <circle cx="82" cy="196" r="2" fill="#111"/><circle cx="118" cy="196" r="2" fill="#111"/>`;
    s += `</g>`;

    if (o.headphones === 'neck') s += `<path d="M74 184 Q100 206 126 184" stroke="#1f2937" stroke-width="6" fill="none"/>
        <circle cx="74" cy="186" r="9" fill="${o.trim}" stroke="#1f2937" stroke-width="3"/><circle cx="126" cy="186" r="9" fill="${o.trim}" stroke="#1f2937" stroke-width="3"/>`;

    // head
    s += `<g class="head">
      <circle cx="45" cy="130" r="10" fill="${SKIN_D}"/><circle cx="155" cy="130" r="10" fill="${SKIN_D}"/>
      <circle cx="100" cy="124" r="58" fill="${SKIN}"/>
      ${hair(o)}
      <g class="brows"><path d="M68 112 L92 119" stroke="#2b1a12" stroke-width="5" stroke-linecap="round"/>
        <path d="M132 112 L108 119" stroke="#2b1a12" stroke-width="5" stroke-linecap="round"/></g>
      <g class="eyesOpen"><g class="pupils">
        <g class="blinkEye"><ellipse cx="80" cy="136" rx="10.5" ry="13.5" fill="#2b1a12"/><circle cx="83.5" cy="130" r="4.2" fill="#fff"/><circle cx="77" cy="141" r="2" fill="#fff"/></g>
        <g class="blinkEye"><ellipse cx="120" cy="136" rx="10.5" ry="13.5" fill="#2b1a12"/><circle cx="123.5" cy="130" r="4.2" fill="#fff"/><circle cx="117" cy="141" r="2" fill="#fff"/></g>
      </g></g>
      <g class="eyesClosed"><path d="M70 138 Q80 144 90 138 M110 138 Q120 144 130 138" stroke="#2b1a12" stroke-width="4" fill="none" stroke-linecap="round"/></g>
      <ellipse cx="64" cy="156" rx="9" ry="5" fill="#ff7b7b" opacity=".45"/><ellipse cx="136" cy="156" rx="9" ry="5" fill="#ff7b7b" opacity=".45"/>
      <path class="mouth-closed" d="M93 162 Q101 168 108 160" stroke="#6b2a1a" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path class="mouth-open" d="M90 160 Q100 158 110 160 Q108 176 100 176 Q92 176 90 160Z" fill="#5a1a12"/>
      <ellipse class="mouth-o" cx="100" cy="166" rx="5" ry="6" fill="#5a1a12"/>
      <ellipse class="mouth-yawn" cx="100" cy="166" rx="9" ry="11" fill="#5a1a12"/>
      ${o.face === 'fangs' ? `<path d="M93 162 l3 7 3 -6 M101 162 l3 7 3 -6" fill="#fff" stroke="#fff" stroke-width="1"/>` : ''}
      ${face(o)}
      ${hat(o)}
      ${o.headphones === 'head' ? `<path d="M44 124 Q46 50 100 48 Q154 50 156 124" stroke="#1f2937" stroke-width="8" fill="none"/>
        <rect x="32" y="112" width="20" height="32" rx="9" fill="${o.trim}" stroke="#1f2937" stroke-width="3"/>
        <rect x="148" y="112" width="20" height="32" rx="9" fill="${o.trim}" stroke="#1f2937" stroke-width="3"/>
        <path d="M156 140 Q150 168 120 168" stroke="#1f2937" stroke-width="3" fill="none"/><circle cx="118" cy="168" r="4" fill="#1f2937"/>` : ''}
      ${o.hat === 'helmet' ? `<circle cx="100" cy="124" r="72" fill="rgba(186,230,253,.22)" stroke="#f8fafc" stroke-width="7"/>
        <path d="M54 94 Q68 70 92 62" stroke="#fff" stroke-width="5" fill="none" opacity=".75" stroke-linecap="round"/>
        <rect x="70" y="190" width="60" height="10" rx="5" fill="#d1d5db"/>` : ''}
    </g>`;

    // whip arm (rotates around the shoulder at 126,196)
    s += `<g class="armFront">
        <path class="restWhip" d="M150 246 Q174 268 162 286 Q156 300 190 300" stroke="#5b3a1e" stroke-width="4" fill="none" stroke-linecap="round"/>
        <path d="M126 196 L146 236" stroke="${o.top}" stroke-width="13" stroke-linecap="round"/>
        <path d="M142 230 L153 250" stroke="#3b2412" stroke-width="6" stroke-linecap="round"/>
        <circle cx="146" cy="238" r="8" fill="${SKIN}"/></g>`;
    return s;
  }

  root.bossSVG = bossSVG;
})(this);
