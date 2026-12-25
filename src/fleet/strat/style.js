// The looks of the three maps. In a file of its own so that the game without
// them is not a byte larger.
export default `
#map.strat{background:linear-gradient(#02050fb0,#02050f40 22%,#02050f73 60%,#02050ff5 78%),var(--sky) 50% 0/cover #02050f}
#fleet .plan{display:flex;align-items:flex-start;height:auto;padding:calc(12px + env(safe-area-inset-top)) 12px 4px 16px;width:100%;max-width:560px;min-height:92px;margin:0 auto;text-shadow:0 1px 6px #000}
.plan>div{flex:1;min-width:0}.plan h2{margin:0;font-size:25px;line-height:1.1}.plan p{margin:5px 0 0;display:flex;flex-wrap:wrap;gap:2px 14px;font-size:15px;color:#d5e0f6}.plan p b{display:flex;align-items:center;gap:4px;color:#fff}.plan p b.good{color:var(--good)}.plan p em{font-style:normal;color:#ffb066;font-weight:700}
#fleet .plan .x2{background:#0b1530c9;flex:none;width:44px;height:44px}
.strat .field{position:relative;flex:1;min-height:0;width:min(100%,460px);margin:0 auto}.strat .field>svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.strat .field>svg path{vector-effect:non-scaling-stroke;fill:none;stroke-linecap:round;stroke:#ffffff3d;stroke-width:3}
.strat footer{position:relative}.strat .news{position:absolute;bottom:100%;left:0;right:0;z-index:3;pointer-events:none;animation:read 6s forwards;display:flex;flex-wrap:wrap;justify-content:center;gap:6px;padding:0 14px 6px;max-width:520px;margin:0 auto}.news span{padding:4px 11px;border-radius:20px;font-size:14px;font-weight:600;background:#0d1935e6;border:1px solid #6d86b366;animation:in .5s}.news .good{color:#a5f0c0;border-color:#6fe3a466}.news .bad{color:#ffb3a6;border-color:#ff7a6b80}.news .pay{color:#ffe0a0;border-color:#ffd27a66}
@keyframes read{90%{opacity:1}to{opacity:0}}
.choice{min-height:92px;font-size:15px}.choice p,.after p{display:flex;align-items:flex-start;gap:7px;margin:5px 0 0;color:#d5e0f6;text-align:left;line-height:1.3}.choice p .i,.after p .i{margin-top:.13em}.choice p span,.after p span{flex:1}.choice p small{margin-left:7px;color:#ffb3a6;font-size:14px}
.plus,.after .plus{color:#a5f0c0!important}.minus,.after .minus{color:#ff9d8f!important}
.after{display:grid;gap:2px;margin:10px auto;width:max-content;max-width:100%;font-size:16px}
.ask{display:flex;align-items:center;gap:12px}.ask>.i{width:30px;height:30px;margin:7px;color:#c3d0ea}.ask>.warn{color:#ff8a78}.ask>.vessel{width:46px;height:46px;flex:none;margin:-1px}.ask div{flex:1;min-width:0}.ask b{font-size:18px;line-height:1.2}.ask span{display:block;margin-top:2px;color:#c3d0ea}.ask .chance{font-size:15px;font-weight:700}
.both{display:flex;gap:9px;margin-top:10px}#map.strat .both .next{flex:1.5;width:auto;margin:0}.both .next small{font-size:15px;font-weight:700;margin-left:6px;color:inherit}.both .next .scrap{color:inherit}
#fleet .both button:not(.next){flex:1;height:54px;border-radius:16px;background:#24365f;font-size:16px;font-weight:700;line-height:1.15;padding:0 8px}.both button:not(.next) .i{margin-right:5px}.both button small{display:block;font-size:12.500px;font-weight:500;color:#c3d0ea}.both .next small{display:inline;color:inherit}
.strat .over{margin:auto;width:min(100% - 32px,420px);text-align:center}.strat .over h1{margin:0;font-size:34px}.strat .over.won h1{color:var(--good)}.strat .over.lost h1{color:#ff9d8f}.strat .over p{font-size:17px;color:#d5e0f6}#fleet .over .fresh{margin-top:14px;padding:10px;color:#c3d0ea;font-size:16px}
.plans{display:grid;grid-template-columns:1fr 1fr;gap:7px;margin:8px 0}.plans a{padding:11px;border-radius:12px;background:#1b2a4e;color:#e4ecfb;text-decoration:none;font-weight:600;text-align:center}.plans a[aria-current]{background:#4f9dff;color:#04122b}

.front~footer .choice,.chase~footer .choice{min-height:122px}.sectors~footer .choice{min-height:170px}
#fleet .both button u{display:inline-grid;place-items:center;min-width:22px;height:22px;margin-left:7px;padding:0 6px;border-radius:11px;background:var(--gold);color:#2b1a02;font-size:14px;text-decoration:none}
#fleet .mendnow{display:flex;align-items:center;gap:5px;margin:-4px 0;padding:6px 12px;min-height:32px;border-radius:16px;background:#5a3410;border:1px solid #ffb066;color:#ffe0c0;font-weight:700;font-size:14px}
/* A. the front */
.front>svg path.ours{stroke:#6fb0ff;stroke-width:4}.front>svg path.edge{stroke:#ffffff80}.front>svg path.their{stroke:#ff7a6b52}.front>svg path.raid{stroke:#ff5a4a;stroke-width:5;stroke-dasharray:9 9;animation:raid .7s infinite linear}@keyframes raid{to{stroke-dashoffset:-18}}
#fleet .sys{position:absolute;width:84px;height:62px;margin:-23px 0 0 -42px;display:flex;flex-direction:column;align-items:center}
.sys i{position:relative;min-width:46px;height:46px;padding:0 9px;border-radius:23px;display:flex;align-items:center;justify-content:center;gap:2px;font-style:normal;font-size:19px;background:#2a1118;border:2px solid #d3685b;color:#ffc3b8}.sys i b{font-size:15px;color:#fff}.sys i>.i{width:21px;height:21px}.sys i .scrap{width:16px;height:16px;color:var(--gold)}
.sys>span{font-size:14px;font-weight:600;line-height:18px;text-shadow:0 0 4px #000,0 1px 5px #000,0 0 9px #000}
.sys.ours i{background:#10305f;border-color:#6fb0ff;color:#d5e8ff}.sys.far{filter:saturate(.75) brightness(.72)}.sys.open i{border-width:3px;box-shadow:0 0 0 4px #ffffff1c}
.sys.on i{border-color:#fff!important;box-shadow:0 0 0 4px #ffffff40,0 0 22px #ffffff80!important}.sys.cap i{width:62px;height:62px;border-radius:50%;margin-top:-8px;font-size:26px}.sys.cap i>.i{width:30px;height:30px}
.sys.hit i{border-color:#ff5a4a;animation:alarm .9s infinite alternate}@keyframes alarm{to{box-shadow:0 0 0 8px #ff5a4a40,0 0 26px #ff5a4a}}.sys em{position:absolute;bottom:calc(100% + 3px);padding:2px 9px;border-radius:11px;background:#e2402f;color:#fff;font-style:normal;font-size:13px;font-weight:700;white-space:nowrap}
.sys .guard{position:absolute;right:-5px;top:-5px;width:18px;height:18px;border-radius:50%;background:var(--good);color:#04230f;display:grid;place-items:center;text-decoration:none}.sys .guard .i{width:12px;height:12px;stroke-width:3.500}
.sys.won i{animation:took 1.2s}@keyframes took{0%{transform:scale(1.7);background:#fff}}.sys.fell i{animation:fell 1.4s}@keyframes fell{0%,40%{background:#ff5a4a;transform:scale(1.5)}20%,60%{background:#2a1118}}
.front .here{position:absolute;width:44px;height:44px;margin:-54px 0 0 22px;pointer-events:none;transition:left .6s,top .6s}.front .here.left{margin-left:-66px}.front .here .vessel{height:44px;width:44px}

/* B. the pursuit */
.chase>svg path.flown{stroke:#6fb0ff;stroke-width:4}.chase>svg path.open{stroke:#fff;stroke-width:3.500}.chase>svg path.off{stroke:#ffffff17}.chase>svg path.on{stroke:#ffd27a;stroke-width:6}
.lead.bad{color:#ff9d8f!important}.pips{display:inline-flex;gap:4px;margin-left:4px}.pips i{width:17px;height:9px;border-radius:4px;background:currentColor}.pips i.gone{opacity:.22}
#fleet .star2{position:absolute;width:104px;min-height:44px;margin:-20px 0 0 -52px;display:flex;flex-direction:column;align-items:center;color:#c3d0ea}
.star2 i{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;background:#0b1530;border:2px solid #7f94bd;font-size:19px;font-style:normal}.star2.calm i{width:24px;height:24px;margin:8px;font-size:0}.star2>span{font-size:14px;font-weight:600;line-height:17px;margin-top:1px;text-shadow:0 0 4px #000,0 1px 5px #000,0 0 9px #000}
.star2.boss i{width:54px;height:54px;margin-top:-8px;font-size:28px;border-color:#ffd27a;color:#ffe0a0}.star2.boss>span{position:absolute;left:calc(50% + 34px);top:9px;white-space:nowrap;color:#ffe0a0;font-size:16px}
.star2.yard i{border-color:#7ee0a2;color:#a5f0c0}.star2.trade i{border-color:#ffd479;color:#ffe0a0}.star2.event i,.star2.vault i{border-color:#c79bff;color:#dcc2ff}.star2.jam i{border-color:#ff7b68;color:#ffab9c}
.star2.past{opacity:.35}.star2.past:not(.side) i{background:#4f9dff;border-color:#4f9dff;color:#04122b}
.star2.open i{border-width:3px;background:#1b2c58;color:#fff;box-shadow:0 0 0 4px #ffffff22,0 0 18px #ffffff66}.star2.open>span{color:#fff}.star2.on i{background:#ffd27a!important;color:#2b1a02!important;border-color:#fff!important}
#fleet .chase .here{position:absolute;width:62px;height:62px;margin:-31px 0 0 -31px;transition:left .6s,top .6s;z-index:2}.chase .here .vessel{width:62px;height:62px}.chase .here>span{position:absolute;left:calc(100% - 4px);top:20px;padding:2px 10px;border-radius:12px;background:#1b2c58;border:1px solid #6d86b3;font-size:13px;font-weight:600}.chase .here.on>span{background:#ffd27a;color:#2b1a02}
.chase .doom{position:absolute;left:50%;width:100vw;transform:translateX(-50%);bottom:0;border-top:3px solid #ff5a4a;background:linear-gradient(#ff3b2a70,#a0101066);transition:top .9s cubic-bezier(.3,0,.2,1);pointer-events:none;z-index:1}.doom b{position:absolute;left:max(14px,calc(50vw - 216px));top:5px;display:flex;align-items:center;gap:5px;font-size:14px;color:#ffd0c8;text-shadow:0 1px 4px #000}.chase .doom.omen{bottom:auto;border-top:3px dashed #ff9d8f;background:repeating-linear-gradient(135deg,#ff5a4a52 0 7px,#ff5a4a1a 7px 14px)}.chase .doom.back{border-color:#6fe3a4;background:repeating-linear-gradient(135deg,#6fe3a452 0 7px,#6fe3a41a 7px 14px)}

#fleet .star2.open{z-index:3}.chase{container-type:size}@container (max-height:430px){#fleet .chase .here,.chase .here .vessel{width:40px;height:40px}#fleet .chase .here{margin:-14px 0 0 -20px}.chase .here>span{top:9px}.star2 i{width:32px;height:32px}.star2.calm i{width:18px;height:18px;margin:7px}.star2.boss i{width:44px;height:44px}}

/* C. sectors to hold */
.sectors{container-type:size}.flower{position:absolute;inset:0;margin:auto;width:min(100cqw - 8px,91cqh);aspect-ratio:1/1.02}
#fleet .hex{position:absolute;width:32.600%;aspect-ratio:1/1.150;transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;font-size:14px;text-shadow:0 1px 4px #000}
.hex .tile,.hex .tile::after{position:absolute;inset:0;clip-path:polygon(50% 0,100% 25%,100% 75%,50% 100%,0 75%,0 25%)}.hex .tile{z-index:-1;background:color-mix(in srgb,var(--tint) 72%,#0a1024)}.hex .tile::after{content:"";inset:2px;background:radial-gradient(color-mix(in srgb,var(--tint) 30%,#0a1328),color-mix(in srgb,var(--tint) 15%,#070d1e))}
.hex{z-index:0}.hex.ours .tile::after{inset:3px;background:radial-gradient(#1b4683,#0e2650)}.hex.far{filter:brightness(.68)}.hex.on .tile{background:#fff}.hex.on .tile::after{inset:4px}
.hex>b{font-size:16px;line-height:1.1}.hex .yield{display:flex;align-items:center;gap:3px;font-weight:700;color:#ffe0a0}.hex .who{color:color-mix(in srgb,var(--tint) 60%,#fff);font-weight:600}.hex .aim2{font-size:12.500px;color:#ffe0a0}
.crew{display:flex;justify-content:center;height:27px}.crew .vessel{width:27px;height:27px;margin:0 -2px}.crew em{font-style:normal;color:#ffb066;font-weight:700;line-height:27px}
.hex .raid{display:flex;align-items:center;gap:3px;padding:1px 8px;border-radius:10px;background:var(--tint);color:#1a0905;text-shadow:none;font-size:13px;font-weight:800;white-space:nowrap}
.hex.hit .tile{background:#ff5a4a;animation:hexhit .6s infinite alternate}@keyframes hexhit{to{background:#ffd0c8}}.sectors.dark .hex:not(.hit){filter:brightness(.4)}.hex.won .tile{animation:hexwon 1.300s}@keyframes hexwon{0%,50%{background:#6fe3a4}}.hex.fell .tile{animation:hexfell 1.300s}@keyframes hexfell{0%,50%{background:#ff3b2a}}
.from{display:flex;gap:7px;margin-top:7px}#fleet .from button{flex:1;height:44px;border-radius:12px;background:#16244a;border:2px solid #0000;font-weight:700;display:flex;align-items:center;justify-content:center;gap:6px}#fleet .from button[aria-pressed=true]{border-color:#6fb0ff;background:#10305f}.from small{padding:0 7px;border-radius:9px;background:#0007;font-size:13px}

@media(orientation:landscape) and (max-height:520px){#map.strat{display:grid;grid-template:auto 1fr/1fr 330px;grid-template-areas:"f h" "f p"}.strat .field{grid-area:f;height:100%}#fleet .strat .plan{grid-area:h}#map.strat footer{grid-area:p;align-self:end;width:100%}.strat .over{grid-area:1/1/3/3}.plan h2{font-size:20px}.chase .doom{width:100%}.doom b{left:14px}}
@media(prefers-reduced-motion:reduce){.strat *{animation:none!important;transition:none!important}}
`;
