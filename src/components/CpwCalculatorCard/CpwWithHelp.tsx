// Роль застосунку з контракту: відкриває підказку, передає її id у компонент, закриває за Esc.
import React, { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { CpwCalculatorCard } from './CpwCalculatorCard';

type Kind = 'price' | 'cpw';
type Pos = { left: number; top: number; arrow: number; above: boolean };

const TEXT: Record<Kind, string> = {
  price: 'Match the tag price to get your true cost per wear.',
  cpw: 'Lower is better: what each wear of this piece costs you.',
};
const WIDTH = 240;
const GAP = 2; // від іконки «?» до вістря стрілки
const EDGE = 32; // біля лівого краю центр стрілки не ближче 32px
const NARROW = 357; // той самий поріг, що в @container

export function CpwWithHelp(props: React.ComponentProps<typeof CpwCalculatorCard>) {
  const [open, setOpen] = useState<Kind | null>(null);
  const [pos, setPos] = useState<Pos | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const bubble = useRef<HTMLDivElement>(null);
  const id = useId();
  const loading = props.status === 'loading';
  const shown = loading ? null : open;

  useEffect(() => { if (loading) setOpen(null); }, [loading]);

  useLayoutEffect(() => {
    const wrap = root.current;
    const icon = shown && wrap?.querySelector(`.cpw__help--${shown} svg`);
    if (!wrap || !icon || !bubble.current) { if (pos) setPos(null); return; }
    const w = wrap.getBoundingClientRect();
    const i = icon.getBoundingClientRect();
    const k = w.width / wrap.offsetWidth || 1; // playground масштабує стенд
    const cx = (i.left - w.left + i.width / 2) / k;
    const above = shown === 'cpw' || wrap.offsetWidth <= NARROW;
    // спершу тримаємо бульбашку в межах картки, потім стрілку на прямій ділянці (виступ за картку до 8px)
    const inside = Math.min(Math.max(cx - WIDTH / 2, 0), wrap.offsetWidth - WIDTH);
    // «?» біля правого краю: бульбашка врівень із карткою, стрілка лишається над іконкою
    const left = Math.round(Math.min(inside, cx - EDGE));
    const top = Math.round(above
      ? (i.top - w.top) / k - GAP - bubble.current.offsetHeight
      : (i.bottom - w.top) / k + GAP);
    const next = { left, top, arrow: Math.round(cx - left), above };
    if (JSON.stringify(next) !== JSON.stringify(pos)) setPos(next);
  });

  useEffect(() => {
    if (!shown) return;
    const onDown = (e: PointerEvent) => {
      const t = e.target as Element;
      if (bubble.current?.contains(t)) return;
      if (root.current?.contains(t) && t.closest('.cpw__help')) return; // перемикає onClick
      setOpen(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      root.current?.querySelector<HTMLElement>(`.cpw__help--${shown}`)?.focus();
      setOpen(null);
    };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('pointerdown', onDown); document.removeEventListener('keydown', onKey); };
  }, [shown]);

  const toggle = (kind: Kind) => setOpen((o) => (o === kind ? null : kind));

  return (
    <div className="cpw-help" ref={root}>
      <CpwCalculatorCard
        {...props}
        priceHelpPopupId={shown === 'price' ? id : undefined}
        cpwHelpPopupId={shown === 'cpw' ? id : undefined}
        onPriceHelpClick={() => { toggle('price'); props.onPriceHelpClick?.(); }}
        onCpwHelpClick={() => { toggle('cpw'); props.onCpwHelpClick?.(); }}
      />
      {shown && (
        <div
          ref={bubble}
          id={id}
          role="tooltip"
          className={`cpw-tooltip ${pos?.above ? 'cpw-tooltip--above' : 'cpw-tooltip--below'}`}
          style={pos ? ({ left: pos.left, top: pos.top, '--arrow-x': `${pos.arrow}px` } as React.CSSProperties) : { visibility: 'hidden' }}
        >
          {TEXT[shown]}
        </div>
      )}
    </div>
  );
}
