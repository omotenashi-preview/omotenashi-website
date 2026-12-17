'use strict';
// Keep the opening, then gently zoom out to the original framing once.
const hero = document.querySelector('.hero');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
if(hero){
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

}

// Japanese copy is the source of truth; text nodes preserve markup and reveal markers.
/* english-copy:start */
const englishCopy = {
  "採用へのご応募、事業や物件に関するご相談、その他のお問い合わせはこちらへ。": "For job applications, business, property and other enquiries, please use this form.",
  "お問い合わせの種類で「採用・応募について」を選び、希望店舗・職種やご質問をご記入ください。": "Select Careers & applications, then tell us your preferred restaurant, role or questions.",
  "お店の雰囲気と仕事内容をご覧いただき、ご応募・ご相談はお問い合わせフォームへお進みください。": "Explore each restaurant and its roles, then use our contact form to apply or ask a question.",
  "応募・採用のお問い合わせ": "Apply or enquire",
  "鮨 玄への応募・採用のお問い合わせ": "Apply to or enquire about careers at Sushi Kuro",
  "鮨 うら山 本店への応募・採用のお問い合わせ": "Apply to or enquire about careers at Sushi Urayama",
  "採用・応募について": "Careers & applications",
  "希望店舗": "Preferred restaurant",
  "未定・相談したい": "Undecided / I would like to discuss",
  "株式会社 Omotenashiのお問い合わせ窓口。事業承継・M&A、出店物件、その他のご相談と、採用情報への窓口をご案内します。": "Contact Omotenashi about business succession, acquisitions, property opportunities and other enquiries, or visit our careers page.",
  "飲食店の事業承継・M&A、出店物件についてのご相談をご案内します。株式会社 Omotenashiへのお問い合わせはこちらから。": "Enquiries about restaurant succession, acquisitions and properties for new locations. Contact Omotenashi to discuss your plans.",
  "株式会社 Omotenashiの事業内容。飲食店の経営、飲食関連サービス・コンサルティング、不動産の賃貸・管理に関する事業領域をご紹介します。": "Explore Omotenashi’s business areas: restaurant operations, restaurant services and consulting, and property leasing and management.",
  "株式会社 Omotenashiのコーポレートサイト。鮨 赫・鮨 うら山・鮨 玄のブランド紹介、事業内容、採用情報、会社概要をご案内します。": "The corporate website of Omotenashi. Explore Sushi Aka, Sushi Urayama and Sushi Kuro, our business, careers and company information.",
  "株式会社 Omotenashi｜日本の心を、世界の感動へ。": "Omotenashi | The heart of Japan, shared with the world.",
  "事業内容｜株式会社 Omotenashi": "Our business | Omotenashi",
  "M&A・物件募集｜株式会社 Omotenashi": "Partnership | Omotenashi",
  "お問い合わせ｜株式会社 Omotenashi": "Contact | Omotenashi",
  "確認用サイト｜掲載内容は確認中です。鮨 玄の画像は生成イメージです。": "Preview website. Content is under review. Sushi Kuro images are AI-generated concepts.",
  "食を通じて、人と人をつなぐ。": "Bringing people together through food.",
  "鮪の握り": "Tuna nigiri sushi",
  "ウニの軍艦を器に置く職人の手元": "A chef placing sea urchin gunkan sushi on a plate",
  "一席のおもてなしを、": "Hospitality at every seat,",
  "事業の中心に。": "at the heart of our business.",
  "鮨をはじめとする飲食の場で、食と向き合い、人を迎える。一つひとつの店の個性を大切に、おもてなしのかたちを考えます。": "Through sushi and dining, we bring care to the food we serve and the people we welcome. We explore hospitality through the individual character of each restaurant.",
  "私たちのブランドを見る": "Explore our brands",
  "事業領域": "Business areas",
  "会社の事業目的に基づく、主な領域をご紹介します。": "Our main areas, as defined in the company’s business purposes.",
  "食とサービスを通じて、お客様をお迎えする店づくり。": "Creating places to welcome guests through food and service.",
  "飲食関連サービス・コンサルティング": "Restaurant services and consulting",
  "飲食店に関するサービス業務とコンサルティング業務。": "Services and consulting related to restaurant businesses.",
  "不動産の賃貸・管理": "Property leasing and management",
  "不動産の賃貸及び管理業務。": "Property leasing and management activities.",
  "会社概要・事業目的を見る": "View company details and business purposes",
  "関連情報": "Related information",
  "ともに働く仲間へ": "Join our team",
  "店舗の紹介と募集情報をご覧いただけます。": "Explore our restaurants and current job openings.",
  "採用情報へ →": "Explore careers →",
  "事業・物件のご相談": "Business and property enquiries",
  "事業承継・M&A、出店物件について。": "Business succession, acquisitions and restaurant properties.",
  "M&A・物件募集へ →": "Explore partnerships →",
  "お店のこれからを、ともに考える。": "Considering the next chapter, together.",
  "飲食店の事業承継・M&A、出店物件に関するご相談をご案内します。": "Information on enquiries about restaurant succession, acquisitions and properties for new locations.",
  "相談内容": "Enquiry topics",
  "出店物件": "Restaurant properties",
  "お店の味や文化、積み重ねてきた想い。": "The flavours, culture and care built into a restaurant.",
  "その先のあり方について、お話をお聞かせください。": "Tell us about the future you have in mind.",
  "ご相談時にお知らせいただきたいこと": "Details to include in your enquiry",
  "店舗・事業の概要": "An overview of the restaurant or business",
  "所在地・業態": "Location and type of business",
  "ご相談の背景やご希望": "Background and your wishes",
  "お知らせいただける範囲でご記入ください。": "Please share only the information you are comfortable providing.",
  "飲食店の出店に関する物件情報をお持ちの方は、概要をお聞かせください。": "If you have information about a potential restaurant property, please tell us about it.",
  "ご紹介時にお知らせいただきたいこと": "Details to include about the property",
  "所在地・最寄り駅": "Location and nearest station",
  "面積・階数・現在の状態": "Floor area, floor level and current condition",
  "賃貸条件・引き渡し時期": "Lease terms and availability",
  "分かる範囲の情報でご相談いただけます。": "Please provide the details currently available to you.",
  "物件情報について相談する": "Enquire about a property",
  "事業や物件に関するご相談、その他のお問い合わせはこちらへ。": "For business, property and other enquiries, please contact us here.",
  "採用をご希望の方へ": "Interested in joining us?",
  "各店舗の募集情報と応募先は、採用ページでご案内しています。": "Visit our careers page for vacancies and application links for each restaurant.",
  "採用情報を見る": "View careers",
  "お電話でのお問い合わせ": "Contact us by phone",
  "お問い合わせフォーム": "Enquiry form",
  "フォームでの受付は準備中です。現在は入力内容の確認のみご利用いただけます。送信はされません。": "The enquiry form is not yet accepting submissions. You can review your entries, but nothing will be sent.",
  "フォームの内容確認にはJavaScriptが必要です。お電話でお問い合わせください。": "JavaScript is required to review the form. Please contact us by phone.",
  "任意": "Optional",
  "入力内容はこの画面内での確認にのみ使用し、外部への送信・保存は行いません。": "Your entries are used only for review on this screen and will not be sent or saved externally.",
  "採用情報｜株式会社 Omotenashi": "Careers | Omotenashi",
  "鮨 玄・鮨 うら山・鮨 赫の採用情報。店舗の雰囲気、勤務地、募集職種をご案内します。": "Careers at Sushi Kuro, Sushi Urayama and Sushi Aka. Explore our restaurants, locations and open positions.",
  "一貫の鮨を握る職人の手元": "A sushi chef’s hands shaping a piece of nigiri",
  "一貫の鮨と、一席のおもてなし。": "Every piece of sushi. Every moment of hospitality.",
  "その時間をつくるのは、一人ひとりの仕事です。": "Each experience is shaped by the people behind it.",
  "調理、接客、店づくり。": "Cooking, service and building a restaurant together.",
  "あなたに合う働き方を、各店舗の募集情報から見つけてください。": "Explore our openings to find a role that suits you.",
  "募集中の店舗を見る": "Explore open positions",
  "募集中の店舗": "Restaurants hiring",
  "お店の雰囲気と仕事内容をご覧いただき、気になる店舗の募集要項へお進みください。": "Get to know each restaurant and its roles, then follow the link for full details and applications.",
  "東京・新宿": "Shinjuku, Tokyo",
  "名古屋・栄": "Sakae, Nagoya",
  "募集中": "Now hiring",
  "新宿三丁目エリアで開業準備を進める、小さな鮨店。調理からお客様をお迎えするサービスまで、新しい店づくりをともに担う仲間を募集しています。": "A small sushi restaurant preparing to open in Shinjuku-sanchome. We are looking for people to help shape the new restaurant, from the kitchen to welcoming our guests.",
  "名古屋・栄で、北陸を中心に仕入れる季節の魚と鮨を届ける店。調理や接客を通して、一席ごとのおもてなしを支える仕事です。": "A sushi restaurant in Sakae, Nagoya, serving seasonal fish sourced mainly from Hokuriku. Our kitchen and service teams bring care to every guest experience.",
  "鮨 うら山 本店": "Sushi Urayama — Main Restaurant",
  "勤務地": "Location",
  "東京都新宿区新宿／新宿三丁目エリア": "Shinjuku-sanchome area, Shinjuku-ku, Tokyo",
  "愛知県名古屋市中区栄／栄・矢場町エリア": "Sakae / Yabacho area, Naka-ku, Nagoya, Aichi",
  "主な募集職種": "Key openings",
  "正社員": "Full-time",
  "アルバイト": "Part-time",
  "料理長候補／店長候補・マネージャー／調理・キッチン／調理補助・見習い／サービス・ホール": "Head chef candidates / Restaurant managers / Kitchen staff / Kitchen assistants and trainees / Service staff",
  "調理・キッチン／調理補助・見習い／サービス・ホール／洗い場": "Kitchen staff / Kitchen assistants and trainees / Service staff / Dishwashers",
  "料理長候補／調理・キッチン／サービス・ホール": "Head chef candidates / Kitchen staff / Service staff",
  "調理・キッチン": "Kitchen staff",
  "募集要項・応募はこちら": "View details & apply",
  "鮨 玄の募集要項・応募はこちら（新しいタブ）": "View Sushi Kuro openings and apply (opens in a new tab)",
  "鮨 うら山 本店の募集要項・応募はこちら（新しいタブ）": "View Sushi Urayama openings and apply (opens in a new tab)",
  "求人飲食店ドットコムへ移動します。": "Opens Job Inshokuten.com (in Japanese).",
  "募集情報確認日：2026年12月8日。最新の募集状況・給与・勤務条件は、各求人ページでご確認ください。": "Openings checked on December 8, 2026. Please refer to each job listing for current vacancies, pay and employment terms.",
  "その他の店舗": "Other restaurants",
  "現在、募集は行っておりません。": "There are currently no open positions.",
  "私たちの会社について": "About our company",
  "会社概要を見る": "View company information",
  "株式会社おもてなし｜日本の心を、世界の感動へ。": "OMOTENASHI Inc. | The heart of Japan, shared with the world.",
  "日本の食文化と職人の技、心を尽くすおもてなし。その価値を次の時代へ。株式会社おもてなしのコーポレートサイト・デザイン初稿。": "Japanese culinary culture, craftsmanship and heartfelt hospitality, carried into the next generation. A draft corporate website for OMOTENASHI Inc.",
  "本文へ移動": "Skip to content",
  "株式会社 Omotenashi トップへ": "Omotenashi Inc. — Home",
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
  "開業準備中": "Opening in preparation",
  "鮨 赫の職人が鮪の握りに煮切りを引く手元": "A Sushi Aka chef brushing nikiri sauce onto tuna nigiri",
  "鮨 赫の白木のカウンターと木組みの天井": "Sushi Aka’s pale wood counter and timber ceiling",
  "一貫の鮨を丁寧に握る職人の手元": "A sushi chef’s hands carefully shaping a piece of nigiri",
  "鮨 うら山の温かな照明と和の意匠を配した客席": "Warm lighting and traditional Japanese details at Sushi Urayama",
  "鮨 玄の曲線を描く木のカウンターと黒を基調とした店内": "Sushi Kuro interior with a curved wooden counter and black decor",
  "ウニとキャビアを添えた鮪の握り": "Tuna nigiri topped with sea urchin and caviar",
  "日本の美食を、": "Bringing Japan’s culinary art",
  "もっと、遠くへ。": "to the wider world.",
  "受け継がれてきた技に、新しい感性を。": "Honored techniques, renewed by fresh ideas.",
  "一つひとつの店から生まれる感動を、": "Memorable experiences, born in each restaurant,",
  "日本から、世界へと届けていく。": "shared from Japan with the world.",
  "私たちは、食を通じて日本の文化の価値を高め、": "Through food, we aim to enrich appreciation of Japanese culture ",
  "人と地域の未来をつなぐ企業を目指します。": "and help shape the future of people and communities.",
  "私たちの事業について": "Explore our business",
  "採用・パートナー募集・お問い合わせ": "Careers, partnerships and contact",
  "デザイン初稿｜会社概要は提供情報を掲載。紹介文は仮原稿です。写真は各公式サイト掲載素材・提供素材を使用。鮨 玄のみ生成イメージです。": "Design draft. Company details are based on supplied information. Descriptions are provisional. Photographs include official website images and user-provided materials. Sushi Kuro images are AI-generated concepts.",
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
  "会社概要｜株式会社 Omotenashi": "Company | Omotenashi",
  "株式会社 Omotenashiの会社概要。所在地、代表者、設立、資本金、事業目的をご紹介します。": "Company information for Omotenashi, including our address, representative, establishment, capital and business purposes.",
  "パンくずリスト": "Breadcrumbs",
  "ホーム": "Home",
  "会社情報": "Company information",
  "Googleマップで開く": "Open in Google Maps",
  "株式会社 Omotenashiの所在地周辺の地図": "Map of the area around Omotenashi",
  "各種ご相談は、お問い合わせ窓口へお寄せください。": "Please contact us with your enquiries.",
  "お問い合わせへ": "Contact us",
  "トップページへ戻る": "Back to home",
  "会社名": "Company name",
  "代表取締役": "Representative Director",
  "所在地": "Address",
  "〒160-0022": "160-0022, Japan",
  "東京都新宿区新宿5丁目11−23": "5-11-23 Shinjuku, Shinjuku-ku, Tokyo",
  "KT新宿三番街 2階": "KT Shinjuku Sanbangai, 2F",
  "電話番号": "Telephone",
  "設立": "Established",
  "2024年6月18日（令和6年）": "June 18, 2024",
  "資本金": "Capital",
  "100万円": "JPY 1,000,000",
  "事業目的": "Business purposes",
  "飲食店の経営": "Operation of restaurants",
  "飲食店に関するサービス業務": "Services related to restaurants",
  "飲食に関するコンサルティング業務": "Food and beverage consulting services",
  "不動産の賃貸及び管理業務": "Real estate leasing and management",
  "前各号に附帯又は関連する一切の事業": "All businesses incidental or related to the foregoing activities",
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
  "種類": "Enquiry type",
  "株式会社 Omotenashiからのお知らせ・広告メールの配信を希望する": "I would like to receive news and promotional emails from Omotenashi Inc.",
  "配信を希望しなくても、お問い合わせや採用応募ができます。": "Receiving promotional emails is optional and is not required to make an enquiry or apply for a job.",
  "お知らせ・広告メール": "News and promotional emails",
  "配信を希望する": "Yes, I would like to receive emails",
  "配信を希望しない": "No, I do not wish to receive emails"
};
/* english-copy:end */
const currentLanguage = document.documentElement.lang === 'en' ? 'en' : 'ja';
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
  for(const element of root.querySelectorAll('[alt], [aria-label], iframe[title]')){
    if(!originalAttributes.has(element)){
      originalAttributes.set(element,Object.fromEntries(['alt','aria-label','title'].filter(attr=>element.hasAttribute(attr)).map(attr=>[attr,element.getAttribute(attr)])));
    }
    for(const [attr,source] of Object.entries(originalAttributes.get(element)))element.setAttribute(attr,translate(source));
  }
}
// Language links work without JavaScript; preserve enquiry context when switching.
const languageSelector = document.querySelector('.site-language');
if(languageSelector){
  for(const link of languageSelector.querySelectorAll('a[data-language]')){
    const url=new URL(link.getAttribute('href'),location.href);
    const params=new URLSearchParams(location.search);
    for(const key of ['kind','store'])if(params.has(key))url.searchParams.set(key,params.get(key));
    url.hash=location.hash;
    link.href=url.href;
  }
  // Preserve previously shared ?lang=en links while making /en/ the permanent route.
  const requestedLanguage=new URLSearchParams(location.search).get('lang');
  const destination=languageSelector.querySelector('a[data-language="'+(requestedLanguage==='en'?'en':'ja')+'"]');
  if(['ja','en'].includes(requestedLanguage)&&requestedLanguage!==currentLanguage&&destination){
    location.replace(destination.href);
  }else if(requestedLanguage){
    const cleanURL=new URL(location.href);cleanURL.searchParams.delete('lang');
    history.replaceState(null,'',cleanURL.href);
  }
}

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
function closeMenu(){mobileNav.hidden=true;menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label',translate('メニューを開く'));}
menuButton.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')==='true';mobileNav.hidden=open;menuButton.setAttribute('aria-expanded',String(!open));menuButton.setAttribute('aria-label',translate(open?'メニューを開く':'メニューを閉じる'));});
mobileNav.addEventListener('click',event=>{if(event.target.closest('a'))closeMenu();});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!mobileNav.hidden){closeMenu();menuButton.focus();}});
window.matchMedia('(min-width: 961px)').addEventListener('change',event=>{if(event.matches)closeMenu();});
function setupContact(kind,store){
  const form=document.querySelector('#contact-form');const confirmation=document.querySelector('#form-confirmation');
  if(kind)form.elements.kind.value=kind;
  if(store)form.elements.store.value=store;
  const recruitFields=document.querySelector('#recruit-fields');
  function updateRecruitFields(){
    const recruiting=form.elements.kind.value==='採用・応募について';
    recruitFields.hidden=!recruiting;
    form.elements.store.disabled=!recruiting;
  }
  form.elements.kind.addEventListener('change',updateRecruitFields);
  updateRecruitFields();
  const edit=document.querySelector('#edit-form');
  const status=confirmation.querySelector('[role="status"]');
  const notice=document.querySelector('#form-notice');
  const english=currentLanguage==='en';
  const formId=form.dataset.formspree;
  let payload;
  let sending=false;
  let reviewMessage=status.textContent;
  if(formId && location.hostname==='omote-nashi.info'){
    notice.textContent=english?'Review your details before sending.':'入力内容をご確認のうえ、確認画面で送信してください。';
    form.querySelector('.contact-data-note').textContent=english
      ? 'Formspree processes and stores your submission so we can respond to your enquiry.'
      : 'お問い合わせへの対応のため、送信内容はフォームサービス「Formspree」を経由し、同サービスに保存されます。';
    reviewMessage=english?'Ready to send your enquiry?':'この内容で送信しますか？';
    const send=document.createElement('button');
    send.type='button';
    send.className='solid-button';
    send.textContent=english?'Send enquiry':'この内容で送信する';
    edit.after(' ',send);
    send.addEventListener('click',async()=>{
      if(sending || !payload)return;
      sending=send.disabled=edit.disabled=true;
      status.textContent=english?'Sending…':'送信中です…';
      const controller=new AbortController();
      const timeout=setTimeout(()=>controller.abort(),20000);
      try{
        const response=await fetch('https://formspree.io/f/'+formId,{
          method:'POST',body:payload,headers:{Accept:'application/json'},signal:controller.signal
        });
        if(!response.ok || (await response.json()).ok===false)throw new Error('Submission failed');
        payload=null;
        form.reset();
        confirmation.querySelector('h3').textContent=english?'Enquiry received':'送信が完了しました';
        document.querySelector('#confirmation-values').replaceChildren();
        send.remove();
        edit.remove();
        notice.hidden=true;
        status.textContent=english?'Thank you for contacting us.':'お問い合わせありがとうございます。';
        confirmation.focus();
      }catch{
        status.textContent=english
          ? 'We could not confirm receipt. Your entries are still here. Please try again later or call us.'
          : '送信完了を確認できませんでした。入力内容はこの画面に残っています。時間をおいて再度お試しいただくか、お電話でお問い合わせください。';
      }finally{
        clearTimeout(timeout);
        sending=send.disabled=edit.disabled=false;
      }
    });
  }
  form.hidden=false;
  form.addEventListener('submit',event=>{
    event.preventDefault();
    if(form.hidden)return;
    status.textContent=reviewMessage;
    payload=new FormData(form);
    payload.set('language',currentLanguage);
    payload.set('marketingConsent',form.elements.marketingConsent.checked?'yes':'no');
    payload.set('consentVersion',form.elements.marketingConsent.dataset.consentVersion);
    const values=document.querySelector('#confirmation-values');values.replaceChildren();
    for(const [key,label] of [['kind','種類'],['store','希望店舗'],['name','お名前'],['company','会社名'],['email','メールアドレス'],['phone','電話番号'],['message','お問い合わせ内容'],['marketingConsent','お知らせ・広告メール']]){
      if(key==='store'&&form.elements.store.disabled)continue;
      const row=document.createElement('div');const dt=document.createElement('dt');const dd=document.createElement('dd');
      dt.textContent=label;
      dd.textContent=key==='marketingConsent'
        ? (form.elements.marketingConsent.checked?'配信を希望する':'配信を希望しない')
        : form.elements[key].value||(key==='store'?'未定・相談したい':'—');
      if(!['kind','store','marketingConsent'].includes(key))dd.setAttribute('data-keep-language','');
      row.append(dt,dd);values.append(row);
    }
    localize(values);
    form.hidden=true;confirmation.hidden=false;confirmation.focus();confirmation.scrollIntoView({block:'start',behavior:'instant'});
  });
  edit.addEventListener('click',()=>{payload=null;confirmation.hidden=true;form.hidden=false;form.elements.kind.focus();});
}

if(document.querySelector('#contact-form')){
  const kinds={succession:'M&A・事業承継について',property:'出店物件について',recruit:'採用・応募について'};
  const stores={kuro:'鮨 玄',urayama:'鮨 うら山 本店'};
  const params=new URLSearchParams(location.search);
  setupContact(kinds[params.get('kind')],stores[params.get('store')]);
}
