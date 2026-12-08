'use strict';
// Keep the opening, then gently zoom out to the original framing once.
const hero = document.querySelector('.hero');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let heroVisible = true;
function syncHeroMotion(){
  const running = heroVisible && !document.hidden && !reducedMotion.matches;
  hero.classList.toggle('motion-paused', !running);
  if(reducedMotion.matches)hero.classList.remove('is-introducing','is-settling');
}
if(!reducedMotion.matches)hero.classList.add('is-introducing');
hero.querySelector('.hero-photo img').addEventListener('animationend',event=>{
  if(event.animationName==='camera-arrival'){
    hero.classList.remove('is-introducing');
    if(!reducedMotion.matches)hero.classList.add('is-settling');
  }
  if(event.animationName==='camera-settle')hero.classList.remove('is-settling');
});
if('IntersectionObserver' in window){
  const heroObserver = new IntersectionObserver(entries=>{
    heroVisible=entries[0].isIntersecting;
    syncHeroMotion();
  },{threshold:0});
  heroObserver.observe(hero);
}
document.addEventListener('visibilitychange',syncHeroMotion);
reducedMotion.addEventListener('change',syncHeroMotion);
syncHeroMotion();

// Japanese copy is the source of truth; text nodes preserve markup and reveal markers.
const englishCopy = {
  "株式会社おもてなし｜日本の心を、世界の感動へ。": "OMOTENASHI Inc. | The heart of Japan, shared with the world.",
  "日本の食文化と職人の技、心を尽くすおもてなし。その価値を次の時代へ。株式会社おもてなしのコーポレートサイト・デザイン初稿。": "Japanese culinary culture, craftsmanship and heartfelt hospitality, carried into the next generation. A draft corporate website for OMOTENASHI Inc.",
  "本文へ移動": "Skip to content",
  "株式会社おもてなし トップへ": "OMOTENASHI Inc. — Home",
  "メインナビゲーション": "Main navigation",
  "モバイルナビゲーション": "Mobile navigation",
  "私たちの想い": "Our philosophy",
  "ブランド": "Our brands",
  "事業内容": "Our business",
  "採用情報": "Careers",
  "M&A・物件募集": "Partnerships",
  "会社概要": "Company",
  "お問い合わせ": "Contact",
  "メニューを開く": "Open menu",
  "メニューを閉じる": "Close menu",
  "閉じる": "Close",
  "日本の心を、": "The heart of Japan,",
  "世界の感動へ。": "shared with the world.",
  "想いにふれる": "Our philosophy",
  "伝統を守り、": "Preserving tradition, ",
  "未来を創る。": "shaping tomorrow.",
  "日本の食文化と、職人の技。": "The culinary traditions and craftsmanship of Japan.",
  "心を尽くす、おもてなし。": "Hospitality, offered from the heart.",
  "その価値を、次の時代へ。": "Their enduring value, passed to the next generation.",
  "私たちが紡ぐ、": "Distinct expressions of ",
  "食の世界。": "Japanese dining.",
  "一店一店に、異なる美意識。": "Each restaurant has its own aesthetic. ",
  "そのすべてに、変わらぬおもてなしを。": "All share the same spirit of hospitality.",
  "鮨 赫": "Sushi Aka",
  "鮨 うら山": "Sushi Urayama",
  "鮨 玄": "Sushi Kuro",
  "一貫に込める、職人の美意識。": "An artisan’s sensibility in every piece.",
  "心に残るひとときを。": "An experience to remember.",
  "旬を味わい、人とつながる。": "Seasonal flavors. Lasting connections.",
  "ぬくもりに満ちた一席を。": "A warm welcome at every seat.",
  "静けさのなかに、奥深さを。": "Quiet surroundings. Depth of flavor.",
  "新たな食の世界を、ここから。": "A new chapter in Japanese dining.",
  "公式サイト": "Official website",
  "ご予約": "Reservations",
  "（新しいタブ）": " (opens in a new tab)",
  "（食べログ・新しいタブ）": " (Tabelog, opens in a new tab)",
  "（TableCheck・新しいタブ）": " (TableCheck, opens in a new tab)",
  "完成イメージ / AI生成": "Concept image / AI-generated",
  "開業準備中": "Opening in preparation",
  "鮨 赫の職人が鮪の握りに煮切りを引く手元": "A Sushi Aka chef brushing nikiri sauce onto tuna nigiri",
  "鮨 赫の白木のカウンターと木組みの天井": "Sushi Aka’s pale wood counter and timber ceiling",
  "白木のカウンターに立ち、仕込みに向き合う鮨職人": "A sushi chef preparing ingredients behind a pale wood counter",
  "鮨 うら山の温かな照明と和の意匠を配した客席": "Warm lighting and traditional Japanese details at Sushi Urayama",
  "墨色の壁と木のカウンターを組み合わせた鮨玄の内装イメージ": "An AI-generated interior concept for Sushi Kuro, with dark walls and a wooden counter",
  "カウンターで一貫の鮨を握る職人": "A sushi chef shaping a piece of nigiri at the counter",
  "日本の美食を、": "Bringing Japan’s culinary art",
  "もっと、遠くへ。": "to the wider world.",
  "受け継がれてきた技に、新しい感性を。": "Honored techniques, renewed by fresh ideas.",
  "一つひとつの店から生まれる感動を、": "Memorable experiences, born in each restaurant,",
  "日本から、世界へと届けていく。": "shared from Japan with the world.",
  "私たちは、食を通じて日本の文化の価値を高め、": "Through food, we aim to enrich appreciation of Japanese culture ",
  "人と地域の未来をつなぐ企業を目指します。": "and help shape the future of people and communities.",
  "私たちの事業について": "Explore our business",
  "採用・パートナー募集・お問い合わせ": "Careers, partnerships and contact",
  "デザイン初稿｜会社情報・紹介文は仮原稿です。写真は各公式サイト掲載素材・提供素材を使用。鮨 玄のみ生成イメージです。": "Design draft. Company details and descriptions are provisional. Photographs include official website images and user-provided materials. Sushi Kuro images are AI-generated concepts.",
  "一席の感動から、": "From a memorable meal,",
  "食文化の未来を育てる。": "a future for culinary culture.",
  "飲食ブランドの運営": "Restaurant brand operations",
  "職人の技と心配りを大切に、それぞれの個性が息づく店づくりを目指します。": "We aim to create restaurants with distinct identities, grounded in craftsmanship and thoughtful service.",
  "ブランドの継承と成長": "Brand succession and growth",
  "培われてきた味や想いを受け継ぎ、次の時代につながる可能性を育みます。": "We seek to preserve established flavors and values while nurturing opportunities for the next generation.",
  "国内外への展開": "Growth in Japan and beyond",
  "日本の食文化の価値を、より多くの方へ届けることを目指します。": "We aim to share the value of Japan’s culinary culture with more people around the world.",
  "事業内容は構成確認用の仮原稿です。": "Business descriptions are provisional copy for design review.",
  "技を磨き、心を尽くす。": "Refine your craft. Give from the heart.",
  "その先の未来を、ともに。": "Build the future with us.",
  "鮨職人・サービススタッフなど、食とおもてなしに向き合う仲間との出会いを大切にしています。": "We value connections with sushi chefs, service professionals and others dedicated to food and hospitality.",
  "募集職種、勤務条件、働く環境などの詳細は、正式な採用情報の確定後に掲載します。": "Open positions, employment terms and details of the working environment will be published once recruitment information is confirmed.",
  "採用について問い合わせる": "Enquire about careers",
  "このページは構成確認用です。現在の募集状況を示すものではありません。": "This content is for design review and does not indicate current vacancies.",
  "大切な想いを、": "Preserving what matters,",
  "次の未来へ。": "for the next chapter.",
  "飲食店の事業承継・M&A、出店物件に関するご相談の窓口です。": "Contact us about restaurant succession, acquisitions and properties for future locations.",
  "事業承継・M&A": "Business succession & acquisitions",
  "店舗の味や文化、働く人々の想いを大切にする継承のかたちを考えます。": "We consider succession approaches that respect a restaurant’s flavors, culture and people.",
  "新規出店物件": "Properties for new locations",
  "鮨店・高級飲食店の出店に適した物件情報をお寄せください。": "We welcome information about properties suitable for sushi restaurants and fine dining.",
  "事業承継について相談する": "Discuss business succession",
  "物件情報を提供する": "Share a property opportunity",
  "募集方針・条件は仮原稿です。": "Partnership policies and conditions are provisional.",
  "以下はデザイン確認用のダミー情報です。": "The following information is placeholder content for design review.",
  "会社名": "Company name",
  "株式会社おもてなし": "OMOTENASHI Inc.",
  "代表者": "Representative",
  "正式情報を掲載予定": "Official details to be confirmed",
  "所在地": "Address",
  "設立・資本金": "Established / Capital",
  "飲食店の企画・運営ほか（仮）": "Restaurant planning and operations, among other activities (provisional)",
  "採用、事業承継、出店物件などのご相談は、こちらからお寄せください。": "Use this form for enquiries about careers, business succession, property opportunities and other matters.",
  "現在はデザイン確認用です。入力内容の確認までお試しいただけます。外部への送信・保存は行いません。": "This is a design preview. You can review your entries, but nothing will be sent or saved externally.",
  "お問い合わせの種類": "Enquiry type",
  "必須": "Required",
  "選択してください": "Please select",
  "採用について": "Careers",
  "M&A・事業承継について": "Acquisitions & business succession",
  "出店物件について": "Property opportunities",
  "その他のお問い合わせ": "Other enquiries",
  "お名前": "Name",
  "メールアドレス": "Email address",
  "お問い合わせ内容": "Message",
  "10文字以上、4,000文字以内でご入力ください。": "Please enter between 10 and 4,000 characters.",
  "入力内容を確認する": "Review your enquiry",
  "入力内容の確認": "Review your enquiry",
  "確認用フォームのため、送信はされていません。": "This is a preview form. Your enquiry has not been sent.",
  "入力内容を修正する": "Edit your enquiry",
  "種類": "Enquiry type"
};
let currentLanguage = 'ja';
const originalText = new WeakMap();
const originalAttributes = new WeakMap();
function translate(text){return currentLanguage === 'en' ? (englishCopy[text] ?? text) : text;}
function localize(root){
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while(walker.nextNode()){
    const node = walker.currentNode;
    if(node.parentElement?.closest('script, style, [data-keep-language]'))continue;
    if(!originalText.has(node))originalText.set(node,node.nodeValue);
    const source=originalText.get(node);
    const key=source.trim();
    if(Object.hasOwn(englishCopy,key))node.nodeValue=currentLanguage==='en' ? source.replace(key,englishCopy[key]) : source;
  }
  for(const element of root.querySelectorAll('[alt], [aria-label]')){
    if(!originalAttributes.has(element)){
      originalAttributes.set(element,Object.fromEntries(['alt','aria-label'].filter(attr=>element.hasAttribute(attr)).map(attr=>[attr,element.getAttribute(attr)])));
    }
    for(const [attr,source] of Object.entries(originalAttributes.get(element)))element.setAttribute(attr,translate(source));
  }
}
const languageSelector = document.querySelector('.site-language');
const originalTitle = document.title;
const description = document.querySelector('meta[name="description"]');
const originalDescription = description.content;
function setLanguage(language){
  if(!['ja','en'].includes(language))return;
  currentLanguage=language;
  document.documentElement.lang=language;
  hero.lang=language;
  localize(document.body);
  document.title=translate(originalTitle);
  description.content=translate(originalDescription);
  for(const option of languageSelector.querySelectorAll('button'))option.setAttribute('aria-pressed',String(option.dataset.language===language));
  const menu=document.querySelector('.menu-toggle');
  menu.setAttribute('aria-label',translate(menu.getAttribute('aria-expanded')==='true'?'メニューを閉じる':'メニューを開く'));
}
languageSelector.hidden=false;
languageSelector.addEventListener('click',event=>{
  const option=event.target.closest('[data-language]');
  if(option)setLanguage(option.dataset.language);
});

// Observe the center of each block, not its first pixel entering the screen.
const revealTargets = [...document.querySelectorAll('[data-reveal]')];
if('IntersectionObserver' in window && !reducedMotion.matches){
  const pending = new Map();
  let revealObserver;
  let resizeTimer;
  for(const target of revealTargets){
    const marker = document.createElement('span');
    marker.className='reveal-marker';
    marker.setAttribute('aria-hidden','true');
    target.append(marker);
    pending.set(marker,target);
    target.classList.add('reveal-pending');
    target.addEventListener('animationend',event=>{
      if(event.target===target && event.animationName==='content-arrival')target.classList.remove('reveal-entering');
    });
  }
  function observeRevealCenters(){
    if(revealObserver)revealObserver.disconnect();
    const inset=Math.round(window.innerHeight*.3);
    revealObserver=new IntersectionObserver(entries=>{
      for(const entry of entries){
        const target=pending.get(entry.target);
        // Also reveal skipped blocks after anchor jumps or a fast scroll.
        const passed=entry.rootBounds && entry.boundingClientRect.top<=entry.rootBounds.bottom;
        if(!target || (!entry.isIntersecting && !passed))continue;
        target.classList.remove('reveal-pending');
        target.classList.add('reveal-entering');
        revealObserver.unobserve(entry.target);
        pending.delete(entry.target);
        entry.target.remove();
      }
      if(!pending.size)window.removeEventListener('resize',onRevealResize);
    },{threshold:0,rootMargin:`0px 0px -${inset}px 0px`});
    for(const marker of pending.keys())revealObserver.observe(marker);
  }
  function onRevealResize(){
    clearTimeout(resizeTimer);
    resizeTimer=setTimeout(observeRevealCenters,150);
  }
  window.addEventListener('resize',onRevealResize);
  observeRevealCenters();
  reducedMotion.addEventListener('change',event=>{
    if(!event.matches)return;
    clearTimeout(resizeTimer);
    revealObserver.disconnect();
    window.removeEventListener('resize',onRevealResize);
    for(const marker of pending.keys())marker.remove();
    pending.clear();
    for(const target of revealTargets)target.classList.remove('reveal-pending','reveal-entering');
  });
}

const menuButton = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('#mobile-nav');
const dialog = document.querySelector('#info-dialog');
const content = document.querySelector('#dialog-content');
const titles = {business:['Our business','事業内容'],recruit:['Recruit','採用情報'],partnership:['Partnership','M&A・物件募集'],company:['Company','会社概要'],contact:['Contact','お問い合わせ']};
let dialogTrigger = null;
let previousOverflow = '';
function closeMenu(){mobileNav.hidden=true;menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label',translate('メニューを開く'));}
menuButton.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')==='true';mobileNav.hidden=open;menuButton.setAttribute('aria-expanded',String(!open));menuButton.setAttribute('aria-label',translate(open?'メニューを開く':'メニューを閉じる'));});
mobileNav.addEventListener('click',event=>{if(event.target.closest('a'))closeMenu();});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!mobileNav.hidden){closeMenu();menuButton.focus();}});
window.matchMedia('(min-width: 961px)').addEventListener('change',event=>{if(event.matches)closeMenu();});
function openDialog(name,kind){
  if(!titles[name])return;
  if(!dialog.open){dialogTrigger=document.activeElement;previousOverflow=document.body.style.overflow;}
  closeMenu();
  document.querySelector('#dialog-eyebrow').textContent=titles[name][0];
  document.querySelector('#dialog-title').textContent=translate(titles[name][1]);
  content.replaceChildren(document.querySelector('#tpl-'+name).content.cloneNode(true));
  localize(content);
  if(!dialog.open)dialog.showModal();
  document.body.style.overflow='hidden';dialog.scrollTop=0;
  document.querySelector('.dialog-close').focus();
  if(name==='contact')setupContact(kind);
}
document.addEventListener('click',event=>{const trigger=event.target.closest('[data-dialog]');if(trigger)openDialog(trigger.dataset.dialog);const contact=event.target.closest('[data-contact-kind]');if(contact)openDialog('contact',contact.dataset.contactKind);});
document.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target!==dialog)return;const rect=dialog.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)dialog.close();});
dialog.addEventListener('close',()=>{document.body.style.overflow=previousOverflow;if(dialogTrigger&&dialogTrigger.isConnected){if(dialogTrigger.closest('#mobile-nav')&&mobileNav.hidden)menuButton.focus();else dialogTrigger.focus();}});
function setupContact(kind){
  const form=document.querySelector('#contact-form');const confirmation=document.querySelector('#form-confirmation');
  if(kind)form.elements.kind.value=kind;
  form.addEventListener('submit',event=>{
    event.preventDefault();
    const values=document.querySelector('#confirmation-values');values.replaceChildren();
    for(const [key,label] of [['kind','種類'],['name','お名前'],['email','メールアドレス'],['message','お問い合わせ内容']]){
      const row=document.createElement('div');const dt=document.createElement('dt');const dd=document.createElement('dd');dt.textContent=translate(label);dd.textContent=key==='kind'?form.elements.kind.selectedOptions[0].textContent:form.elements[key].value;row.append(dt,dd);values.append(row);
    }
    form.hidden=true;confirmation.hidden=false;confirmation.focus();confirmation.scrollIntoView({block:'start',behavior:'instant'});
  });
  document.querySelector('#edit-form').addEventListener('click',()=>{confirmation.hidden=true;form.hidden=false;form.elements.kind.focus();});
}
