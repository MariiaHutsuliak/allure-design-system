import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { CpwStatus } from '../components/CpwCalculatorCard/CpwCalculatorCard';
import { CpwWithHelp } from '../components/CpwCalculatorCard/CpwWithHelp';

declare const __SOURCES__: Record<string, string>;

const STAND = [
  { w: 1200, label: 'Desktop (1200px)', vp: 1440 },
  { w: 960, label: 'Tablet L (960px)', vp: 1024 },
  { w: 720, label: 'Tablet P (720px)', vp: 768 },
  { w: 448, label: 'Mobile L (448px)', vp: 480 },
  { w: 358, label: 'Mobile (358px)', vp: 390 },
  { w: 288, label: 'Mobile P Stress (288px)', vp: 320 },
];
const TOKENS = ['--color-feedback-success', '--color-feedback-warning', '--color-feedback-info', '--color-surface-control', '--color-text-main'];
const START = { itemPrice: '56', newOutfitsCount: '8', priceStep: '10', minPrice: '1', maxPrice: '99999', currency: 'USD' };

type Mode = 'auto' | CpwStatus;
const int = (s: string, fallback: number, min = 0) => {
  const n = Math.floor(Number(s));
  return s !== '' && Number.isFinite(n) && n >= min ? n : fallback;
};

export function Playground() {
  const [f, setF] = useState(START);
  const [mode, setMode] = useState<Mode>('auto');
  const [isDisabled, setDisabled] = useState(false);
  const [showVerdict, setShowVerdict] = useState(true);
  const [size, setSize] = useState<'md' | 'sm'>('md');
  const [width, setWidth] = useState(358);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [tokens, setTokens] = useState<Record<string, string>>({});
  const [log, setLog] = useState<string[]>([]);
  const save = useRef<number>();
  const area = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState({ scale: 1, height: 260 });

  const itemPrice = f.itemPrice === '' ? null : Math.max(0, Number(f.itemPrice) || 0);
  const newOutfitsCount = int(f.newOutfitsCount, 0);
  const priceStep = int(f.priceStep, 10, 1);
  const minPrice = int(f.minPrice, 1, 1);
  const maxPrice = int(f.maxPrice, 99999, 1);
  const auto: CpwStatus =
    newOutfitsCount === 0 ? 'unique' : itemPrice !== null && itemPrice / newOutfitsCount > 20 ? 'alert' : 'default';
  const status = mode === 'auto' ? auto : mode;

  const add = (line: string) =>
    setLog((l) => [`${new Date().toLocaleTimeString('uk-UA')}  ${line}`, ...l].slice(0, 50));

  const onPriceChange = (next: number) => {
    setF((s) => ({ ...s, itemPrice: String(next) }));
    add(`onPriceChange(${next})`);
    window.clearTimeout(save.current);
    save.current = window.setTimeout(() => add(`[debounce 300ms] saveToServer(${next})`), 300);
  };

  useLayoutEffect(() => {
    const measure = () => {
      if (!area.current || !stage.current) return;
      const scale = Math.min(1, (area.current.clientWidth - 24) / (width + 32));
      const height = stage.current.offsetHeight;
      setFit((p) => (p.scale === scale && p.height === height ? p : { scale, height }));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (area.current) ro.observe(area.current);
    if (stage.current) ro.observe(stage.current);
    return () => ro.disconnect();
  }, [width]);

  useEffect(() => () => window.clearTimeout(save.current), []);

  const field = (key: keyof typeof START, hint: string) => (
    <label>
      <code>{key}</code>
      <input
        type={key === 'currency' ? 'text' : 'number'}
        value={f[key]}
        placeholder={hint}
        onChange={(e) => setF({ ...f, [key]: e.target.value })}
      />
    </label>
  );

  const currency = /^[A-Za-z]{3}$/.test(f.currency) ? f.currency.toUpperCase() : 'USD';
  const reset = () => {
    setF(START); setMode('auto'); setDisabled(false); setShowVerdict(true); setSize('md'); setTokens({}); setTheme('light'); setLog([]);
  };

  return (
    <div className="sb">
      <header>
        <h1>CpwCalculatorCard</h1>
        <p>Allure · Gap Detector · Storybook Playground (ЛР №21)</p>
      </header>

      <nav aria-label="Ширина контейнера">
        {STAND.map((s) => (
          <button key={s.w} aria-pressed={width === s.w} onClick={() => setWidth(s.w)}>
            {s.label}
          </button>
        ))}
      </nav>

      <main>
        <div className="left">
          <div className="canvas" ref={area}>
            <div className="meta">
              Viewport {STAND.find((s) => s.w === width)!.vp} → контейнер {width}px · status: {status}
              {fit.scale < 1 && ` · показано ${Math.round(fit.scale * 100)}%`}
            </div>
            <div style={{ height: fit.height * fit.scale, width: (width + 32) * fit.scale, margin: '0 auto' }}>
              <div
                ref={stage}
                className="stage"
                data-theme={theme}
                style={{ width: width + 32, transform: `scale(${fit.scale})`, ...(tokens as React.CSSProperties) }}
              >
                <div data-testid="container" style={{ width }}>
                  <CpwWithHelp
                    itemPrice={itemPrice}
                    newOutfitsCount={newOutfitsCount}
                    currency={currency}
                    priceStep={priceStep}
                    minPrice={minPrice}
                    maxPrice={maxPrice}
                    status={status}
                    isDisabled={isDisabled}
                    showVerdict={showVerdict}
                    size={size}
                    onPriceChange={onPriceChange}
                    onPriceHelpClick={() => add('onPriceHelpClick()')}
                    onCpwHelpClick={() => add('onCpwHelpClick()')}
                  />
                </div>
              </div>
            </div>
          </div>

          <section className="panel">
            <div className="row">
              <h2>Actions Log</h2>
              <button onClick={() => setLog([])}>Очистити</button>
            </div>
            <ol className="log" aria-label="Журнал подій">
              {log.length === 0 ? <li className="empty">Натисніть «−», «+» або «?» на компоненті.</li> : log.map((l, i) => <li key={log.length - i}>{l}</li>)}
            </ol>
          </section>
        </div>

        <aside className="panel">
          <div className="row">
            <h2>Controls</h2>
            <button onClick={reset}>Скинути</button>
          </div>
          <label>
            <code>status</code>
            <select value={mode} onChange={(e) => setMode(e.target.value as Mode)}>
              <option value="auto">auto</option>
              <option value="default">default</option>
              <option value="alert">alert</option>
              <option value="unique">unique</option>
              <option value="loading">loading</option>
            </select>
          </label>
          <label>
            <code>size</code>
            <select aria-label="size" value={size} onChange={(e) => setSize(e.target.value as 'md' | 'sm')}>
              <option value="md">md</option>
              <option value="sm">sm</option>
            </select>
          </label>
          {field('itemPrice', 'null')}
          {field('newOutfitsCount', '0')}
          {field('priceStep', '10')}
          {field('minPrice', '1')}
          {field('maxPrice', '99999')}
          {field('currency', 'USD')}
          <label className="check">
            <input type="checkbox" checked={isDisabled} onChange={(e) => setDisabled(e.target.checked)} />
            <code>isDisabled</code>
          </label>
          <label className="check">
            <input type="checkbox" checked={showVerdict} onChange={(e) => setShowVerdict(e.target.checked)} />
            <code>showVerdict</code>
          </label>
          <div className="buttons">
            {([['Екран 04', '56', '8'], ['Екран 06', '128', '3'], ['Екран 07', '58', '0']] as const).map(([label, price, count]) => (
              <button key={label} onClick={() => { setF({ ...f, itemPrice: price, newOutfitsCount: count }); setMode('auto'); }}>
                {label}
              </button>
            ))}
          </div>
          <div className="buttons">
            <button onClick={() => setF({ ...f, itemPrice: '12999', newOutfitsCount: '128' })}>Довгі значення</button>
            <button onClick={() => setF({ ...f, itemPrice: '' })}>Ціна невідома</button>
          </div>

          <h2>Тема й токени</h2>
          <div className="buttons">
            {(['light', 'dark'] as const).map((t) => (
              <button key={t} aria-pressed={theme === t} onClick={() => setTheme(t)}>
                {t === 'light' ? 'Light' : 'Dark'}
              </button>
            ))}
          </div>
          {TOKENS.map((name) => (
            <label key={name} className="token">
              <code>{name}</code>
              <input
                type="color"
                value={tokens[name] ?? (name === '--color-surface-control' ? '#ffffff' : name === '--color-text-main' ? '#000000' : name.endsWith('success') ? '#b3f2bd' : name.endsWith('warning') ? '#f5e79d' : '#bfe2ff')}
                onChange={(e) => setTokens({ ...tokens, [name]: e.target.value })}
              />
            </label>
          ))}
          <button onClick={() => setTokens({})}>Повернути токени</button>
        </aside>
      </main>

      <section className="panel sources">
        <h2>Код</h2>
        {Object.entries(__SOURCES__).map(([name, text]) => (
          <details key={name}>
            <summary>{name}</summary>
            <pre>{text}</pre>
          </details>
        ))}
      </section>
    </div>
  );
}

