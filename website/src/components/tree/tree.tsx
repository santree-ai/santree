import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "~/lib/motion";
import { type Tree as Grown, growTree, rand, TOP, type V3 } from "./grow";

/** The backdrop: santree's tree turning slowly, its lights breathing. Plain
 * canvas lines, drawn only while on screen; decoration, so hidden from readers
 * and simply absent without a script. */

const TURN = (Math.PI * 2) / 150;
const START = -0.35;
const DIST = 13;
const TILT = 0.12;
const FRAME_MS = 1000 / 30;

let grown: Grown | null = null;

export function Tree({ className }: { className?: string }) {
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    grown ??= growTree(18);
    const tree = grown;
    let w = 0;
    let h = 0;
    let raf = 0;
    let last = 0;

    const glow = document.createElement("canvas");
    glow.width = glow.height = 64;
    const g = glow.getContext("2d");
    if (g) {
      const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
      grad.addColorStop(0, "rgba(255, 236, 200, 1)");
      grad.addColorStop(0.09, "rgba(250, 214, 150, 0.85)");
      grad.addColorStop(0.24, "rgba(236, 178, 96, 0.22)");
      grad.addColorStop(1, "rgba(236, 178, 96, 0)");
      g.fillStyle = grad;
      g.fillRect(0, 0, 64, 64);
    }

    function draw(t: number) {
      if (!ctx) return;
      const a = START + TURN * t;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const ce = Math.cos(TILT);
      const se = Math.sin(TILT);
      const scale = (h / (TOP + 0.75)) * DIST;
      const mid = TOP / 2;
      /** x, y on the canvas and the depth, nearer is larger. */
      const put = (x: number, y: number, z: number, out: number[]) => {
        const wind = 0.012 * Math.hypot(x, z) * Math.sin(0.5 * t + 0.9 * y);
        const rx = x * ca + z * sa + wind;
        const rz = z * ca - x * sa;
        const yy = y - mid;
        const d = scale / (DIST - rz);
        out[0] = w / 2 + rx * d;
        out[1] = h / 2 - (yy * ce - rz * se) * d;
        out[2] = rz;
      };
      const p = [0, 0, 0];
      const q = [0, 0, 0];
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.lineCap = "round";
      const unit = h / 900;

      const lines = (xyz: Float32Array, rgb: string, alpha: number, width: number) => {
        // Three passes by depth, so the near side reads in front of the far one.
        const bins = [new Path2D(), new Path2D(), new Path2D()];
        for (let i = 0; i < xyz.length; i += 6) {
          put(xyz[i] as number, xyz[i + 1] as number, xyz[i + 2] as number, p);
          put(xyz[i + 3] as number, xyz[i + 4] as number, xyz[i + 5] as number, q);
          const z = p[2] as number;
          const bin = bins[z < -0.45 ? 0 : z < 0.45 ? 1 : 2] as Path2D;
          bin.moveTo(p[0] as number, p[1] as number);
          bin.lineTo(q[0] as number, q[1] as number);
        }
        bins.forEach((bin, i) => {
          ctx.strokeStyle = `rgba(${rgb}, ${alpha * (0.42 + 0.29 * i)})`;
          ctx.lineWidth = width * unit;
          ctx.stroke(bin);
        });
      };
      lines(tree.twigs, "118, 172, 152", 0.62, 0.95);
      lines(tree.wood, "150, 194, 177", 0.55, 1.1);

      ctx.globalCompositeOperation = "lighter";
      tree.lights.forEach((l: V3, i) => {
        put(l[0], l[1], l[2], p);
        const breath = 0.72 + 0.28 * Math.sin((Math.PI * 2 * t) / (7 + 7 * rand(i, 23)) + i * 2.4);
        const near = 0.55 + 0.45 * Math.min(1, Math.max(0, ((p[2] as number) + 1.6) / 3.2));
        const r = (24 + 14 * rand(i, 25)) * unit;
        ctx.globalAlpha = breath * near;
        ctx.drawImage(glow, (p[0] as number) - r, (p[1] as number) - r, r * 2, r * 2);
      });
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
    }

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (now - last < FRAME_MS) return;
      last = now;
      draw(now / 1000);
    };
    const size = new ResizeObserver(() => {
      const dpr = Math.min(2, devicePixelRatio);
      w = canvas.width = Math.round(canvas.clientWidth * dpr);
      h = canvas.height = Math.round(canvas.clientHeight * dpr);
      draw(reduced ? 0 : performance.now() / 1000);
      canvas.parentElement?.setAttribute("data-ready", "true");
    });
    size.observe(canvas);
    const seen = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e?.isIntersecting && !reduced) raf = requestAnimationFrame(tick);
    });
    seen.observe(canvas);
    return () => {
      cancelAnimationFrame(raf);
      size.disconnect();
      seen.disconnect();
    };
  }, [reduced]);

  return (
    <div className={`tree ${className ?? ""}`} aria-hidden="true">
      <canvas ref={ref} />
    </div>
  );
}
