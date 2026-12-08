# feat(cpw-card): compact size `size="sm"` (v1.1)

Гілка: `feat/ds-cpw-card-v1.1-size-sm` · Репозиторій: MariiaHutsuliak/allure-design-system.

## Summary of Changes
**Що.** Новий необов'язковий проп `size?: 'md' | 'sm'` (за замовчуванням `md`) і 6 компонентних токенів `--cpw-compact-*`. Також сирі значення CSS винесені в токени (ефекти, розміри, типографіка); вигляд не змінився (172 знімки до і після збігаються).

**Навіщо.** Картка займає менше місця на екрані з результатом сканування: вердикт, ціна й плитки видно з меншою прокруткою.

| Ширина | md | sm |
|---|---|---|
| 1200px | 68px | 52px |
| 358px | 212px | 172px |
| 288px | 336px | 280px |

Бейдж і плитки: 52px. Іконки та кнопки «−/+» у `sm`: 44px (у `md` кнопки 52px). Кольори, шрифти й тексти не змінені.

## Підказки «?»
`CpwWithHelp.tsx` / `.css` відкриває вікно TooltipBubble (тексти з ЛР16) через наявні пропи й колбеки; компонент не змінений. Відкрита одна за раз; закриття: повторний дотик, дотик поза вікном, Esc (фокус на кнопку), loading. На ≤357px підказка біля ціни відкривається над іконкою; cost per wear завжди над нею, врівень із правим краєм картки, стрілка над «?».

## Visual Diff
- Playground: https://claude.ai/artifact/D6q8T7UoQaJitgtbjv7gP2 (приватний, доступ за посиланням вмикає авторка).
- До / Після (папка `docs/visual-diff/`):

| Light | Dark |
|---|---|
| ![Light](https://raw.githubusercontent.com/MariiaHutsuliak/allure-design-system/feat/ds-cpw-card-v1.1-size-sm/docs/visual-diff/vd_Light.png) | ![Dark](https://raw.githubusercontent.com/MariiaHutsuliak/allure-design-system/feat/ds-cpw-card-v1.1-size-sm/docs/visual-diff/vd_Dark.png) |
| ![1200px](https://raw.githubusercontent.com/MariiaHutsuliak/allure-design-system/feat/ds-cpw-card-v1.1-size-sm/docs/visual-diff/vd_wide.png) | ![288px](https://raw.githubusercontent.com/MariiaHutsuliak/allure-design-system/feat/ds-cpw-card-v1.1-size-sm/docs/visual-diff/vd_narrow.png) |
- Figma: секція «ЛР21 · Завдання 6», Version History до і після зміни.

## Як перевірити в playground
1. Controls → `size`: перемкнути `md` / `sm`.
2. Пройти ширини від Desktop (1200px) до Mobile P Stress (288px).
3. Перемкнути Light / Dark і `status`: auto, default, alert, unique, loading.
4. Увімкнути `isDisabled`; натиснути «Довгі значення» та «Ціна невідома».
5. Натиснути «−/+» і «?», перевірити Actions Log; пройти клавішею Tab.

## Design Review (самоперевірка)
- [x] Відповідає новій версії Figma: розміри блоків `sm` збігаються. Відомі відмінності: контейнер у Figma 361px, у playground 358px; ширина бейджа різниться на 2–4px через рендер тексту.
- [x] Контраст тексту та знаків кнопок не менше 4.5:1 (найнижчий 5.76:1, «−/+» у темній темі). Рахувалось за суцільними кольорами фону, без градієнтів.
- [x] Немає виходу за контейнер і накладань: 1440, 1200, 960, 720, 448, 358, 320, 288px.

## Code Review (самоперевірка)
- [x] CSS `var()` без хардкоду: кольори, розміри, відступи, радіуси й типографіка компонента задані токенами. Прямими лишаються технічні значення: `1px`, маски, `0`, `50%`/`100%`, кути градієнтів, брейкпоінти container queries. У TSX підказки лишаються константи позиціонування `WIDTH=240` (дорівнює `--cpw-tooltip-width`) та `EDGE=32`.
- [x] TS Props сумісні: `size` необов'язковий, `md` за замовчуванням, CSS лише доданий. Breaking changes немає. `tsc --noEmit` без помилок.
- [x] ARIA: атрибути не змінювалися; `aria-label`, `aria-busy`, `aria-live` на місці, `aria-expanded` лише з id підказки. Скрінрідером не перевірялося.
- [x] Зона натискання кнопок не менше 44×44px.

## Regression Status: Pass
Повтор тест-кейсів Завдання 4 для `md` і `sm`, повторна перевірка AL-BUG-01..03.

| Перевірка | md | sm |
|---|---|---|
| AL-DQA-01 токени | Pass | Pass |
| AL-DQA-02 макет і ширини | Pass | Pass |
| AL-DQA-03 стани | Pass | Pass |
| AL-DQA-04 події та межі ціни | Pass | Pass |
| AL-DQA-05 довгі значення, 288px | Pass | Pass |
| AL-DQA-06 доступність | Pass | Pass (кнопки 44px) |
| AL-BUG-01 без ціни немає бейджа | Pass | Pass |
| AL-BUG-02 немає хибного aria-expanded | Pass | Pass |
| AL-BUG-03 бейдж по центру, 1200px | Pass | Pass |

Не перевірялося: скрінрідер, текст 200%, інші браузери й пристрої. Відкриті підказки перевірені: md і sm, 6 ширин, дотик і клавіатура. Виміри: headless Chromium.
