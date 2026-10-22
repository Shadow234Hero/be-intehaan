import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Image } from "../image";
import { CHAPTERS, FLIRTS, GALLERY, LETTER, MEMORY, MESSAGES, ORIGINAL, P, type ChapterId, type Photo } from "./data";
import { birthdayInfo, loadSolved, saveSolved, shuffle } from "./logic";
import "./journey.css";

const LAMP = "/generated-assets/72f6a4fcda1e36c0ff82e1f0a5e12ce6319e4a819f9349f73768257dda184d00.webp";
const FLOWERS = "/generated-assets/cc796b6dd8254494876c3d7f6f1373617047b9c78cd6206fe421551e51e792a5.webp";
const LOGO = "/generated-assets/9b04f10d403456a5dc17495d1e558b3c412862e34be805faae06e263a2668920.png";

/* ---------- icons (one line style) ---------- */
const sv = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const Ic = {
  check: <svg viewBox="0 0 24 24" width="16" height="16" {...sv} aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7" /></svg>,
  lock: <svg viewBox="0 0 24 24" width="15" height="15" {...sv} aria-hidden="true"><rect x="5" y="10.5" width="14" height="10" rx="2" /><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" /></svg>,
  heart: <svg viewBox="0 0 24 24" width="16" height="16" {...sv} aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" /></svg>,
  note: <svg viewBox="0 0 24 24" width="18" height="18" {...sv} aria-hidden="true"><path d="M9 18V5l11-2v13" /><circle cx="6.5" cy="18" r="2.5" /><circle cx="17.5" cy="16" r="2.5" /></svg>,
  retry: <svg viewBox="0 0 24 24" width="16" height="16" {...sv} aria-hidden="true"><path d="M20 11a8 8 0 0 0-14.3-4.6L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.6L20 16M20 20v-4h-4" /></svg>,
  reset: <svg viewBox="0 0 24 24" width="16" height="16" {...sv} aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.4-5.7L4 8.5M4 4v4.5h4.5" /></svg>,
  up: <svg viewBox="0 0 24 24" width="18" height="18" {...sv} aria-hidden="true"><path d="M6 15l6-6 6 6" /></svg>,
  down: <svg viewBox="0 0 24 24" width="18" height="18" {...sv} aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>,
  left: <svg viewBox="0 0 24 24" width="22" height="22" {...sv} aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>,
  right: <svg viewBox="0 0 24 24" width="22" height="22" {...sv} aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>,
  close: <svg viewBox="0 0 24 24" width="22" height="22" {...sv} aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>,
  spark: <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="M12 2c.6 5 2 6.6 7 7.4-5 .8-6.4 2.4-7 7.6-.6-5.2-2-6.8-7-7.6 5-.8 6.4-2.4 7-7.4z" /></svg>,
  cake: <svg viewBox="0 0 24 24" width="16" height="16" {...sv} aria-hidden="true"><path d="M4 21h16v-8H4zM4 16c2 1.5 4 1.5 5.3 0 1.4 1.5 4 1.5 5.4 0 1.3 1.5 3.3 1.5 5.3 0M12 13V9M12 6.5c-1-1-1-2 0-3.5 1 1.5 1 2.5 0 3.5z" /></svg>,
};

/* ---------- shared pieces ---------- */
function Pic({ p, className, priority, sizes }: { p: Photo; className?: string; priority?: boolean; sizes?: string }) {
  if (p.rot)
    return (
      <span className={`rot ${className ?? ""}`} style={{ aspectRatio: `${p.h} / ${p.w}` }}>
        <Image src={p.src} alt={p.alt} width={p.w} height={p.h} sizes={sizes} />
      </span>
    );
  return <Image className={className} src={p.src} alt={p.alt} width={p.w} height={p.h} priority={priority} sizes={sizes} />;
}

function Ornament() {
  return <span className="ornament" aria-hidden="true">{Ic.heart}</span>;
}

function Heading({ kicker, children }: { kicker: string; children: ReactNode }) {
  return (
    <header className="ch-head">
      <Ornament />
      <p className="kicker">{kicker}</p>
      <h1>{children}</h1>
    </header>
  );
}

function Footer({ status, hints, onRetry, onReset }: { status: ReactNode; hints: string[]; onRetry: () => void; onReset: () => void }) {
  const [shown, setShown] = useState(0);
  return (
    <div className="footer">
      <p className="status">{status}</p>
      <span className="divider" aria-hidden="true" />
      <button type="button" className="hint" onClick={() => setShown((s) => Math.min(hints.length, s + 1))} aria-live="polite">
        <span className="hint-heart">{Ic.heart}</span>
        <span>
          {shown === 0 ? (
            <><b>Need a hint?</b><em>tap me, koi jaldi nahi</em></>
          ) : (
            <><b>Hint {shown} of {hints.length}:</b><em>{hints[shown - 1]}</em></>
          )}
        </span>
      </button>
      <div className="foot-btns">
        <button type="button" className="ghost" onClick={() => { setShown(0); onRetry(); }}>{Ic.retry} Retry</button>
        <button type="button" className="ghost" onClick={onReset}>{Ic.reset} Reset</button>
      </div>
    </div>
  );
}

function MediaFallback({ what }: { what: string }) {
  return (
    <div className="media-fail" role="alert">
      <p>{what} abhi load nahi ho paaya.</p>
      <a href={ORIGINAL} target="_blank" rel="noreferrer">Original Be-Intehaan page pe dekho</a>
    </div>
  );
}

/* ---------- puzzles ---------- */
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

function EditChapter({ solved, onSolve, onReset }: PuzzleProps) {
  const [day, setDay] = useState(14);
  const [month, setMonth] = useState(1);
  const [msg, setMsg] = useState("dono dials ghumao, phir 'Open' dabao");
  const [replay, setReplay] = useState(false);
  const [failed, setFailed] = useState(false);
  const open = solved && !replay;
  const check = () => {
    if (day === 30 && month === 4) { setMsg("Haan! Wahi din ♡"); setReplay(false); onSolve(); }
    else setMsg("Uff, close… phir se try karo, jaan");
  };
  if (open)
    return (
      <section className="chapter reward">
        <Heading kicker="watch">a little glimpse of <i>you</i></Heading>
        <div className="phone">
          {failed ? <MediaFallback what="Video" /> : (
            <video controls playsInline preload="metadata" src="/media/gir-edit.mp4" onError={() => setFailed(true)}>
              <track kind="captions" />
            </video>
          )}
        </div>
        <button type="button" className="ghost small" onClick={() => setReplay(true)}>{Ic.retry} Puzzle phir se khelo</button>
      </section>
    );
  return (
    <section className="chapter">
      <Heading kicker="chapter one · the edit">woh din jab <i>baat shuru</i> hui</Heading>
      <p className="lede">Hamari pehli baat kis din hui thi? Date set karo, edit khul jaayega.</p>
      <div className="dials">
        <Dial label="Day" value={String(day)} onUp={() => setDay((d) => (d % 31) + 1)} onDown={() => setDay((d) => ((d + 29) % 31) + 1)} />
        <Dial label="Month" value={MONTHS[month]} onUp={() => setMonth((m) => (m + 1) % 12)} onDown={() => setMonth((m) => (m + 11) % 12)} />
      </div>
      <button type="button" className="gold-btn" onClick={check}>Open the edit</button>
      <Footer status={<>{msg}</>} hints={["Garmiyon ka mahina tha…", "Mahina: May. Din: mahine ke aakhri dino mein", "Answer: 30 May"]} onRetry={() => { setDay(14); setMonth(1); setMsg("dono dials ghumao"); }} onReset={onReset} />
    </section>
  );
}

function Dial({ label, value, onUp, onDown }: { label: string; value: string; onUp: () => void; onDown: () => void }) {
  return (
    <div className="dial" role="group" aria-label={label}>
      <button type="button" onClick={onUp} aria-label={`${label} up`}>{Ic.up}</button>
      <output aria-live="polite">{value}</output>
      <span className="dial-label">{label}</span>
      <button type="button" onClick={onDown} aria-label={`${label} down`}>{Ic.down}</button>
    </div>
  );
}

function GalleryChapter({ solved, onSolve, onReset }: PuzzleProps) {
  const base = useMemo(() => MEMORY.flatMap((p, i) => [i, i]), []);
  const [deck, setDeck] = useState(base);
  const [up, setUp] = useState<number[]>([]);
  const [done, setDone] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [replay, setReplay] = useState(false);
  const [box, setBox] = useState<number | null>(null);
  useEffect(() => setDeck(shuffle(base)), [base]);
  const restart = () => { setDeck(shuffle(base)); setUp([]); setDone([]); setMoves(0); };
  const flip = (i: number) => {
    if (up.length === 2 || up.includes(i) || done.includes(deck[i])) return;
    const next = [...up, i];
    setUp(next);
    if (next.length === 2) {
      setMoves((m) => m + 1);
      if (deck[next[0]] === deck[next[1]]) {
        const nd = [...done, deck[i]];
        setDone(nd); setUp([]);
        if (nd.length === MEMORY.length) setTimeout(() => { setReplay(false); onSolve(); }, 700);
      } else setTimeout(() => setUp([]), 950);
    }
  };
  if (solved && !replay)
    return (
      <section className="chapter reward wide">
        <Heading kicker="moments">a gallery of <i>my favorite face</i></Heading>
        <div className="masonry">
          {GALLERY.map((p, i) => (
            <button type="button" key={p.src} className="polaroid g-item" style={{ "--tilt": `${((i * 37) % 7) - 3}deg` } as CSSProperties} onClick={() => setBox(i)} aria-label={`Open photo: ${p.caption}`}>
              <Pic p={p} sizes="(max-width: 700px) 50vw, 25vw" />
              <span className="cap">{p.caption}</span>
            </button>
          ))}
        </div>
        <button type="button" className="ghost small" onClick={() => { restart(); setReplay(true); }}>{Ic.retry} Memory game phir se</button>
        {box !== null && <Lightbox index={box} setIndex={setBox} />}
      </section>
    );
  return (
    <section className="chapter">
      <h1 className="sr-only">Gallery puzzle: match the pairs</h1>
      <div className="memory">
        {deck.map((id, i) => {
          const open = up.includes(i) || done.includes(id);
          return (
            <button type="button" key={i} className={`card ${open ? "open" : ""}`} style={{ "--tilt": `${((i * 53) % 5) - 2}deg` } as CSSProperties} onClick={() => flip(i)} aria-label={open ? MEMORY[id].alt : `Card ${i + 1}, face down`}>
              <span className="card-in">
                <span className="face back"><span className="seal">Omm</span></span>
                <span className="face front"><Pic p={MEMORY[id]} sizes="200px" /><span className="mini-heart">{Ic.heart}</span></span>
              </span>
            </button>
          );
        })}
      </div>
      <Footer status={<>Moves {moves} <span className="dot">·</span> <i>{done.length === MEMORY.length ? "sab mil gaye!" : "no rush, jaan"}</i></>} hints={["same dupatta, same smile", "ek baar mein do cards — jo yaad rahe, wahi jodi", "Har pose do baar hai: rose, peacock feather, chin pe haath…"]} onRetry={restart} onReset={onReset} />
    </section>
  );
}

function Lightbox({ index, setIndex }: { index: number; setIndex: (i: number | null) => void }) {
  const n = GALLERY.length;
  const p = GALLERY[index];
  const startX = useRef<number | null>(null);
  const go = useCallback((d: number) => setIndex((index + d + n) % n), [index, n, setIndex]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); if (e.key === "Escape") setIndex(null); };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [go, setIndex]);
  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer"
      onPointerDown={(e) => (startX.current = e.clientX)}
      onPointerUp={(e) => { if (startX.current !== null && Math.abs(e.clientX - startX.current) > 50) go(e.clientX < startX.current ? 1 : -1); startX.current = null; }}>
      <button type="button" className="lb-close" onClick={() => setIndex(null)} aria-label="Close">{Ic.close}</button>
      <button type="button" className="lb-nav prev" onClick={() => go(-1)} aria-label="Previous photo">{Ic.left}</button>
      <figure className="lb-fig polaroid" key={p.src}>
        <Pic p={p} className="lb-pic" sizes="90vw" />
        <figcaption>{p.caption}<small>{index + 1} / {n}</small></figcaption>
      </figure>
      <button type="button" className="lb-nav next" onClick={() => go(1)} aria-label="Next photo">{Ic.right}</button>
    </div>
  );
}

function Arrange({ target, hints, status, onDone, onReset, letters }: { target: string[]; hints: string[]; status: ReactNode; onDone: () => void; onReset: () => void; letters?: boolean }) {
  const ordered = useMemo(() => target.map((t, i) => ({ t, i })), [target]);
  const [pool, setPool] = useState(ordered);
  const [picked, setPicked] = useState<{ t: string; i: number }[]>([]);
  const [note, setNote] = useState<string | null>(null);
  useEffect(() => { setPool(shuffle(ordered)); setPicked([]); setNote(null); }, [ordered]);
  const retry = () => { setPool(shuffle(ordered)); setPicked([]); setNote(null); };
  const pick = (tile: { t: string; i: number }) => {
    const next = [...picked, tile];
    setPicked(next); setPool((p) => p.filter((x) => x.i !== tile.i));
    if (next.length === target.length) {
      if (next.every((x, k) => x.t === target[k])) { setNote("Perfect ♡"); setTimeout(onDone, 650); }
      else setNote("Almost! Ek word idhar-udhar hai — tap karke wapas rakho");
    }
  };
  const unpick = (tile: { t: string; i: number }) => { setPicked((p) => p.filter((x) => x.i !== tile.i)); setPool((p) => [...p, tile]); setNote(null); };
  return (
    <>
      <div className={`answer ${letters ? "letters" : ""}`} aria-label="Your answer">
        {picked.length === 0 && <span className="placeholder">yahan tap karke banao…</span>}
        {picked.map((x) => <button type="button" key={x.i} className="tile on" onClick={() => unpick(x)}>{x.t}</button>)}
      </div>
      <div className={`pool ${letters ? "letters" : ""}`}>
        {pool.map((x) => <button type="button" key={x.i} className="tile" onClick={() => pick(x)}>{x.t}</button>)}
      </div>
      <Footer status={note ?? status} hints={hints} onRetry={retry} onReset={onReset} />
    </>
  );
}

function MsgsChapter({ solved, onSolve, onReset }: PuzzleProps) {
  const [round, setRound] = useState(0);
  const [replay, setReplay] = useState(false);
  if (solved && !replay)
    return (
      <section className="chapter reward">
        <Heading kicker="for your eyes only">thodi si <i>flirting</i>, bas tumhare liye</Heading>
        <ol className="chat">
          {MESSAGES.map((m, i) => (
            <li key={m} className={i % 3 === 2 ? "bubble alt" : "bubble"} style={{ animationDelay: `${i * 90}ms` }}>{m}<small>— Omm</small></li>
          ))}
        </ol>
        <button type="button" className="ghost small" onClick={() => { setRound(0); setReplay(true); }}>{Ic.retry} Riddles phir se</button>
      </section>
    );
  const f = FLIRTS[round];
  return (
    <section className="chapter">
      <Heading kicker={`flirt riddle ${round + 1} of ${FLIRTS.length}`}>words ko <i>sahi order</i> mein lagao</Heading>
      <p className="lede">{f.hint}</p>
      <Arrange key={round} target={f.words} status={<>Round {round + 1} <span className="dot">·</span> <i>Omm wait kar raha hai</i></>}
        hints={[f.hint, `Shuru hota hai: "${f.words.slice(0, 2).join(" ")}…"`, `Answer: ${f.words.join(" ")}`]}
        onDone={() => { if (round + 1 < FLIRTS.length) setRound(round + 1); else { setReplay(false); onSolve(); } }} onReset={onReset} />
    </section>
  );
}

function LetterChapter({ solved, onSolve, onReset }: PuzzleProps) {
  const [replay, setReplay] = useState(false);
  const [opened, setOpened] = useState(false);
  if (solved && !replay)
    return (
      <section className="chapter reward">
        <Heading kicker="read this slowly">a <i>letter</i>, for you</Heading>
        {!opened ? (
          <button type="button" className="envelope" onClick={() => setOpened(true)} aria-label="Open the letter">
            <span className="env-flap" /><span className="env-seal">{Ic.heart}</span><span className="env-name">Priji</span>
          </button>
        ) : (
          <article className="letter">
            {LETTER.map((l, i) => <p key={i} style={{ animationDelay: `${i * 220}ms` }}>{l}</p>)}
            <p className="sign">— tumhara Omm</p>
          </article>
        )}
        <button type="button" className="ghost small" onClick={() => { setOpened(false); setReplay(true); }}>{Ic.retry} Puzzle phir se</button>
      </section>
    );
  return (
    <section className="chapter">
      <Heading kicker="chapter four · the letter">teen shabd, <i>poori baat</i></Heading>
      <p className="lede">Letters ko jodo — woh teen shabd jo Omm har roz kehna chahta hai.</p>
      <Arrange letters target={["I", "L", "O", "V", "E", "Y", "O", "U"]} status={<>8 letters <span className="dot">·</span> <i>dil se arrange karo</i></>}
        hints={["Teen shabd hain, English mein", "Pehla shabd sirf ek letter: I", "Answer: I LOVE YOU"]} onDone={() => { setReplay(false); onSolve(); }} onReset={onReset} />
    </section>
  );
}

const PADS = ["tumhari smile", "30 May", "chai pe baatein", "Omm ♡ Priji"];
const SEQ = [1, 3, 0, 2, 1];

function VoiceChapter({ solved, onSolve, onReset }: PuzzleProps) {
  const [lit, setLit] = useState<number | null>(null);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [note, setNote] = useState("'Show me' dabao, phir wahi order tap karo");
  const [replay, setReplay] = useState(false);
  const [failed, setFailed] = useState(false);
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const show = () => {
    timers.current.forEach(clearTimeout); timers.current = [];
    setPlaying(true); setStep(0);
    SEQ.forEach((pad, k) => {
      timers.current.push(window.setTimeout(() => setLit(pad), k * 800 + 200));
      timers.current.push(window.setTimeout(() => setLit(null), k * 800 + 750));
    });
    timers.current.push(window.setTimeout(() => { setPlaying(false); setNote("Ab tumhari baari"); }, SEQ.length * 800 + 200));
  };
  const tap = (i: number) => {
    if (playing) return;
    setLit(i); window.setTimeout(() => setLit(null), 250);
    if (SEQ[step] === i) {
      if (step + 1 === SEQ.length) { setNote("Yaad rakha! ♡"); setTimeout(() => { setReplay(false); onSolve(); }, 600); }
      else { setStep(step + 1); setNote(`${step + 1} of ${SEQ.length} sahi`); }
    } else { setStep(0); setNote("Koi baat nahi — phir se shuru karo, 'Show me' kabhi bhi"); }
  };
  if (solved && !replay)
    return (
      <section className="chapter reward">
        <Heading kicker="listen">something in <i>my own voice</i></Heading>
        <p className="lede">a little recording, just for your ears</p>
        <div className="voice-card">
          {failed ? <MediaFallback what="Voice note" /> : <audio controls preload="metadata" src="/media/voice-note.mp3" onError={() => setFailed(true)} />}
        </div>
        <button type="button" className="ghost small" onClick={() => { setStep(0); setReplay(true); }}>{Ic.retry} Puzzle phir se</button>
      </section>
    );
  return (
    <section className="chapter">
      <Heading kicker="chapter five · voice note">yaadon ka <i>order</i> yaad hai?</Heading>
      <p className="lede">Dil jis order mein chamakte hain, wahi order tap karo.</p>
      <div className="pads">
        {PADS.map((p, i) => (
          <button type="button" key={p} className={`pad pad${i} ${lit === i ? "lit" : ""}`} onClick={() => tap(i)} disabled={playing}>
            {Ic.heart}<span>{p}</span>
          </button>
        ))}
      </div>
      <button type="button" className="gold-btn" onClick={show} disabled={playing}>{playing ? "dekho…" : "Show me"}</button>
      <Footer status={note} hints={["'Show me' jitni baar chaho daba sakti ho", `Pehle do: ${PADS[SEQ[0]]}, ${PADS[SEQ[1]]}`, `Poora order: ${SEQ.map((s) => PADS[s]).join(" → ")}`]} onRetry={() => { setStep(0); setNote("phir se, aaram se"); }} onReset={onReset} />
    </section>
  );
}

function Finale({ isBirthday }: { isBirthday: boolean }) {
  const [blown, setBlown] = useState<boolean[]>([false, false, false, false, false]);
  const all = blown.every(Boolean);
  return (
    <section className="chapter reward">
      <Heading kicker="8 November">Happy Birthday, <i>Priji</i></Heading>
      <p className="lede">{all ? "Wish maang li? Ab bas muskurao." : isBirthday ? "Aaj tumhara din hai! Candles pe tap karke wish maango." : "Candles pe tap karo aur ek wish maango ♡"}</p>
      <div className="cake" aria-label="Birthday cake">
        <div className="candles">
          {blown.map((b, i) => (
            <button type="button" key={i} className={`candle ${b ? "out" : ""}`} onClick={() => setBlown((s) => s.map((x, k) => (k === i ? true : x)))} aria-label={b ? "Candle blown out" : `Blow candle ${i + 1}`}>
              <span className="flame" />
            </button>
          ))}
        </div>
        <div className="cake-body"><span>Priji</span></div>
      </div>
      {all && (
        <>
          <Confetti />
          <div className="closing">
            <p>Saare chapters tumne khol diye — par sach toh yeh hai ki meri saari kahaani tumse hi shuru hoti hai.</p>
            <p>Har 8 November, har 30 May, aur beech ke saare din — be-intehaan tumhare naam.</p>
            <p className="sign">— Omm</p>
          </div>
          <button type="button" className="ghost small" onClick={() => setBlown(blown.map(() => false))}>{Ic.retry} Candles phir se jalao</button>
        </>
      )}
    </section>
  );
}

function Confetti() {
  const bits = useMemo(() => Array.from({ length: 70 }, (_, i) => i), []);
  return (
    <div className="confetti" aria-hidden="true">
      {bits.map((i) => (
        <span key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `${(i % 14) * 0.12}s`, background: ["#e7b86a", "#f2b8c6", "#fff3e0", "#c9577a"][i % 4], transform: `rotate(${i * 29}deg)` }} />
      ))}
    </div>
  );
}

type PuzzleProps = { solved: boolean; onSolve: () => void; onReset: () => void };

/* ---------- the screen ---------- */
export function Journey() {
  const [solved, setSolved] = useState<ChapterId[]>([]);
  const [view, setView] = useState<ChapterId | "finale">("edit");
  const [ready, setReady] = useState(false);
  const [bday, setBday] = useState<{ days: number; today: boolean } | null>(null);
  const [music, setMusic] = useState(false);
  const [musicFail, setMusicFail] = useState(false);
  const audio = useRef<HTMLAudioElement>(null);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const s = loadSolved();
    setSolved(s);
    const first = CHAPTERS.find((c) => !s.includes(c.id));
    setView(first ? first.id : "finale");
    setBday(birthdayInfo(new Date()));
    setReady(true);
    const t = setInterval(() => setBday(birthdayInfo(new Date())), 60_000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const move = (e: PointerEvent) => {
      el.style.setProperty("--px", ((e.clientX / innerWidth) * 2 - 1).toFixed(3));
      el.style.setProperty("--py", ((e.clientY / innerHeight) * 2 - 1).toFixed(3));
    };
    addEventListener("pointermove", move);
    return () => removeEventListener("pointermove", move);
  }, []);

  const unlocked = (i: number) => i === 0 || solved.includes(CHAPTERS[i - 1].id);
  const solve = (id: ChapterId) => setSolved((s) => { const n = s.includes(id) ? s : [...s, id]; saveSolved(n); return n; });
  const resetAll = () => { if (!confirm("Saari progress reset karein? Sab puzzles phir se khelne padenge.")) return; saveSolved([]); setSolved([]); setView("edit"); };
  const allDone = CHAPTERS.every((c) => solved.includes(c.id));
  const openCount = CHAPTERS.filter((_, i) => unlocked(i)).length;

  const toggleMusic = async () => {
    const a = audio.current;
    if (!a) return;
    if (music) { a.pause(); setMusic(false); return; }
    try { await a.play(); setMusic(true); setMusicFail(false); } catch { setMusicFail(true); }
  };

  const props = (id: ChapterId): PuzzleProps => ({ solved: solved.includes(id), onSolve: () => solve(id), onReset: resetAll });

  return (
    <div className="desk" ref={root}>
      <div className="velvet" aria-hidden="true" />
      <div className="layer lamp" aria-hidden="true"><Image src={LAMP} alt="" width={420} height={420} priority /></div>
      <div className="layer flowers" aria-hidden="true"><Image src={FLOWERS} alt="" width={300} height={400} /></div>
      <span className="spark s1" aria-hidden="true">{Ic.spark}</span>
      <span className="spark s2" aria-hidden="true">{Ic.spark}</span>
      <span className="spark s3" aria-hidden="true">{Ic.spark}</span>

      <header className="topbar">
        <nav className="tabs" aria-label="Chapters">
          {CHAPTERS.map((c, i) => {
            const ok = unlocked(i);
            const done = solved.includes(c.id);
            return (
              <button type="button" key={c.id} className={`tab ${view === c.id ? "active" : ""} ${done ? "done" : ""}`} disabled={!ok} aria-current={view === c.id ? "page" : undefined} onClick={() => setView(c.id)}>
                {c.label} {done ? Ic.check : !ok ? <span className="lk" aria-label="locked">{Ic.lock}</span> : null}
              </button>
            );
          })}
          {allDone && <button type="button" className={`tab ${view === "finale" ? "active" : ""}`} onClick={() => setView("finale")}>Finale {Ic.cake}</button>}
          <span className="count" aria-live="polite">{allDone ? "5 of 5 ♡" : `${openCount} of 5 open`}</span>
        </nav>
        <div className="dates">
          <p>{bday ? (bday.today ? <b>Happy Birthday, Priji! Aaj 8 November hai</b> : <>Priji's birthday in <b>{bday.days}</b> {bday.days === 1 ? "day" : "days"} <span className="dot">·</span> 8 November</>) : <>Priji's birthday <span className="dot">·</span> 8 November</>}</p>
          <p>30 May <span className="dot">·</span> <i>where it all began</i></p>
        </div>
        <div className="music">
          <span className="brand"><Image src={LOGO} alt="Be-Intehaan" width={64} height={64} /></span>
          {Ic.note}
          <button type="button" role="switch" aria-checked={music} aria-label="Background music" className={`switch ${music ? "on" : ""}`} onClick={toggleMusic}><span /></button>
          <audio ref={audio} src="/media/be-intehaan.mp3" loop preload="none" onError={() => { if (music) { setMusic(false); setMusicFail(true); } }} />
        </div>
      </header>
      {musicFail && <p className="music-fail" role="alert">Music abhi nahi chal paaya. <a href={ORIGINAL} target="_blank" rel="noreferrer">Original page</a></p>}
      {bday?.today && <Confetti />}

      <div className="stage">
        <aside className="side layer" aria-label="Photo keepsakes">
          <figure className="polaroid hero-pol">
            <span className="tape" aria-hidden="true" />
            <Pic p={P.rooftop} sizes="240px" />
            <figcaption>That smile… {Ic.heart}</figcaption>
          </figure>
          <div className="strip polaroid">
            <span className="tape" aria-hidden="true" />
            <Pic p={P.pinkMirror} sizes="140px" />
            <Pic p={P.ovalMirror} sizes="140px" />
            <span className="mini-heart">{Ic.heart}</span>
          </div>
        </aside>
        <main className={`main ${ready ? "ready" : ""}`} key={view}>
          {view === "edit" && <EditChapter {...props("edit")} />}
          {view === "gallery" && <GalleryChapter {...props("gallery")} />}
          {view === "msgs" && <MsgsChapter {...props("msgs")} />}
          {view === "letter" && <LetterChapter {...props("letter")} />}
          {view === "voice" && <VoiceChapter {...props("voice")} />}
          {view === "finale" && <Finale isBirthday={!!bday?.today} />}
          {view !== "finale" && solved.includes(view) && (
            <NextLink view={view} allDone={allDone} go={setView} />
          )}
        </main>
      </div>
      <footer className="made">made with 'prem' of Omm</footer>
    </div>
  );
}

function NextLink({ view, allDone, go }: { view: ChapterId; allDone: boolean; go: (v: ChapterId | "finale") => void }) {
  const i = CHAPTERS.findIndex((c) => c.id === view);
  const next = CHAPTERS[i + 1];
  if (next) return <button type="button" className="gold-btn next" onClick={() => go(next.id)}>Agla chapter: {next.label} →</button>;
  if (allDone) return <button type="button" className="gold-btn next" onClick={() => go("finale")}>Birthday finale →</button>;
  return null;
}
