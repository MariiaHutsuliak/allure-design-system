import React from 'react';
import { CheckIcon, DollarIcon, HelpIcon, MinusIcon, PlusIcon, TrophyIcon, QuestionBadgeIcon } from './icons';

export type CpwStatus = 'default' | 'alert' | 'unique' | 'loading';

export interface CpwCalculatorCardProps {
  // 1. Data Props
  /** Ціна речі. null = невідома */
  itemPrice: number | null;
  /** Нові образи з цією річчю, ціле >= 0 */
  newOutfitsCount: number;
  /** ISO 4217. @default 'USD' */
  currency?: string;
  /** @default 10 */
  priceStep?: number;
  /** @default 1 */
  minPrice?: number;
  /** @default 99999 */
  maxPrice?: number;

  // 2. State & Variant Props
  /** Вердикт, рахує батьківський компонент */
  status: CpwStatus;
  /** Вимикає степпер, «?» активні. @default false */
  isDisabled?: boolean;
  /** false, якщо вердикт уже є в шапці. @default true */
  showVerdict?: boolean;
  /** Висота блоків: md 64–68px, sm 52px. @default 'md' */
  size?: 'md' | 'sm';

  // 3. Event Callbacks
  /** Нова ціна, вже в межах min…max */
  onPriceChange: (nextPrice: number) => void;
  onPriceHelpClick?: () => void;
  onCpwHelpClick?: () => void;
  /** id відкритої застосунком підказки ціни. Немає = нічого не відкрито */
  priceHelpPopupId?: string;
  /** id відкритої підказки cost per wear */
  cpwHelpPopupId?: string;

  // HTML
  id?: string;
  className?: string;
}

const VERDICT = {
  default: { label: 'Likely\na good fit', spoken: 'likely a good fit', Icon: CheckIcon },
  alert: { label: 'Consider\ncarefully', spoken: 'consider carefully', Icon: QuestionBadgeIcon },
  unique: { label: 'New for you', spoken: 'new for you', Icon: TrophyIcon },
} as const;

export function formatMoney(value: number, currency = 'USD'): string {
  const digits = Number.isInteger(value) ? 0 : 2;
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value);
}

export function CpwCalculatorCard({
  itemPrice,
  newOutfitsCount,
  currency = 'USD',
  priceStep = 10,
  minPrice = 1,
  maxPrice = 99999,
  status,
  isDisabled = false,
  showVerdict = true,
  size = 'md',
  onPriceChange,
  onPriceHelpClick,
  onCpwHelpClick,
  priceHelpPopupId,
  cpwHelpPopupId,
  id,
  className,
}: CpwCalculatorCardProps) {
  const isLoading = status === 'loading';
  const price = itemPrice !== null && itemPrice >= minPrice ? itemPrice : null;
  // Похідне значення, не проп
  const cpwValue = price !== null && newOutfitsCount > 0 ? price / newOutfitsCount : null;

  const canDecrease = !isDisabled && !isLoading && price !== null && price - priceStep >= minPrice;
  const canIncrease = !isDisabled && !isLoading && (price ?? 0) + priceStep <= maxPrice;

  const priceText = price === null ? 'Price: not set' : `Price: ~${formatMoney(price, currency)} (est.)`;
  const cpwText = cpwValue === null ? '—' : formatMoney(cpwValue, currency);
  const verdict = status === 'loading' ? null : VERDICT[status];
  // Без ціни немає й оцінки покупки
  const hasVerdict = showVerdict && (isLoading || price !== null);
  const announcement =
    verdict === null
      ? 'Recalculating'
      : price === null
        ? 'Price not set'
        : [
            `Price ${formatMoney(price, currency)}`,
            status === 'unique' || cpwValue === null ? 'cost per wear calculated after first wear' : `${cpwText} per wear`,
            verdict.spoken,
          ].join(', ');

  const help = (kind: 'price' | 'cpw', label: string, popupId?: string, onClick?: () => void) => (
    <button
      type="button"
      className={`cpw__help cpw__help--${kind}`}
      aria-label={label}
      // ARIA лише тоді, коли підказка справді відкрита
      aria-expanded={popupId ? true : undefined}
      aria-controls={popupId}
      onClick={onClick}
    >
      <HelpIcon />
    </button>
  );

  const cls = ['cpw', `cpw--${status}`, size === 'sm' && 'cpw--sm', isDisabled && 'cpw--disabled', className].filter(Boolean).join(' ');

  return (
    <section id={id} className={cls} aria-label="Cost per wear calculator" aria-busy={isLoading}>
      <div className="cpw__body">
        {hasVerdict && (
          <div className="cpw__verdict">
            {verdict === null ? (
              <>
                <span className="cpw__skeleton cpw__skeleton--icon" />
                <span className="cpw__skeleton cpw__skeleton--verdict" />
              </>
            ) : (
              <>
                <span className="cpw__verdict-icon">
                  <verdict.Icon />
                </span>
                <span className="cpw__verdict-label">{verdict.label}</span>
              </>
            )}
          </div>
        )}

        <div className="cpw__price-row">
          <div className="cpw__price-header">
            <span className="cpw__icon-badge">
              <DollarIcon />
            </span>
            <div className="cpw__price-group">
              {isLoading ? (
                <span className="cpw__skeleton cpw__skeleton--price" />
              ) : (
                <>
                  <span className="cpw__price-label cpw__text">{priceText}</span>
                  {help('price', 'How is the price estimated?', priceHelpPopupId, onPriceHelpClick)}
                </>
              )}
            </div>
          </div>
          <div className="cpw__stepper" role="group" aria-label="Item price">
            <button
              type="button"
              className="cpw__step"
              aria-label={`Decrease price by ${formatMoney(priceStep, currency)}`}
              disabled={!canDecrease}
              onClick={() => price !== null && onPriceChange(price - priceStep)}
            >
              <MinusIcon />
            </button>
            <button
              type="button"
              className="cpw__step"
              aria-label={`Increase price by ${formatMoney(priceStep, currency)}`}
              disabled={!canIncrease}
              onClick={() => onPriceChange(price === null ? priceStep : price + priceStep)}
            >
              <PlusIcon />
            </button>
          </div>
        </div>

        <div className="cpw__metrics">
          <div className="cpw__tile">
            {isLoading ? (
              <span className="cpw__skeleton cpw__skeleton--value" />
            ) : (
              <>
                <span className="cpw__value cpw__value--outfits cpw__text">+{newOutfitsCount}</span>
                <span className="cpw__caption">{status === 'unique' ? 'now, but potential' : 'new outfits'}</span>
              </>
            )}
          </div>
          <div className="cpw__tile cpw__tile--cpw">
            {isLoading ? (
              <span className="cpw__skeleton cpw__skeleton--value" />
            ) : (
              <>
                {status === 'unique' ? (
                  <span className="cpw__caption cpw__caption--unique">{'Calculated after\nfirst wear'}</span>
                ) : (
                  <>
                    <span className="cpw__value cpw__text">{cpwText}</span>
                    <span className="cpw__caption">est. per wear</span>
                  </>
                )}
                {help('cpw', 'How is cost per wear calculated?', cpwHelpPopupId, onCpwHelpClick)}
              </>
            )}
          </div>
        </div>
      </div>
      <p className="cpw__sr" aria-live="polite" aria-atomic="true">
        {announcement}
      </p>
    </section>
  );
}
