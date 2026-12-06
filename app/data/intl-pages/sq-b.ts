/**
 * Albanian pages, part B for BurnerProxy (market `sq`): SOCKS5, anonymity,
 * price per GB, Telegram and the United States. Figures come from sq-util.ts.
 */
import type { IntlPage } from '../intl-markets'
import { R, M, D, C, K, S, B, over, facts } from './sq-util'

/** 10 GB at the lowest residential rate, from the util's constant */
const TEN_GB = (Number(R.slice(1)) * 10).toFixed(2)

export const SQ_B: IntlPage[] = [
  {
    market: 'sq',
    slug: 'proxy-socks5',
    group: 'socks5',
    nav: 'Proxy SOCKS5',
    pool: 'datacenter',
    keywords: ['socks5 proxy', 'proxy socks5', 'blej socks5'],
    title: `Socks5 proxy dhe proxy socks5, nga ${D} për GB | BurnerProxy`,
    description: `Socks5 proxy me emër përdoruesi dhe fjalëkalim, HTTP dhe HTTPS në të njëjtën linjë. Pagesë vetëm për GB, regjistrim me email, pa abonim.`,
    h1: 'Socks5 proxy: si të lidhni proxy socks5 në programet tuaja',
    lead: `Çdo linjë e shërbimit punon me protokollin SOCKS5, si dhe me HTTP dhe HTTPS. Hyrja bëhet me emër përdoruesi dhe fjalëkalim, pa listë IP të lejuara dhe pa kufizim për lidhjet njëkohshme. Më poshtë shpjegohet çfarë duhet të dini para konfigurimit.`,
    sections: [
      {
        h2: 'Çfarë është socks5 proxy',
        html: `<p>SOCKS5 është një protokoll proxy që kalon lidhjet e çdo programi, jo vetëm faqet e shfletuesit. Kur e vendosni në një program, ai dërgon trafikun përmes serverit tonë dhe del në internet me një adresë IP të shtetit që keni zgjedhur. Shpesh njerëzit e kërkojnë si <strong>socks5 proxy</strong> ose <strong>proxy socks5</strong>, dhe të dyja shprehjet nënkuptojnë të njëjtin protokoll.</p>`,
      },
      {
        h2: 'Kur të zgjidhni SOCKS5 dhe kur HTTP',
        html: `<p>Protokolli nuk është gjithmonë zgjidhja e parë. Zgjidhni HTTP ose HTTPS kur programi kërkon adresë dhe port për web, siç bëjnë shfletuesit dhe skriptet tuaja me kërkesa web. Zgjidhni SOCKS5 kur programi ka fushë të veçantë për SOCKS5.</p>
<ul>
<li><strong>HTTP dhe HTTPS</strong>: për shfletues, skripte me kërkesa web dhe biblioteka të zakonshme.</li>
<li><strong>SOCKS5</strong>: për programe që nuk janë vetëm web, si klientë të tjerë që kanë fushë për proxy SOCKS5.</li>
</ul>
<p>Chrome dhe Firefox nuk mund të hyjnë në një proxy SOCKS5 me fjalëkalim. Në shfletues, përdorni portin HTTP të së njëjtës linjë. Porti i çdo linjë shfaqet në panel, pranë vetë linjës.</p>`,
      },
      {
        h2: 'Konfigurimi në katër hapa',
        html: `<ol>
<li>Krijoni linjën në panel dhe kopjoni hostin, portin, emrin e përdoruesit dhe fjalëkalimin.</li>
<li>Në programin tuaj zgjidhni tipin SOCKS5 dhe vendosni të dhënat.</li>
<li>Për shfletuesin, përdorni portin HTTP të së njëjtës linjë, jo portin SOCKS5.</li>
<li>Hapni një faqe që tregon adresën IP, dhe kontrolloni që shfaq adresën e pool-it, jo të juajën.</li>
</ol>
<p>Për pool-et rezidenciale dhe mobile shihni <a href="/sq/proxy-rezidencial">proxy rezidencial</a> dhe <a href="/sq/proxy-mobile">proxy mobile</a>. Hapat e regjistrimit dhe të pagesës janë te <a href="/sq/blej-proxy">blej proxy</a>.</p>`,
      },
      {
        h2: 'Çmimi dhe mënyra e pagesës',
        html: `<p>Kur kërkoni «blej socks5», përgjigja është e thjeshtë: SOCKS5 nuk ka çmim të veçantë. Protokolli hyn në çdo linjë, dhe paguani vetëm për GB që kaloni. Trafiku SOCKS5 nga pool-i datacenter nis nga ${D} për GB. Mbushja me kriptomonedhë nis nga ${C}, me kartë nga ${K}, dhe mbushja e parë merr një bonus prej ${B} në bilanc.</p>`,
      },
      {
        h2: 'Rrotullim IP ose sesion me SOCKS5',
        html: `<p>Rrotullimi dhe sesioni janë të disponueshëm në çdo protokoll. Rrotullimi ndryshon adresën IP në çdo kërkesë, ndërsa sesioni mban të njëjtën adresë deri në ${S} minuta. Zgjidhni modalitetin për çdo linjë; çmimi është i njëjti.</p>`,
      },
    ],
    faqs: [
      { q: 'A punon SOCKS5 me Chrome?', a: 'Jo me fjalëkalim. Chrome dhe Firefox nuk hyjnë në SOCKS5 me emër përdoruesi dhe fjalëkalim. Në shfletues përdorni portin HTTP të së njëjtës linjë.' },
      { q: 'A është SOCKS5 më i shpejtë se HTTP?', a: 'Jo domosdoshmërisht. Shpejtësia varet nga pool-i dhe nga rruga e lidhjes, jo nga protokolli. Zgjidhni protokollin sipas programit që përdorni.' },
      { q: 'A e enkripton SOCKS5 trafikun?', a: 'Jo. Protokolli nuk shton enkriptim, dhe shërbimi nuk është VPN.' },
      { q: 'A kërkohet listë e IP-ve të lejuara?', a: 'Jo. Hyrja bëhet vetëm me emër përdoruesi dhe fjalëkalim.' },
      { q: 'Ku gjej portin e SOCKS5?', a: 'Porti shfaqet në panel pranë çdo linjë, së bashku me hostin, emrin e përdoruesit dhe fjalëkalimin.' },
      { q: 'A kushton SOCKS5 shtesë?', a: 'Jo. Protokolli është i përfshirë në çdo linjë, dhe paguani vetëm për GB.' },
      { q: 'A mund ta kombinoj SOCKS5 me rrotullim?', a: 'Po. Rrotullimi ose sesioni zgjidhet për çdo linjë, pavarësisht nga protokolli.' },
    ],
  },
  {
    market: 'sq',
    slug: 'proxy-anonim',
    group: 'anonymous',
    nav: 'Proxy anonim',
    keywords: ['proxy anonim', 'blej proxy anonim'],
    title: 'Proxy anonim: vetëm email, pa dokumente | BurnerProxy',
    description: `Proxy anonim me regjistrim vetëm me email, pa ID dhe pa selfie. Ruajmë GB-të e përdorura, jo faqet që vizitoni. Pagesë për GB me kriptomonedhë ose kartë.`,
    h1: 'Blej proxy anonim pa dokumente: çfarë ruajmë dhe çfarë jo',
    lead: 'Regjistrimi kërkon vetëm një email dhe një fjalëkalim, dhe kjo vlen për çdo shumë. Nuk kërkojmë ID, selfie apo numër telefoni. Më poshtë thuhet qartë çfarë ruajmë, çfarë nuk ruajmë dhe çfarë proxy nuk bën.',
    sections: [
      {
        h2: 'Çfarë do të thotë anonim këtu',
        html: `<p>Fjala <strong>proxy anonim</strong> lidhet më shumë me mënyrën e regjistrimit sesa me fshehjen e trafikut. Llogaria hapet me email dhe fjalëkalim. Nuk kërkohet asnjë dokument, as për shuma të mëdha. Kjo është e dobishme për dikë që ka nevojë për një lidhje të shkurtër, pa u regjistruar me të dhëna personale të plota.</p>`,
      },
      {
        h2: 'Çfarë ruajmë dhe çfarë jo',
        html: `<ul>
<li><strong>Ruajmë</strong>: email-in, GB-të e përdorura për çdo linjë dhe mbushjet tuaja.</li>
<li><strong>Nuk ruajmë</strong>: faqet që keni vizituar dhe përmbajtjen e trafikut.</li>
<li><strong>Nuk kërkojmë</strong>: ID, selfie, numër telefoni, në asnjë shumë.</li>
</ul>
<p>Ruajtja e GB-ve nevojitet për faturim, që bilanci të llogaritet saktë. Pa të nuk mund të dihet sa mbetet në bilanc.</p>`,
      },
      {
        h2: 'Çfarë proxy nuk bën',
        html: `<p>Proxy nuk enkripton trafikun, nuk ndryshon gjurmën digjitale të shfletuesit dhe vepron vetëm në programin ku e vendosni. Nuk është VPN. Adresat IP vijnë nga një pool i përbashkët, pra nuk janë vetëm tuajat. Vetëm emri i përdoruesit dhe fjalëkalimi janë privatë për ju.</p>`,
      },
      {
        h2: 'Përdorni dhe lëreni',
        html: `<p>Nuk ka abonim që duhet anuluar. Mbushni bilancin, përdorni linjën për punën që keni, dhe më pas mund ta lini pa asnjë veprim tjetër. Bilanci i pashpenzuar mbetet në llogari pa skadim, dhe nuk rinovohet asgjë automatikisht. Për çmimin, shihni <a href="/sq/proxy-per-gb">proxy për GB</a>.</p>`,
      },
      {
        h2: 'Mbushja me kriptomonedhë ose kartë',
        html: `<p>Pranojmë Bitcoin, Monero, USDT (në rrjetet TRC20 ose ERC20), Ethereum, Litecoin, USDC dhe Solana. Minimumi për çdo mbushje me kriptomonedhë është ${C}. Me kartë, minimumi është ${K}, me konfirmim 3-D Secure. Bilanci mbahet në dollarë amerikanë. Nuk pranojmë metoda të tjera pagese.</p>
<p>Nëse ju duhet një protokoll tjetër, shihni <a href="/sq/proxy-socks5">socks5 proxy</a>.</p>`,
      },
    ],
    faqs: [
      { q: 'A mund të blej proxy anonim pa llogari?', a: 'Jo. Llogaria me email dhe fjalëkalim është e nevojshme, sepse mbi të mbahet bilanci. Nuk kërkojmë asgjë tjetër.' },
      { q: 'A i shihni faqet që vizitoj?', a: 'Jo. Nuk ruajmë faqet e vizituara dhe as përmbajtjen e trafikut.' },
      { q: 'A më bën proxy anonim plotësisht të padukshëm?', a: 'Jo. Proxy ndërron IP vetëm në programin ku e vendosni, nuk enkripton dhe nuk ndryshon gjurmën e shfletuesit.' },
      { q: 'A kërkoni dokument për shuma më të mëdha?', a: 'Jo. Nuk kërkojmë dokument, selfie ose numër telefoni, as për shuma të mëdha.' },
      { q: 'A mund të paguaj me kartë?', a: 'Po, nga minimumi i kartës, me konfirmim 3-D Secure. Nuk garantojmë që një kartë e veçantë do të funksionojë.' },
      { q: 'A është IP-ja ime e veçantë?', a: 'Jo. IP-të vijnë nga një pool i përbashkët. Vetëm emri i përdoruesit dhe fjalëkalimi janë vetëm për ju.' },
      { q: 'Si të blej proxy anonim me kriptomonedhë?', a: `Hapni llogarinë me email, zgjidhni mbushjen me kriptomonedhë, dërgoni shumën nga ${C} dhe prisni konfirmimin në rrjet.` },
    ],
  },
  {
    market: 'sq',
    slug: 'proxy-per-gb',
    group: 'per-gb',
    nav: 'Proxy për GB',
    pool: 'datacenter',
    keywords: ['proxy per gb', 'proxy për gb', 'çmimi proxy', 'cmimi proxy'],
    title: 'Proxy për GB: paguani vetëm trafikun që përdorni | BurnerProxy',
    description: `Proxy për GB: pagesë vetëm për gigabajtët e përdorur. Datacenter nga ${D} për GB, bilanci nuk skadon, pa abonim. Mbushja me kriptomonedhë nga ${C}.`,
    h1: 'Proxy për GB: çmimi i çdo gigabajti që përdorni',
    lead: 'Me proxy për GB paguani për trafikun që kaloi, jo për një periudhë. Çmimi për GB bie kur bëni një mbushje më të madhe, dhe bilanci juaj nuk skadon. Më poshtë shpjegohet si funksionon, pa tabelë çmimesh.',
    sections: [
      {
        h2: 'Çmimi proxy: nga çfarë varet',
        html: `<p>Shumë njerëz kërkojnë <strong>çmimi proxy</strong> ose <strong>proxy për GB</strong> kur duan të dinë sa kushton trafiku. Disa e shkruajnë pa shenjat diakritike, si <strong>cmimi proxy</strong> dhe <strong>proxy per gb</strong>. Përgjigjja është e thjeshtë: paguani për gigabajtët që kaloni nga lidhja, jo për ditë, javë ose muaj.</p>`,
      },
      {
        h2: 'Nga sa kushtojnë pool-et',
        html: `<ul>
<li><strong>Datacenter</strong>: nga ${D} për GB.</li>
<li><strong>Rezidencial</strong>: nga ${R} për GB, me IP të lidhjeve shtëpiake.</li>
<li><strong>Mobil</strong>: nga ${M} për GB, me IP të operatorëve 4G dhe 5G.</li>
</ul>
<p>Këto janë çmimet më të ulëta të çdo pooli, dhe ato arrihen me mbushje të mëdha. Tabela e plotë shfaqet në panel pasi regjistroheni.</p>`,
      },
      {
        h2: 'Si ulet çmimi për GB',
        html: `<p>Çmimi për GB përcaktohet nga mbushja juaj më e madhe e vetme. Sa më e madhe të jetë një mbushje, aq më i ulët bëhet çmimi për çdo GB. Një çmim i arritur nuk rritet përsëri, edhe nëse më vonë mbushni më pak. Mbushja e parë merr një bonus prej ${B} në bilanc.</p>`,
      },
      {
        h2: 'Minimumi i mbushjes dhe pagesa',
        html: `<p>Çdo mbushje me kriptomonedhë ka minimum ${C}. Me kartë, minimumi është ${K}, me konfirmim 3-D Secure. Pranohen Bitcoin, Monero, USDT, Ethereum, Litecoin, USDC dhe Solana. Bilanci mbahet në dollarë amerikanë, kështu që kursi i monedhës nuk e ndryshon atë pasi zbret në llogari.</p>`,
      },
      {
        h2: 'Pa abonim dhe pa skadim',
        html: `<p>Nuk ka tarifë mujore, nuk ka abonim dhe nuk rinovohet asgjë automatikisht. Nëse një javë nuk e përdorni shërbimin, nuk paguani për atë javë. Bilanci i pashpenzuar mbetet për herën tjetër. Për linjat dhe mënyrën e hapjes shihni <a href="/sq/blej-proxy">blej proxy</a>, dhe për pool-in rezidencial <a href="/sq/proxy-rezidencial">proxy rezidencial</a>.</p>`,
      },
    ],
    faqs: [
      { q: 'A ka një çmim fiks për proxy për GB?', a: 'Jo. Paguani për çdo GB, dhe çmimi bie kur bëni një mbushje më të madhe.' },
      { q: 'Sa kushton proxy për GB në datacenter?', a: `Nga ${D} për GB. Çmimi i plotë, me të gjitha nivelet, shfaqet në panel pasi regjistroheni.` },
      { q: 'A skadon bilanci?', a: 'Jo. Bilanci nuk skadon dhe nuk rinovohet automatikisht.' },
      { q: 'A ka abonim mujor?', a: 'Jo. Nuk ka abonim, dhe nuk ka periudhë që duhet paguar.' },
      { q: 'A jeni më të lirë se të tjerët?', a: 'Nuk pretendojmë të jemi më të lirët. Paguani për GB, dhe mund të krahasoni vetë çmimet e pool-it në panel.' },
      { q: 'A mund të paguaj vetëm kur përdor?', a: 'Po. Shuma zbritet nga bilanci sipas GB-ve që kalojnë nëpër linjë.' },
      { q: 'Cila është mbushja më e vogël?', a: `Me kriptomonedhë, ${C}. Me kartë, ${K}. Çdo mbushje ka minimumin e vet.` },
    ],
  },
  {
    market: 'sq',
    slug: 'proxy-telegram',
    group: 'telegram',
    nav: 'Proxy për Telegram',
    pool: 'datacenter',
    keywords: ['proxy telegram', 'proxy për telegram'],
    title: `Proxy telegram me SOCKS5, nga ${D} për GB | BurnerProxy`,
    description: 'Proxy telegram: aplikacioni lidhet me një IP të shtetit që zgjidhni, me SOCKS5 dhe emër përdoruesi. Pagesë për GB, regjistrim me email, pa abonim.',
    h1: 'Proxy telegram: si ta lidhni Telegram me SOCKS5',
    lead: 'Proxy telegram e lidh aplikacionin tuaj me një IP të shtetit që keni zgjedhur. Telegram pranon SOCKS5 me emër përdoruesi dhe fjalëkalim, dhe ky format është i disponueshëm në çdo linjë të shërbimit. Hapat janë më poshtë.',
    sections: [
      {
        h2: 'Proxy për Telegram: çfarë bën',
        html: `<p>Proxy nuk ndryshon mesazhet dhe nuk shton asgjë në aplikacion. Ai vetëm e drejton lidhjen e Telegram përmes një serveri që del në internet me një IP të vendit që keni zgjedhur. Për një aplikacion bisede, lidhja e qëndrueshme ka më shumë rëndësi sesa rrotullimi. Me sesion, një IP mbahet deri në ${S} minuta. Me rrotullim, IP ndryshon në çdo kërkesë, gjë që nuk i përshtatet një lidhjeje të gjatë.</p>`,
      },
      {
        h2: 'Konfigurimi në Telegram',
        html: `<ol>
<li>Në panel krijoni një linjë në pool-in datacenter dhe kopjoni hostin, portin, emrin e përdoruesit dhe fjalëkalimin.</li>
<li>Hapni cilësimet e Telegram dhe zgjidhni seksionin për proxy.</li>
<li>Shtoni një proxy të tipit SOCKS5 dhe vendosni të dhënat e kopjuara.</li>
<li>Aktivizojeni proxy-n dhe kontrolloni që bisedat ngarkohen.</li>
</ol>
<p>Telegram e kupton protokollin SOCKS5. Për protokollin në përgjithësi shihni <a href="/sq/proxy-socks5">socks5 proxy</a>.</p>`,
      },
      {
        h2: 'Cili pool për Telegram',
        html: `<p>Për përdorim të zakonshëm, pool-i datacenter nga ${D} për GB është pika e nisjes. Mesazhet me tekst janë të vogla, ndërsa fotot, videot dhe skedarët e mëdhenj e rrisin trafikun shumë. Kur ju duhet adresë rezidenciale nga ${R} ose mobile nga ${M}, shihni <a href="/sq/proxy-rezidencial">proxy rezidencial</a> dhe <a href="/sq/proxy-mobile">proxy mobile</a>.</p>`,
      },
      {
        h2: 'Çfarë nuk garantojmë',
        html: `<p>Nuk mund të garantojmë që llogaria juaj e Telegram është e sigurt, dhe as që nuk do të ketë kufizime. Nuk garantojmë arritjen nga çdo rrjet, sepse kjo varet nga ofruesi juaj i internetit. Proxy nuk enkripton trafikun dhe nuk është VPN. Mbushja me kriptomonedhë nis nga ${C}, me kartë nga ${K}.</p>`,
      },
    ],
    faqs: [
      { q: 'Cili proxy duhet për Telegram?', a: 'Proxy me protokollin SOCKS5, me emër përdoruesi dhe fjalëkalim. Telegram e pranon këtë format.' },
      { q: 'A mund të përdor proxy telegram edhe në telefon?', a: 'Po. Telegram ka cilësime për proxy edhe në aplikacionin për telefon, dhe të dhënat e linjës janë të njëjta.' },
      { q: 'Pse sesioni dhe jo rrotullimi?', a: `Rrotullimi ndryshon IP në çdo kërkesë, ndërsa aplikacioni i bisedës ka nevojë për një lidhje të qëndrueshme. Sesioni mban një IP deri në ${S} minuta.` },
      { q: 'A ruhen mesazhet e mia nga shërbimi juaj?', a: 'Jo. Nuk ruajmë përmbajtjen e trafikut, pra as mesazhet. Llogaria juaj e Telegram mbetet në Telegram.' },
      { q: 'A garantoni që Telegram do të punojë?', a: 'Jo. Nuk garantojmë punimin e Telegram në çdo rrjet, sepse kjo varet nga ofruesi juaj i internetit.' },
      { q: 'Sa trafik përdor Telegram?', a: 'Mesazhet me tekst përdorin pak trafik. Fotot, videot dhe skedarët e mëdhenj përbëjnë pjesën më të madhe.' },
      { q: 'A mund ta përdor një linjë në disa pajisje?', a: 'Po. Nuk ka kufizim për lidhjet njëkohshme, por trafiku i të gjitha pajisjeve zbritet nga i njëjti bilanc.' },
    ],
  },
  {
    market: 'sq',
    slug: 'proxy-usa',
    group: 'geo-us',
    nav: 'Proxy USA',
    keywords: ['proxy usa'],
    title: 'Proxy USA: IP amerikane, rezidencial dhe mobil | BurnerProxy',
    description: 'Proxy USA me IP nga Shtetet e Bashkuara: pool-et rezidencial dhe mobil, zgjedhja e shtetit dhe qytetit, pagesë për GB. Regjistrim vetëm me email.',
    h1: 'Proxy USA: zgjidhni shtetin, qytetin dhe pool-in',
    lead: `Proxy USA ju jep adresa IP nga Shtetet e Bashkuara. Pool-i për SHBA ka ${over('US')} adresa IP. Paguani vetëm për GB që kaloni, dhe zgjidhni shtetin, ose qytetin aty ku pool-i e mbulon.`,
    sections: [
      {
        h2: 'Çfarë merrni me proxy USA',
        html: `<p>Në SHBA ofrohen pool-et rezidencial dhe mobil. Pool-i rezidencial përdor adresa të lidhjeve shtëpiake, ndërsa pool-i mobil adresa të operatorëve 4G dhe 5G. Për datacenter, disponueshmëria për secilin vend shfaqet në panel kur krijoni listën, pa u garantuar paraprakisht. Rezidencialët i përshtaten faqeve që presin vizitorë të zakonshëm. Më shumë për pool-et shihni te <a href="/sq/proxy-rezidencial">proxy rezidencial</a> dhe <a href="/sq/proxy-mobile">proxy mobile</a>.</p>`,
      },
      {
        h2: 'Shteti dhe qyteti',
        html: `<p>Shtetin e SHBA-së mund ta zgjidhni në çdo pool. Qytetin e zgjidhni vetëm në pool-in rezidencial, aty ku pool-i e mbulon atë. Në selektorin e targetimit të panelit ndodhen qytete si:</p>
<ul>
<li>Çikago</li>
<li>Majami</li>
<li>Hjuston</li>
<li>Uashington</li>
<li>Atlanta</li>
<li>Dallas</li>
<li>Boston</li>
</ul>
<p>Në qytete të vogla, adresat e lira mund të jenë pak në një moment. Për punë të madhe është më mirë të zgjidhni shtetin.</p>`,
      },
      {
        h2: 'Si lidhet proxy USA',
        html: `<ol>
<li>Regjistrohuni me email dhe fjalëkalim.</li>
<li>Mbushni bilancin: me kriptomonedhë nga ${C}, ose me kartë nga ${K}.</li>
<li>Krijoni linjën, zgjidhni SHBA dhe pool-in, dhe zgjidhni rrotullim ose sesion.</li>
<li>Kopjoni të dhënat. Në shfletues përdorni portin HTTP të linjës, jo SOCKS5.</li>
</ol>`,
      },
      {
        h2: 'Shembull me çmimin për GB',
        html: `<p>Me çmimin më të ulët nga ${R} për GB, 10 GB në pool-in rezidencial kushtojnë $${TEN_GB}. Çmimi bie kur bëni një mbushje më të madhe, dhe llogaritet vetëm mbi GB-të që kaloni, jo mbi mbushjen. Çmimet e pool-it mobil fillojnë nga ${M} për GB.</p>`,
      },
      {
        h2: 'Të dhënat e pool-it',
        html: `${facts([
          ['Shteti', 'Shtetet e Bashkuara (SHBA)'],
          ['Pool-et', 'rezidencial dhe mobil'],
          ['Adresa IP në pool', over('US')],
          ['Hyrja', 'emër përdoruesi dhe fjalëkalim'],
        ])}`,
      },
    ],
    faqs: [
      { q: 'A ka proxy USA me adresa mobile?', a: 'Po. Pool-i mobil ekziston në SHBA dhe përdor adresa të operatorëve 4G dhe 5G. Mund ta zgjidhni në panel kur krijoni linjën.' },
      { q: 'A mund të zgjedh një qytet të caktuar?', a: 'Po, në pool-in rezidencial, aty ku pool-i e mbulon qytetin. Në qytete të vogla mund të ketë pak adresa të disponueshme në një moment.' },
      { q: 'A ka datacenter në SHBA?', a: 'Disponueshmëria e datacenter ndryshon sipas vendit dhe shfaqet në panel kur krijoni listën. Nuk e garantojmë paraprakisht për SHBA.' },
      { q: 'Sa kushton proxy USA?', a: `Paguani për GB: rezidencial nga ${R}, mobil nga ${M}. Çmimi bie me mbushjen më të madhe.` },
      { q: 'Kur e përdor nga Shqipëria, çfarë sheh faqja?', a: 'Adresën e pool-it amerikan. Vetëm programi ku e vendosni proxy-n e përdor këtë adresë.' },
    ],
  },
]
