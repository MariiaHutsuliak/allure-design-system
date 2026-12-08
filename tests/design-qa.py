# Design QA Test Run AL-DQA-01..06. Запуск: npm run build && npx vite preview --port 4173 & npm run qa
from playwright.sync_api import sync_playwright
import pathlib,json,re,os
css=open('src/components/CpwCalculatorCard/CpwCalculatorCard.css').read()
print('hardcoded colors in component css:',re.findall(r'^.*#[0-9a-fA-F]{3,8}.*$',css,re.M))
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':1600,'height':1100}); errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e))); pg.goto(os.environ.get('QA_URL','http://localhost:4173')); pg.wait_for_timeout(700)
    E=pg.evaluate
    print('01 computed', E('''()=>{const g=s=>getComputedStyle(document.querySelector(s));return {verdictBg:g('.cpw__verdict-icon').backgroundColor,rowBg:g('.cpw__price-row').backgroundColor,stepBg:g('.cpw__step').backgroundColor,text:g('.cpw__price-label').color,rowPad:g('.cpw__price-row').padding,rowGap:g('.cpw__price-row').gap,radius:g('.cpw__price-row').borderRadius,tokens:['--cpw-verdict-bg-success','--cpw-card-bg','--cpw-stepper-bg','--cpw-text-primary'].map(v=>v+'='+g('.cpw').getPropertyValue(v))}}'''))
    def sel(m): pg.select_option('select',m); pg.wait_for_timeout(250)
    def txt(): return E("()=>document.querySelector('.cpw__body').innerText.replace(/\\n+/g,' | ')")
    for m in ['auto','alert','unique','loading']:
        sel(m); print('03',m,txt(), E("()=>[document.querySelector('.cpw').getAttribute('aria-busy'),[...document.querySelectorAll('.cpw__step')].map(b=>b.disabled)]"))
    sel('auto'); pg.get_by_label('isDisabled').check(); print('03 disabled',E("()=>[...document.querySelectorAll('.cpw button')].map(b=>b.getAttribute('aria-label')+':'+b.disabled)")); pg.get_by_label('isDisabled').uncheck()
    pg.get_by_role('button',name='Ціна невідома').click(); pg.wait_for_timeout(300); print('03 unknown',txt(),E("()=>document.querySelector('.cpw__sr').textContent"))
    pg.get_by_role('button',name='Скинути').click()
    inc=pg.get_by_role('button',name='Increase price by $10'); dec=pg.get_by_role('button',name='Decrease price by $10')
    inc.click(); inc.click(); dec.click(); pg.wait_for_timeout(500)
    print('04',txt()); print(E("()=>document.body.innerText.split('Actions Log')[1].split('Код')[0].split('\\n').filter(Boolean).slice(0,8)"))
    price=pg.locator('input').nth(0)
    for v,mx in [('11',None),('10',None),('99989',None),('99990',None)]:
        price.fill(v); pg.wait_for_timeout(150); print('04 price',v,'dec disabled',dec.is_disabled(),'inc disabled',inc.is_disabled())
    pg.get_by_role('button',name='Скинути').click()
    pg.get_by_role('button',name='Mobile P Stress (288px)').click(); pg.get_by_role('button',name='Довгі значення').click(); pg.wait_for_timeout(400)
    print('05',E('''()=>{const r=document.querySelector('.cpw__body');const k=[...r.querySelectorAll('.cpw__verdict,.cpw__icon-badge,.cpw__price-label,.cpw__help,.cpw__step,.cpw__tile')];return {w:r.offsetWidth,sw:r.scrollWidth,text:r.innerText.replace(/\\n+/g,' | '),clipped:[...r.querySelectorAll('.cpw__text,.cpw__caption')].filter(e=>e.scrollWidth>e.clientWidth+1).length}}'''))
    pg.get_by_role('button',name='Скинути').click(); pg.get_by_role('button',name='Mobile (358px)').click(); pg.wait_for_timeout(300)
    print('06 hit',E("()=>[...document.querySelectorAll('.cpw button')].map(b=>b.getAttribute('aria-label')+' '+b.offsetWidth+'x'+b.offsetHeight)"))
    h=pg.get_by_role('button',name='How is the price estimated?'); before=E("()=>document.querySelector('.cpw').querySelectorAll('*').length"); h.click(); pg.wait_for_timeout(300)
    print('06 expanded',h.get_attribute('aria-expanded'),'new nodes',E("()=>document.querySelector('.cpw').querySelectorAll('*').length")-before,'controls',h.get_attribute('aria-controls'))
    h.click(); h.focus(); pg.keyboard.press('Shift+Tab'); order=[]
    for i in range(4):
        pg.keyboard.press('Tab'); order.append(E("()=>{const a=document.activeElement,s=getComputedStyle(a);return a.getAttribute('aria-label')+' ['+s.outlineStyle+' '+s.outlineWidth+' '+s.outlineColor+']'}"))
    print('06 tab',order); print('06 live',E("()=>document.querySelector('.cpw__sr').getAttribute('aria-live')"),errs)
    b.close()
