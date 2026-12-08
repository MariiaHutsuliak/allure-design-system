# Allure · CpwCalculatorCard — Design-to-Code

Компонент картки «Cost per wear» застосунку **Allure** (сценарій Gap Detector) і конвеєр Design-to-Code: Figma Variables → W3C `tokens.json` → Style Dictionary → CSS-змінні → React-компонент → Storybook-style Playground → Design QA.

ЛР 21 «Design-to-Code та Design Engineering» · курс «UX-проєктування та основи продуктового дизайну».

- **Playground:** https://claude.ai/artifact/D6q8T7UoQaJitgtbjv7gP2
- **Pull Request (v1.1, `size="sm"`):** https://github.com/MariiaHutsuliak/allure-design-system/pull/2

## Запуск

```bash
npm install
npm run dev        # спершу збирає токени (npm run tokens), потім Vite
```

## Структура

| Шлях | Що це |
|---|---|
| `tokens/tokens.json` | Токени у форматі W3C DTCG (`$type`, `$value`, посилання `{…}`): primitive → semantic → component |
| `tokens/tokens.dark.json` | Dark-перевизначення (лише семантичний рівень, 10 токенів) |
| `scripts/build-tokens.mjs` | Style Dictionary: `tokens/*.json` → `src/styles/tokens.css` |
| `src/styles/tokens.css` | Згенеровані CSS Custom Properties (посилання лишаються `var(--…)`) |
| `tailwind.config.js` | `theme.extend` з токенів компонента (`var(--cpw-*)`) |
| `src/components/CpwCalculatorCard/` | `CpwCalculatorCard.tsx`, `CpwWithHelp.tsx` (тултіпи), стилі, props API |
| `src/playground/StorybookPlayground.tsx` | Вітрина: 6 ширин, Controls, Tokens, Actions Log |
| `tests/design-qa.py` | Автоматизований Design QA Test Run (AL-DQA-01…06) |
| `docs/visual-diff/` | Знімки Before / After для PR |
| `.github/pull_request_template.md` | Шаблон PR з Dual Review Gate |
| `CHANGELOG.md` | Component Release Note |

## Рівні токенів

```
component.cpw.verdict.bg-alert  →  semantic.color.feedback.warning  →  primitive.color.yellow.200 (#F5E79D)
--cpw-verdict-bg-alert: var(--color-feedback-warning);  --color-feedback-warning: var(--color-yellow-200);
```

Компонент використовує лише `--cpw-*` і семантичні токени. Зміна одного семантичного токена каскадом оновлює всі компоненти, що на нього посилаються (вкладка **Tokens** у Playground).

## Design QA

```bash
npm install -D playwright && npx playwright install chromium   # або pip install playwright
npm run build && npx vite preview --port 4173 &
QA_URL=http://localhost:4173 npm run qa
```

## Версії

- **v1.0** — токени, Props API, адаптивність, доступність.
- **v1.1** — компактний розмір `size="sm"` (необов’язковий, за замовчуванням `md`, без breaking changes). Див. `CHANGELOG.md`.
