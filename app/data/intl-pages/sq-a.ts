/**
 * Albanian pages, part A (market `sq`): home, residential, mobile and
 * datacenter. Figures come from sq-util.ts; every sentence is written fresh.
 */
import type { IntlPage } from '../intl-markets'
import { R, M, D, C, K, S, B, over } from './sq-util'

export const SQ_A: IntlPage[] = [
  {
    market: 'sq',
    slug: 'blej-proxy',
    group: 'home',
    nav: 'Blej proxy',
    pool: 'datacenter',
    keywords: ['proxy', 'proksi', 'proxy server', 'blej proxy', 'blej proksi', 'proxy blej'],
    title: 'Proxy me pagesë për GB, për Shqipërinë dhe Kosovën | BurnerProxy',
    description: `Proxy për Shqipërinë dhe Kosovën: IP rezidenciale, mobile ose datacenter, me pagesë vetëm për GB. Regjistrim me email, pagesë me kriptomonedhë ose kartë.`,
    h1: 'Proxy: paguani vetëm për GB-të që përdorni',
    lead: `Proxy është një ndërmjetës. Kërkesat tuaja dalin nga një adresë tjetër IP, dhe faqja që vizitoni e sheh atë adresë, jo tuajën. BurnerProxy e shet këtë shërbim me pagesë për GB. Nuk ka abonim dhe as pagesë që përsëritet. Regjistrimi kërkon vetëm një email.`,
    sections: [
      {
        h2: 'Çfarë është një proxy server',
        html: `<p>Një proxy server merr kërkesën tuaj dhe e dërgon nga një adresë tjetër IP. Shumë njerëz e shkruajnë “proxy server” kur kanë nevojë për një adresë tjetër për skripta, shfletues ose aplikacione. Ne ofrojmë lidhje: çdo lidhje ka adresën e serverit, portin, përdoruesin dhe fjalëkalimin e vet.</p>`,
      },
      {
        h2: 'Pagesa: kriptomonedhë ose kartë',
        html: `<p>Shumë njerëz shkruajnë “blej proxy”, “blej proksi” ose “proxy blej” kur duan të dinë si të paguajnë. Depozitoni në portofol me kriptomonedhë nga ${C} ose me kartë nga ${K}, me verifikim 3-D Secure. Depozitimi i parë merr një bonus prej ${B}. Kredia nuk skadon.</p>`,
      },
      {
        h2: 'Tre lloje lidhjesh, një portofol',
        html: `<p>Nga i njëjti portofol hapni lidhje rezidenciale, mobile ose datacenter. Rezidencialët janë IP-të e lidhjeve shtëpiake, mobilët vijnë nga operatorët celularë 4G dhe 5G, ndërsa datacenter-i vjen nga qendrat e të dhënave. Çmimi fillon: <a href="/sq/proxy-rezidencial">proxy rezidencial</a> nga ${R} për GB, <a href="/sq/proxy-mobile">proxy mobile</a> nga ${M} për GB dhe <a href="/sq/proxy-datacenter">proxy datacenter</a> nga ${D} për GB.</p>`,
      },
      {
        h2: 'Vendi, qyteti dhe pool-i',
        html: `<p>Vendin zgjidhni në çdo listë. Për Shqipërinë numri i IP-ve është ${over('AL')}, dhe ekziston edhe pool mobil. Për Kosovën nuk ka pool mobil, por në pool-in rezidencial mund të zgjidhni Prishtinën, Prizrenin, Pejën ose Mitrovicën, aty ku pool-i i mbulon. Në qytete të vogla mund të ketë pak adresa të disponueshme në një çast.</p>`,
      },
      {
        h2: 'Çfarë ruajmë dhe çfarë jo',
        html: `<ul>
<li><strong>Ruajmë</strong>: emailin, GB-të e përdorura për çdo lidhje dhe depozitimet.</li>
<li><strong>Nuk ruajmë</strong>: faqet që vizitoni dhe përmbajtjen.</li>
<li><strong>Nuk kërkojmë kurrë</strong>: ID, selfie ose numër telefoni, pa marrë parasysh shumën.</li>
</ul>`,
      },
    ],
    faqs: [
      { q: 'Ku mund të blej proxy pa dokumente?', a: `Regjistrimi kërkon vetëm email dhe fjalëkalim. Depozitoni me kriptomonedhë nga ${C} ose me kartë nga ${K}, pa dokumente.` },
      { q: 'A është proxy i njëjtë me VPN?', a: 'Jo. Proxy nuk shifron trafikun, nuk ndryshon gjurmën digjitale të shfletuesit dhe vepron vetëm në programin ku e vendosni.' },
      { q: 'A ka abonim mujor?', a: 'Nuk ka abonim dhe asgjë nuk rinovohet automatikisht.' },
      { q: 'Cilat monedha pranoni?', a: 'Pranojmë Bitcoin, Monero, USDT (TRC20 ose ERC20), Ethereum, Litecoin, USDC dhe Solana. Portofoli mbahet në dollarë amerikanë.' },
      { q: 'A mbështeni në shqip?', a: 'Jo. Mbështetja u përgjigjet kërkesave vetëm në anglisht, me tiketa në panel, dhe përgjigjen e jep njeri.' },
      { q: 'A mund të blej proxy me IP të fiksuar?', a: `Jo. Nuk shesim IP të fiksuar për një përdorues. Adresat vijnë nga një pool i përbashkët, dhe një sesion mban një adresë deri në ${S} minuta.` },
      { q: 'Sa kushton proxy?', a: `Nga ${R} për GB për rezidencial, ${M} për GB për mobile dhe ${D} për GB për datacenter. Çmimi ulet me depozitime më të mëdha.` },
    ],
  },
  {
    market: 'sq',
    slug: 'proxy-rezidencial',
    group: 'residential',
    nav: 'Proxy rezidencial',
    pool: 'residential',
    keywords: ['proxy rezidencial', 'blej proxy rezidencial', 'cmimi proxy rezidencial', 'çmimi proxy rezidencial'],
    title: 'Proxy rezidencial: një punë, një linjë, pastaj harrojeni | BurnerProxy',
    description: `Proxy rezidencial me IP nga lidhjet shtëpiake: zgjidhni vendin, qytetin dhe rotacionin ose sesionin. Paguani për GB, me email dhe kriptomonedhë ose kartë.`,
    h1: 'Proxy rezidencial: IP shtëpiake për vendin që zgjidhni',
    lead: `Një proxy rezidencial del në internet me IP të lidhjeve shtëpiake, prandaj faqja e sheh si një vizitor të zakonshëm nga vendi juaj i zgjedhur. Çmimi fillon nga ${R} për GB, dhe pagesa bëhet vetëm për trafikun e përdorur.`,
    sections: [
      {
        h2: 'Për çfarë përdoret',
        html: `<p>Shumë njerëz kërkojnë “proxy rezidencial” kur duan që një faqe ta shohë si vizitor të zakonshëm të një vendi. Përdorimet më të shpeshta janë:</p>
<ul>
<li>çmimet dhe disponueshmëria në dyqane online;</li>
<li>rezultatet e kërkimit dhe reklamat e një qyteti;</li>
<li>mbledhja e të dhënave publike nga faqe në vende të ndryshme;</li>
<li>kontrolli i asaj që sheh një faqe për njerëzit e një vendi.</li>
</ul>
<p>Për të parë të gjitha llojet e lidhjeve, shihni <a href="/sq/blej-proxy">faqen kryesore</a>.</p>`,
      },
      {
        h2: 'Vendi, qyteti dhe rotacioni',
        html: `<p>Vendin zgjidhni në çdo listë. Në pool-in rezidencial mund të zgjidhni edhe qytetin, aty ku pool-i e mbulon. Për Shqipërinë mund të zgjidhni Tiranën, Durrësin, Shkodrën, Vlorën ose Elbasanin; për Kosovën Prishtinën, Prizrenin, Pejën ose Mitrovicën. Në qytete të vogla, adresat e disponueshme mund të jenë pak në një çast.</p>
<p>Rotacioni ndryshon IP-në në çdo lidhje të re. Sesioni mban të njëjtën adresë nga 1 minutë deri në ${S} minuta. Zgjidhet për çdo listë, me të njëjtin çmim.</p>`,
      },
      {
        h2: 'Si ta blini: katër hapa',
        html: `<p>Kërkimi “blej proxy rezidencial” sjell të njëjtin hap: depozitoni, krijoni lidhjen dhe kopjoni të dhënat.</p>
<ol>
<li>Regjistrohuni me email dhe fjalëkalim.</li>
<li>Depozitoni: kriptomonedhë nga ${C} ose kartë nga ${K}. Depozitimi i parë merr një bonus prej ${B}.</li>
<li>Krijoni një lidhje rezidenciale dhe zgjidhni vendin, qytetin, rotacionin ose sesionin.</li>
<li>Kopjoni adresën, portin, përdoruesin dhe fjalëkalimin te shfletuesi, skripti ose aplikacioni.</li>
</ol>
<p>Te shfletuesi përdorni portin HTTP të lidhjes, sepse Chrome dhe Firefox nuk mund ta autorizojnë SOCKS5 me fjalëkalim.</p>`,
      },
      {
        h2: 'Çmimi për GB',
        html: `<p>Çmimi fillon nga ${R} për GB. Sa më e madhe të jetë shuma e një depozitimi, aq më ulët bie çmimi për GB. Norma e arritur nuk kthehet prapa, dhe tabela e plotë shfaqet në panel pasi të regjistroheni. Kërkimet “cmimi proxy rezidencial” dhe “çmimi proxy rezidencial” pyesin pikërisht këtë: pagesë për GB, pa abonim.</p>`,
      },
      {
        h2: 'Çfarë nuk shesim',
        html: `<p>Nuk shesim IP të fiksuar që i takon vetëm juve. Adresat vijnë nga një pool i përbashkët, dhe sesioni mban një adresë deri në ${S} minuta. Përdoruesi dhe fjalëkalimi janë privatë për llogarinë tuaj. Ky shërbim nuk është VPN: vepron vetëm në programin ku e vendosni.</p>
<p>Për punë me vëllim të madh ose me serverë, shihni <a href="/sq/proxy-datacenter">proxy datacenter</a>; për telefona, <a href="/sq/proxy-mobile">proxy mobile</a>.</p>`,
      },
    ],
    faqs: [
      { q: 'Çfarë është proxy rezidencial?', a: 'Një ndërmjetës që vendoset në programin tuaj. Adresa e daljes është një IP e lidhjes shtëpiake në vendin që keni zgjedhur.' },
      { q: 'A mund të zgjedh qytetin?', a: 'Po, në pool-in rezidencial aty ku mbulohet qyteti. Në listën e panelit shihni cilat qytete janë të disponueshme për vendin e zgjedhur.' },
      { q: 'A skadon kredia?', a: 'Jo. Kredia nuk skadon dhe nuk ka rinovim.' },
      { q: 'Sa zgjat një sesion?', a: `Nga 1 minutë deri në ${S} minuta. Pas kësaj adresa ndryshon.` },
      { q: 'A është IP-ja ime e vetme?', a: 'Jo. Adresat vijnë nga pool i përbashkët, dhe nuk garantojmë që askush tjetër të mos e përdorë atë adresë.' },
      { q: 'Me çfarë paguhet?', a: `Me kriptomonedhë nga ${C} ose me kartë nga ${K}, me 3-D Secure.` },
      { q: 'A ka API?', a: 'Po. Çdo gjë që bën paneli mund ta bëni edhe me API.' },
    ],
  },
  {
    market: 'sq',
    slug: 'proxy-mobile',
    group: 'mobile',
    nav: 'Proxy mobil',
    pool: 'mobile',
    keywords: ['proxy mobile', 'proxy 5g', 'proxy mobil', 'proxy 4g', '4g proxy', 'blej proxy mobil'],
    title: 'Proxy mobile 4G dhe 5G: IP celulare për një punë të vetme | BurnerProxy',
    description: `Proxy mobile me IP nga operatorët celularë 4G dhe 5G, në vendet ku ekziston pool mobil. Rotacion ose sesion, pagesë për GB, regjistrim me email.`,
    h1: 'Proxy mobile: IP nga operatorët celularë 4G dhe 5G',
    lead: `Një proxy mobile del në internet me IP të operatorëve celularë, prandaj shërbimi që pret një telefon e sheh si telefon. Çmimi fillon nga ${M} për GB, dhe pagesa bëhet vetëm për trafikun e përdorur.`,
    sections: [
      {
        h2: 'Proxy mobil: kur shërbimi pret një telefon',
        html: `<p>Disa shërbime i trajtojnë lidhjet sipas llojit të rrjetit, dhe për to lidhja celulare duket më e natyrshme. Për këtë rast ekziston proxy mobil, me adresa nga operatorët celularë. Për teste të versioneve mobile të faqeve dhe kontrolle reklamash brenda aplikacioneve, ky është lloji i duhur. Për punë më të thjeshtë shihni <a href="/sq/proxy-rezidencial">proxy rezidencial</a> ose <a href="/sq/proxy-datacenter">proxy datacenter</a>. Nuk premtojmë që një faqe do t'ju pranojë.</p>`,
      },
      {
        h2: '4G dhe 5G: çfarë merrni',
        html: `<p>Shumë njerëz e kërkojnë si “proxy 5g”, të tjerë si “proxy 4g” ose “4g proxy”. Të dyja gjeneratat janë në të njëjtin pool dhe kanë të njëjtin çmim për GB.</p>
<p>Mbulimi ndryshon sipas vendit. Për Shqipërinë ekziston pool mobil; për Kosovën nuk ekziston, prandaj aty përdorni pool-in rezidencial. Lista e vendeve me pool mobil shfaqet në panel.</p>`,
      },
      {
        h2: 'Rotacioni ose sesioni',
        html: `<p>Rotacioni ndryshon IP-në në çdo lidhje të re. Sesioni mban të njëjtën adresë deri në ${S} minuta, dhe është zgjedhja e natyrshme për rrjedha pune me hyrje në llogari. Zgjedhja bëhet për çdo listë, me të njëjtin çmim. Adresat janë nga pool-i i përbashkët, prandaj nuk janë fikse.</p>`,
      },
      {
        h2: 'Çmimi dhe lidhja e re',
        html: `<p>Çmimi fillon nga ${M} për GB, dhe ulet kur depozitoni shuma më të mëdha në një herë. Një lidhje e re mobile hapet kur portofoli ka rreth 1 GB kredi mobile. Depozitoni me kriptomonedhë nga ${C} ose me kartë nga ${K}. Ata që shkruajnë “blej proxy mobil” gjejnë këtu të njëjtën përgjigje: pagesë për GB, pa abonim.</p>`,
      },
      {
        h2: 'Privatësia e llogarisë',
        html: `<p>Mbahen vetëm email-i, sasia e GB-ve për çdo lidhje dhe historia e depozitimeve. Faqet e vizituara nuk mbahen, as përmbajtja e tyre. Regjistrimi kërkon vetëm email dhe fjalëkalim.</p>`,
      },
    ],
    faqs: [
      { q: 'Sa kushton proxy mobile?', a: `Nga ${M} për GB. Çmimi ulet me depozitime më të mëdha, dhe pagesa bëhet vetëm për GB-të e përdorura.` },
      { q: 'A ka proxy mobile në Kosovë?', a: 'Jo. Pool-i mobil ekziston për Shqipërinë, por jo për Kosovën. Për Kosovën përdorni pool-in rezidencial.' },
      { q: 'A mund të zgjedh qytetin me proxy mobile?', a: 'Qytetin nuk e premtojmë për pool-in mobil. Zgjidhni vendin, dhe kontrolloni në panel cilat vende kanë pool mobil.' },
      { q: 'Cili është ndryshimi mes 4G dhe 5G?', a: 'Të dyja janë në të njëjtin pool dhe kushtojnë njësoj për GB. Nuk ka pagesë shtesë për 5G.' },
      { q: 'A ka pagesë mujore?', a: 'Jo. Nuk ka pagesë mujore dhe nuk rinovohet asgjë automatikisht.' },
      { q: 'Kriptomonedhë ose kartë?', a: `Minimumi për kriptomonedhën është ${C}, dhe për kartën ${K}.` },
    ],
  },
  {
    market: 'sq',
    slug: 'proxy-datacenter',
    group: 'datacenter',
    nav: 'Proxy datacenter',
    pool: 'datacenter',
    keywords: ['proxy datacenter', 'proxy datacentër', 'blej proxy datacenter'],
    title: 'Proxy datacenter për GB: përdoreni sot, harrojeni nesër | BurnerProxy',
    description: `Proxy datacenter me IP nga qendrat e të dhënave, për punë me vëllim të madh. Mbulimi shfaqet live kur krijoni listën, pagesë për GB, regjistrim me email.`,
    h1: 'Proxy datacenter: IP nga qendrat e të dhënave, pagesë për GB',
    lead: `Një proxy datacentër jep IP nga qendra të dhënash dhe jo nga lidhje shtëpiake. Përdoret për punë automatike dhe për vëllim trafiku. Nga ${D} për GB, pa abonim, me kriptomonedhë ose kartë.`,
    sections: [
      {
        h2: 'Kur ka kuptim proxy datacenter',
        html: `<p>Proxy datacenter ka kuptim për skripta, testime të API-ve dhe mbledhje të dhënash, ku ka më shumë rëndësi çmimi për GB sesa pamja e një shtëpie. Kërkimi “blej proxy datacenter” sjell të njëjtin hap: depozito, krijo lidhjen dhe kopjo të dhënat. Kërkimi shkruhet edhe “proxy datacentër”, me ë, dhe të dyja formave u shërben e njëjta faqe.</p>
<p>Nëse ju nevojitet një adresë shtëpie, shihni <a href="/sq/proxy-rezidencial">proxy rezidencial</a>.</p>`,
      },
      {
        h2: 'Mbulimi sipas vendit',
        html: `<p>Mbulimi i datacenter-it ndryshon nga vendi në vend dhe shfaqet live kur krijoni një listë. Nuk premtojmë pool datacenter për një vend të caktuar, as për Shqipërinë apo Kosovën. Për kërkesa që kanë nevojë për vende të ndryshme, <a href="/sq/blej-proxy">faqja kryesore</a> përmbledh çfarë ofrojmë në çdo pool.</p>`,
      },
      {
        h2: 'Lidhja: protokollet dhe kufijtë',
        html: `<ul>
<li>HTTP, HTTPS dhe SOCKS5, me login dhe fjalëkalim;</li>
<li>nuk ka listë IP të lejuara;</li>
<li>një linjë datacenter ka një tavan për lidhjet e hapura; për një punë të madhe hapni edhe një linjë.</li>
</ul>
<p>Porti i secilës lidhje shfaqet në panel. Me shfletuesit Chrome apo Firefox, SOCKS5 me fjalëkalim nuk hyn, prandaj përdorni portin HTTP.</p>`,
      },
      {
        h2: 'Rotacioni, sesioni dhe çmimi',
        html: `<p>Rotacioni ndryshon IP-në për çdo lidhje të re, ndërsa sesioni mban një adresë deri në ${S} minuta. Pagesa është për GB: çmimi fillon nga ${D} për GB dhe bie me depozitimet më të mëdha. Depozitoni me kriptomonedhë nga ${C} ose me kartë nga ${K}, me një bonus prej ${B} në depozitimin e parë.</p>`,
      },
      {
        h2: 'Çfarë nuk shesim',
        html: `<p>Nuk shesim një server që e menaxhoni vetë. Lidhja është pjesë e pool-it, IP-ja ndryshon në rotacion dhe mbetet e njëjtë në sesion. Nuk ka pako të parapaguara: kredia është gjendje në llogari dhe nuk skadon.</p>`,
      },
    ],
    faqs: [
      { q: 'Çfarë është një proxy datacenter?', a: 'Një ndërmjetës me IP nga qendrat e të dhënave, jo nga lidhje shtëpiake. Përdoret për punë automatike dhe për vëllim trafiku të madh.' },
      { q: 'A është datacenter i njëjtë me rezidencial?', a: `Jo. Adresa rezidenciale i përket lidhjes shtëpiake, ndërsa datacenter i përket një qendre të dhënash. Çmimet janë të ndryshme: ${R} për GB për rezidencial, ${D} për GB për datacenter.` },
      { q: 'A mund të zgjedh vendin?', a: 'Po. Vendet për datacenter ndryshojnë dhe shfaqen live kur krijoni listën.' },
      { q: 'A ka pagesë mujore?', a: 'Jo. Paguani vetëm për GB-të, pa rinovim dhe pa periudhë qiraje.' },
      { q: 'A ka API?', a: 'Po. Çdo veprim nga paneli mund të bëhet edhe me API. Ekziston edhe programi për rishitës.' },
      { q: 'Me çfarë paguhet datacenter?', a: `Me kriptomonedhë nga ${C} ose me kartë nga ${K}.` },
    ],
  },
]
