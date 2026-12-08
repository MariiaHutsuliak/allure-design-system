# Component Release Note v1.0: CpwCalculatorCard (CHANGELOG.md)

## [1.1.0] - 2026-12-03
### Added
- **Props API:** `size?: 'md' | 'sm'`, за замовчуванням `md`.
- **Design Tokens:** `--cpw-compact-block-height` (52px), `--cpw-compact-media-size` (44px), `--cpw-compact-padding` (4px), `--cpw-compact-tile-padding-top` (2px), `--cpw-compact-tile-padding-bottom` (6px), `--cpw-compact-stack-radius` (28px).
- **Підказки «?»:** `CpwWithHelp` (вікно TooltipBubble з ЛР16), токени `--cpw-tooltip-bg`, `-text`, `-width`, `-radius`. Контракт `CpwCalculatorCard` не змінений.
- **Токени:** +5 primitive, +8 semantic; усі `compact` і `tooltip` токени йдуть через semantic-рівень.
- **Figma:** властивість `size` у компонент-сеті; 5 варіантів `sm`.
- **Playground:** перемикач `size`.

### Changed
- Сирі значення CSS винесені в токени `--cpw-*`: +37 primitive, +52 semantic, +52 component. Темне скло тепер задають семантичні токени, а не окреме CSS-правило. Вигляд не змінився.
- `--radius-m` у CSS замінено на `--cpw-radius-soft`.

### Compatibility
- Breaking changes немає: наявні виклики рендеряться як `md`.

## [1.0.0] - baseline
### Features
- **Design Tokens:** primitive, semantic і component рівні; світла та темна теми.
- **Props API:** типізовані стани default, alert, unique, loading, disabled; події ціни та підказок.
- **Accessibility:** зони натискання від 44px, видимий focus, `aria-label`, `aria-busy`, `aria-live`.
- **Responsive:** container queries від 1200 до 288px.

### Fixed
- **AL-BUG-01** (Critical): без ціни більше не показується й не озвучується вердикт.
- **AL-BUG-02** (Major): прибрано `aria-expanded="true"` без відкритої підказки.
- **AL-BUG-03** (Minor): бейдж вердикту по центру рядка на широкому макеті.

## Production readiness
**Готовий із застереженнями.** Автоматичні перевірки пройдені. Перед релізом: перевірка скрінрідером, тексту 200%, реальних iOS/Android пристроїв; перенесення `CpwWithHelp` у застосунок.
