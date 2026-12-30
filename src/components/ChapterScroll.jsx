import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { buildWhatsAppUrl } from '../utils/links';

/**
 * "The Sarga Chapters" — a scroll-driven story built as one sticky stage.
 *
 * Scroll position on a 0..1 track drives every layer through a single eased
 * loop (`s += (goal - s) * (1 - e^(-dt / 120))`), so scrolling back up plays
 * the story in reverse for free. Each chapter gets a flat middle where its
 * line holds still to read, and a short exit/entry between chapters.
 *
 * The art is hand-drawn SVG (no external media). The roof line above the art
 * draws itself across the four service chapters and sits complete over the
 * finale — "under one roof", literally.
 *
 * Under `prefers-reduced-motion`, the stage is swapped for a plain stacked
 * list of the same chapters, fully readable with no scroll hijacking.
 */

const CHAPTERS = [
  {
    id: 'web',
    step: '01 / 04',
    kicker: 'Web Development',
    title: (
      <>
        A website that turns visitors into <em>WhatsApp messages.</em>
      </>
    ),
    sub: 'Fast, mobile-first pages from ₹7,999 — with WhatsApp enquiries built into every page.',
    Art: ArtWeb,
  },
  {
    id: 'social',
    step: '02 / 04',
    kicker: 'Social Media Management',
    title: (
      <>
        Content planned, designed and posted <em>every month.</em>
      </>
    ),
    sub: 'A steady content calendar from ₹7,999/mo — graphics, carousels, captions and posting handled.',
    Art: ArtSocial,
  },
  {
    id: 'design',
    step: '03 / 04',
    kicker: 'Graphic Design',
    title: (
      <>
        Logos, posters and menus that look like <em>one brand.</em>
      </>
    ),
    sub: 'Single posters and thumbnails from ₹599, or a full logo and brand kit done properly.',
    Art: ArtDesign,
  },
  {
    id: 'video',
    step: '04 / 04',
    kicker: 'Video Editing',
    title: (
      <>
        Reels and YouTube edits with <em>pacing that holds.</em>
      </>
    ),
    sub: 'From ₹899 — cuts, kinetic captions, sound and colour, edited from the footage you shoot.',
    Art: ArtVideo,
  },
  {
    id: 'roof',
    step: 'One studio',
    kicker: 'The whole roof',
    title: (
      <>
        One studio. Every chapter. <em>Under one roof.</em>
      </>
    ),
    sub: "No juggling four freelancers or chasing hand-offs. Tell us what you're building — we'll reply with a clear plan and price.",
    Art: ArtRoof,
    finale: true,
  },
];

const clamp01 = (value) => Math.min(1, Math.max(0, value));
const reducedMotionQuery = '(prefers-reduced-motion: reduce)';

function prefersReduced() {
  return typeof window !== 'undefined' && window.matchMedia(reducedMotionQuery).matches;
}

function RoofSvg({ pathRef }) {
  return (
    <svg
      className="chapter-roof"
      viewBox="0 0 560 470"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M44 142 Q280 4 516 142"
        fill="none"
        stroke="rgba(247,245,239,0.09)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        ref={pathRef}
        className="chapter-roof-line"
        d="M44 142 Q280 4 516 142"
        pathLength="1"
        fill="none"
        stroke="#E9BA66"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeDasharray="1"
        strokeDashoffset={pathRef ? 1 : 0}
      />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Art 01 — Web: a browser card with a WhatsApp order bubble           */
/* ------------------------------------------------------------------ */
function ArtWeb() {
  return (
    <svg viewBox="0 0 560 470" className="chapter-svg" aria-hidden="true" focusable="false">
      <ellipse cx="280" cy="422" rx="206" ry="11" fill="#000000" opacity="0.3" />

      <g className="ar" style={{ '--d': '0.03', '--y': '20px' }}>
        <rect x="72" y="142" width="416" height="272" rx="20" fill="#F7F5EF" />
        <path
          d="M72 162a20 20 0 0 1 20-20h376a20 20 0 0 1 20 20v20H72z"
          fill="#EDE8DE"
        />
        <circle cx="98" cy="162" r="4.5" fill="#C98328" />
        <circle cx="114" cy="162" r="4.5" fill="#E9BA66" />
        <circle cx="130" cy="162" r="4.5" fill="#91B79A" />
        <rect x="176" y="151" width="208" height="22" rx="11" fill="#FFFFFF" />
        <circle cx="192" cy="162" r="3.5" fill="#15452C" />
        <text x="202" y="166" className="fs-mono" fontSize="10.5" fill="#55524A">
          yourbusiness.com
        </text>
        <line x1="72" y1="182" x2="488" y2="182" stroke="#E2DDD2" strokeWidth="1" />

        <text x="98" y="226" className="fs-display" fontSize="23" fill="#161713">
          Your business,
        </text>
        <text x="98" y="253" className="fs-display" fontSize="23" fill="#161713">
          one tap away.
        </text>
        <rect x="98" y="268" width="176" height="8" rx="4" fill="#DDD6C8" />
        <rect x="98" y="284" width="132" height="8" rx="4" fill="#E6E1D6" />
        <rect x="98" y="308" width="162" height="38" rx="12" fill="#15452C" />
        <text
          x="179"
          y="332"
          textAnchor="middle"
          className="fs-sans"
          fontWeight="600"
          fontSize="13"
          fill="#FFFFFF"
        >
          Order on WhatsApp
        </text>

        <rect
          x="298"
          y="202"
          width="170"
          height="154"
          rx="14"
          fill="#FFFFFF"
          stroke="#E2DDD2"
          strokeWidth="1.5"
        />
        <rect x="312" y="216" width="44" height="7" rx="3.5" fill="#E9BA66" />
        {[0, 1, 2].map((row) => (
          <g key={row} transform={`translate(0 ${row * 40})`}>
            <circle cx="322" cy="244" r="9" fill="#EDF4EE" />
            <rect x="338" y="237" width="62" height="7" rx="3.5" fill="#161713" opacity="0.82" />
            <rect x="338" y="250" width="42" height="6" rx="3" fill="#D8D1C4" />
            <rect x="430" y="240" width="26" height="8" rx="4" fill="#F0D49E" />
          </g>
        ))}
      </g>

      <g className="ar ar-pop" style={{ '--d': '0.34', '--len': '0.16' }}>
        <rect
          x="302"
          y="344"
          width="196"
          height="50"
          rx="25"
          fill="#0F3422"
          stroke="#E9BA66"
          strokeWidth="1.5"
        />
        <circle cx="329" cy="369" r="14" fill="#E9BA66" />
        <path
          d="M323.5 369l4 4 7-8"
          fill="none"
          stroke="#0F3422"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text x="351" y="374" className="fs-sans" fontWeight="600" fontSize="13.5" fill="#F7F5EF">
          New order received
        </text>
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Art 02 — Social: a week filling in above a six-tile content grid    */
/* ------------------------------------------------------------------ */
function ArtSocial() {
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  return (
    <svg viewBox="0 0 560 470" className="chapter-svg" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id="a2-clip-scene">
          <rect x="218" y="172" width="124" height="124" rx="18" />
        </clipPath>
      </defs>

      {days.map((day, index) => {
        const x = 99 + index * 53;
        const filled = index < 5;
        const delay = (0.16 + index * 0.045).toFixed(2);
        return (
          <g key={`${day}-${index}`} className="ar" style={{ '--d': `${(0.03 + index * 0.02).toFixed(2)}`, '--y': '14px' }}>
            <rect
              x={x}
              y="122"
              width="44"
              height="30"
              rx="10"
              fill="rgba(247,245,239,0.06)"
              stroke="rgba(247,245,239,0.16)"
              strokeWidth="1"
            />
            {filled && (
              <rect
                x={x}
                y="122"
                width="44"
                height="30"
                rx="10"
                fill="#E9BA66"
                className="ar-fade"
                style={{ '--d': delay, '--len': '0.07' }}
              />
            )}
            <text
              x={x + 22}
              y="141"
              textAnchor="middle"
              className={`fs-mono${filled ? ' ar-fade-out' : ''}`}
              fontSize="11"
              fill="rgba(247,245,239,0.62)"
              style={filled ? { '--d': delay, '--len': '0.07' } : undefined}
            >
              {day}
            </text>
            {filled && (
              <text
                x={x + 22}
                y="141"
                textAnchor="middle"
                className="fs-mono ar-fade"
                fontSize="11"
                fontWeight="700"
                fill="#0B2819"
                style={{ '--d': delay, '--len': '0.07' }}
              >
                {day}
              </text>
            )}
          </g>
        );
      })}

      {/* Tile 1 — launch post */}
      <g className="ar ar-pop" style={{ '--d': '0.08' }}>
        <rect x="80" y="172" width="124" height="124" rx="18" fill="#15452C" />
        <text x="96" y="196" className="fs-mono" fontSize="9.5" fill="#E9BA66" letterSpacing="1.5">
          NEW DROP
        </text>
        <text x="96" y="232" className="fs-display" fontSize="24" fill="#F7F5EF">
          Fresh
        </text>
        <text x="96" y="257" className="fs-display" fontSize="24" fill="#F7F5EF">
          menu.
        </text>
        <circle cx="178" cy="268" r="14" fill="#E9BA66" />
        <path d="M174 268h8m-4-4v8" stroke="#0F3422" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* Tile 2 — photo-style scene */}
      <g className="ar ar-pop" style={{ '--d': '0.14' }}>
        <rect x="218" y="172" width="124" height="124" rx="18" fill="#E9BA66" />
        <g clipPath="url(#a2-clip-scene)">
          <circle cx="304" cy="206" r="15" fill="#F7F5EF" />
          <path d="M210 292c20-30 40-34 64-6 18 21 36 18 60-12v64H210z" fill="#15452C" />
          <path d="M210 302c24-16 48-14 76 2 16 9 32 8 48-2v44H210z" fill="#0F3422" />
        </g>
      </g>

      {/* Tile 3 — carousel */}
      <g className="ar ar-pop" style={{ '--d': '0.2' }}>
        <rect x="356" y="172" width="124" height="124" rx="18" fill="#F7F5EF" />
        <text x="372" y="195" className="fs-mono" fontSize="9" fill="#55524A" letterSpacing="1.2">
          CAROUSEL
        </text>
        <text x="372" y="234" className="fs-display" fontSize="34" fill="#15452C">
          01
        </text>
        <rect x="372" y="248" width="80" height="7" rx="3.5" fill="#161713" opacity="0.8" />
        <rect x="372" y="262" width="56" height="7" rx="3.5" fill="#D8D1C4" />
        <circle cx="375" cy="278" r="3" fill="#15452C" />
        <circle cx="385" cy="278" r="3" fill="#D8D1C4" />
        <circle cx="395" cy="278" r="3" fill="#D8D1C4" />
        <rect x="424" y="266" width="44" height="20" rx="10" fill="#15452C" />
        <text x="446" y="280" textAnchor="middle" className="fs-mono" fontSize="9" fill="#F7F5EF">
          1 / 5
        </text>
      </g>

      {/* Tile 4 — text card */}
      <g className="ar ar-pop" style={{ '--d': '0.26' }}>
        <rect x="80" y="308" width="124" height="124" rx="18" fill="#EDE8DE" />
        <text x="96" y="344" className="fs-display" fontSize="40" fill="#15452C">
          &ldquo;
        </text>
        <rect x="96" y="352" width="88" height="7" rx="3.5" fill="#161713" opacity="0.75" />
        <rect x="96" y="366" width="70" height="7" rx="3.5" fill="#161713" opacity="0.55" />
        <rect x="96" y="380" width="48" height="7" rx="3.5" fill="#161713" opacity="0.35" />
        <circle cx="104" cy="408" r="9" fill="#E9BA66" />
        <rect x="118" y="401" width="40" height="6" rx="3" fill="#B8B0A1" />
        <rect x="118" y="411" width="26" height="5" rx="2.5" fill="#C9C2B5" />
      </g>

      {/* Tile 5 — reel cover */}
      <g className="ar ar-pop" style={{ '--d': '0.32' }}>
        <rect x="218" y="308" width="124" height="124" rx="18" fill="#161713" />
        <circle cx="280" cy="356" r="22" fill="#E9BA66" />
        <path d="M273 345l15 11-15 11z" fill="#161713" />
        <rect x="236" y="398" width="88" height="6" rx="3" fill="#F7F5EF" opacity="0.28" />
        <rect x="236" y="398" width="52" height="6" rx="3" fill="#E9BA66" />
        <text x="326" y="330" textAnchor="end" className="fs-mono" fontSize="9" fill="#F7F5EF" opacity="0.6">
          0:22
        </text>
      </g>

      {/* Tile 6 — call to action */}
      <g className="ar ar-pop" style={{ '--d': '0.38' }}>
        <rect x="356" y="308" width="124" height="124" rx="18" fill="#E9BA66" />
        <text x="372" y="342" className="fs-display" fontSize="21" fill="#161713">
          Book
        </text>
        <text x="372" y="366" className="fs-display" fontSize="21" fill="#161713">
          a table
        </text>
        <circle cx="452" cy="404" r="17" fill="#15452C" />
        <path
          d="M445 404h13m-5-5l5 5-5 5"
          fill="none"
          stroke="#F7F5EF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Art 03 — Design: a brand board — poster, palette, type, posters     */
/* ------------------------------------------------------------------ */
function ArtDesign() {
  const swatches = ['#F7F5EF', '#E9BA66', '#15452C', '#161713'];
  return (
    <svg viewBox="0 0 560 470" className="chapter-svg" aria-hidden="true" focusable="false">
      {/* Brand poster */}
      <g className="ar" style={{ '--d': '0.03', '--y': '22px' }}>
        <rect x="72" y="142" width="188" height="280" rx="18" fill="#F7F5EF" />
        <path d="M100 262 L100 206 A46 46 0 0 1 192 206 L192 262 Z" fill="#15452C" />
        <circle cx="146" cy="206" r="13" fill="#E9BA66" />
        <text x="98" y="300" className="fs-display" fontSize="30" fill="#161713">
          Your
        </text>
        <text x="98" y="330" className="fs-display" fontSize="30" fill="#161713">
          Brand.
        </text>
        <rect x="98" y="346" width="118" height="7" rx="3.5" fill="#D8D1C4" />
        <rect x="98" y="360" width="84" height="7" rx="3.5" fill="#E4DFD4" />
        <rect x="98" y="380" width="100" height="24" rx="12" fill="#FBF4E7" stroke="#E2DDD2" />
        <text
          x="148"
          y="395.5"
          textAnchor="middle"
          className="fs-mono"
          fontSize="8.5"
          fill="#15452C"
          letterSpacing="0.8"
        >
          LOGO · MENU
        </text>
      </g>

      {/* Palette */}
      {swatches.map((color, index) => (
        <g
          key={color}
          className="ar ar-pop"
          style={{ '--d': (0.12 + index * 0.06).toFixed(2) }}
        >
          <rect
            x={288 + index * 54}
            y="142"
            width="48"
            height="72"
            rx="14"
            fill={color}
            stroke={index === 0 ? '#E2DDD2' : 'rgba(247,245,239,0.22)'}
            strokeWidth="1"
          />
        </g>
      ))}

      {/* Type specimen */}
      <g className="ar ar-pop" style={{ '--d': '0.3' }}>
        <rect x="288" y="228" width="210" height="86" rx="16" fill="#F7F5EF" />
        <text x="304" y="286" className="fs-display" fontSize="46" fill="#161713">
          Aa
        </text>
        <text x="388" y="262" className="fs-sans" fontWeight="600" fontSize="11.5" fill="#161713">
          Bricolage
        </text>
        <text x="388" y="278" className="fs-sans" fontWeight="500" fontSize="11" fill="#55524A">
          Onest · Mono
        </text>
        <rect x="388" y="288" width="84" height="5" rx="2.5" fill="#E2DDD2" />
      </g>

      {/* Mini posters */}
      <g className="ar ar-pop" style={{ '--d': '0.36' }}>
        <rect x="288" y="330" width="98" height="110" rx="14" fill="#E9BA66" />
        <text x="302" y="360" className="fs-display" fontSize="18" fill="#161713">
          Open
        </text>
        <text x="302" y="380" className="fs-display" fontSize="18" fill="#161713">
          Daily
        </text>
        <rect x="302" y="392" width="30" height="3" rx="1.5" fill="#161713" />
        <circle cx="362" cy="414" r="10" fill="#15452C" />
      </g>
      <g className="ar ar-pop" style={{ '--d': '0.42' }}>
        <rect x="400" y="330" width="98" height="110" rx="14" fill="#15452C" />
        <text x="414" y="360" className="fs-display" fontSize="18" fill="#F7F5EF">
          New
        </text>
        <text x="414" y="380" className="fs-display" fontSize="18" fill="#F7F5EF">
          Menu
        </text>
        <rect x="414" y="392" width="30" height="3" rx="1.5" fill="#E9BA66" />
        <circle cx="472" cy="414" r="10" fill="#E9BA66" />
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Art 04 — Video: a reel phone beside a scrubbing timeline            */
/* ------------------------------------------------------------------ */
function ArtVideo() {
  const bars = [6, 12, 16, 9, 14, 7, 11, 15, 8, 13, 6, 10, 14, 8, 12];
  return (
    <svg viewBox="0 0 560 470" className="chapter-svg" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="a4-reel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#15452C" />
          <stop offset="0.55" stopColor="#1E6040" />
          <stop offset="1" stopColor="#DF9E3B" />
        </linearGradient>
        <clipPath id="a4-screen">
          <rect x="131" y="139" width="140" height="272" rx="19" />
        </clipPath>
      </defs>

      {/* Reel phone */}
      <g className="ar" style={{ '--d': '0.03', '--y': '22px' }}>
        <rect
          x="122"
          y="130"
          width="158"
          height="290"
          rx="26"
          fill="#0B2819"
          stroke="rgba(247,245,239,0.22)"
          strokeWidth="1.5"
        />
        <g clipPath="url(#a4-screen)">
          <rect x="131" y="139" width="140" height="272" fill="url(#a4-reel)" />
          <circle cx="248" cy="186" r="44" fill="#F7F5EF" opacity="0.1" />
          <circle cx="160" cy="336" r="52" fill="#0B2819" opacity="0.22" />
        </g>
        <text x="146" y="162" className="fs-mono" fontSize="9.5" fill="#F7F5EF" opacity="0.8" letterSpacing="1.4">
          REEL
        </text>
        <text x="256" y="162" textAnchor="end" className="fs-mono" fontSize="9.5" fill="#F7F5EF" opacity="0.8">
          0:22
        </text>

        <circle cx="201" cy="252" r="27" fill="#F7F5EF" />
        <path d="M194 239l20 13-20 13z" fill="#0B2819" />

        <rect x="142" y="350" width="92" height="24" rx="8" fill="#071B11" opacity="0.72" />
        <text
          x="188"
          y="366"
          textAnchor="middle"
          className="fs-sans"
          fontWeight="600"
          fontSize="11"
          fill="#F7F5EF"
        >
          caption
        </text>
        <rect x="142" y="390" width="118" height="3.5" rx="1.75" fill="#F7F5EF" opacity="0.3" />
        <rect
          x="142"
          y="390"
          width="118"
          height="3.5"
          rx="1.75"
          fill="#E9BA66"
          className="ar-fill-x"
        />
        <rect x="184" y="401" width="34" height="3.5" rx="1.75" fill="#F7F5EF" opacity="0.5" />
      </g>

      {/* Timeline editor */}
      <g className="ar" style={{ '--d': '0.1', '--y': '20px' }}>
        <rect
          x="304"
          y="156"
          width="158"
          height="218"
          rx="16"
          fill="#0F3422"
          stroke="rgba(247,245,239,0.16)"
          strokeWidth="1.2"
        />
        <circle cx="322" cy="176" r="3" fill="#F7F5EF" opacity="0.35" />
        <circle cx="333" cy="176" r="3" fill="#F7F5EF" opacity="0.35" />
        <circle cx="344" cy="176" r="3" fill="#F7F5EF" opacity="0.35" />
        <text
          x="446"
          y="179"
          textAnchor="end"
          className="fs-mono"
          fontSize="8.5"
          fill="#F7F5EF"
          opacity="0.55"
          letterSpacing="1.2"
        >
          TIMELINE
        </text>

        <rect x="318" y="196" width="130" height="22" rx="6" fill="rgba(247,245,239,0.07)" />
        <rect x="318" y="232" width="130" height="22" rx="6" fill="rgba(247,245,239,0.07)" />
        <rect x="318" y="268" width="130" height="22" rx="6" fill="rgba(247,245,239,0.07)" />

        {/* Video track */}
        <rect x="322" y="199" width="48" height="16" rx="4" fill="#E9BA66" />
        <rect x="374" y="199" width="36" height="16" rx="4" fill="#F7F5EF" opacity="0.82" />
        <rect x="414" y="199" width="30" height="16" rx="4" fill="#91B79A" />

        {/* Audio waveform */}
        {bars.map((height, index) => (
          <rect
            key={index}
            x={322 + index * 8}
            y={243 - height / 2}
            width="3"
            height={height}
            rx="1.5"
            fill="#F0D49E"
            opacity="0.75"
            className="ar-fade"
            style={{ '--d': (0.2 + index * 0.012).toFixed(2), '--len': '0.1' }}
          />
        ))}

        {/* Caption track */}
        <rect x="322" y="274" width="36" height="10" rx="5" fill="#F7F5EF" opacity="0.6" />
        <rect x="362" y="274" width="40" height="10" rx="5" fill="#F7F5EF" opacity="0.6" />
        <rect x="406" y="274" width="26" height="10" rx="5" fill="#F7F5EF" opacity="0.6" />

        {/* Playhead */}
        <g className="ar-playhead">
          <line x1="322" y1="190" x2="322" y2="298" stroke="#E9BA66" strokeWidth="2" />
          <circle cx="322" cy="190" r="4" fill="#E9BA66" />
        </g>
      </g>

      <text
        x="201"
        y="442"
        textAnchor="middle"
        className="fs-mono"
        fontSize="10.5"
        fill="#F7F5EF"
        opacity="0.55"
        letterSpacing="1"
      >
        00:22 / 00:30 · 9:16
      </text>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Art 05 — Finale: four chapters tucked under one roof                */
/* ------------------------------------------------------------------ */
function ArtRoof() {
  const tiles = [
    { x: 72, fill: '#15452C', stroke: 'none' },
    { x: 180, fill: '#E9BA66', stroke: 'none' },
    { x: 288, fill: '#F7F5EF', stroke: 'none' },
    { x: 396, fill: '#161713', stroke: 'rgba(247,245,239,0.2)' },
  ];

  return (
    <svg viewBox="0 0 560 470" className="chapter-svg" aria-hidden="true" focusable="false">
      {/* Keystone dot where the roof peaks */}
      <circle
        cx="280"
        cy="73"
        r="6"
        fill="#F7F5EF"
        stroke="#E9BA66"
        strokeWidth="3"
        className="ar-fade"
        style={{ '--d': '0.3', '--len': '0.12' }}
      />

      {/* Tile 1 — Web */}
      <g className="ar ar-pop" style={{ '--d': '0.06' }}>
        <rect x="72" y="204" width="92" height="92" rx="22" fill={tiles[0].fill} />
        <rect
          x="98"
          y="234"
          width="40"
          height="32"
          rx="6"
          fill="none"
          stroke="#F7F5EF"
          strokeWidth="2.4"
        />
        <line x1="98" y1="243" x2="138" y2="243" stroke="#F7F5EF" strokeWidth="2.4" />
        <circle cx="104" cy="238.5" r="1.5" fill="#F7F5EF" />
        <circle cx="109" cy="238.5" r="1.5" fill="#E9BA66" />
        <rect x="108" y="251" width="20" height="5" rx="2.5" fill="#E9BA66" />
      </g>

      {/* Tile 2 — Social */}
      <g className="ar ar-pop" style={{ '--d': '0.13' }}>
        <rect x="180" y="204" width="92" height="92" rx="22" fill={tiles[1].fill} />
        <rect x="200" y="232" width="32" height="24" rx="9" fill="#0B2819" />
        <path d="M206 256l6 8v-8z" fill="#0B2819" />
        <circle cx="208" cy="244" r="1.8" fill="#E9BA66" />
        <circle cx="216" cy="244" r="1.8" fill="#E9BA66" />
        <circle cx="224" cy="244" r="1.8" fill="#E9BA66" />
        <rect x="222" y="250" width="32" height="24" rx="9" fill="#F7F5EF" />
        <path d="M246 274l-2-8h8z" fill="#F7F5EF" />
        <rect x="230" y="258" width="16" height="3" rx="1.5" fill="#0F3422" />
        <rect x="230" y="264" width="10" height="3" rx="1.5" fill="#15452C" opacity="0.5" />
      </g>

      {/* Tile 3 — Design */}
      <g className="ar ar-pop" style={{ '--d': '0.2' }}>
        <rect x="288" y="204" width="92" height="92" rx="22" fill={tiles[2].fill} />
        <circle cx="325" cy="254" r="13" fill="#E9BA66" />
        <circle cx="335" cy="244" r="13" fill="#15452C" opacity="0.88" />
        <circle cx="345" cy="255" r="13" fill="#161713" opacity="0.82" />
      </g>

      {/* Tile 4 — Video */}
      <g className="ar ar-pop" style={{ '--d': '0.27' }}>
        <rect
          x="396"
          y="204"
          width="92"
          height="92"
          rx="22"
          fill={tiles[3].fill}
          stroke={tiles[3].stroke}
          strokeWidth="1.2"
        />
        <circle cx="442" cy="250" r="20" fill="#E9BA66" />
        <path d="M436 241l16 9-16 9z" fill="#161713" />
      </g>

      <g className="ar" style={{ '--d': '0.34', '--y': '12px' }}>
        <text x="118" y="322" textAnchor="middle" className="fs-mono" fontSize="10.5" fill="#F7F5EF" opacity="0.72" letterSpacing="1">
          WEB
        </text>
        <text x="226" y="322" textAnchor="middle" className="fs-mono" fontSize="10.5" fill="#F7F5EF" opacity="0.72" letterSpacing="1">
          SOCIAL
        </text>
        <text x="334" y="322" textAnchor="middle" className="fs-mono" fontSize="10.5" fill="#F7F5EF" opacity="0.72" letterSpacing="1">
          DESIGN
        </text>
        <text x="442" y="322" textAnchor="middle" className="fs-mono" fontSize="10.5" fill="#F7F5EF" opacity="0.72" letterSpacing="1">
          VIDEO
        </text>

        <rect x="216" y="350" width="40" height="40" rx="12" fill="#E9BA66" />
        <text x="236" y="378" textAnchor="middle" className="fs-display" fontSize="24" fill="#161713">
          S
        </text>
        <text x="270" y="379" className="fs-display" fontSize="27" fill="#F7F5EF">
          Sarga.
        </text>
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Static (reduced-motion) rendering                                   */
/* ------------------------------------------------------------------ */
function StaticChapters() {
  const whatsappHref = buildWhatsAppUrl(
    SITE_CONFIG.whatsappNumberRaw,
    `Hi ${SITE_CONFIG.studioName}! I'd like to discuss a project.`
  );

  return (
    <section id="story" className="chapter-static border-b border-hairline bg-forest-950 text-paper">
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-ochre-300">
          The Sarga Chapters
        </p>
        <h2 className="mt-3 max-w-3xl font-display text-3xl font-bold leading-[1.04] tracking-[-0.03em] text-paper sm:text-4xl lg:text-[2.6rem]">
          One studio. Every chapter. Under one roof.
        </h2>

        <ol className="mt-10 space-y-10">
          {CHAPTERS.map((chapter) => {
            const { Art } = chapter;
            return (
              <li
                key={chapter.id}
                className="grid grid-cols-1 items-center gap-6 border-t border-white/10 pt-10 lg:grid-cols-12 lg:gap-10"
              >
                <div className="min-w-0 lg:col-span-5">
                  <div className="chapter-static-art">
                    <div className="chapter-art-stage">
                      <div className="chapter-art is-static" style={{ '--lp': 1 }}>
                        <Art />
                      </div>
                      <RoofSvg />
                    </div>
                  </div>
                </div>
                <div className="min-w-0 lg:col-span-7">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-ochre-300">
                    {chapter.step} · {chapter.kicker}
                  </p>
                  <h3 className="mt-3 font-display text-2xl font-bold leading-[1.08] tracking-[-0.02em] text-paper sm:text-3xl">
                    {chapter.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-paper/70">
                    {chapter.sub}
                  </p>
                  {chapter.finale && (
                    <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                      <a
                        href="#quote"
                        className="btn-press inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-ochre-300 px-6 text-sm font-semibold text-forest-950 hover:bg-ochre-200 sm:w-auto sm:flex-1"
                      >
                        <span>Get a free quote</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-press inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/[0.04] px-6 text-sm font-semibold text-paper hover:bg-white/10 sm:w-auto sm:flex-1"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>WhatsApp us</span>
                      </a>
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Animated scroll stage                                               */
/* ------------------------------------------------------------------ */
export default function ChapterScroll() {
  const [reduced, setReduced] = useState(prefersReduced);
  const [activeIndex, setActiveIndex] = useState(0);

  const sectionRef = useRef(null);
  const artRefs = useRef([]);
  const textRefs = useRef([]);
  const segRefs = useRef([]);
  const roofRef = useRef(null);

  const whatsappHref = buildWhatsAppUrl(
    SITE_CONFIG.whatsappNumberRaw,
    `Hi ${SITE_CONFIG.studioName}! I'd like to discuss a project.`
  );

  useEffect(() => {
    const mq = window.matchMedia(reducedMotionQuery);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  useLayoutEffect(() => {
    if (reduced) return undefined;
    const section = sectionRef.current;
    if (!section) return undefined;

    const count = CHAPTERS.length;
    const serviceCount = count - 1;

    let range = 1;
    let eased = null;
    let raf = 0;
    let lastTime = 0;
    let visible = false;
    let currentIndex = -1;

    const measureRange = () => {
      range = Math.max(1, section.offsetHeight - window.innerHeight);
    };

    const readGoal = () => {
      const top = section.getBoundingClientRect().top;
      return clamp01(-top / range);
    };

    const render = (progress) => {
      const gx = clamp01(progress) * count;

      for (let i = 0; i < count; i += 1) {
        const local = clamp01(gx - i).toFixed(4);
        const art = artRefs.current[i];
        const text = textRefs.current[i];
        if (art) art.style.setProperty('--lp', local);
        if (text) text.style.setProperty('--lp', local);
        const seg = segRefs.current[i];
        if (seg) seg.style.transform = `scaleX(${local})`;
      }

      if (roofRef.current) {
        const roofProgress = clamp01(gx / serviceCount);
        roofRef.current.style.strokeDashoffset = String(1 - roofProgress);
      }

      const nextIndex = Math.min(count - 1, Math.floor(gx));
      if (nextIndex !== currentIndex) {
        currentIndex = nextIndex;
        setActiveIndex(nextIndex);
      }
    };

    const tick = (now) => {
      if (!visible) return;
      const dt = Math.min(48, Math.max(0, now - lastTime)) || 16;
      lastTime = now;

      const goal = readGoal();
      if (eased === null) {
        eased = goal;
      } else {
        eased += (goal - eased) * (1 - Math.exp(-dt / 120));
        if (Math.abs(goal - eased) < 0.0004) eased = goal;
      }

      render(eased);
      raf = window.requestAnimationFrame(tick);
    };

    const start = () => {
      if (visible) return;
      visible = true;
      measureRange();
      eased = readGoal();
      lastTime = 0;
      render(eased);
      raf = window.requestAnimationFrame(tick);
    };

    const stop = (settle = false) => {
      visible = false;
      if (raf) window.cancelAnimationFrame(raf);
      raf = 0;
      // Snap the stage to its resting state so off-screen text never stays
      // half-faded (or active) after skipping quickly past the section.
      if (settle && sectionRef.current) {
        measureRange();
        render(readGoal());
      }
    };

    const onResize = () => {
      measureRange();
      if (!visible) render(readGoal());
    };

    // Initial paint before the observer fires
    measureRange();
    const initial = readGoal();
    if (initial > 0 && initial < 1) {
      eased = initial;
      render(initial);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) start();
          else stop(true);
        });
      },
      { rootMargin: '15% 0px' }
    );
    observer.observe(section);
    window.addEventListener('resize', onResize);

    return () => {
      stop();
      observer.disconnect();
      window.removeEventListener('resize', onResize);
    };
  }, [reduced]);

  if (reduced) {
    return <StaticChapters />;
  }

  return (
    <section
      ref={sectionRef}
      id="story"
      aria-labelledby="story-heading"
      className="chapter-section surface-dark bg-forest-950 text-paper"
    >
      <h2 id="story-heading" className="sr-only">
        The Sarga Chapters — how one studio handles every digital chapter under one roof
      </h2>

      <div className="chapter-sticky">
        <span className="chapter-label" aria-hidden="true">
          The Sarga Chapters
        </span>

        <div className="chapter-inner">
          <div className="chapter-grid">
            {/* Visual stage */}
            <div className="chapter-visual" aria-hidden="true">
              <div className="chapter-art-stage">
                {CHAPTERS.map((chapter, index) => {
                  const { Art } = chapter;
                  return (
                    <div
                      key={chapter.id}
                      ref={(node) => {
                        artRefs.current[index] = node;
                      }}
                      className="chapter-art"
                      style={{ '--lp': 0 }}
                    >
                      <Art />
                    </div>
                  );
                })}
                <RoofSvg pathRef={roofRef} />
              </div>
            </div>

            {/* Copy column */}
            <div className="chapter-copy-col">
              <div className="chapter-copy">
                {CHAPTERS.map((chapter, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <div
                      key={chapter.id}
                      ref={(node) => {
                        textRefs.current[index] = node;
                      }}
                      aria-hidden={!isActive}
                      inert={!isActive}
                      className={`chapter-text${isActive ? ' is-active' : ''}`}
                      style={{ '--lp': 0 }}
                    >
                      <p className="reveal chapter-kicker" style={{ '--d': 0 }}>
                        <span className="chapter-step">{chapter.step}</span>
                        <span className="chapter-kicker-dot" aria-hidden="true" />
                        <span>{chapter.kicker}</span>
                      </p>

                      <h3
                        className="reveal chapter-title"
                        style={{ '--d': '0.05' }}
                      >
                        {chapter.title}
                      </h3>

                      <p className="reveal chapter-sub" style={{ '--d': '0.11' }}>
                        {chapter.sub}
                      </p>

                      {chapter.finale && (
                        <div
                          className="reveal chapter-actions"
                          style={{ '--d': '0.17' }}
                        >
                          <a
                            href="#quote"
                            className="btn-press inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-ochre-300 px-6 text-sm font-semibold text-forest-950 hover:bg-ochre-200 sm:w-auto sm:flex-1"
                          >
                            <span>Get a free quote</span>
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </a>
                          <a
                            href={whatsappHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-press inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/[0.04] px-6 text-sm font-semibold text-paper hover:bg-white/10 sm:w-auto sm:flex-1"
                          >
                            <MessageCircle className="h-4 w-4" aria-hidden="true" />
                            <span>WhatsApp us</span>
                          </a>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="chapter-rail" aria-hidden="true">
                {CHAPTERS.slice(0, CHAPTERS.length - 1).map((chapter, index) => (
                  <span key={chapter.id} className="chapter-rail-seg">
                    <span
                      ref={(node) => {
                        segRefs.current[index] = node;
                      }}
                    />
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

