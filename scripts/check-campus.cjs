// Run after npm run build. Override CHROMIUM_PATH for a system browser.
const {chromium} = require(process.env.PLAYWRIGHT_MODULE || 'playwright-core');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const dist = path.resolve(__dirname, '../dist');
const origin = 'http://preview.test';
const mime = { '.html':'text/html', '.js':'text/javascript', '.css':'text/css', '.woff2':'font/woff2', '.png':'image/png', '.svg':'image/svg+xml', '.webp':'image/webp', '.mp4':'video/mp4', '.json':'application/json' };
const courses = ['MNU108','MNK102','MNU307','AKA201','AKK203'];
const out = process.env.QA_DIR;
async function check(browser,width,dark){
  const page = await browser.newPage({viewport:{width,height:width<700?900:920},colorScheme:dark?'dark':'light',reducedMotion:width===1440?'no-preference':'reduce',serviceWorkers:'block'});
  page.setDefaultTimeout(8000);
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.addInitScript(theme=>localStorage.setItem('theme',theme),dark?'dark':'light');
  await page.route(/^https?:/,async route=>{
    const url = new URL(route.request().url());
    if(url.origin!==origin) return route.abort();
    const ext=path.extname(url.pathname);
    try {await route.fulfill({body:await fs.readFile(path.join(dist,ext?url.pathname:'index.html')),contentType:mime[ext||'.html']||'application/octet-stream'});}
    catch {await route.fulfill({status:404});}
  });
  async function screen(name,selector){
    await page.locator(selector).first().waitFor();
    await page.evaluate(()=>document.fonts.ready);
    await page.waitForTimeout(width===1440?1000:110);
    const overflow = await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
    if(out) await page.screenshot({path:path.join(out,name+width+'.png')});
    assert.ok(overflow<=1,name+' overflow '+width+' by '+overflow);
  }
  try {
    await page.goto(origin);
    await screen('home','.campus-opening');
    const titleY = await page.locator('#archive-title').evaluate(el => {
      const hero = el.closest('.campus-opening').getBoundingClientRect();
      const title = el.getBoundingClientRect();
      return (title.top + title.height / 2 - hero.top) / hero.height;
    });
    assert.ok(titleY > .32 && titleY < .68, 'Wordmark overlaps page artwork');
    assert.match(await page.locator('.opening-ledger tbody').innerText(),/Pendapatan jasa/);
    await page.locator('.ledger-days button').last().click();
    assert.match(await page.locator('.opening-ledger tbody').innerText(),/Kas/);
    assert.doesNotMatch(await page.locator('.opening-ledger tbody').innerText(),/Pendapatan jasa/);
    for(let n=1;n<=5;n++){
      await page.getByRole('button',{name:'Semester '+n,exact:true}).first().click();
      await page.waitForSelector('.campus-rows button');
      if(n===2) assert.equal(await page.locator('.campus-rows button').count(),7);
    }
    await page.locator('.campus-actions a').last().click();
    await screen('catalog','.campus-rows button');
    assert.equal(await page.locator('.campus-rows button').count(),5);
    for(const code of courses){
      await page.locator('.campus-rows button').filter({hasText:code}).click();
      await page.locator('.course-section-picker select').waitFor({state:'attached'});
      assert.equal(await page.locator('.course-section-picker select').inputValue(),'pra_uas',code);
      if(code==='MNK102')await screen('course','.course-cover h1');
      await page.goBack();
      await page.locator('.campus-rows button').first().waitFor();
    }
    if(process.env.PRACTICE && [390,1440].includes(width)) {
      const tasks = [
        ['Kuis UAS','.semester-quiz .practice-field select','uas'],
        ['Kasus UAS','.semester-bank .practice-field select','uas'],
        ['Flashcard UAS','.semester-flashcards select','pra-uas'],
      ];
      for (const code of courses) for(const [label,selector,phase] of tasks) {
        await page.locator('.campus-rows button').filter({hasText:code}).click();
        await page.getByRole('button',{name:label,exact:true}).click();
        const picker=page.locator(selector).first();
        await picker.waitFor({state:'attached'});
        assert.equal(await picker.inputValue(),phase,code+' '+label);
        if(code==='MNU307')await screen(label.split(' ')[0],selector);
        await page.goBack();
        await page.locator('.campus-rows button').first().waitFor();
      }
      console.log('PASS',width,'15 UAS shortcuts');
    }
    for(const code of courses){
      for(let tm=8,end=tm+(process.env.FULL && [390,1440].includes(width)?7:1);tm<end;tm++){
        await page.goto(origin+'/course/'+code+'?tm='+tm);
        await page.locator('#concept-lab').waitFor({state:'attached'});
        assert.ok((await page.locator('article').first().innerText()).includes('TM '+tm),code+' wrong TM '+tm);
        if(code==='MNK102' && tm===8){
          await screen('reader','.reader-type');
          await page.locator('.reader-type summary').click();
          await page.getByRole('button',{name:'Perbesar teks'}).click();
          assert.equal(await page.locator('.reader-type output').textContent(),'20 px');
          await page.keyboard.press('Escape');
          await page.locator('#concept-lab').evaluate(el=>el.scrollIntoView({block:'center'}));
          await screen('lab','#concept-lab');
          const slider=page.locator('#concept-lab input').first();
          const before=await page.locator('#concept-lab output').textContent();
          await slider.press('ArrowRight');
          assert.notEqual(await page.locator('#concept-lab output').textContent(),before);
        }
        const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
        if(overflow>1)errors.push(code+' TM '+tm+' overflow '+overflow);
      }
    }
    for(const [url,sel] of [['/guide','.study-guide h1'],['/peluang','.directory-header h1'],['/semester/sem2','.semester-room h1'],['/course/AKK106?tm=14','article h1']]){
      await page.goto(origin+url);
      await screen(url.split('/')[1],sel);
      if (sel === 'article h1') {
        const offset = await page.locator('article h1').first().evaluate(title => {
          const article = title.closest('article').getBoundingClientRect();
          const body = document.body.getBoundingClientRect();
          return Math.abs(article.left + article.width / 2 - body.left - body.width / 2);
        });
        assert.ok(offset < 2, 'Article is off centre by ' + offset);
        if (width >= 1024) {
          const search = page.locator('#tour-search .ah-nav-search-button');
          const before = await search.boundingBox();
          await search.click();
          const field = page.locator('#navbar-compact-search input');
          await field.waitFor();
          const after = await page.locator('#navbar-compact-search .mobile-search-shell').boundingBox();
          assert.ok(after.x < before.x - 60 && Math.abs(after.x + after.width - before.x - before.width) < 6);
          assert.ok(Math.abs(after.y - before.y) < 3, 'Search moved below the navigation');
          await field.fill('piutang');
          await page.locator('#navbar-compact-search .mobile-search-results').waitFor();
          await page.keyboard.press('Escape');
          await field.waitFor({state:'detached'});
          assert.ok(await search.evaluate(el => el === document.activeElement));
        }
        const openTools = async () => {
          if (width >= 1024) await page.getByRole('button',{name:'Buka alat belajar',exact:true}).first().click();
          else {
            await page.getByText('Menu',{exact:true}).last().click();
            await page.locator('#navbar-mobile-tools').click();
          }
          await page.locator('#study-utility-menu[open]').waitFor();
        };
        await openTools();
        await page.locator('.clock-toggle').click();
        await page.keyboard.press('Escape');
        await page.locator('#study-utility-menu[open]').waitFor({state:'hidden'});
        await openTools();
        await page.getByRole('button',{name:'Jeda penghitung waktu'}).click();
        await page.locator('.clock-reset').click();
        assert.equal(await page.locator('.clock-face strong').innerText(), '25:00');
        await page.keyboard.press('Escape');
      }
      if(url==='/guide'){
        await page.locator('.guide-lesson-work .guide-next').click();
        await page.locator('.guide-flip').click();
        assert.equal(await page.locator('.guide-flip').getAttribute('aria-pressed'),'true');
        await page.locator('.guide-lesson-work .guide-next').click();
        await page.locator('.guide-answers button').last().click();
        assert.equal(await page.locator('.guide-answers').getAttribute('data-answer'),'cash');
      }
      if(url==='/peluang'){
        const result = page.locator('.directory-result button').first();
        if(await result.count()) {
          await result.click();
          await page.locator('.opportunity-dialog[open]').waitFor();
          await page.keyboard.press('Escape');
          await page.locator('.opportunity-dialog[open]').waitFor({state:'detached'});
        }
      }
      if(url.includes('AKK106')) assert.match(await page.locator('article h1').first().innerText(),/Financial Statement Analysis/i);
    }
    assert.deepEqual(errors,[]);
    console.log('PASS',width,dark?'dark':'light',process.env.FULL && [390,1440].includes(width)?'35 labs':'5 labs');
  }catch(e){
    console.error(width,page.url(),e.message,errors);
    if(out)await page.screenshot({path:path.join(out,'fail'+width+'.png')});
    process.exitCode=1;
  }finally{await page.close();}
}
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
  try{for(const batch of [[1440,390],[320,768],[427,1024]])await Promise.all(batch.filter(w=>!process.env.WIDTHS||process.env.WIDTHS.split(',').includes(String(w))).map(w=>check(browser,w,[390,768,1024].includes(w))));}
  finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
