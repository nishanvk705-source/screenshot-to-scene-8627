import { useCallback, useEffect, useRef, useState } from "react";
import { Eye, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ScratchCard({ weekday, day, month, year }: { weekday: string; day: string; month: string; year: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const activeRef = useRef(false);
  const lastRef = useRef<{ x: number; y: number } | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [celebrating, setCelebrating] = useState(false);

  const reveal = useCallback(() => {
    setRevealed(true);
    setCelebrating(true);
  }, []);

  useEffect(() => {
    if (!celebrating) return;
    const id = window.setTimeout(() => setCelebrating(false), 1500);
    return () => window.clearTimeout(id);
  }, [celebrating]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const draw = () => {
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) return;
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.round(rect.width);
      canvas.height = Math.round(rect.height);
      const styles = getComputedStyle(document.documentElement);
      const gold = styles.getPropertyValue("--gold").trim();
      const dark = styles.getPropertyValue("--gold-dark").trim();
      const ivory = styles.getPropertyValue("--ivory").trim();
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      gradient.addColorStop(0, gold);
      gradient.addColorStop(.5, ivory);
      gradient.addColorStop(1, gold);
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.strokeStyle = dark;
      ctx.lineWidth = .5;
      for (let x = -canvas.height; x < canvas.width; x += 22) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + canvas.height, canvas.height); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(x, canvas.height); ctx.lineTo(x + canvas.height, 0); ctx.stroke();
      }
      ctx.fillStyle = gold;
      ctx.fillRect(canvas.width / 2 - 110, canvas.height / 2 - 42, 220, 84);
      ctx.fillStyle = dark;
      ctx.textAlign = "center";
      ctx.font = 'italic 31px "Cormorant Garamond", Georgia, serif';
      ctx.fillText("A date with destiny", canvas.width / 2, canvas.height / 2 - 2);
      ctx.font = '9px "Inter", sans-serif';
      ctx.fillText("SCRATCH TO REVEAL", canvas.width / 2, canvas.height / 2 + 25);
    };
    draw();
    const observer = new ResizeObserver(draw);
    observer.observe(canvas);
    return () => observer.disconnect();
  }, [revealed]);

  function scratch(event: React.PointerEvent<HTMLCanvasElement>) {
    if (!activeRef.current || revealed) return;
    const canvas = event.currentTarget;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const point = { x: (event.clientX - rect.left) * canvas.width / rect.width, y: (event.clientY - rect.top) * canvas.height / rect.height };
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineWidth = 42;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(lastRef.current?.x ?? point.x, lastRef.current?.y ?? point.y);
    ctx.lineTo(point.x, point.y);
    ctx.stroke();
    lastRef.current = point;
  }

  function finish() {
    activeRef.current = false;
    lastRef.current = null;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d", { willReadFrequently: true });
    if (!canvas || !ctx || revealed) return;
    const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let cleared = 0;
    let sampled = 0;
    for (let i = 3; i < pixels.length; i += 64) {
      sampled++;
      if ((pixels[i] ?? 255) < 100) cleared++;
    }
    if (sampled > 0 && cleared / sampled > .35) reveal();
  }

  return <>
    <div className={`scratch-card ${revealed ? "revealed" : ""}`}>
      <div className="scratch-content" aria-hidden={!revealed}>
        <span className="eyebrow">{weekday}</span>
        <span className="scratch-number">{day}</span>
        <span className="eyebrow">{month} · {year}</span>
      </div>
      <canvas ref={canvasRef} aria-label="Scratch to reveal our wedding date" onPointerDown={event => { activeRef.current = true; event.currentTarget.setPointerCapture(event.pointerId); scratch(event); }} onPointerMove={scratch} onPointerUp={finish} onPointerCancel={finish} />
      {celebrating && <div className="sparkles" aria-hidden="true"><Sparkles size={100} /></div>}
    </div>
    <div className="h-9" aria-live="polite">
      {revealed ? <p className="text-gold-dark text-xs">Our forever begins on {day} {month} {year}.</p> : <Button variant="ghost" size="sm" onClick={reveal}><Eye /> Reveal our date</Button>}
    </div>
  </>;
}