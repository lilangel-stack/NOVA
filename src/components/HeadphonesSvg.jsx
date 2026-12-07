import { useId } from 'react';

/**
 * High-craft inline SVG product illustration for NOVA PRO.
 * Original industrial design inspired by brushed anodized aluminum,
 * precision micro-perforated acoustic grilles, and matte acoustic cushions.
 *
 * Uses zero heavy SVG blur filters to keep 60 fps transforms smooth on mobile.
 *
 * @param {object} props
 * @param {'front'|'side'|'detail'|'exploded'} [props.view='front']
 * @param {boolean} [props.rimLight=false] - Enhances silver edge lighting (S7 CTA)
 * @param {string} [props.className='']
 * @param {string} [props.ariaLabel='Audífonos NOVA PRO']
 * @param {boolean} [props.decorative=false]
 */
export default function HeadphonesSvg({
  view = 'front',
  rimLight = false,
  className = '',
  style,
  ariaLabel = 'Audífonos NOVA PRO',
  decorative = false,
}) {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, '');

  const accessibilityProps = decorative
    ? { 'aria-hidden': true, focusable: 'false' }
    : { role: 'img', 'aria-label': ariaLabel };

  if (view === 'side') {
    return (
      <SideViewSvg
        uid={uid}
        className={className}
        style={style}
        accessibilityProps={accessibilityProps}
        ariaLabel={ariaLabel}
        decorative={decorative}
      />
    );
  }

  if (view === 'detail') {
    return (
      <DetailViewSvg
        uid={uid}
        className={className}
        style={style}
        accessibilityProps={accessibilityProps}
        ariaLabel={ariaLabel}
        decorative={decorative}
      />
    );
  }

  if (view === 'exploded') {
    return (
      <ExplodedViewSvg
        uid={uid}
        className={className}
        style={style}
        accessibilityProps={accessibilityProps}
        ariaLabel={ariaLabel}
        decorative={decorative}
      />
    );
  }

  return (
    <FrontViewSvg
      uid={uid}
      rimLight={rimLight}
      className={className}
      style={style}
      accessibilityProps={accessibilityProps}
      ariaLabel={ariaLabel}
      decorative={decorative}
    />
  );
}

/* -------------------------------------------------------------------------- */
/* 1. FRONT / THREE-QUARTER STUDIO VIEW (Hero, Product Reveal, Final CTA)     */
/* -------------------------------------------------------------------------- */
function FrontViewSvg({
  uid,
  rimLight,
  className,
  style,
  accessibilityProps,
  ariaLabel,
  decorative,
}) {
  return (
    <svg
      viewBox="0 0 640 680"
      width="640"
      height="680"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
      {...accessibilityProps}
    >
      {!decorative && <title>{ariaLabel}</title>}
      <defs>
        {/* Brushed silver aluminum linear gradient */}
        <linearGradient id={`${uid}-silver-v`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F2F2F7" />
          <stop offset="28%" stopColor="#C7C7CC" />
          <stop offset="56%" stopColor="#7A7A80" />
          <stop offset="82%" stopColor="#D8D8DF" />
          <stop offset="100%" stopColor="#8E8E93" />
        </linearGradient>

        {/* Horizontal machined metal sheen */}
        <linearGradient id={`${uid}-silver-h`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#5C5C62" />
          <stop offset="22%" stopColor="#E5E5EA" />
          <stop offset="50%" stopColor="#9A9AA0" />
          <stop offset="78%" stopColor="#F5F5F7" />
          <stop offset="100%" stopColor="#48484E" />
        </linearGradient>

        {/* Matte obsidian headband */}
        <linearGradient id={`${uid}-band-dark`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3A3A40" />
          <stop offset="35%" stopColor="#1D1D20" />
          <stop offset="75%" stopColor="#111114" />
          <stop offset="100%" stopColor="#2A2A2F" />
        </linearGradient>

        {/* Metallic spine reflection on top of headband */}
        <linearGradient id={`${uid}-spine`} x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor="#636368" />
          <stop offset="38%" stopColor="#EFEFF4" />
          <stop offset="58%" stopColor="#B4B4BA" />
          <stop offset="100%" stopColor="#525257" />
        </linearGradient>

        {/* Ear cushion soft radial shading */}
        <radialGradient id={`${uid}-cushion-l`} cx="42%" cy="38%" r="62%">
          <stop offset="0%" stopColor="#2C2C31" />
          <stop offset="55%" stopColor="#17171A" />
          <stop offset="85%" stopColor="#0D0D0F" />
          <stop offset="100%" stopColor="#222226" />
        </radialGradient>

        <radialGradient id={`${uid}-cushion-r`} cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#303036" />
          <stop offset="52%" stopColor="#17171A" />
          <stop offset="86%" stopColor="#0A0A0C" />
          <stop offset="100%" stopColor="#1F1F24" />
        </radialGradient>

        {/* Recessed acoustic inner driver mesh */}
        <radialGradient id={`${uid}-driver-mesh`} cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#29292E" />
          <stop offset="65%" stopColor="#141417" />
          <stop offset="100%" stopColor="#08080A" />
        </radialGradient>

        {/* Outer metallic earcup face */}
        <radialGradient id={`${uid}-cup-face`} cx="35%" cy="30%" r="72%">
          <stop offset="0%" stopColor="#F5F5F8" />
          <stop offset="34%" stopColor="#D1D1D6" />
          <stop offset="72%" stopColor="#8A8A91" />
          <stop offset="100%" stopColor="#54545A" />
        </radialGradient>

        {/* Subtle ambient studio backdrop glow */}
        <radialGradient id={`${uid}-halo`} cx="50%" cy="46%" r="48%">
          <stop
            offset="0%"
            stopColor="#E8E8ED"
            stopOpacity={rimLight ? '0.2' : '0.11'}
          />
          <stop
            offset="55%"
            stopColor="#8E8E93"
            stopOpacity={rimLight ? '0.07' : '0.03'}
          />
          <stop offset="100%" stopColor="#050505" stopOpacity="0" />
        </radialGradient>

        {/* Contact floor shadow */}
        <radialGradient id={`${uid}-shadow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#000000" stopOpacity="0.85" />
          <stop offset="65%" stopColor="#000000" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>

        {/* Micro-perforation texture for inner driver scrim */}
        <pattern
          id={`${uid}-mesh-dots`}
          width="8"
          height="8"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="2" cy="2" r="1.1" fill="#070709" opacity="0.7" />
          <circle cx="6" cy="6" r="1.1" fill="#070709" opacity="0.7" />
        </pattern>
      </defs>

      {/* Studio backdrop radial sheen */}
      <ellipse cx="320" cy="330" rx="280" ry="270" fill={`url(#${uid}-halo)`} />

      {/* Ground contact shadow */}
      <ellipse cx="320" cy="628" rx="190" ry="24" fill={`url(#${uid}-shadow)`} />

      {/* ------------------------------------------------------------------ */}
      {/* HEADBAND ARCH                                                      */}
      {/* ------------------------------------------------------------------ */}
      {/* Inner underside cushion of headband */}
      <path
        d="M126 300 C124 148, 212 72, 320 72 C428 72, 516 148, 514 300"
        stroke="#0F0F12"
        strokeWidth="54"
        strokeLinecap="round"
      />
      {/* Main sculpted dark polymer headband body */}
      <path
        d="M120 296 C116 134, 208 58, 320 58 C432 58, 524 134, 520 296"
        stroke={`url(#${uid}-band-dark)`}
        strokeWidth="44"
        strokeLinecap="round"
      />
      {/* Brushed silver central structural spine */}
      <path
        d="M124 268 C126 128, 214 54, 320 54 C426 54, 514 128, 516 268"
        stroke={`url(#${uid}-spine)`}
        strokeWidth="12"
        strokeLinecap="round"
        opacity="0.92"
      />
      {/* Specular rim highlight along outer edge */}
      <path
        d="M138 228 C148 118, 224 49, 320 49 C416 49, 492 118, 502 228"
        stroke="#FFFFFF"
        strokeOpacity={rimLight ? '0.68' : '0.38'}
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {/* ------------------------------------------------------------------ */}
      {/* LEFT TELESCOPING SLIDER & ARTICULATED YOKE (back plane)            */}
      {/* ------------------------------------------------------------------ */}
      {/* Anodized collar */}
      <path
        d="M99 258 L143 263 L140 284 L96 279 Z"
        fill={`url(#${uid}-silver-h)`}
      />
      {/* Articulated hinge block */}
      <rect
        x="97"
        y="281"
        width="42"
        height="72"
        rx="11"
        transform="rotate(-5 118 317)"
        fill={`url(#${uid}-silver-v)`}
        stroke="rgba(255,255,255,0.22)"
        strokeWidth="1"
      />
      {/* Hinge pivot precision pin */}
      <circle cx="117" cy="306" r="5.5" fill="#2A2A2F" stroke="#E8E8ED" strokeWidth="1.2" />
      <circle cx="117" cy="306" r="2" fill="#A1A1A6" />

      {/* ------------------------------------------------------------------ */}
      {/* LEFT EARCUP (angled slightly inward showing plush cushion)         */}
      {/* ------------------------------------------------------------------ */}
      <g transform="translate(0, 0)">
        {/* Outer aluminum shell behind left cushion */}
        <ellipse
          cx="154"
          cy="452"
          rx="86"
          ry="120"
          transform="rotate(-11 154 452)"
          fill={`url(#${uid}-silver-v)`}
        />
        <ellipse
          cx="154"
          cy="452"
          rx="84"
          ry="118"
          transform="rotate(-11 154 452)"
          stroke="rgba(255,255,255,0.28)"
          strokeWidth="1.2"
        />

        {/* Plush dark acoustic ear cushion */}
        <ellipse
          cx="198"
          cy="456"
          rx="88"
          ry="124"
          transform="rotate(-11 198 456)"
          fill={`url(#${uid}-cushion-l)`}
          stroke="rgba(255,255,255,0.06)"
          strokeWidth="1.2"
        />
        {/* Cushion rim contour highlight */}
        <ellipse
          cx="202"
          cy="456"
          rx="74"
          ry="108"
          transform="rotate(-11 202 456)"
          stroke="rgba(255,255,255,0.07)"
          strokeWidth="1"
        />

        {/* Recessed acoustic inner cavity */}
        <ellipse
          cx="212"
          cy="458"
          rx="42"
          ry="68"
          transform="rotate(-11 212 458)"
          fill={`url(#${uid}-driver-mesh)`}
        />
        <ellipse
          cx="212"
          cy="458"
          rx="42"
          ry="68"
          transform="rotate(-11 212 458)"
          fill={`url(#${uid}-mesh-dots)`}
        />
        {/* Subtle inner metallic acoustic ring */}
        <ellipse
          cx="212"
          cy="458"
          rx="41"
          ry="67"
          transform="rotate(-11 212 458)"
          stroke="rgba(200,200,206,0.18)"
          strokeWidth="1.2"
        />
      </g>

      {/* ------------------------------------------------------------------ */}
      {/* RIGHT EARCUP (hero foreground plane — machined aluminum face)      */}
      {/* ------------------------------------------------------------------ */}
      <g>
        {/* Right plush cushion (peeking on inner side) */}
        <ellipse
          cx="392"
          cy="472"
          rx="94"
          ry="130"
          transform="rotate(10 392 472)"
          fill={`url(#${uid}-cushion-r)`}
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="1.2"
        />

        {/* Outer metallic housing cylinder body */}
        <ellipse
          cx="434"
          cy="478"
          rx="104"
          ry="134"
          transform="rotate(10 434 478)"
          fill={`url(#${uid}-silver-v)`}
        />

        {/* Deep recessed dark acoustic accent channel */}
        <ellipse
          cx="458"
          cy="482"
          rx="86"
          ry="114"
          transform="rotate(10 458 482)"
          fill="#0D0D10"
          stroke="rgba(255,255,255,0.34)"
          strokeWidth="1.6"
        />

        {/* Chamfered inner brushed aluminum faceplate */}
        <ellipse
          cx="464"
          cy="484"
          rx="74"
          ry="100"
          transform="rotate(10 464 484)"
          fill={`url(#${uid}-cup-face)`}
          stroke="#F5F5F7"
          strokeOpacity="0.45"
          strokeWidth="1.4"
        />

        {/* Concentric hairline machining detail */}
        <ellipse
          cx="466"
          cy="484"
          rx="62"
          ry="84"
          transform="rotate(10 466 484)"
          stroke="rgba(20,20,24,0.22)"
          strokeWidth="1"
        />
        <ellipse
          cx="466"
          cy="484"
          rx="60"
          ry="81"
          transform="rotate(10 466 484)"
          stroke="rgba(255,255,255,0.38)"
          strokeWidth="0.9"
        />

        {/* Subtle geometric NOVA acoustic emblem mark (original minimal ring) */}
        <circle
          cx="467"
          cy="484"
          r="14"
          stroke="rgba(35,35,40,0.32)"
          strokeWidth="1.2"
        />
        <circle cx="467" cy="484" r="3" fill="rgba(35,35,40,0.38)" />

        {/* Right specular crescent light reflection */}
        <path
          d="M420 374 C462 356, 514 374, 535 426"
          stroke="#FFFFFF"
          strokeOpacity={rimLight ? '0.82' : '0.48'}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </g>

      {/* ------------------------------------------------------------------ */}
      {/* RIGHT TELESCOPING SLIDER & MACHINED YOKE (foreground)              */}
      {/* ------------------------------------------------------------------ */}
      {/* Metallic collar */}
      <path
        d="M489 256 L538 249 L542 272 L493 279 Z"
        fill={`url(#${uid}-silver-h)`}
      />
      {/* Precision machined yoke stem */}
      <path
        d="M494 277 L539 271 C545 270, 550 275, 551 282 L556 350 C557 360, 550 368, 540 370 L504 374 C495 375, 488 368, 488 359 L486 287 C486 281, 489 278, 494 277 Z"
        fill={`url(#${uid}-silver-v)`}
        stroke="rgba(255,255,255,0.36)"
        strokeWidth="1.2"
      />
      {/* Connecting yoke arm curving down to earcup housing */}
      <path
        d="M521 368 C525 398, 518 418, 498 430"
        stroke={`url(#${uid}-silver-h)`}
        strokeWidth="18"
        strokeLinecap="round"
      />
      {/* Precision pivot fastener */}
      <circle
        cx="504"
        cy="304"
        r="6.5"
        fill="#1E1E22"
        stroke="#E8E8ED"
        strokeWidth="1.4"
      />
      <circle cx="504" cy="304" r="2.2" fill="#C8C8CE" />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. SIDE PROFILE VIEW (Technology 40h Block, Design Ergonomics)             */
/* -------------------------------------------------------------------------- */
function SideViewSvg({
  uid,
  className,
  style,
  accessibilityProps,
  ariaLabel,
  decorative,
}) {
  return (
    <svg
      viewBox="0 0 520 640"
      width="520"
      height="640"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
      {...accessibilityProps}
    >
      {!decorative && <title>{ariaLabel}</title>}
      <defs>
        <linearGradient id={`${uid}-s-metal`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5F5F7" />
          <stop offset="40%" stopColor="#B8B8BF" />
          <stop offset="72%" stopColor="#6E6E74" />
          <stop offset="100%" stopColor="#D6D6DC" />
        </linearGradient>

        <linearGradient id={`${uid}-s-band`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#121215" />
          <stop offset="50%" stopColor="#2A2A30" />
          <stop offset="100%" stopColor="#141417" />
        </linearGradient>

        <radialGradient id={`${uid}-s-face`} cx="36%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#F2F2F7" />
          <stop offset="38%" stopColor="#C7C7CD" />
          <stop offset="78%" stopColor="#7C7C82" />
          <stop offset="100%" stopColor="#4A4A50" />
        </radialGradient>

        <linearGradient id={`${uid}-s-pad`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#0C0C0E" />
          <stop offset="45%" stopColor="#26262B" />
          <stop offset="100%" stopColor="#111114" />
        </linearGradient>

        <radialGradient id={`${uid}-s-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#E8E8ED" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#050505" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="265" cy="360" r="220" fill={`url(#${uid}-s-glow)`} />

      {/* Sculpted headband side profile */}
      <path
        d="M250 56 C292 56, 306 142, 300 244"
        stroke={`url(#${uid}-s-band)`}
        strokeWidth="44"
        strokeLinecap="round"
      />
      {/* Metallic outer spine edge */}
      <path
        d="M270 56 C308 66, 322 146, 316 244"
        stroke={`url(#${uid}-s-metal)`}
        strokeWidth="8"
        strokeLinecap="round"
      />

      {/* Telescoping brushed aluminum stem */}
      <rect
        x="284"
        y="236"
        width="28"
        height="118"
        rx="14"
        fill={`url(#${uid}-s-metal)`}
        stroke="rgba(255,255,255,0.34)"
        strokeWidth="1.2"
      />

      {/* Articulated C-yoke hugging the circular cup */}
      <path
        d="M298 320 C354 334, 384 388, 384 446 C384 504, 344 552, 286 560"
        stroke={`url(#${uid}-s-metal)`}
        strokeWidth="16"
        strokeLinecap="round"
      />

      {/* Ear cushion profile behind housing */}
      <rect
        x="148"
        y="324"
        width="76"
        height="244"
        rx="38"
        fill={`url(#${uid}-s-pad)`}
        stroke="rgba(255,255,255,0.08)"
        strokeWidth="1.2"
      />

      {/* Main circular aluminum earcup */}
      <circle
        cx="278"
        cy="446"
        r="122"
        fill={`url(#${uid}-s-metal)`}
        stroke="rgba(255,255,255,0.3)"
        strokeWidth="1.4"
      />

      {/* Dark recessed acoustic chamfer ring */}
      <circle cx="282" cy="446" r="102" fill="#0E0E11" />

      {/* Inner brushed aluminum faceplate */}
      <circle
        cx="284"
        cy="446"
        r="92"
        fill={`url(#${uid}-s-face)`}
        stroke="rgba(255,255,255,0.45)"
        strokeWidth="1.2"
      />

      {/* Fine concentric acoustic line */}
      <circle
        cx="284"
        cy="446"
        r="70"
        stroke="rgba(18,18,22,0.22)"
        strokeWidth="1"
      />

      {/* Subtle USB-C port & power LED detail on lower rim */}
      <rect
        x="268"
        y="558"
        width="26"
        height="7"
        rx="3.5"
        fill="#070709"
        stroke="rgba(255,255,255,0.28)"
        strokeWidth="1"
      />
      <circle cx="312" cy="558" r="2.6" fill="#E8E8ED" opacity="0.85" />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. MACRO DETAIL VIEW (Inspired by Ref 2: Perforated Grille + Yoke + Pad)   */
/* -------------------------------------------------------------------------- */
function DetailViewSvg({
  uid,
  className,
  style,
  accessibilityProps,
  ariaLabel,
  decorative,
}) {
  return (
    <svg
      viewBox="0 0 640 640"
      width="640"
      height="640"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
      {...accessibilityProps}
    >
      {!decorative && <title>{ariaLabel}</title>}
      <defs>
        {/* Micro-perforated precision metal grille pattern */}
        <pattern
          id={`${uid}-perf`}
          width="16"
          height="16"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(38)"
        >
          <rect width="16" height="16" fill="#18181C" />
          <circle cx="4" cy="4" r="2.7" fill="#050507" stroke="rgba(255,255,255,0.16)" strokeWidth="0.6" />
          <circle cx="12" cy="12" r="2.7" fill="#050507" stroke="rgba(255,255,255,0.16)" strokeWidth="0.6" />
          <circle cx="12" cy="4" r="2.4" fill="#060608" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5" />
          <circle cx="4" cy="12" r="2.4" fill="#060608" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5" />
        </pattern>

        {/* Woven acoustic fabric cushion texture */}
        <pattern
          id={`${uid}-fabric`}
          width="10"
          height="10"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(-24)"
        >
          <rect width="10" height="10" fill="#17171B" />
          <path d="M0 5 H10 M5 0 V10" stroke="rgba(255,255,255,0.045)" strokeWidth="1" />
          <circle cx="2.5" cy="2.5" r="0.8" fill="rgba(255,255,255,0.06)" />
          <circle cx="7.5" cy="7.5" r="0.8" fill="rgba(0,0,0,0.45)" />
        </pattern>

        {/* Machined aluminum bevel lighting */}
        <linearGradient id={`${uid}-d-yoke`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#636369" />
          <stop offset="28%" stopColor="#F5F5F7" />
          <stop offset="52%" stopColor="#A6A6AD" />
          <stop offset="76%" stopColor="#E4E4EA" />
          <stop offset="100%" stopColor="#525258" />
        </linearGradient>

        <linearGradient id={`${uid}-d-ring`} x1="15%" y1="5%" x2="85%" y2="95%">
          <stop offset="0%" stopColor="#E8E8ED" />
          <stop offset="45%" stopColor="#8E8E94" />
          <stop offset="78%" stopColor="#D6D6DC" />
          <stop offset="100%" stopColor="#44444A" />
        </linearGradient>

        {/* Directional vignette for macro studio drama */}
        <radialGradient id={`${uid}-d-vignette`} cx="38%" cy="38%" r="72%">
          <stop offset="0%" stopColor="#050505" stopOpacity="0" />
          <stop offset="68%" stopColor="#050505" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#050505" stopOpacity="0.92" />
        </radialGradient>

        <clipPath id={`${uid}-d-frame`}>
          <rect x="0" y="0" width="640" height="640" rx="20" />
        </clipPath>
      </defs>

      <g clipPath={`url(#${uid}-d-frame)`}>
        <rect width="640" height="640" fill="#060608" />

        {/* Acoustic fabric earpad sweeping across upper-right */}
        <circle
          cx="498"
          cy="148"
          r="292"
          fill={`url(#${uid}-fabric)`}
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="1.5"
        />

        {/* Polished aluminum cushion collar */}
        <circle
          cx="290"
          cy="430"
          r="348"
          fill="#0E0E12"
          stroke={`url(#${uid}-d-ring)`}
          strokeWidth="22"
        />

        {/* Precision micro-perforated acoustic grille band */}
        <circle
          cx="286"
          cy="438"
          r="330"
          fill={`url(#${uid}-perf)`}
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="1.5"
        />

        {/* Inner machined cup rim */}
        <circle
          cx="248"
          cy="476"
          r="242"
          fill="#0B0B0E"
          stroke={`url(#${uid}-d-ring)`}
          strokeWidth="26"
        />

        {/* Inner micro-mesh acoustic chamber */}
        <circle cx="242" cy="482" r="222" fill={`url(#${uid}-perf)`} opacity="0.88" />

        {/* Dramatic brushed aluminum yoke arm sweeping diagonally across */}
        <path
          d="M-12 -18 L142 218 C178 272, 240 282, 326 328 C446 392, 540 486, 658 632"
          stroke={`url(#${uid}-d-yoke)`}
          strokeWidth="58"
          strokeLinecap="round"
        />
        {/* Crisp specular highlight edge on the machined yoke */}
        <path
          d="M12 -12 L152 204 C188 258, 250 268, 336 314 C456 378, 550 472, 666 616"
          stroke="#FFFFFF"
          strokeOpacity="0.62"
          strokeWidth="3"
          strokeLinecap="round"
        />
        {/* Precision CNC seam line on stem */}
        <path
          d="M66 156 L124 122"
          stroke="#0A0A0D"
          strokeOpacity="0.72"
          strokeWidth="2.4"
        />

        {/* Studio macro vignette */}
        <rect width="640" height="640" fill={`url(#${uid}-d-vignette)`} />
      </g>
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. EXPLODED ENGINEERING VIEW (Inspired by Ref 4: Acoustic Architecture)    */
/* -------------------------------------------------------------------------- */
function ExplodedViewSvg({
  uid,
  className,
  style,
  accessibilityProps,
  ariaLabel,
  decorative,
}) {
  return (
    <svg
      viewBox="0 0 760 520"
      width="760"
      height="520"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
      {...accessibilityProps}
    >
      {!decorative && <title>{ariaLabel}</title>}
      <defs>
        <linearGradient id={`${uid}-e-metal`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5F5F7" />
          <stop offset="42%" stopColor="#B8B8C0" />
          <stop offset="76%" stopColor="#6C6C72" />
          <stop offset="100%" stopColor="#D8D8DF" />
        </linearGradient>

        <linearGradient id={`${uid}-e-dark`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#323238" />
          <stop offset="55%" stopColor="#16161A" />
          <stop offset="100%" stopColor="#0A0A0C" />
        </linearGradient>

        <radialGradient id={`${uid}-e-driver`} cx="40%" cy="38%" r="62%">
          <stop offset="0%" stopColor="#E8E8ED" />
          <stop offset="35%" stopColor="#A6A6AE" />
          <stop offset="70%" stopColor="#48484F" />
          <stop offset="100%" stopColor="#1A1A1E" />
        </radialGradient>

        <radialGradient id={`${uid}-e-glow`} cx="52%" cy="50%" r="48%">
          <stop offset="0%" stopColor="#D2D2D7" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#050505" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="380" cy="260" rx="340" ry="210" fill={`url(#${uid}-e-glow)`} />

      {/* Precision exploded axis guide line */}
      <line
        x1="76"
        y1="260"
        x2="690"
        y2="260"
        stroke="rgba(255,255,255,0.14)"
        strokeWidth="1"
        strokeDasharray="4 6"
      />

      {/* LAYER 1: Memory-foam acoustic earpad */}
      <g>
        <ellipse
          cx="120"
          cy="260"
          rx="54"
          ry="136"
          fill={`url(#${uid}-e-dark)`}
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1.4"
        />
        <ellipse
          cx="128"
          cy="260"
          rx="26"
          ry="84"
          fill="#060608"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="1"
        />
      </g>

      {/* LAYER 2: Acoustic baffle & micro-vent ring */}
      <g>
        <ellipse
          cx="236"
          cy="260"
          rx="48"
          ry="124"
          fill="#121216"
          stroke={`url(#${uid}-e-metal)`}
          strokeWidth="2.2"
        />
        <ellipse
          cx="239"
          cy="260"
          rx="34"
          ry="92"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="1.2"
          strokeDasharray="10 6"
        />
        <ellipse
          cx="241"
          cy="260"
          rx="22"
          ry="58"
          fill="#09090C"
          stroke="rgba(255,255,255,0.18)"
          strokeWidth="1"
        />
      </g>

      {/* LAYER 3: Dynamic transducer driver unit */}
      <g>
        <ellipse
          cx="346"
          cy="260"
          rx="32"
          ry="66"
          fill={`url(#${uid}-e-metal)`}
          stroke="rgba(255,255,255,0.42)"
          strokeWidth="1.4"
        />
        <ellipse
          cx="339"
          cy="260"
          rx="22"
          ry="48"
          fill={`url(#${uid}-e-driver)`}
        />
        <ellipse
          cx="333"
          cy="260"
          rx="11"
          ry="24"
          fill="#D8D8DF"
          stroke="rgba(0,0,0,0.35)"
          strokeWidth="1"
        />
      </g>

      {/* LAYER 4: Inner chamber + ANC DSP logic board */}
      <g>
        <ellipse
          cx="468"
          cy="260"
          rx="54"
          ry="128"
          fill="#111115"
          stroke="rgba(255,255,255,0.2)"
          strokeWidth="1.5"
        />
        {/* Stylised DSP microchip & acoustic traces */}
        <rect
          x="448"
          y="220"
          width="42"
          height="80"
          rx="6"
          fill="#1B1B20"
          stroke="rgba(232,232,237,0.34)"
          strokeWidth="1"
        />
        <rect
          x="458"
          y="244"
          width="22"
          height="32"
          rx="3"
          fill="#2D2D34"
          stroke="#C8C8CE"
          strokeWidth="1"
        />
        <path
          d="M469 220 V244 M469 276 V300 M448 260 H458 M480 260 H490"
          stroke="rgba(232,232,237,0.4)"
          strokeWidth="1"
        />
        {/* Yoke stem rising from chassis */}
        <path
          d="M482 134 C494 84, 520 46, 560 36"
          stroke={`url(#${uid}-e-metal)`}
          strokeWidth="14"
          strokeLinecap="round"
        />
      </g>

      {/* LAYER 5: Outer machined anodized aluminum cap */}
      <g>
        <ellipse
          cx="606"
          cy="260"
          rx="58"
          ry="132"
          fill={`url(#${uid}-e-metal)`}
          stroke="rgba(255,255,255,0.5)"
          strokeWidth="1.6"
        />
        <ellipse
          cx="612"
          cy="260"
          rx="44"
          ry="104"
          fill="#0E0E11"
          stroke="rgba(255,255,255,0.24)"
          strokeWidth="1.2"
        />
        <ellipse
          cx="616"
          cy="260"
          rx="36"
          ry="88"
          fill={`url(#${uid}-e-metal)`}
        />
        <circle cx="618" cy="260" r="10" stroke="rgba(16,16,20,0.35)" strokeWidth="1.2" />
      </g>
    </svg>
  );
}
