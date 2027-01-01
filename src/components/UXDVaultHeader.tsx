// @ts-nocheck
'use client'
/**
 * UXDVaultHeader — animated website header
 * 100% self-contained: one file, React 18 + the imports below. Fonts load from
 * Google Fonts; images/media load from cdn.header.design.
 *
 *
 */

import { useEffect, useRef, useState } from 'react'


const FONTS = ["https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600&family=Geist:wght@400;500;600&family=Newsreader:ital,opsz,wght@1,6..72,400&family=Geist+Mono:wght@400&display=swap"]

const CSS = String.raw`
.hd-pensum { position: relative; min-height: 100vh; }
.hd-pensum {
  --bg-1: #060705;           
  --bg-2: #0d0f0b;
  --fg: #FFFFFF;
  --fg-mute: rgba(255, 255, 255, 0.44);      
  --fg-soft: #A3A3A3;
  --line: #ffffff0d;

  --paper: #f6f3ee;          
  --ink: #17140f;
  --muted: #17140f9e;
  --faint: #17140f61;
  --hair: #17140f14;
  --ember: #7E9A74;
  --c-blue: #4f73f0;
  --c-sage: #6f8f6a;
  --c-amber: #d49a35;

  --f-text: "Hanken Grotesk", "Inter", -apple-system, system-ui, "Segoe UI", Helvetica, Arial, sans-serif;
  --f-display: var(--f-text);
  --f-serif: "Newsreader", Georgia, serif;   
  --f-mono: "Geist Mono", ui-monospace, SFMono-Regular, Menlo, monospace;

  --ease-out: cubic-bezier(.22, 1, .36, 1);
  --ease-io: cubic-bezier(.65, 0, .35, 1);
  --spring: cubic-bezier(.35, 1.55, .65, 1);

  --pad: clamp(22px, 4.4vw, 64px);
  --col: min(calc(100vw - 2 * var(--pad)), max(960px, 66.7vw), 1240px);   
}
.hd-pensum, .hd-pensum * { box-sizing: border-box; }
.hd-pensum { -webkit-text-size-adjust: 100%; background: var(--bg-1); }
.hd-pensum { margin: 0; background: var(--bg-1); color: var(--fg); font-family: var(--f-text); -webkit-font-smoothing: antialiased; }
.hd-pensum a { color: inherit; }
.hd-pensum button { font: inherit; color: inherit; }
.hd-pensum p { margin: 0; }
.hd-pensum .mark { display: block; overflow: visible; transform-origin: 50% 50%; }
.hd-pensum .mark__path { fill: currentColor; }
.hd-pensum .loader {
  position: absolute; inset: 0; z-index: 60; pointer-events: none; background: var(--bg-1);   
  transition: opacity .7s var(--ease-out), visibility 0s .7s;
}
.hd-pensum .loader.is-gone { opacity: 0; visibility: hidden; }
.hd-pensum .loader__line { position: absolute; left: var(--pad); right: var(--pad); top: 50%; height: 1px; background: var(--fg); transform: scaleX(0); transform-origin: left; }
.hd-pensum .loader__cols { position: absolute; inset: 0; padding: 0 var(--pad); display: grid; grid-template-columns: repeat(5, 1fr); }
.hd-pensum .loader__cols span { position: relative; }
.hd-pensum .loader__cols i, .hd-pensum .loader__cols span:last-child::after { position: absolute; top: 0; bottom: 0; width: 1px; background: #ffffff1c; transform: scaleY(0); transform-origin: top; }
.hd-pensum .loader__cols i { left: 0; }
.hd-pensum .loader__cols span:last-child::after { content: ""; right: 0; }
.hd-pensum .loader__cols b { position: absolute; left: 12px; top: calc(50% + 14px); font: 400 10.5px/1 var(--f-mono); letter-spacing: .1em; text-transform: uppercase; color: var(--fg-soft); opacity: 0; }
.hd-pensum .loader.is-run .loader__line { animation: hd-pensum-grow-x .7s var(--ease-io) forwards; }
.hd-pensum .loader.is-run .loader__cols i, .hd-pensum .loader.is-run .loader__cols span:last-child::after { animation: hd-pensum-grow-y .6s var(--ease-io) forwards; }
.hd-pensum .loader.is-run .loader__cols b { animation: hd-pensum-fade-in .4s ease forwards; }
.hd-pensum .loader.is-run .loader__cols span:nth-child(1) i, .hd-pensum .loader.is-run .loader__cols span:nth-child(1) b { animation-delay: .30s; }
.hd-pensum .loader.is-run .loader__cols span:nth-child(2) i, .hd-pensum .loader.is-run .loader__cols span:nth-child(2) b { animation-delay: .37s; }
.hd-pensum .loader.is-run .loader__cols span:nth-child(3) i, .hd-pensum .loader.is-run .loader__cols span:nth-child(3) b { animation-delay: .44s; }
.hd-pensum .loader.is-run .loader__cols span:nth-child(4) i, .hd-pensum .loader.is-run .loader__cols span:nth-child(4) b { animation-delay: .51s; }
.hd-pensum .loader.is-run .loader__cols span:nth-child(5) i, .hd-pensum .loader.is-run .loader__cols span:nth-child(5) b, .hd-pensum .loader.is-run .loader__cols span:last-child::after { animation-delay: .58s; }
.hd-pensum .loader.is-gone .loader__line { transform: scaleX(1) scaleY(0); transition: transform .5s var(--ease-io); }
@keyframes hd-pensum-grow-x { to { transform: scaleX(1); } }
@keyframes hd-pensum-grow-y { to { transform: scaleY(1); } }
@keyframes hd-pensum-fade-in { to { opacity: 1; } }
@keyframes hd-pensum-fade-out { to { opacity: 0; } }
.hd-pensum .story { position: relative; }
.hd-pensum .hero {
  --p: 0; --lift: 0px;
  position: sticky; top: 0; height: 100vh; height: 100svh; overflow: hidden;
  background:
    radial-gradient(120% 60% at 50% 72%, #131a11 0%, transparent 62%),
    linear-gradient(var(--bg-1), var(--bg-2) 70%, var(--bg-1));
}
.hd-pensum .spacer { height: 100vh; height: 100svh; }
.hd-pensum .week { position: absolute; inset: 0; padding: 0 var(--pad); display: grid; grid-template-columns: repeat(5, 1fr); pointer-events: none; }
.hd-pensum .week span { border-left: 1px solid var(--line); }
.hd-pensum .week span:last-child { border-right: 1px solid var(--line); }
.hd-pensum .waves {
  position: absolute; left: 0; right: 0; top: 38%; height: 50%; z-index: 1; pointer-events: none;
  opacity: calc(1 - var(--p) * .45);
  transform: translateY(calc(var(--p) * -14vh));
  -webkit-mask-image: linear-gradient(to bottom, transparent, #000 22%, #000 78%, transparent);
          mask-image: linear-gradient(to bottom, transparent, #000 22%, #000 78%, transparent);
}
.hd-pensum .waves__gl { display: block; width: 100%; height: 100%; opacity: 0; filter: blur(10px); }
.hd-pensum .waves__gl.is-on { opacity: 1; filter: blur(0); transition: opacity 1.8s var(--ease-out), filter 1.4s var(--ease-out); }
.hd-pensum .waves--fallback { background: linear-gradient(176deg, transparent 40%, #5d8cff55 46%, #ffffff99 49%, #ffb15c77 52%, #e9603c55 55%, transparent 61%); filter: blur(14px); }
.hd-pensum .nav {
  position: relative; z-index: 5; width: var(--col); margin: 0 auto; height: 84px;
  display: flex; align-items: center; justify-content: space-between;
  opacity: 0; transition: opacity .7s var(--ease-out);
  transform: translateY(calc(var(--p) * -20px));
}
.hd-pensum.is-ready .nav { opacity: calc(1 - var(--p) * 1.2); }
.hd-pensum .nav__left { display: flex; align-items: center; gap: 18px; }
.hd-pensum .brand { display: inline-flex; align-items: center; gap: 10px; text-decoration: none; font: 500 18px/1 var(--f-text); letter-spacing: -.03em; }
.hd-pensum .brand .mark { width: 24px; height: 24px; }
.hd-pensum .tabs { align-self: flex-start; display: flex; gap: 6px; }
.hd-pensum .tab {
  position: relative; display: flex; align-items: flex-end; height: 54px; padding: 0 16px 12px;
  border: 1px solid #ffffff14; border-top: 0; border-radius: 0 0 11px 11px;
  background: linear-gradient(#ffffff05, #ffffff0d); color: var(--fg);
  font-size: 14px; letter-spacing: -.01em; text-decoration: none;
  transform: translateY(-101%);
  transition: height .45s var(--spring), background-color .25s, color .25s, transform .7s var(--ease-out);
}
.hd-pensum .tab--dim { color: var(--fg-soft); }
.hd-pensum .tab:hover { height: 62px; background-color: #ffffff12; color: var(--fg); }
.hd-pensum .tab--paper { height: 60px; border-color: transparent; background: var(--paper); color: var(--ink); font-weight: 500; box-shadow: 0 10px 24px -14px #000; }
.hd-pensum .tab--paper:hover { height: 68px; background: #fff; }
.hd-pensum.is-ready .tab { transform: none; }
.hd-pensum.is-ready .tab:nth-child(2) { transition-delay: 0s, 0s, 0s, .08s; }
.hd-pensum.is-ready .tab:nth-child(3) { transition-delay: 0s, 0s, 0s, .16s; }
.hd-pensum.is-ready .tab:nth-child(4) { transition-delay: 0s, 0s, 0s, .24s; }
.hd-pensum.is-ready .tab:nth-child(5) { transition-delay: 0s, 0s, 0s, .30s; }
.hd-pensum.is-ready .tab:nth-child(6) { transition-delay: 0s, 0s, 0s, .36s; }
@media (max-width: 1020px) { .hd-pensum .tab { padding: 0 11px 12px; font-size: 13px; } }
.hd-pensum .col {
  position: relative; z-index: 3; width: var(--col); margin: 0 auto;
  padding-top: clamp(80px, 13vh, 132px);
  transform: translateY(calc(var(--lift) * -1 * var(--p)));
}
.hd-pensum .headline {
  margin: 0; font-weight: 500; letter-spacing: -.05em; line-height: 1; white-space: nowrap;
  font-size: clamp(30px, 3.9vw, 70px); color: var(--fg);
  opacity: calc(1 - var(--p) * 1.5);
}
.hd-pensum .hl { display: block; }
.hd-pensum .hl--muted { color: var(--fg-mute); mix-blend-mode: plus-lighter; }
.hd-pensum .hl .tail { visibility: hidden; }
.hd-pensum .subcopy {
  margin-top: 18px; max-width: 58ch; font-size: clamp(14px, 1.15vw, 16px); line-height: 1.55;
  color: var(--fg-soft); letter-spacing: -.01em;
  opacity: calc(1 - var(--p) * 1.6);
}
.hd-pensum .chips {
  margin-top: clamp(24px, 4.5vh, 42px); display: flex; gap: 6px;
  opacity: 0; transform: translateY(8px);
  transition: opacity .48s var(--ease-out), transform .48s var(--ease-out);
}
.hd-pensum .chips.is-show { opacity: calc(1 - var(--p) * 1.8); transform: none; }
.hd-pensum .chips { align-items: center; gap: 8px; }
.hd-pensum .cta {
  display: inline-flex; align-items: center; gap: 10px; height: 46px; padding: 0 18px; border-radius: 11px;
  border: 0; cursor: pointer; text-decoration: none; white-space: nowrap;
  font: 500 15px/1 var(--f-text); letter-spacing: -.015em;
  transition: background-color .25s, box-shadow .25s, transform .35s var(--spring);
}
.hd-pensum .cta:active { transform: translateY(1px) scale(.985); }
.hd-pensum .cta--paper { padding-right: 14px; background: var(--paper); color: var(--ink); }
.hd-pensum .cta--paper:hover { background: #fff; }
.hd-pensum .cta__week { display: inline-flex; align-items: flex-end; gap: 2.5px; height: 14px; padding-left: 11px; border-left: 1px solid #17140f1f; }
.hd-pensum .cta__week i { width: 3px; height: 9px; border-radius: 1.5px; background: #17140f2e; transition: height .35s var(--spring), background-color .25s; }
.hd-pensum .cta--paper:hover .cta__week i { height: 14px; background: var(--ember); }
.hd-pensum .cta--paper:hover .cta__week i:nth-child(2) { transition-delay: .05s; }
.hd-pensum .cta--paper:hover .cta__week i:nth-child(3) { transition-delay: .1s; }
.hd-pensum .cta--paper:hover .cta__week i:nth-child(4) { transition-delay: .15s; }
.hd-pensum .cta--paper:hover .cta__week i:nth-child(5) { transition-delay: .2s; }
.hd-pensum .cta--glass { background: #ffffff12; color: var(--fg); box-shadow: inset 0 0 0 1px #ffffff1f; backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); }
.hd-pensum .cta--glass:hover { background: #ffffff1f; box-shadow: inset 0 0 0 1px #ffffff33; }
.hd-pensum .cta__cal { width: 18px; height: 18px; fill: none; stroke: currentColor; stroke-width: 1.4; stroke-linecap: round; opacity: .85; }
.hd-pensum .cta__dot { fill: var(--ember); stroke: none; transform: scale(0); transform-origin: 11.6px 11.6px; transition: transform .35s var(--spring); }
.hd-pensum .cta--glass:hover .cta__dot { transform: scale(1); }
.hd-pensum .stage {
  position: relative; margin-top: clamp(56px, 9vh, 84px); height: 600px;   
  perspective: 4200px; perspective-origin: 50% 10%;
  opacity: 0; transform: translateY(60px);
}
.hd-pensum .hero.is-in .stage { animation: hd-pensum-stage-up 1.4s var(--ease-out) .35s forwards; }
@keyframes hd-pensum-stage-up { to { opacity: 1; transform: none; } }
.hd-pensum .laptop {
  position: absolute; left: 50%; top: 0; width: 1156px; height: 740px; margin-left: -578px;
  transform-origin: 50% 0; transform-style: preserve-3d;
  pointer-events: none;      
}
.hd-pensum .lid { position: absolute; inset: 0; transform-origin: 50% 100%; transform-style: preserve-3d; }
.hd-pensum .lid__edge, .hd-pensum .lid__back, .hd-pensum .lid__face { position: absolute; inset: 0; border-radius: 30px; }
.hd-pensum .lid__edge { background: #46484d; }
.hd-pensum .lid__back { background: linear-gradient(160deg, #9b9da3, #75777d 55%, #63656a); box-shadow: inset 0 0 0 1.5px #ffffff26; }
.hd-pensum .lid__face {
  padding: 18px 18px 24px; background: #0b0b0c;
  box-shadow: inset 0 0 0 1.5px #5c5e63, inset 0 0 0 3px #111;           
}
.hd-pensum .lid__cam { position: absolute; left: 50%; top: 7px; width: 6px; height: 6px; margin-left: -3px; border-radius: 50%; background: radial-gradient(circle at 40% 40%, #3a4a5e, #0d0f12 70%); }
.hd-pensum .display { pointer-events: auto; position: relative; width: 1120px; height: 698px; border-radius: 10px; overflow: hidden; background: var(--paper); display: flex; flex-direction: column; }
.hd-pensum .glare {
  position: absolute; inset: 0; pointer-events: none; z-index: 9;
  background: linear-gradient(112deg, #fff0 38%, #ffffff17 47%, #ffffff05 53%, #fff0 62%) 50% 0 / 260% 100% no-repeat;
}
.hd-pensum .app__bar {
  flex: none; display: flex; align-items: center; justify-content: space-between; height: 46px; padding: 0 22px;
  border-bottom: 1px solid var(--hair); background: #eeeae3; color: var(--ink); font-size: 13px;
}
.hd-pensum .app__brand { display: flex; align-items: center; gap: 8px; font-weight: 500; letter-spacing: -.01em; }
.hd-pensum .app__brand .mark { width: 16px; height: 16px; fill: var(--ink); }
.hd-pensum .app__days { display: flex; gap: 4px; }
.hd-pensum .app__days i { font-style: normal; padding: 5px 11px; border-radius: 7px; color: var(--muted); }
.hd-pensum .app__days i.is-on { background: var(--ink); color: var(--paper); }
.hd-pensum .app__me { display: grid; place-items: center; width: 26px; height: 26px; border-radius: 50%; background: #d9cfc2; font: 500 10.5px/1 var(--f-text); letter-spacing: .02em; }
.hd-pensum .base { position: absolute; left: -8px; top: 740px; width: 1172px; height: 820px; transform-origin: 50% 0; transform: rotateX(90deg); transform-style: preserve-3d; }
.hd-pensum .base__edge, .hd-pensum .base__top { position: absolute; inset: 0; border-radius: 34px 34px 44px 44px; }
.hd-pensum .base__edge { background: #55575c; }
.hd-pensum .base__edge--bottom { background: #2b2c2f; box-shadow: 0 0 0 1px #1d1e20; }
.hd-pensum .base__top {
  background: linear-gradient(172deg, #a3a5ab, #8a8c92 45%, #75777d);
  box-shadow: inset 0 0 0 1.5px #ffffff38, inset 0 -10px 18px -10px #0000004d;
}
.hd-pensum .kb {
  position: absolute; left: 50%; top: 34px; width: 1010px; margin-left: -505px; padding: 10px;
  display: grid; gap: 7px; border-radius: 14px; background: #3a3b3f; box-shadow: inset 0 2px 6px #0007, inset 0 0 0 1px #0004;
}
.hd-pensum .kb__row { display: flex; gap: 7px; height: 62px; }
.hd-pensum .kb__row--fn { height: 44px; }
.hd-pensum .key {
  flex: 1 1 0; display: grid; place-items: center; border-radius: 8px;
  background: linear-gradient(#26272a, #1b1c1e); box-shadow: 0 2px 0 #0009, inset 0 1px 0 #ffffff17;
  font: 400 15px/1 var(--f-text); color: #d8d8d8;
}
.hd-pensum .key--word { font-size: 11px; letter-spacing: .02em; place-items: end start; padding: 0 0 9px 10px; color: #bdbdbd; }
.hd-pensum .pad {
  position: absolute; left: 50%; top: 470px; width: 520px; height: 300px; margin-left: -260px; border-radius: 18px;
  background: linear-gradient(170deg, #9d9fa5, #8b8d93); box-shadow: inset 0 0 0 1px #0000001f, inset 0 1px 0 #ffffff40, 0 0 0 1px #ffffff1a;
}
.hd-pensum .lip { position: absolute; left: 50%; bottom: 0; width: 150px; height: 9px; margin-left: -75px; border-radius: 9px 9px 0 0; background: linear-gradient(#5d5f64, #6f7176); }
.hd-pensum .card { flex: 1; display: flex; flex-direction: column; min-height: 0; background: var(--paper); color: var(--ink); }
.hd-pensum .card .note { flex: 1; }
.hd-pensum .display .lane__band { height: 30px; }
.hd-pensum .display .lane__track { height: 92px; }
.hd-pensum .display .lane__tag { padding-top: 60px; }
.hd-pensum .display .lanes { padding-top: 18px; gap: 10px; }
.hd-pensum .card__head { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: 24px; padding: 22px 40px 18px; border-bottom: 1px solid var(--hair); }
.hd-pensum .stamp { display: flex; align-items: center; gap: 11px; padding-right: 24px; border-right: 1px solid var(--hair); }
.hd-pensum .stamp b { font: 500 48px/.86 var(--f-text); letter-spacing: -.07em; font-variant-numeric: tabular-nums; }
.hd-pensum .stamp span { font: 400 11px/1.35 var(--f-mono); letter-spacing: .07em; text-transform: uppercase; color: var(--muted); }
.hd-pensum .stamp em { font-style: normal; color: var(--ember); }
.hd-pensum .card__t { margin: 0; font: 500 20px/1.2 var(--f-text); letter-spacing: -.025em; }
.hd-pensum .card__s { margin-top: 5px; font-size: 16px; line-height: 1.45; letter-spacing: -.01em; color: var(--muted); }
.hd-pensum .replan {
  display: inline-flex; align-items: center; gap: 8px; height: 36px; padding: 0 14px 0 11px; border-radius: 9px; cursor: pointer; flex: none;
  border: 0; background: var(--ink); color: var(--paper); font-size: 14px; font-weight: 500;
  transition: transform .3s var(--spring), opacity .2s;
}
.hd-pensum .replan:hover { transform: translateY(-1px); }
.hd-pensum .replan:disabled { opacity: .55; cursor: default; }
.hd-pensum .replan .mark { width: 15px; height: 15px; }
.hd-pensum .lanes { display: grid; gap: 4px; padding: 14px 44px 6px; }
.hd-pensum .lane { display: grid; grid-template-columns: 54px minmax(0, 1fr); }
.hd-pensum .lane__tag { padding-top: 50px; font: italic 400 21px/1 var(--f-serif); color: var(--muted); letter-spacing: -.01em; }
.hd-pensum .lane__body { position: relative; }
.hd-pensum .lane__band { position: relative; height: 28px; }
.hd-pensum .lane__track { position: relative; height: 76px; border-radius: 12px; background: #17140f07; }
.hd-pensum .lane__ruler { position: relative; height: 22px; }
.hd-pensum .lane__ink { position: absolute; left: 0; top: 0; width: 100%; height: 100%; overflow: visible; pointer-events: none; z-index: 3; }
.hd-pensum .hour { position: absolute; top: 0; bottom: 0; width: 1px; background: var(--hair); }
.hd-pensum .hour__l { position: absolute; top: 7px; transform: translateX(-50%); font: 400 10.5px/1 var(--f-mono); color: var(--faint); }
.hd-pensum .blk {
  position: absolute; top: 6px; bottom: 6px; left: calc(var(--x) * 1%); width: calc(var(--w) * 1% - 4px);
  display: flex; flex-direction: column; justify-content: space-between; align-items: flex-start; gap: 2px;
  padding: 9px 11px 10px; border: 0; border-radius: 9px; overflow: hidden; cursor: pointer; text-align: left;
  font: inherit; color: var(--paper); background: var(--ink);
  transition: left .85s var(--ease-io), width .85s var(--ease-io), transform .4s var(--spring), box-shadow .3s, opacity .4s;
}
.hd-pensum .blk__t { font: 400 10.5px/1 var(--f-mono); opacity: .72; font-variant-numeric: tabular-nums; }
.hd-pensum .blk__n { font-size: 13.5px; font-weight: 500; letter-spacing: -.015em; line-height: 1.15; white-space: nowrap; }
.hd-pensum .blk__s { max-width: 100%; font-size: 12px; line-height: 1.2; opacity: .72; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.hd-pensum .blk.is-slim .blk__s { display: none; }
.hd-pensum .blk.is-tiny > * { display: none; }
.hd-pensum .blk--focus { background: repeating-linear-gradient(-45deg, #fff0 0 6px, #ffffff26 6px 7px), var(--c); }
.hd-pensum .blk--amber { color: var(--ink); }
.hd-pensum .blk--reply { background: linear-gradient(#4f73f014, #4f73f014), var(--paper); color: #2d4cc2; box-shadow: inset 0 0 0 1px #4f73f04d; }
.hd-pensum .blk--reply::before { content: ""; position: absolute; inset: 0; border-radius: inherit; border: 1px dashed #4f73f0; opacity: .55; }
.hd-pensum .blk--away { background: repeating-linear-gradient(45deg, #6f8f6a38 0 1px, #fff0 1px 6px), linear-gradient(#6f8f6a17, #6f8f6a17), var(--paper); color: #4a6545; }
.hd-pensum .blk:hover, .hd-pensum .blk.is-sel { transform: translateY(-3px); }
.hd-pensum .blk.is-sel { z-index: 2; box-shadow: 0 12px 22px -12px #17140f8c, 0 0 0 2px var(--paper), 0 0 0 3.5px var(--ink); }
.hd-pensum .blk.is-out { opacity: 0; }
.hd-pensum .blk--new { animation: hd-pensum-blk-in .8s var(--ease-out) .3s both; }
@keyframes hd-pensum-blk-in { from { clip-path: inset(0 100% 0 0 round 9px); } }
.hd-pensum .ghost {
  position: absolute; top: 4px; height: 19px; left: calc(var(--x) * 1%); width: calc(var(--w) * 1% - 4px);
  padding: 0 7px; border: 1.2px dashed #17140f52; border-radius: 6px;
  font: 400 10px/16px var(--f-mono); color: var(--faint); white-space: nowrap; overflow: hidden;
  animation: hd-pensum-ink-in .6s var(--ease-out) both;
}
.hd-pensum .scrib {
  position: absolute; top: 0; bottom: 0; left: calc(var(--x) * 1%); width: calc(var(--w) * 1%);
  display: flex; align-items: center; justify-content: center; text-align: center;
  font: italic 400 15px/1.1 var(--f-serif); color: var(--muted); white-space: nowrap; pointer-events: none;
  animation: hd-pensum-ink-in .6s var(--ease-out) both;
}
.hd-pensum .scrib.is-hidden { visibility: hidden; }
.hd-pensum .pencil { fill: none; stroke: var(--ink); stroke-width: 1.3; stroke-linecap: round; stroke-linejoin: round; opacity: .7; }
.hd-pensum .pencil--ember { stroke: var(--ember); stroke-width: 1.7; opacity: 1; }
.hd-pensum .pencil.is-draw { stroke-dasharray: var(--len); stroke-dashoffset: var(--len); animation: hd-pensum-draw var(--dur, .9s) var(--ease-io) var(--del, 0s) forwards; }
@keyframes hd-pensum-draw { to { stroke-dashoffset: 0; } }
@keyframes hd-pensum-ink-in { from { opacity: 0; } }
.hd-pensum .note { display: grid; grid-template-columns: minmax(0, 280px) minmax(0, 1fr); gap: 36px; min-height: 134px; margin: 8px 44px 0; padding: 22px 0 24px; border-top: 1px solid var(--hair); }
.hd-pensum .note > * { transition: opacity .3s var(--ease-out), transform .45s var(--ease-out); }
.hd-pensum .note.is-swap > * { opacity: 0; transform: translateY(5px); }
.hd-pensum .note__time { font: 400 11px/1 var(--f-mono); letter-spacing: .06em; text-transform: uppercase; color: var(--faint); }
.hd-pensum .note__name { margin-top: 9px; font-size: 20px; font-weight: 500; letter-spacing: -.025em; }
.hd-pensum .note__sub { margin-top: 4px; font-size: 14.5px; color: var(--muted); }
.hd-pensum .note__why { max-width: 36ch; font: italic 400 23px/1.3 var(--f-serif); letter-spacing: -.01em; color: var(--ink); text-wrap: pretty; }
.hd-pensum .card__foot { display: flex; justify-content: space-between; align-items: baseline; gap: 16px; margin: 0 44px; padding: 15px 0 22px; border-top: 1px solid var(--hair); }
.hd-pensum .card__foot span { font: 400 11px/1.4 var(--f-mono); letter-spacing: .05em; text-transform: uppercase; color: var(--faint); }
.hd-pensum .card__sig { font: italic 400 15px/1 var(--f-serif); color: var(--muted); white-space: nowrap; }
.hd-pensum .btn { display: inline-flex; align-items: center; gap: 8px; height: 42px; padding: 0 16px; border: 0; border-radius: 10px; cursor: pointer; font: 500 15px/1 var(--f-text); transition: transform .3s var(--spring), opacity .2s; }
.hd-pensum .btn--dark { background: var(--ink); color: var(--paper); }
.hd-pensum .btn--dark:hover { transform: translateY(-1px); }
@media (max-width: 760px) {
.hd-pensum .nav { height: 68px; }
.hd-pensum .tab--dim { display: none; }
.hd-pensum .tab { height: 46px; padding: 0 13px 10px; font-size: 13.5px; }
.hd-pensum .tab--paper { height: 52px; }
.hd-pensum .chips { flex-wrap: wrap; }
.hd-pensum .chips { gap: 6px; }
.hd-pensum .cta { height: 42px; padding: 0 12px; gap: 8px; font-size: 14px; }
.hd-pensum .cta__week { padding-left: 8px; }
.hd-pensum .cta--paper { padding-right: 10px; }
.hd-pensum .col { padding-top: 46px; }
.hd-pensum .headline { white-space: normal; font-size: clamp(30px, 8.6vw, 36px); line-height: 1.04; }
.hd-pensum .hl { margin-bottom: .12em; }
.hd-pensum .chips { margin-top: 30px; }
.hd-pensum .stage { margin-top: 36px; }
.hd-pensum .waves { top: 30%; height: 40%; }
}
@media (prefers-reduced-motion: reduce) {
.hd-pensum .loader { display: none; }
.hd-pensum .stage, .hd-pensum .chips, .hd-pensum .nav, .hd-pensum .tab { opacity: 1 !important; transform: none !important; animation: none !important; }
}
.hd-pensum .sheet {
  position: fixed; inset: 0; z-index: 70; display: grid; place-items: center; padding: 20px;
  background: #1e1b1733; backdrop-filter: blur(10px) saturate(1.1); -webkit-backdrop-filter: blur(10px) saturate(1.1);
  animation: hd-pensum-fade-in .3s ease both;
}
.hd-pensum .sheet[hidden], .hd-pensum .book[hidden] { display: none; }
.hd-pensum .sheet.is-leaving { animation: hd-pensum-fade-out .32s ease forwards; }
@keyframes hd-pensum-fade-out { to { opacity: 0; } }
.hd-pensum .sheet__paper {
  position: relative; width: min(460px, 100%); padding: 30px 30px 26px;
  border-radius: 22px; color: var(--ink);
  background:
    linear-gradient(90deg, transparent 37px, #c4532c33 37px 38px, transparent 38px),
    repeating-linear-gradient(transparent 0 31px, #1e1b1712 31px 32px),
    #fbf9f4;
  box-shadow: 0 40px 80px -30px #1e1b1780, 0 0 0 .5px #1e1b171f;
  animation: hd-pensum-paper-in .55s var(--ease-out) both;
}
.hd-pensum .sheet.is-leaving .sheet__paper { animation: hd-pensum-paper-out .32s ease forwards; }
@keyframes hd-pensum-paper-in { from { opacity: 0; filter: blur(6px); transform: translateY(24px) rotate(-1.2deg) scale(.97); } }
@keyframes hd-pensum-paper-out { to { opacity: 0; filter: blur(5px); transform: translateY(18px) scale(.97); } }
.hd-pensum .sheet__x { position: absolute; right: 14px; top: 12px; width: 32px; height: 32px; border: 0; background: none; font-size: 24px; line-height: 1; cursor: pointer; color: var(--muted); border-radius: 50%; }
.hd-pensum .sheet__x:hover { background: #1e1b170d; color: var(--ink); }
.hd-pensum .sheet__kicker { margin: 0 0 10px 22px; font: 400 11px/1 var(--f-mono); letter-spacing: .08em; text-transform: uppercase; color: var(--faint); }
.hd-pensum .sheet__t { margin: 0 0 6px 22px; font: 500 30px/1.08 var(--f-display); letter-spacing: -.045em; }
.hd-pensum .sheet__s { margin: 0 0 20px 22px; font-size: 14.5px; line-height: 1.55; color: var(--muted); }
.hd-pensum .days { display: flex; gap: 6px; margin: 0 0 12px 22px; }
.hd-pensum .day {
  flex: 1; padding: 8px 0 7px; border: 0; border-radius: 12px; cursor: pointer;
  background: #1e1b170a; display: flex; flex-direction: column; align-items: center; gap: 3px;
  transition: background .2s, color .2s, scale .3s var(--spring);
}
.hd-pensum .day b { font: 500 18px/1 var(--f-display); }
.hd-pensum .day small { font: 400 10px/1 var(--f-mono); letter-spacing: .08em; text-transform: uppercase; color: var(--faint); }
.hd-pensum .day:hover { scale: 1.05; }
.hd-pensum .day.is-on { background: var(--ink); color: #f6f2ea; }
.hd-pensum .day.is-on small { color: #f6f2ea99; }
.hd-pensum .slots { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; margin-left: 22px; min-height: 84px; }
.hd-pensum .slot {
  position: relative; height: 38px; border: 0; border-radius: 10px; cursor: pointer;
  background: #ffffffb3; box-shadow: 0 0 0 .5px #1e1b171f; font: 400 13px/1 var(--f-mono);
  animation: hd-pensum-rise-in .45s var(--ease-out) both; animation-delay: calc(var(--k) * 30ms);
  transition: box-shadow .2s, scale .3s var(--spring);
}
.hd-pensum .slot:hover { scale: 1.04; box-shadow: 0 0 0 1px #1e1b1740; }
.hd-pensum .slot.is-taken { color: #1e1b1740; text-decoration: line-through; cursor: default; background: transparent; }
.hd-pensum .slot.is-taken:hover { scale: 1; box-shadow: 0 0 0 .5px #1e1b171f; }
.hd-pensum .slot.is-on { box-shadow: 0 0 0 1.5px var(--ember); color: var(--ember); }
.hd-pensum .slot.is-on::after { content: ""; position: absolute; left: 10%; right: 10%; bottom: 7px; height: 1.5px; background: var(--ember); border-radius: 2px; transform-origin: left; animation: hd-pensum-under .35s var(--ease-out) both; }
@keyframes hd-pensum-under { from { transform: scaleX(0); } }
.hd-pensum .sheet__foot { display: flex; align-items: center; gap: 14px; margin: 20px 0 0 22px; min-height: 42px; }
.hd-pensum .sheet__go:disabled { opacity: .35; cursor: default; }
.hd-pensum .sheet__go:disabled:hover { scale: 1; box-shadow: none; }
.hd-pensum .sheet__done { margin: 0; font: 400 12px/1.4 var(--f-mono); letter-spacing: .06em; text-transform: uppercase; color: var(--ember); }
.hd-pensum .sheet__done.is-on { animation: hd-pensum-rise-in .5s var(--ease-out) both; }
.hd-pensum .sheet.is-booked .sheet__go { display: none; }
@keyframes hd-pensum-rise-in { from { opacity: 0; filter: blur(6px); transform: translateY(16px); } to { opacity: 1; filter: blur(0); transform: none; } }
.hd-pensum .display .replan:hover { transform: none; background: #2c2721; }
.hd-pensum .display .blk { transition: left .85s var(--ease-io), width .85s var(--ease-io), top .35s var(--spring), bottom .35s var(--spring), box-shadow .3s, opacity .4s; }
.hd-pensum .display .blk:hover, .hd-pensum .display .blk.is-sel { transform: none; top: 3px; bottom: 9px; }
`

/* static markup — the effect below brings it to life */
const MARKUP = String.raw`
<div class="story" id="top">
  <section class="hero" id="hero">
    <div class="loader" id="loader" aria-hidden="true">
      <div class="loader__line"></div>
      <div class="loader__cols">
        <span><i></i><b>Brief</b></span><span><i></i><b>Source</b></span><span><i></i><b>Audit</b></span><span><i></i><b>Match</b></span><span><i></i><b>Hire</b></span>
      </div>
    </div>
    <div class="week" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span></div>
    <div class="waves" id="waves" aria-hidden="true"></div>
    <header class="nav" id="nav">
      <div class="nav__left">
        <a class="brand" id="brand" href="#top" aria-label="UXD Vault — replay">
          <svg class="mark" viewBox="0 0 103 103" aria-hidden="true"><path fill-rule="evenodd" class="mark__path"/></svg>
          <span>UXD Vault</span>
        </a>
      </div>
      <nav class="tabs" aria-label="Main">
        <a class="tab tab--dim" href="#top">Home</a>
        <a class="tab tab--dim" href="#featured-designers">Find Designers</a>
        <a class="tab tab--dim" href="#categories">Design Categories</a>
        <a class="tab tab--dim" href="#how-it-works">How It Works</a>
        <a class="tab tab--dim" href="#about">About</a>
        <a class="tab tab--paper" href="#hire" data-action="hire">Hire a Designer</a>
      </nav>
    </header>
    <div class="col" id="col">
      <h1 class="headline" id="headline" aria-label="Find Exceptional Designers. Build Better Products. A design-focused recruitment partner connecting ambitious companies with skilled creative professionals across India and the Gulf.">
        <span class="hl hl--muted" data-text="Portfolio-reviewed talent."></span>
        <span class="hl hl--muted" data-text="Across India and the Gulf."></span>
        <span class="hl" data-text="Find Exceptional Designers."></span>
        <span class="hl" data-text="Build Better Products."></span>
      </h1>
      <p class="subcopy">A design-focused recruitment partner connecting ambitious companies with skilled creative professionals across India and the Gulf.</p>
      <div class="chips" id="chips">
        <a class="cta cta--paper" href="#hire" data-action="hire">
          Hire a Designer
          <span class="cta__week" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>
        </a>
        <button class="cta cta--glass" type="button" data-action="explore">
          <svg class="cta__cal" viewBox="0 0 18 18" aria-hidden="true"><rect x="2.5" y="3.5" width="13" height="12" rx="2.6"/><path d="M2.5 7.5h13M6 2v3M12 2v3"/><circle class="cta__dot" cx="11.6" cy="11.6" r="1.7"/></svg>
          Explore Designers
        </button>
      </div>
      <div class="stage" id="stage">
        <div class="laptop" id="laptop" aria-hidden="false">
          <div class="lid">
            <div class="lid__face">
              <span class="lid__cam" aria-hidden="true"></span>
              <div class="display">
                <div class="app__bar" aria-hidden="true">
                  <span class="app__brand"><svg class="mark" viewBox="0 0 103 103"><path fill-rule="evenodd" class="mark__path"/></svg>UXD Vault</span>
                  <span class="app__days"><i>01 Brief</i><i class="is-on">02 Audit</i><i>03 Match</i><i>04 Sync</i><i>05 Hire</i></span>
                  <span class="app__me">UV</span>
                </div>
            <article class="card" id="card" aria-label="Example: Design shortlist reviewed by UXD Vault">
              <header class="card__head">
                <div class="stamp" aria-hidden="true"><b>02</b><span><em>Stage</em><br>Live</span></div>
                <div>
                  <h2 class="card__t">Your design shortlist, reviewed first</h2>
                  <p class="card__s" id="planMeta">Reviewed 42 portfolios, 8 case studies and your role brief.</p>
                </div>
                <button class="replan" id="replan" type="button">
                  <svg class="mark" viewBox="0 0 103 103" aria-hidden="true"><path fill-rule="evenodd" class="mark__path"/></svg>
                  Refresh
                </button>
              </header>
              <div class="lanes" id="lanes">
                <div class="lane" data-from="8.5" data-to="12.5">
                  <i class="lane__tag">a.m.</i>
                  <div class="lane__body"><div class="lane__band"></div><div class="lane__track"></div><div class="lane__ruler"></div><svg class="lane__ink" aria-hidden="true"></svg></div>
                </div>
                <div class="lane" data-from="12.5" data-to="17.5">
                  <i class="lane__tag">p.m.</i>
                  <div class="lane__body"><div class="lane__band"></div><div class="lane__track"></div><div class="lane__ruler"></div><svg class="lane__ink" aria-hidden="true"></svg></div>
                </div>
              </div>
              <div class="note" id="note" aria-live="polite">
                <div><p class="note__time" id="noteTime"></p><p class="note__name" id="noteName"></p><p class="note__sub" id="noteSub"></p></div>
                <p class="note__why" id="noteWhy"></p>
              </div>
              <footer class="card__foot"><span id="planFoot"></span><i class="card__sig">— UXD Vault, Talent Desk</i></footer>
            </article>
                <div class="glare" aria-hidden="true"></div>
              </div>
            </div>
          </div>
          <div class="base" aria-hidden="true">
            <div class="base__top"><span class="pad"></span><span class="lip"></span></div>
          </div>
        </div>
      </div>
    </div>
  </section>
  <div class="spacer" id="spacer"></div>
</div>
<div class="sheet" id="book" role="dialog" aria-modal="true" aria-labelledby="bookT" hidden>
  <div class="sheet__paper">
    <button class="sheet__x" type="button" data-close aria-label="Close">×</button>
    <p class="sheet__kicker">// hiring call · 20 min</p>
    <h3 class="sheet__t" id="bookT">Plan your design hire</h3>
    <p class="sheet__s">We'll walk through your role brief and share relevant portfolio-reviewed talent.</p>
    <div class="days" id="days"></div>
    <div class="slots" id="slots"></div>
    <div class="sheet__foot">
      <button class="btn btn--dark sheet__go" id="bookGo" type="button" disabled>Confirm slot</button>
      <p class="sheet__done" id="bookDone" aria-live="polite"></p>
    </div>
  </div>
</div>
`

export interface UXDVaultHeaderProps {
  onOpenHire?: () => void
  onExploreDesigners?: () => void
  onNavigate?: (path: any) => void
}

export default function UXDVaultHeader({ onOpenHire, onExploreDesigners, onNavigate }: UXDVaultHeaderProps = {}) {
  // bumping the key remounts the hero, which replays its intro
  const [run, setRun] = useState(0)
  const callbacksRef = useRef({ onOpenHire, onExploreDesigners, onNavigate })
  callbacksRef.current = { onOpenHire, onExploreDesigners, onNavigate }
  return <Scene key={run} onReplay={() => setRun((n) => n + 1)} callbacksRef={callbacksRef} />
}

function Scene({ onReplay, callbacksRef }) {
  const ref = useRef(null)
  useEffect(() => {
    FONTS.forEach((href) => {
      if (document.querySelector(`link[href="${href}"]`)) return
      const l = document.createElement('link')
      l.rel = 'stylesheet'; l.href = href
      document.head.appendChild(l)
    })
    return runHero(ref.current, onReplay, callbacksRef)
  }, [])
  return (
    <>
      <style>{CSS}</style>
      <div ref={ref} className="hd-pensum" dangerouslySetInnerHTML={{ __html: MARKUP }} />
    </>
  )
}

/* =====================================================================
   The hero's original scripts, run against this component only. `document`
   and `window` below are thin wrappers: queries stay inside the hero, the
   old <html>/<body> is this component's root, and every listener, timer and
   animation frame is released when the component unmounts.
   ===================================================================== */
function runHero(rootEl, onReplay, callbacksRef) {
  let alive = true
  const cleanups = [], timers = new Set()
  const G = globalThis, D = G.document
  const __replay = () => { G.scrollTo(0, 0); onReplay() }
  const addEventListener = (t, f, o) => { G.addEventListener(t, f, o); cleanups.push(() => G.removeEventListener(t, f, o)) }
  const removeEventListener = (t, f, o) => G.removeEventListener(t, f, o)
  const requestAnimationFrame = (f) => (alive ? G.requestAnimationFrame(f) : 0)
  const cancelAnimationFrame = (id) => G.cancelAnimationFrame(id)
  const setTimeout = (f, ms, ...a) => { const id = G.setTimeout(() => { timers.delete(id); if (alive) f(...a) }, ms); timers.add(id); return id }
  const setInterval = (f, ms, ...a) => { const id = G.setInterval(() => { if (alive) f(...a) }, ms); timers.add(id); return id }
  const clearTimeout = (id) => { timers.delete(id); G.clearTimeout(id) }
  const clearInterval = (id) => { timers.delete(id); G.clearInterval(id) }
  const isRootSel = (s) => /^\s*(html|body|:root)\s*$/.test(s)
  const document = new Proxy(D, {
    get(t, k) {
      switch (k) {
        case 'documentElement': case 'body': return rootEl
        case 'querySelector': return (s) => (isRootSel(s) ? rootEl : rootEl.querySelector(s))
        case 'querySelectorAll': return (s) => rootEl.querySelectorAll(s)
        case 'getElementById': return (id) => rootEl.querySelector('#' + CSS_ESCAPE(id))
        case 'getElementsByClassName': return (c) => rootEl.getElementsByClassName(c)
        case 'getElementsByTagName': return (n) => rootEl.getElementsByTagName(n)
        case 'addEventListener': return (ty, f, o) => { t.addEventListener(ty, f, o); cleanups.push(() => t.removeEventListener(ty, f, o)) }
        case 'createElement': return (tag, o) => { const el = t.createElement(tag, o); if (String(tag).toLowerCase() === 'img') el.crossOrigin = 'anonymous'; return el }
      }
      const v = Reflect.get(t, k)
      return typeof v === 'function' ? v.bind(t) : v
    },
  })
  const LIBS = {  }
  const window = new Proxy(G, {
    get(t, k) {
      if (k in LIBS) return LIBS[k]
      switch (k) {
        case 'document': return document
        case 'addEventListener': return addEventListener
        case 'removeEventListener': return removeEventListener
        case 'requestAnimationFrame': return requestAnimationFrame
        case 'setTimeout': return setTimeout
        case 'setInterval': return setInterval
        case 'clearTimeout': return clearTimeout
        case 'clearInterval': return clearInterval
      }
      const v = Reflect.get(t, k)
      return typeof v === 'function' && /^[a-z]/.test(String(k)) ? v.bind(t) : v
    },
    set(t, k, v) { return Reflect.set(t, k, v) },
  })
  const self = window
  // CDN images are CORS-enabled: ask for it so canvases/WebGL can read them
  const Image = function (w, h) { const i = new G.Image(w, h); i.crossOrigin = 'anonymous'; return i }
  const CSS_ESCAPE = (s) => (G.CSS && G.CSS.escape ? G.CSS.escape(s) : s);
  ;

  /* classic (non-module) scripts share this scope, like globals on a page */
  /*
    PENSUM emblem — a living ring.
    Every <svg class="mark"><path class="mark__path"></svg> on the page is driven from here.

    The ring = an outer rounded polygon + an inner rounded-polygon cutout (fill-rule evenodd), in a 103×103 box.
    Both shapes walk through a list of side counts and morph between them (radius sampled per angle, so a
    4-gon can blend into a 6-gon without the point count changing). They turn in opposite directions and
    their corners slowly "breathe" rounder and sharper.

    Hover (like the reference's emblem): morph speed ×3.6, both shapes spin up, scale 1.07.
    Eases: 0.28 s into hover, 0.70 s out. Marks.kick(el) adds a short pop (used on click).
  */
  (function () {
    const C = 51.5;              // centre of the 103 box
    const R_OUT = 50.4;          // outer radius (vertex)
    const R_IN = 30.5;           // inner cutout radius (vertex)
    const N = 144;               // samples per contour
    const OUT_SIDES = [6, 5, 7, 4, 6, 8];
    const IN_SIDES = [8, 4, 6, 5, 3, 7];
    const STEP = 1.7;            // seconds per shape (at rest)
    const MORPH = .62;           // last fraction of each step spent morphing
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

    const smooth = t => t * t * (3 - 2 * t);

    // radius of a regular n-gon (vertex radius 1) at angle a, rounded towards its mid-circle by k
    function polyR(n, a, k) {
      const seg = (Math.PI * 2) / n;
      const local = ((a % seg) + seg) % seg - seg / 2;
      const r = Math.cos(Math.PI / n) / Math.cos(local);
      const mid = (1 + Math.cos(Math.PI / n)) / 2;
      return r + (mid - r) * k;
    }

    // sides list + time → radius function that blends the current and next shape
    function shapeAt(list, t) {
      const i = Math.floor(t / STEP);
      const f = (t / STEP) - i;
      const a = list[((i % list.length) + list.length) % list.length];
      const b = list[(((i + 1) % list.length) + list.length) % list.length];
      const m = f < 1 - MORPH ? 0 : smooth((f - (1 - MORPH)) / MORPH);
      return { a, b, m };
    }

    function contour(sh, R, rot, k, reverse) {
      let d = '';
      for (let j = 0; j < N; j++) {
        const jj = reverse ? N - j : j;
        const ang = (jj / N) * Math.PI * 2;
        const local = ang - rot;
        const r = R * (polyR(sh.a, local, k) * (1 - sh.m) + polyR(sh.b, local, k) * sh.m);
        const x = C + Math.cos(ang) * r, y = C + Math.sin(ang) * r;
        d += (j ? 'L' : 'M') + x.toFixed(2) + ' ' + y.toFixed(2);
      }
      return d + 'Z';
    }

    const marks = [];

    function add(svg) {
      const path = svg.querySelector('.mark__path');
      if (!path) return;
      const seed = marks.length * 1.37;
      const m = {
        svg, path,
        tOut: seed, tIn: seed + .43 * STEP,      // morph clocks (run faster on hover)
        round: seed, spinO: 0, spinI: 0, time: seed,
        hover: 0, want: 0, pop: 0, scale: 1,
      };
      const host = svg.closest('a,button') || svg;
      host.addEventListener('pointerenter', () => { m.want = 1; });
      host.addEventListener('pointerleave', () => { m.want = 0; });
      marks.push(m);
      draw(m);
    }

    function draw(m) {
      const t = m.time;
      const rotO = ((t * 9 + Math.sin(t * 1.3) * 6 + m.spinO) % 360) * Math.PI / 180;
      const rotI = ((-t * 6.75 + Math.sin(t * .9 + 2.1) * 8 + m.spinI) % 360) * Math.PI / 180;
      const kO = .42 + .22 * Math.sin(m.round * .13 * Math.PI * 2 + .9);   // corners breathe
      const kI = .48 + .26 * Math.sin(m.round * .089 * Math.PI * 2 + 3.7);
      const d = contour(shapeAt(OUT_SIDES, m.tOut), R_OUT, rotO, kO, false) +
                contour(shapeAt(IN_SIDES, m.tIn), R_IN, rotI, kI, true);
      m.path.setAttribute('d', d);
    }

    let last = performance.now();
    function frame(now) {
      const dt = Math.min(.05, Math.max(0, (now - last) / 1000));
      last = now;
      for (const m of marks) {
        const tau = m.want > m.hover ? .28 : .7;
        m.hover += (m.want - m.hover) * (1 - Math.exp(-dt / tau));
        m.time += dt;
        m.tOut += dt * (1 + 2.6 * m.hover);
        m.tIn += dt * (1 + 2.6 * m.hover);
        m.round += dt * (1 + 1.6 * m.hover);
        m.spinO += dt * m.hover * 60;
        m.spinI -= dt * m.hover * 85;
        m.pop *= Math.exp(-dt / .16);
        const s = 1 + .07 * m.hover + .055 * m.pop;
        if (Math.abs(s - m.scale) > .0005) { m.svg.style.transform = `scale(${s.toFixed(4)})`; m.scale = s; }
        if (m.svg.getBoundingClientRect().width > 0) draw(m);
      }
      requestAnimationFrame(frame);
    }

    window.Marks = {
      init() {
        document.querySelectorAll('svg.mark').forEach(add);
        if (!reduce) requestAnimationFrame(frame);
      },
      kick(svg) { const m = marks.find(x => x.svg === svg); if (m) m.pop = Math.max(m.pop, .9); },
    };
  })();

  /*
    PENSUM waves — the spectral light ribbon behind the headline (raw WebGL, no three.js).

    Ported from the reference hero's "Waves" shader (decoded from its bundle) and rewritten readably:
    - a full-screen quad raymarches a wavy sheet: height = three summed sines of x/z/time (wave1/2/3)
    - each step adds glow ∝ glowIntensity / (glowSpread + distance), tinted by a cosine palette over
      ray depth (that's where the rainbow comes from), brighter where a soft "fold" pattern lines up
    - the result is lifted towards pure hue ("lift" .68 in the hero) and written premultiplied with
      alpha = brightness, so it composites as light over the stone card (transparent everywhere else)
    - entrance: opacity 0 + blur 10px → 1 over 1.8 s / 1.4 s (cubic-bezier(.22,1,.36,1)), like the ref
    Constants are the reference defaults; PALETTE_PHASE is nudged warm for Pensum.
    set(k) flattens the ribbon (used by the scroll story).
    Render scale drops automatically if frames run slow; a CSS band is shown if WebGL is missing.
  */
  (function () {
    const P = {
      timeScale: .5, waveSpeed: .5, waveHeight: 2,
      wave1Freq: 3, wave1Amp: .04, wave2Freq: .4, wave2Amp: -.1,
      wave3FreqX: -.7, wave3FreqZ: -.7, wave3Amp: .1,
      folding: 20, stepBase: .11, glowIntensity: .0085, glowSpread: 4,
      vibrance: 1, lift: .68, steps: 38,
    };
    const PALETTE_PHASE = [0.0, 0.92, 1.95];   // ref: 0, 1, 2 — a touch warmer here

    const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }`;
    const FRAG = `
  precision highp float;
  #define STEPS ${P.steps}
  uniform vec2 uRes; uniform float uTime;
  uniform float uWaveSpeed, uWaveHeight, uW1F, uW1A, uW2F, uW2A, uW3FX, uW3FZ, uW3A;
  uniform float uFold, uStep, uGlow, uSpread, uVibrance, uLift;
  uniform vec3 uPhase;

  float hash(vec2 q){ vec3 a = fract(vec3(q.xyx) * 8.6231); a += dot(a, a.yzx + 67.92); return fract((a.x + a.y) * a.z); }

  void main(){
    vec2 uv = (2.0 * gl_FragCoord.xy - uRes) / uRes.y;
    vec3 dir = normalize(vec3(uv, 1.0));
    vec3 col = vec3(0.0);
    float depth = 0.0;
    float t = uTime;
    for (int i = 0; i < STEPS; i++) {
      vec3 pos = dir * depth; pos.z -= 2.0;
      float w = t * uWaveSpeed;
      float h = (sin(pos.x * uW1F + w) * uW1A
               + sin(pos.z * uW2F - w * 0.6007) * uW2A
               + sin(pos.x * uW3FX - pos.z * uW3FZ + w * 1.6013) * uW3A) * uWaveHeight;
      float d = abs(pos.y - h);                  // distance to the sheet
      pos /= uFold;
      float stepLen = (d - 0.08) + uStep;
      depth += stepLen;
      // soft fold pattern that brightens parts of the ribbon
      float fa = sin(pos.x + cos(pos.y) * cos(pos.z));
      float fb = sin(pos.z + sin(pos.y) * cos(pos.x + t));
      float fold = smoothstep(0.5, 0.7, fa * fb);
      float core = 0.1503 / (d * d + 0.01);
      float shade = mix(fold, 1.0, core);
      float glow = uGlow / (uSpread + stepLen);
      float fade = smoothstep(36.47, 7.31, depth);
      vec3 tint = 1.0 + cos(depth * 3.0 + uPhase);
      col += glow * shade * fade * tint;
    }
    col += (hash(gl_FragCoord.xy + vec2(12.37, 56.71)) - 0.5) / 128.0;   // dither
    float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
    col = max(mix(vec3(lum), col, uVibrance), 0.0);
    float peak = max(col.r, max(col.g, col.b));
    float a = clamp(peak, 0.0, 1.0);
    vec3 hue = col / max(peak, 1e-4);
    hue = mix(hue, col, smoothstep(1.0, 2.2, peak));
    vec3 rgb = mix(col, hue, uLift);
    a *= mix(1.0, smoothstep(0.0, 0.34, a), uLift);
    gl_FragColor = vec4(rgb * a, a);           // premultiplied
  }`;

    window.Waves = function (host) {
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const canvas = document.createElement('canvas');
      canvas.className = 'waves__gl';
      const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false });
      if (!gl) { host.classList.add('waves--fallback'); return { show() {}, hide() {}, set() {} }; }
      host.appendChild(canvas);

      const sh = (type, src) => {
        const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.warn(gl.getShaderInfoLog(s));
        return s;
      };
      const prog = gl.createProgram();
      gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
      gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { host.classList.add('waves--fallback'); canvas.remove(); return { show() {}, hide() {}, set() {} }; }
      gl.useProgram(prog);
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(prog, 'p');
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      const U = n => gl.getUniformLocation(prog, n);
      const uRes = U('uRes'), uTime = U('uTime'), uWaveHeight = U('uWaveHeight'), uGlow = U('uGlow');
      gl.uniform1f(U('uWaveSpeed'), P.waveSpeed); gl.uniform1f(U('uWaveHeight'), P.waveHeight);
      gl.uniform1f(U('uW1F'), P.wave1Freq); gl.uniform1f(U('uW1A'), P.wave1Amp);
      gl.uniform1f(U('uW2F'), P.wave2Freq); gl.uniform1f(U('uW2A'), P.wave2Amp);
      gl.uniform1f(U('uW3FX'), P.wave3FreqX); gl.uniform1f(U('uW3FZ'), P.wave3FreqZ); gl.uniform1f(U('uW3A'), P.wave3Amp);
      gl.uniform1f(U('uFold'), P.folding); gl.uniform1f(U('uStep'), P.stepBase);
      gl.uniform1f(U('uGlow'), P.glowIntensity); gl.uniform1f(U('uSpread'), P.glowSpread);
      gl.uniform1f(U('uVibrance'), P.vibrance); gl.uniform1f(U('uLift'), P.lift);
      gl.uniform3fv(U('uPhase'), PALETTE_PHASE);

      let scale = 1, w = 0, h = 0;
      function resize() {
        const r = host.getBoundingClientRect();
        w = Math.max(1, Math.round(r.width * scale)); h = Math.max(1, Math.round(r.height * scale));
        if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
        gl.viewport(0, 0, w, h);
        gl.uniform2f(uRes, w, h);
      }
      // ref keeps the look tied to the band height; our band is a fixed share of the card, so this holds
      new ResizeObserver(resize).observe(host);
      resize();

      let time = 0, last = null, raf = 0, visible = true, slow = 0;
      function render() { gl.uniform1f(uTime, time * P.timeScale); gl.drawArrays(gl.TRIANGLES, 0, 3); }
      function loop(now) {
        raf = 0;
        if (!visible || document.hidden) { last = null; return; }
        if (last !== null) {
          const dt = (now - last) / 1000;
          time += Math.min(dt, .1);
          // adaptive render scale: drop if we keep missing ~40 fps
          slow = dt > 1 / 40 ? slow + 1 : Math.max(0, slow - 1);
          if (slow > 30 && scale > .5) { scale = Math.max(.5, scale - .15); slow = 0; resize(); }
        }
        last = now;
        render();
        raf = requestAnimationFrame(loop);
      }
      const kick = () => { if (!raf && visible && !document.hidden && !reduce) raf = requestAnimationFrame(loop); };
      new IntersectionObserver(([e]) => { visible = e.isIntersecting; kick(); }, { rootMargin: '120px' }).observe(host);
      document.addEventListener('visibilitychange', kick);
      time = 2;
      render();

      return {
        // entrance (called when the hero plays; replay resets it)
        show() {
          canvas.classList.remove('is-on'); void canvas.offsetWidth; canvas.classList.add('is-on');
          if (reduce) render(); else kick();
        },
        hide() { canvas.classList.remove('is-on'); },
        // scroll hook: k 0→1 calms the sheet towards a line
        set(k) {
          gl.uniform1f(uWaveHeight, P.waveHeight * (1 - .5 * k));   // past ~.6 the flat sheet floods into haze
          gl.uniform1f(uGlow, P.glowIntensity * (1 - .12 * k));
          if (!raf) render();
        },
      };
    };
  })();

  /*
    PENSUM — laptop.js: a laptop built from CSS 3D planes, with the live dashboard on its screen.
    Everything is in design pixels (lid 1156 × 740, base 1172 × 820) and scaled to the page by setScale().

    Geometry (preserve-3d all the way down):
    - .laptop pivots around the centre of the base (translate → rotate → translate back).
    - .lid stands up from the hinge (transform-origin bottom). rotateX(--open): -90° is closed on the
      keyboard, +14° is open and tilted back. Its thickness is a stack of rounded layers behind the face.
    - .base lies flat: rotateX(90deg) from the hinge, so its local +y runs towards the viewer and its local
      -z points down. Thickness is a stack of rounded layers (2 px apart) under the top face, which holds
      the keyboard (built here) and the trackpad.

    Motion (one rAF loop): a slow idle sway (11 s yaw, 8.5 s pitch) and float (6.5 s bob), a small tilt
    that follows the pointer, and the scroll value p (0→1) easing the laptop from the reference 3/4 view
    towards face-on so the dashboard reads. open() swings the lid up over 1.9 s; close() snaps it shut.
    Reduced motion: no sway, no float, lid already open.

    API: const lap = Laptop(el); lap.setScale(s); lap.setP(p); lap.open(); lap.close();
  */
  window.Laptop = (el) => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const LH = 740, BD = 820;
    const lid = el.querySelector('.lid'), base = el.querySelector('.base'), top = el.querySelector('.base__top');
    const glare = el.querySelector('.glare');

    const layer = (parent, cls, z, before) => {
      const d = document.createElement('div');
      d.className = cls;
      d.style.transform = `translateZ(${z}px)`;
      before ? parent.insertBefore(d, before) : parent.appendChild(d);
      return d;
    };
    // lid thickness: edge layers behind the face, the aluminium back last
    [-1.5, -3, -4.5].forEach(z => layer(lid, 'lid__edge', z, lid.firstChild));
    layer(lid, 'lid__back', -6, lid.firstChild);
    // base thickness: 8 layers under the top face, darker towards the bottom
    for (let i = 8; i >= 1; i--) layer(base, 'base__edge' + (i === 8 ? ' base__edge--bottom' : ''), -2 * i, base.firstChild);

    // keyboard: rows of [label, width units]; labels are generic (no brand glyphs)
    const ROWS = [
      [['esc', 1.5], ...'F1 F2 F3 F4 F5 F6 F7 F8 F9 F10 F11 F12'.split(' ').map(k => [k, 1]), ['', 1]],
      [['`', 1], ...'1234567890'.split('').map(k => [k, 1]), ['-', 1], ['=', 1], ['delete', 1.5]],
      [['tab', 1.5], ...'QWERTYUIOP'.split('').map(k => [k, 1]), ['[', 1], [']', 1], ['\\', 1]],
      [['caps', 1.8], ...'ASDFGHJKL'.split('').map(k => [k, 1]), [';', 1], ["'", 1], ['return', 1.75]],
      [['shift', 2.3], ...'ZXCVBNM'.split('').map(k => [k, 1]), [',', 1], ['.', 1], ['/', 1], ['shift', 2.3]],
      [['fn', 1], ['ctrl', 1], ['opt', 1], ['cmd', 1.25], ['', 5.2], ['cmd', 1.25], ['opt', 1], ['‹', 1], ['⌄', 1], ['›', 1]],
    ];
    const kb = document.createElement('div');
    kb.className = 'kb';
    ROWS.forEach((row, r) => {
      const rowEl = document.createElement('div');
      rowEl.className = 'kb__row' + (r === 0 ? ' kb__row--fn' : '');
      row.forEach(([label, u]) => {
        const k = document.createElement('span');
        k.className = 'key' + (label.length > 1 ? ' key--word' : '');
        k.style.flexGrow = u;
        k.textContent = label;
        rowEl.appendChild(k);
      });
      kb.appendChild(rowEl);
    });
    top.prepend(kb);

    // ── motion ──
    let openTimer = 0;
    let S = 1, S0 = .7, p = 0, open = reduce ? 14 : -90, openFrom = open, openTo = open, openT0 = 0, openDur = 1;
    let mx = 0, my = 0, sx = 0, sy = 0;
    addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1;
    }, { passive: true });

    const lerp = (a, b, t) => a + (b - a) * t;
    const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    const TAU = Math.PI * 2;

    function frame(now) {
      const s = now / 1000;
      // pointer follow, smoothed
      sx += (mx - sx) * .04; sy += (my - sy) * .04;
      // lid
      if (openT0) {
        const t = Math.min(1, (now - openT0) / openDur);
        open = lerp(openFrom, openTo, ease(t));
        if (t >= 1) openT0 = 0;
      }
      const k = ease(Math.min(1, Math.max(0, p)));
      const idle = reduce ? 0 : 1;
      const ry = lerp(-30, -9, k) + idle * (4.5 * Math.sin(s * TAU / 11) * (1 - .55 * k) + sx * 4);
      const rx = lerp(-24, -16, k) + idle * (1.6 * Math.sin(s * TAU / 8.5 + 1) + sy * -2.2);
      const rz = lerp(4, 0, k) + idle * .8 * Math.sin(s * TAU / 13 + 2);
      const bob = idle * 9 * Math.sin(s * TAU / 6.5);
      const sc = S * lerp(S0, 1, k);   // smaller in the 3/4 view, full size face-on
      el.style.transform =
        `scale(${sc}) translate3d(0, ${LH + bob}px, ${BD / 2}px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg) translate3d(0, ${-LH}px, ${-BD / 2}px)`;
      lid.style.transform = `rotateX(${open}deg)`;
      // the glass catches light as it turns
      glare.style.backgroundPosition = `${50 + ry * 2.2}% 0`;
      glare.style.opacity = Math.max(0, Math.min(1, (open + 40) / 54));
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);

    return {
      setScale(v, start = .7) { S = v; S0 = start; },
      setP(v) { p = v; },
      open(delay = 0) {
        if (reduce) { open = 14; return; }
        clearTimeout(openTimer);
        openTimer = setTimeout(() => { openFrom = open; openTo = 14; openDur = 1900; openT0 = performance.now(); }, delay);
      },
      close() { clearTimeout(openTimer); openT0 = 0; open = reduce ? 14 : -90; },
    };
  };

  /*
    PENSUM — app (v3: dark, terms.so-style text layout)
    1. Loader (week grid): hairline draws across (0–.7 s), five day columns drop (.30–1.18 s), the backdrop
       lifts (.7 s), the ribbon blurs in and #hero gets .is-in (card rises at .55 s). Brand click replays.
    2. Headline typing (reference timing): four lines typed in turn; each line has a delay before it and a
       duration it is typed over — [240/700, 220/760, 220/880, 460/1000] ms. The untyped tail stays laid
       out with visibility:hidden so nothing reflows. Chips fade in 1200 ms after the last letter.
    3. Plan card (a day-planner page): a.m./p.m. strips drawn to real time, ghosts + pencil hops for moved
       blocks, a note explaining the picked block. Re-plan: blocks slide to new times, a new call is
       clipped in and circled in pen; click again to go back.
    4. Scroll (one extra screen): --p = how far the hero's own top has scrolled past, in screens. Headline + chips fade, the card rises by --lift to
       sit under the nav, the ribbon calms (waves.set) and dims.
    5. Booking sheet (planner page) from "Book a walkthrough".
  */
  (() => {
    const $ = (s, r = document) => r.querySelector(s);
    const $$ = (s, r = document) => [...r.querySelectorAll(s)];
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
    const wait = ms => new Promise(r => setTimeout(r, ms));

    const hero = $('#hero'), loader = $('#loader'), chips = $('#chips'), card = $('#card');

    Marks.init();
    const waves = Waves($('#waves'));
    const stage = $('#stage'), lap = Laptop($('#laptop')), story = $('#top');

    /* ───────── 2. typed headline ───────── */
    const TIMING = { completionDelay: 1200, lines: [[240, 700], [220, 760], [220, 880], [460, 1000]] };
    const lines = $$('.hl');
    function setTyped(el, n) {
      const t = el.dataset.text;
      el.textContent = '';
      el.append(t.slice(0, n));
      if (n < t.length) { const s = document.createElement('span'); s.className = 'tail'; s.textContent = t.slice(n); el.append(s); }
    }
    let typeRaf = 0;
    function typeHeadline(onDone) {
      cancelAnimationFrame(typeRaf);
      chips.classList.remove('is-show');
      if (reduce) { lines.forEach(l => setTyped(l, l.dataset.text.length)); chips.classList.add('is-show'); onDone?.(); return; }
      const counts = lines.map(() => -1);
      const t0 = performance.now();
      const step = now => {
        const dt = now - t0;
        let end = 0;
        lines.forEach((l, i) => {
          const len = [...l.dataset.text].length;
          const [delay, dur] = TIMING.lines[i] || [220, Math.max(400, 32 * len)];
          const start = end + delay; end = start + dur;
          const n = dt < start ? 0 : Math.min(len, Math.floor((dt - start) / dur * len) + 1);
          if (n !== counts[i]) { counts[i] = n; setTyped(l, n); }
        });
        if (dt >= end + TIMING.completionDelay) { chips.classList.add('is-show'); onDone?.(); return; }
        typeRaf = requestAnimationFrame(step);
      };
      lines.forEach(l => setTyped(l, 0));
      typeRaf = requestAnimationFrame(step);
    }
    lines.forEach(l => setTyped(l, 0));

    /* ───────── 3. plan card: a page from a day planner ─────────
       Two lines, a.m. (8:30–12:30) and p.m. (12:30–5:30), each drawn to real time. Times are decimal
       hours (14.75 = 2:45). kind sets the fill: focus (striped), meet (ink), reply (dashed blue), away (hatched).
       ghost = where Pensum moved it from: a dashed outline in the band above, plus a pencil hop when it moved
       right. scribs = hand-written notes in free gaps. The picked block is explained under the strip; the
       pick walks through the day on its own (every 3.6 s) until you hover or tap the card. */
    const MORNING = [
      { id: 'deep', s: 9, e: 10.5, kind: 'focus', c: 'var(--ember)', name: 'Portfolio Audit', sub: 'Product & UI/UX leads', why: 'Every case study reviewed for real product craft before reaching your inbox.' },
      { id: 'stand', s: 10.5, e: 11, kind: 'meet', name: 'Role Calibration', sub: 'moved from 9:15', ghost: [9.25, 9.75], why: 'Aligned with hiring managers on scope, seniority and design system depth.' },
      { id: 'reply', s: 11, e: 12.5, kind: 'reply', name: 'Candidate Review', sub: 'Priya, Arjun + 3 shortlisted', why: 'Selected from 42 portfolios across Bengaluru, Mumbai and Dubai.' },
      { id: 'lunch', s: 12.5, e: 13.5, kind: 'away', name: 'Reference Check', sub: 'verified past teams', why: 'Design leadership history and shipping impact confirmed.' },
    ];
    const PLANS = [
      {
        meta: 'Reviewed 42 portfolios, 8 case studies and your role brief.',
        foot: '6 reviews · 5 shortlisted · 100% portfolio-screened',
        scribs: [[8.5, 9, 'brief synced'], [13.5, 14, 'notes ready'], [17, 17.5, 'shortlist sent']],
        blocks: [...MORNING,
          { id: 'focus', s: 14, e: 16, kind: 'focus amber', c: 'var(--c-amber)', name: 'UI Systems Check', sub: 'component & token craft', why: 'Checked auto-layout hygiene, accessibility contrast and handoff quality.' },
          { id: 'wrap', s: 16.5, e: 17, kind: 'meet', name: 'Shortlist Sync', sub: 'ready for hiring team', why: 'Curated profiles with portfolio links, notice periods and comp ranges.' },
        ],
      },
      {
        meta: 'Refreshed just now: new Dubai Product Designer added.',
        foot: '7 reviews · 6 shortlisted · India & Gulf coverage',
        scribs: [[8.5, 9, 'brief synced'], [13.5, 14, 'notes ready']],
        blocks: [...MORNING,
          { id: 'call', s: 14, e: 14.75, kind: 'meet', name: 'Intro Call Ready', sub: 'Senior Product Designer', fresh: true, why: 'New match from Dubai with SaaS scale experience and immediate availability.' },
          { id: 'focus', s: 14.75, e: 16.5, kind: 'focus amber', c: 'var(--c-amber)', name: 'UI Systems Check', sub: 'component check, updated', ghost: [14, 16], why: 'Re-ordered after the new match to keep your shortlist moving today.' },
          { id: 'wrap', s: 16.75, e: 17.25, kind: 'meet', name: 'Shortlist Sync', sub: 'ready for hiring team', why: 'Updated deck sent with interview availability and role alignment notes.' },
        ],
      },
    ];
    const NS = 'http://www.w3.org/2000/svg';
    const metaEl = $('#planMeta'), footEl = $('#planFoot'), replanBtn = $('#replan'), note = $('#note');
    const lanes = $$('.lane').map(el => ({
      from: +el.dataset.from, to: +el.dataset.to, body: $('.lane__body', el),
      band: $('.lane__band', el), track: $('.lane__track', el), ruler: $('.lane__ruler', el), ink: $('.lane__ink', el),
    }));
    const laneOf = h => lanes.find(L => h >= L.from && h < L.to) || lanes[lanes.length - 1];
    const pct = (L, h) => (h - L.from) / (L.to - L.from) * 100;
    const fmt = h => { const H = Math.floor(h), m = Math.round((h - H) * 60); return `${H > 12 ? H - 12 : H}:${String(m).padStart(2, '0')}`; };
    const span = (el, L, s, e) => { el.style.setProperty('--x', pct(L, s)); el.style.setProperty('--w', pct(L, e) - pct(L, s)); };
    const mk = (cls, text) => { const d = document.createElement('div'); d.className = cls; if (text) d.textContent = text; return d; };

    // hour lines in the strip, 12-hour labels underneath (the a.m./p.m. tags carry the rest)
    lanes.forEach(L => {
      for (let h = Math.ceil(L.from); h <= L.to; h++) {
        if (h <= L.from || h >= L.to) continue;
        const line = mk('hour'); line.style.left = pct(L, h) + '%'; L.track.appendChild(line);
        const lab = mk('hour__l', String(h > 12 ? h - 12 : h)); lab.style.left = pct(L, h) + '%'; L.ruler.appendChild(lab);
      }
    });

    // text widths for the fit check (canvas, so it is independent of the block's current animated width)
    const ctx = document.createElement('canvas').getContext('2d');
    const textW = (t, font) => { ctx.font = font; return ctx.measureText(t).width; };

    const blks = new Map();     // id -> button
    let plan = 0, sel = null;

    function blkEl(id) {
      const el = document.createElement('button');
      el.type = 'button'; el.dataset.id = id;
      el.innerHTML = '<span class="blk__t"></span><span class="blk__n"></span><span class="blk__s"></span>';
      const pick = () => { holdUntil = performance.now() + 9000; select(id); };
      el.addEventListener('mouseenter', pick); el.addEventListener('focus', pick); el.addEventListener('click', pick);
      blks.set(id, el);
      return el;
    }
    function place(el, b, isNew) {
      const L = laneOf(b.s);
      el.className = 'blk ' + b.kind.split(' ').map(k => 'blk--' + k).join(' ') + (isNew ? ' blk--new' : '') + (sel === b.id ? ' is-sel' : '');
      if (b.c) el.style.setProperty('--c', b.c);
      span(el, L, b.s, b.e);
      el._b = b;
      el.querySelector('.blk__t').textContent = fmt(b.s);
      el.querySelector('.blk__n').textContent = b.name;
      el.querySelector('.blk__s').textContent = b.sub;
      el.setAttribute('aria-label', `${fmt(b.s)} to ${fmt(b.e)}, ${b.name}: ${b.sub}`);
      if (el.parentNode !== L.track) L.track.appendChild(el);
    }

    // hide what does not fit: the sub line first, then all text (the note below still explains it)
    function fit() {
      lanes.forEach(L => {
        const W = L.track.clientWidth;
        $$('.blk', L.track).forEach(el => {
          const b = el._b, cs = getComputedStyle(el);
          const room = W * (b.e - b.s) / (L.to - L.from) - 4 - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
          el.classList.toggle('is-slim', textW(b.sub, '400 12px Hanken Grotesk') > room);
          el.classList.toggle('is-tiny', textW(b.name, '500 13.5px Hanken Grotesk') > room);
        });
        $$('.scrib', L.track).forEach(d => {
          d.classList.toggle('is-hidden', textW(d.textContent, 'italic 400 15px Newsreader') > d.offsetWidth - 10);
        });
      });
    }

    function pencil(svg, d, cls, del, animate) {
      const p = document.createElementNS(NS, 'path');
      p.setAttribute('d', d); p.setAttribute('class', 'pencil ' + cls);
      svg.appendChild(p);
      if (animate && !reduce) {
        p.style.setProperty('--len', p.getTotalLength() + 1);
        p.style.setProperty('--del', del + 's');
        p.classList.add('is-draw');
      }
      return p;
    }
    // a pen circle: a little more than one turn, slightly uneven, so it reads as drawn by hand
    function penCircle(cx, cy, rx, ry) {
      const pts = [], a0 = -2.5, turn = Math.PI * 2 * 1.1;
      for (let i = 0; i <= 64; i++) {
        const t = i / 64, a = a0 + turn * t;
        const wob = 1 + .035 * Math.sin(a * 3 + 1) + .05 * t;
        pts.push(`${(cx + Math.cos(a) * rx * wob).toFixed(1)},${(cy + Math.sin(a) * ry * wob - 2 * t).toFixed(1)}`);
      }
      return 'M' + pts.join(' L');
    }
    // pencil marks are drawn from the plan data, not the DOM, so they can draw while blocks still move
    function drawInk(p, animate) {
      lanes.forEach(L => {
        const W = L.track.clientWidth, ty = L.track.offsetTop, th = L.track.offsetHeight;
        L.ink.setAttribute('viewBox', `0 0 ${W} ${L.body.offsetHeight}`);
        L.ink.innerHTML = '';
        p.blocks.filter(b => laneOf(b.s) === L).forEach(b => {
          const x0 = W * pct(L, b.s) / 100, x1 = W * pct(L, b.e) / 100 - 4;
          if (b.ghost) {
            const gx = W * pct(L, b.ghost[1]) / 100 - 4, gy = 13.5, bx = (x0 + x1) / 2, by = ty + 2;
            if (bx - gx > 36) {
              const c1x = gx + (bx - gx) * .5, c2x = bx - 14, cy = gy - 13;
              pencil(L.ink, `M${gx + 4},${gy} C${c1x},${cy} ${c2x},${cy - 2} ${bx},${by}`, '', .55, animate);
              const ang = Math.atan2(by - (cy - 2), bx - c2x), k = 6.5;
              const pt = d => `${(bx - k * Math.cos(ang + d)).toFixed(1)},${(by - k * Math.sin(ang + d)).toFixed(1)}`;
              pencil(L.ink, `M${pt(.5)} L${bx},${by} L${pt(-.5)}`, '', 1.3, animate);
            }
          }
          if (b.fresh) pencil(L.ink, penCircle((x0 + x1) / 2, ty + th / 2, (x1 - x0) / 2 + 9, th / 2 + 1), 'pencil--ember', 1.05, animate)
            .style.setProperty('--dur', '1s');
        });
      });
    }
    function decorate(p, animate) {
      lanes.forEach(L => { L.band.innerHTML = ''; $$('.scrib', L.track).forEach(n => n.remove()); });
      p.scribs.forEach(([s, e, t]) => { const L = laneOf(s), d = mk('scrib', t); span(d, L, s, e); L.track.appendChild(d); });
      p.blocks.forEach(b => {
        if (!b.ghost) return;
        const L = laneOf(b.ghost[0]), g = mk('ghost', 'was ' + fmt(b.ghost[0]));
        span(g, L, b.ghost[0], b.ghost[1]); L.band.appendChild(g);
      });
      drawInk(p, animate);
      fit();
    }

    let noteT = 0;
    function select(id, quiet) {
      if (sel === id) return;
      sel = id;
      blks.forEach((el, k) => el.classList.toggle('is-sel', k === id));
      const b = PLANS[plan].blocks.find(x => x.id === id);
      if (!b) return;
      const fill = () => {
        $('#noteTime').textContent = `${fmt(b.s)} – ${fmt(b.e)} ${b.e <= 12 ? 'a.m.' : 'p.m.'}`;
        $('#noteName').textContent = b.name;
        $('#noteSub').textContent = b.sub;
        $('#noteWhy').textContent = `“${b.why}”`;
        note.classList.remove('is-swap');
      };
      clearTimeout(noteT);
      if (quiet || reduce) { fill(); return; }
      note.classList.add('is-swap');
      noteT = setTimeout(fill, 230);
    }

    function renderPlan(ix) {
      plan = ix; sel = null;
      blks.forEach(el => el.remove()); blks.clear();
      const p = PLANS[ix];
      p.blocks.forEach(b => place(blkEl(b.id), b, false));
      metaEl.textContent = p.meta; footEl.textContent = p.foot;
      decorate(p, false);
      select('stand', true);
    }
    renderPlan(0);
    document.fonts?.ready.then(fit);

    async function replan() {
      replanBtn.disabled = true;
      Marks.kick(replanBtn.querySelector('svg'));
      holdUntil = performance.now() + 6000;
      const nextIx = 1 - plan, next = PLANS[nextIx], ids = new Set(next.blocks.map(b => b.id));
      // pencil marks, ghosts and notes fade; blocks that leave the day fade out
      lanes.forEach(L => [...L.band.children, ...L.ink.children, ...$$('.scrib', L.track)]
        .forEach(n => { n.style.transition = 'opacity .25s'; n.style.opacity = 0; }));
      blks.forEach((el, id) => { if (!ids.has(id)) el.classList.add('is-out'); });
      await wait(reduce ? 0 : 260);
      blks.forEach((el, id) => { if (!ids.has(id)) { el.remove(); blks.delete(id); } });
      plan = nextIx;
      next.blocks.forEach((b, k) => {
        const had = blks.get(b.id), el = had || blkEl(b.id);
        el.style.transitionDelay = had ? `${k * 35}ms, ${k * 35}ms, 0s, 0s, 0s` : '';
        place(el, b, !had);
      });
      metaEl.textContent = next.meta; footEl.textContent = next.foot;
      decorate(next, true);
      const fresh = next.blocks.find(b => b.fresh);
      const keep = sel && ids.has(sel) ? sel : 'stand';
      sel = null; select(fresh ? fresh.id : keep);
      measure();
      await wait(reduce ? 0 : 1000);
      blks.forEach(el => { el.style.transitionDelay = ''; });
      replanBtn.disabled = false;
    }
    replanBtn.addEventListener('click', replan);

    // the pick walks through the day by itself; hovering the card or tapping a block holds it
    let holdUntil = 0, hovering = false, cycT = 0;
    card.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') hovering = true; });
    card.addEventListener('pointerleave', () => { hovering = false; });
    function cycle() {
      clearTimeout(cycT);
      if (reduce) return;
      cycT = setTimeout(() => {
        const open = !$('#book').hidden;
        if (!hovering && !open && !document.hidden && performance.now() > holdUntil && hero.classList.contains('is-in')) {
          const list = PLANS[plan].blocks, i = list.findIndex(b => b.id === sel);
          select(list[(i + 1) % list.length].id);
        }
        cycle();
      }, 3600);
    }
    cycle();
    addEventListener('resize', () => { drawInk(PLANS[plan], false); fit(); }, { passive: true });

    /* ───────── 1. loader + replay ───────── */
    let run = 0;
    async function play() {
      const id = ++run;
      hero.classList.remove('is-in');
      waves.hide();
      lap.close();
      lines.forEach(l => setTyped(l, 0));
      chips.classList.remove('is-show');
      renderPlan(0);
      if (reduce) {
        loader.classList.add('is-gone'); document.body.classList.add('is-ready');
        hero.classList.add('is-in'); waves.show(); lap.open(); typeHeadline(); return;
      }
      loader.classList.remove('is-gone', 'is-run');
      void loader.offsetWidth;
      loader.classList.add('is-run');
      await wait(1250); if (id !== run) return;
      loader.classList.add('is-gone');
      document.body.classList.add('is-ready');
      waves.show();
      await wait(180); if (id !== run) return;
      hero.classList.add('is-in');
      lap.open(900);          // the lid swings up once the laptop has risen into place
      typeHeadline();
    }
    $('#brand').addEventListener('click', e => {
      e.preventDefault();
      Marks.kick(e.currentTarget.querySelector('svg'));
      closeSheet(true);
      // embed-safe: go back to the hero's own top, and only if the page is scrolled past it
      const heroTop = scrollY + story.getBoundingClientRect().top;
      if (scrollY > heroTop) scrollTo({ top: heroTop, behavior: 'instant' });
      onScroll();
      play();
    });

    /* ───────── 4. scroll ───────── */
    // --lift: how far the card must rise so its top sits ~24px under the nav at p = 1
    function measure() {
      // offsetTop ignores transforms (the card's entrance offset and the scroll lift)
      const yIn = el => { let y = 0; for (let n = el; n && n !== hero; n = n.offsetParent) y += n.offsetTop; return y; };
      const navH = innerWidth <= 760 ? 68 : 84;
      // the laptop is drawn at design size (lid 1156 × 740). Measured face-on at the end of the scroll,
      // in design px: it is ~1250 tall on screen (perspective included) and starts ~120 above its layout box.
      // S is its size at the end of the scroll, chosen so the WHOLE laptop fits on screen; it starts smaller.
      const phone = innerWidth <= 760;
      const VIS_H = 1250, VIS_TOP = 120;
      const S = phone
        ? Math.min(stage.clientWidth * .8 / 1156, (innerHeight - 120) / VIS_H)
        : Math.min(stage.clientWidth * .9 / 1156, (innerHeight - 56) / VIS_H);
      const S0 = phone ? .7 : .62;
      lap.setScale(S, S0);
      stage.style.height = (740 * S * S0) + 'px';
      const top = yIn(stage);
      // at the end of the scroll the full laptop sits centred in the screen (the nav has faded by then)
      const settle = (innerHeight - VIS_H * S) / 2 + VIS_TOP * S;
      hero.style.setProperty('--lift', (top - settle) + 'px');
      // park the ribbon in the gap between the chips and the card (its bright line sits ~48% down its box),
      // so short or wide screens never run it through the headline
      const chipsBottom = yIn(chips) + chips.offsetHeight;
      const wavesEl = $('#waves');
      wavesEl.style.top = ((chipsBottom + top) / 2 - wavesEl.offsetHeight * .48) + 'px';
      onScroll();
    }
    let ticking = 0;
    function onScroll() {
      ticking = 0;
      // scroll progress from the hero's own top (not the page top), so it works anywhere on a page
      const p = clamp(-story.getBoundingClientRect().top / innerHeight);
      hero.style.setProperty('--p', p.toFixed(4));
      waves.set(reduce ? 0 : p * .6);
      lap.setP(p);
    }
    addEventListener('scroll', () => { if (!ticking) ticking = requestAnimationFrame(onScroll); }, { passive: true });
    addEventListener('resize', measure, { passive: true });
    document.fonts?.ready.then(measure);
    measure();

    /* ───────── 5. booking sheet ───────── */
    const sheet = $('#book'), daysEl = $('#days'), slotsEl = $('#slots'), go = $('#bookGo'), done = $('#bookDone');
    const DAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const TIMES = ['9:00', '9:30', '10:00', '10:30', '11:30', '13:00', '14:00', '15:30', '16:30'];
    let pick = { day: null, time: null };

    function buildDays() {
      daysEl.innerHTML = '';
      const d = new Date(); let n = 0;
      while (n < 5) {
        d.setDate(d.getDate() + 1);
        if (d.getDay() === 0 || d.getDay() === 6) continue;
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'day';
        b.dataset.label = `${DAY[d.getDay()]} ${d.getDate()} ${MON[d.getMonth()]}`;
        b.dataset.seed = d.getDate();
        b.innerHTML = `<small>${DAY[d.getDay()]}</small><b>${d.getDate()}</b>`;
        b.addEventListener('click', () => selectDay(b));
        daysEl.appendChild(b); n++;
      }
      selectDay(daysEl.firstChild);
    }
    function selectDay(b) {
      $$('.day', daysEl).forEach(x => x.classList.toggle('is-on', x === b));
      pick = { day: b.dataset.label, time: null };
      go.disabled = true;
      slotsEl.innerHTML = '';
      const seed = +b.dataset.seed;
      TIMES.forEach((t, k) => {
        const s = document.createElement('button');
        s.type = 'button'; s.className = 'slot'; s.textContent = t; s.style.setProperty('--k', k);
        if (((seed * 7 + k * 5) % 9) < 3) { s.classList.add('is-taken'); s.disabled = true; }   // a few gone, stable per day
        s.addEventListener('click', () => {
          $$('.slot', slotsEl).forEach(x => x.classList.toggle('is-on', x === s));
          pick.time = t; go.disabled = false;
        });
        slotsEl.appendChild(s);
      });
    }
    go.addEventListener('click', () => {
      if (!pick.time) return;
      sheet.classList.add('is-booked');
      done.textContent = `Pencilled in · ${pick.day}, ${pick.time}`;
      done.classList.remove('is-on'); void done.offsetWidth; done.classList.add('is-on');
    });

    let lastFocus = null;
    function openSheet() {
      lastFocus = document.activeElement;
      sheet.hidden = false; sheet.classList.remove('is-leaving', 'is-booked'); done.textContent = '';
      buildDays();
      setTimeout(() => sheet.querySelector('.day')?.focus({ preventScroll: true }), 60);
    }
    function closeSheet(now) {
      if (sheet.hidden) return;
      const end = () => { sheet.hidden = true; sheet.classList.remove('is-leaving'); lastFocus?.focus?.({ preventScroll: true }); };
      if (now || reduce) return end();
      sheet.classList.add('is-leaving');
      setTimeout(end, 330);
    }
    $$('[data-open="book"]').forEach(b => b.addEventListener('click', openSheet));
    $$('[data-action="hire"]').forEach(b => b.addEventListener('click', e => {
      e.preventDefault();
      callbacksRef?.current?.onOpenHire?.();
    }));
    $$('[data-action="explore"]').forEach(b => b.addEventListener('click', e => {
      e.preventDefault();
      if (callbacksRef?.current?.onExploreDesigners) {
        callbacksRef.current.onExploreDesigners();
        return;
      }
      G.document.querySelector('#featured-designers')?.scrollIntoView({ behavior: 'smooth' });
    }));
    $$('#nav .tabs a[href^="#"]').forEach(a => {
      const href = a.getAttribute('href');
      if (!href || href === '#hire') return;
      a.addEventListener('click', e => {
        e.preventDefault();
        if (href === '#top') {
          G.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
        const target = G.document.querySelector(href);
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      });
    });
    $$('[data-close]', sheet).forEach(b => b.addEventListener('click', () => closeSheet()));
    sheet.addEventListener('click', e => { if (e.target === sheet) closeSheet(); });
    addEventListener('keydown', e => { if (e.key === 'Escape') closeSheet(); });

    play();
  })();
  ;
  const modules = [

  ]
  modules.forEach((m) => m().catch((e) => console.error('[ProductivityHeaderPensum] ' + ((e && e.stack) || e))))

  return () => {
    alive = false
    timers.forEach((id) => { G.clearTimeout(id); G.clearInterval(id) })
    cleanups.forEach((f) => f())
    rootEl.querySelectorAll('canvas').forEach((c) => {
      try { (c.getContext('webgl2') || c.getContext('webgl'))?.getExtension('WEBGL_lose_context')?.loseContext() } catch (_) {}
    })
  }
}
