/**
 * Slovenian pages for BurnerProxy, part A: the buying page, residential,
 * mobile 4G/5G and datacenter. Figures come from sl-util.ts.
 */
import type { IntlPage } from '../intl-markets'
import { R, M, D, C, K, S, B, facts } from './sl-util'

export const SL_A: IntlPage[] = [
  {
    market: 'sl',
    slug: 'kupi-proxy',
    group: 'home',
    nav: 'Kupi proxy',
    pool: 'datacenter',
    keywords: ['proxy', 'proksi', 'proxy server', 'proksi server', 'proxy strežnik', 'proxy cena', 'anonimno surfanje', 'proxy checker', 'test proxy', 'kupiti proxy', 'kupi proxy', 'kaj je proxy', 'kako nastaviti proxy'],
    title: 'Kupi proxy: plačilo na GB, kripto ali kartica | BurnerProxy',
    description: 'Kupite proxy in plačajte samo porabljene GB. Račun odprete z e-poštnim naslovom in geslom, polnite s kriptovaluto ali kartico, dokumentov ne potrebujete.',
    h1: 'Kupi proxy: plačilo za porabljene GB, brez dokumentov',
    lead: 'Proxy kupite tako, da na račun dodate denar in odprete linijo. Plačate samo GB, ki jih porabite. Kredit ne poteče, nobena naročnina se ne obnavlja, za registracijo pa potrebujete le e-poštni naslov in geslo.',
    sections: [
      {
        h2: 'Kaj je proxy in za kaj ga uporabite',
        html: `<p>Proxy je vmesni strežnik. Vaš promet gre prek njega, zato stran, ki jo obiščete, vidi naslov proxyja, ne vašega. Iskalci pogosto pišejo proxy strežnik, proxy server, proksi server ali samo proxy, mislijo pa isto. Uporabniki ga največkrat uporabljajo za avtomatizacijo, zbiranje javnih podatkov, preverjanje oglasov in delo z več računi.</p>
<p>Proxy ne šifrira prometa in ne spremeni prstnega odtisa brskalnika. Deluje samo v programu, v katerem ga nastavite. Če potrebujete naslov iz domačega priključka, glejte <a href="/sl/rezidencni-proxy">rezidenčni proxy</a>. Za strežniški naslov je tu <a href="/sl/datacenter-proxy">datacenter proxy</a>.</p>`,
      },
      {
        h2: 'Proxy cena in plačilo na GB',
        html: `<p>Plačate samo GB, ki jih porabite. Naročnine ni in nič se ne obnavlja. Izhodiščne cene so:</p>
${facts([
  ['Rezidenčni pool', `od ${R} za GB`],
  ['Mobilni pool', `od ${M} za GB`],
  ['Podatkovni center', `od ${D} za GB`],
  ['Kriptovaluta', `od ${C} pri vsakem polnjenju`],
  ['Kartica', `od ${K} pri vsakem polnjenju`],
])}
<p>Cena na GB pade, ko je vaše največje posamezno polnjenje višje. Stopnja, ki ste jo enkrat dosegli, se ne vrne navzgor. Cenik v celoti je v nadzorni plošči po prijavi, zato ga na tej strani ne prikazujemo.</p>`,
      },
      {
        h2: 'Anonimno surfanje brez dokumentov',
        html: `<p>Za registracijo potrebujete e-poštni naslov in geslo. Pri nobenem znesku ne zahtevamo osebnega dokumenta, selfija ali telefonske številke.</p>
<p>Strani, ki jih obiščete, vidijo naslov proxyja. Hranimo e-poštni naslov, porabljene GB po liniji in vaša polnjenja. Obiskanih strani in vsebine ne hranimo. Za trajno sejo, ki drži isti naslov, glejte <a href="/sl/rezidencni-proxy">rezidenčni proxy</a>.</p>`,
      },
      {
        h2: 'Kripto ali kartica za polnjenje',
        html: `<p>Denarnico polnite s kriptovalutami Bitcoin, Monero, USDT (TRC20 ali ERC20), Ethereum, Litecoin, USDC ali Solana. Stanje na računu je v ameriških dolarjih.</p>
<p>Pri kriptovaluti je najmanjše polnjenje ${C}. S plačilno kartico je najmanjše polnjenje ${K}, plačilo pa potrdite s preverjanjem 3-D Secure. Pri prvem polnjenju dobite ${B} dodatnega kredita.</p>`,
      },
      {
        h2: 'Kupiti proxy v štirih korakih',
        html: `<ol>
<li>Ustvarite račun z e-poštnim naslovom in geslom.</li>
<li>Na račun dodajte denar s kriptovaluto ali kartico.</li>
<li>V nadzorni plošči odprite linijo. Izberete državo, rotacijo ali trajno sejo in protokol.</li>
<li>V svoj program vpišite gostitelja, vrata, uporabniško ime in geslo.</li>
</ol>
<p>Linija deluje prek HTTP, HTTPS in SOCKS5. Veliko dela? Odprite še eno linijo. Chrome in Firefox ne moreta prijaviti SOCKS5 proxyja z geslom, zato v brskalniku uporabite HTTP vrata iste linije. Vrata so prikazana ob vsaki liniji v nadzorni plošči. Za protokol SOCKS5 glejte <a href="/sl/socks5-proxy">socks5 proxy</a>.</p>`,
      },
      {
        h2: 'Kako nastaviti proxy in preveriti naslov',
        html: `<p>Najkrajši način je ukazna vrstica. Zamenjajte podatke s svojimi iz nadzorne plošče:</p>
<pre>curl -x http://uporabnik:geslo@gostitelj:vrata https://example.com</pre>
<p>Ljudje pogosto iščejo „proxy checker“ ali „test proxy“. Orodja za test na tej strani nimamo. Ko je proxy nastavljen, odprite katerokoli stran, ki prikazuje vaš IP naslov. Tam vidite nov naslov in državo, ki ju vidijo strani, ki jih obiščete.</p>`,
      },
    ],
    faqs: [
      {
        q: 'Ali je proxy isto kot VPN?',
        a: 'Ne. Proxy pošlje promet ene aplikacije prek naslova proxyja. Ne šifrira prometa in ne spremeni prstnega odtisa brskalnika, zato ga ne gre enačiti z VPN.',
      },
      {
        q: 'Kako kupim proxy?',
        a: `Ustvarite račun z e-poštnim naslovom in geslom, dodajte denar s kriptovaluto od ${C} ali kartico od ${K} in odprite linijo v nadzorni plošči.`,
      },
      {
        q: 'Ali kredit poteče?',
        a: 'Ne. Kredit na računu nima roka poteka, nobena naročnina pa se ne obnavlja.',
      },
      {
        q: 'Ali potrebujem osebni dokument?',
        a: 'Ne. Za registracijo sta potrebna le e-poštni naslov in geslo. Pri nobenem znesku ne zahtevamo osebnih dokumentov.',
      },
      {
        q: 'Ali lahko uporabljam SOCKS5?',
        a: 'Da. Linija deluje prek HTTP, HTTPS in SOCKS5 z uporabniškim imenom in geslom. Za brskalnik uporabite HTTP vrata iz nadzorne plošče.',
      },
      {
        q: 'Ali obstaja proxy za Slovenijo?',
        a: 'Pokritost za izbrano državo, tudi za Slovenijo, je prikazana v nadzorni plošči, ko ustvarite linijo. Števila IP naslovov za Slovenijo ne objavljamo.',
      },
    ],
  },
  {
    market: 'sl',
    slug: 'rezidencni-proxy',
    group: 'residential',
    nav: 'Rezidenčni proxy',
    pool: 'residential',
    keywords: ['rezidenčni proxy', 'scraping proxy', 'kupiti rezidenčni proxy', 'rotacijski proxy', 'menjava ip'],
    title: 'Rezidenčni proxy: nov IP ali trajna seja | BurnerProxy',
    description: `Rezidenčni proxy z IP naslovi domačih priključkov. Rotacija pri vsaki novi povezavi ali trajna seja do ${S} minut, plačilo na GB, brez dokumentov.`,
    h1: 'Rezidenčni proxy: IP naslovi domačih priključkov',
    lead: `Rezidenčni proxy uporablja IP naslove domačih priključkov. Rotacija vzame nov naslov pri vsaki novi povezavi, trajna seja pa drži isti naslov od 1 do ${S} minut. Plačate samo porabljene GB.`,
    sections: [
      {
        h2: 'Rotacija in trajna seja',
        html: `<p>Pri rotaciji dobi vsaka nova povezava nov naslov iz rezidenčnega poola. Trajna seja (sticky session) uporabi isti naslov toliko časa, kolikor izberete, najdlje ${S} minut. Potem se seja zamenja.</p>
<p>Obe možnosti izberete v seznamu linij. Izbira med njima je povsem vaša, cena na GB pa je enaka. Statičnih IP naslovov ne prodajamo.</p>`,
      },
      {
        h2: 'Scraping proxy za spletno strganje',
        html: `<p>Pri spletnem strganju (scraping) zbirate javne strani, cene ali oglase. Pri velikem številu zahtev je rotacija praktična, ker se naslov menja sam. Kadar spletno mesto zahteva isto sejo za več korakov, izberite trajno sejo in nastavite čas.</p>
<p>Pogoje spletnega mesta, ki ga zbirate, preberite sami. Za njihovo spoštovanje ste odgovorni vi. Če potrebujete strežniški naslov, glejte <a href="/sl/datacenter-proxy">datacenter proxy</a>.</p>`,
      },
      {
        h2: 'Kupiti rezidenčni proxy in plačati GB',
        html: `<p>Kupiti rezidenčni proxy pomeni dodati denar na račun in odpreti linijo v rezidenčnem poolu. Izhodiščna cena je od ${R} za GB. Večje polnjenje cenu na GB zniža, stopnja pa se ne vrne navzgor.</p>
<p>Kripto polnjenje začne pri ${C}, s kartico pri ${K}. Na prvo polnjenje dobite ${B} več kredita. Kredit ne poteče. Vse tipe in cene primerjate na strani <a href="/sl/kupi-proxy">kupi proxy</a>.</p>`,
      },
      {
        h2: 'Menjava IP: samodejno pri vsaki novi povezavi',
        html: `<p>Menjava IP poteka samodejno. Pri rotaciji vam ni treba nič klikati, saj se naslov zamenja pri vsaki novi povezavi. Če želite isti naslov za daljši čas, izberite trajno sejo.</p>`,
      },
      {
        h2: 'Država in mesto',
        html: `<p>Državo izberete v rezidenčnem poolu. Mesto izberete tam, kjer pool pokriva mesto. V manjših krajih je v določenem trenutku morda manj naslovov na voljo. Za domačo državo glejte <a href="/sl/proxy-slovenija">proxy Slovenija</a>.</p>`,
      },
      {
        h2: 'Rotacijski proxy: samo IPv4',
        html: `<p>Vsi izhodi so IPv4. IPv6 naslovov ne ponujamo, zato mora vaš program ali strežnik delati z IPv4.</p>
<p>Linija deluje prek HTTP, HTTPS in SOCKS5 z uporabniškim imenom in geslom. Za delo ne potrebujete seznama dovoljenih IP naslovov. Večje delo razdelite na več linij.</p>`,
      },
    ],
    faqs: [
      {
        q: 'Ali je rezidenčni proxy isto kot datacenter proxy?',
        a: 'Ne. Rezidenčni naslovi prihajajo iz domačih priključkov, datacenter pa iz strežniških podatkovnih centrov. Izberite glede na to, kaj pričakuje spletno mesto.',
      },
      {
        q: 'Kako dolgo ostane isti IP?',
        a: `Pri rotaciji se naslov menja pri vsaki novi povezavi. Pri trajni seji ostane isti najdlje ${S} minut, nato se seja konča.`,
      },
      {
        q: 'Ali lahko dobim statični IP?',
        a: `Statičnih IP naslovov ne prodajamo. Najdaljša trajna seja traja ${S} minut.`,
      },
      {
        q: 'Ali lahko izberem mesto?',
        a: 'Mesto je na voljo tam, kjer rezidenčni pool pokriva mesto. V manjših krajih je naslovov lahko manj.',
      },
      {
        q: 'Ali za registracijo potrebujem dokument?',
        a: 'Ne. Registracija zahteva le e-poštni naslov in geslo, tudi pri večjih polnjenjih.',
      },
      {
        q: 'Kako nastavim rezidenčni proxy v programu?',
        a: 'V program vpišete gostitelja, vrata, uporabniško ime in geslo iz nadzorne plošče. Za brskalnik, ki ne podpira SOCKS5 z geslom, uporabite HTTP vrata.',
      },
    ],
  },
  {
    market: 'sl',
    slug: 'mobilni-proxy-4g',
    group: 'mobile',
    nav: 'Mobilni proxy 4G',
    pool: 'mobile',
    keywords: ['4g proxy', '5g proxy', 'mobilni proxy', 'mobilni proksi', 'mobilni proxy 4g', '4g proksi'],
    title: '4G proxy: mobilni IP operaterjev | BurnerProxy',
    description: `4G proxy z naslovi mobilnih operaterjev, pool za 4G in 5G. Plačilo na GB, polnjenje s kriptovaluto od ${C} ali kartico od ${K}, brez naročnine.`,
    h1: '4G proxy: naslovi mobilnih operaterjev za 4G in 5G',
    lead: `Mobilni proxy pošilja promet prek naslovov mobilnih operaterjev v omrežjih 4G in 5G. Uporabite ga tam, kjer se pričakuje promet iz telefona. Izhodiščna cena je od ${M} za GB, plačate pa samo porabljene GB.`,
    sections: [
      {
        h2: 'Kaj je mobilni proxy',
        html: `<p>Mobilna linija uporablja naslove, ki jih dodeljujejo mobilni operaterji. Promet teče prek omrežja 4G ali 5G, ne prek domačega priključka ali strežnika v podatkovnem centru.</p>
<p>Mobilni pool obstaja tudi za Slovenijo. Za rezidenčne naslove glejte <a href="/sl/rezidencni-proxy">rezidenčni proxy</a>, za strežnike pa <a href="/sl/datacenter-proxy">datacenter proxy</a>.</p>`,
      },
      {
        h2: '4G proxy in 5G proxy',
        html: `<p>Iskalci pogosto vpišejo „4G proxy“ ali „5G proxy“. Pool pokriva obe vrsti omrežij. Katero omrežje dobite v posamezni seji, je odvisno od operaterja in trenutne zasedenosti. Ljudje pišejo tudi 4g proksi, mislijo pa isto.</p>
<p>Hitrosti ne obljubljamo. Izmerite jo v svojem programu.</p>`,
      },
      {
        h2: 'Mobilni proxy 4G: odprtje linije',
        html: `<p>Mobilno linijo odprete, ko je na računu približno 1 GB mobilnega kredita. Pod tem pragom linije ne morete odpreti. Kredit ne poteče in naročnine ni.</p>
<p>Gostitelja, vrata, uporabniško ime in geslo najdete v nadzorni plošči pri vsaki liniji. Trajna seja lahko drži isti naslov do ${S} minut, rotacija pa menja naslov pri vsaki novi povezavi.</p>`,
      },
      {
        h2: 'Mobilni proksi: cena in polnjenje',
        html: `<p>Izhodiščna cena mobilnega poola je od ${M} za GB. Cena na GB pade, ko je vaše največje posamezno polnjenje višje, stopnja pa ostane veljavna, ko jo dosežete.</p>
<p>Polnite s kriptovaluto od ${C} ali s kartico od ${K}. Na prvo polnjenje dobite ${B} več kredita.</p>`,
      },
      {
        h2: 'Kdaj izbrati mobilni pool',
        html: `<p>Mobilni pool izberete, kadar spletno mesto pričakuje mobilni promet. Če mobilni naslov ni potreben, je pogosto dovolj rezidenčni pool na strani <a href="/sl/rezidencni-proxy">rezidenčni proxy</a>. Razlika je v vrsti naslova, ne v nastavitvah.</p>`,
      },
      {
        h2: 'Protokoli in brskalnik',
        html: `<p>Linija deluje prek HTTP, HTTPS in SOCKS5, z uporabniškim imenom in geslom. Chrome in Firefox ne moreta prijaviti SOCKS5 z geslom, zato v brskalniku uporabite HTTP vrata iz nadzorne plošče.</p>
<p>Za protokol SOCKS5 glejte <a href="/sl/socks5-proxy">socks5 proxy</a>. Za nakup in cene glejte <a href="/sl/kupi-proxy">kupi proxy</a>.</p>`,
      },
    ],
    faqs: [
      {
        q: 'Kdaj lahko odprem mobilno linijo?',
        a: 'Ko je na računu približno 1 GB mobilnega kredita. Pod tem pragom linije ne morete odpreti.',
      },
      {
        q: 'Ali je mobilni pool na voljo v Sloveniji?',
        a: 'Da, mobilni pool obstaja tudi za Slovenijo. Števila IP naslovov za Slovenijo ne objavljamo.',
      },
      {
        q: 'Ali lahko izberem 5G?',
        a: 'Pool vključuje omrežja 4G in 5G. Katero omrežje dobite v določeni seji, je odvisno od operaterja.',
      },
      {
        q: 'Kako hiter je mobilni proxy?',
        a: 'Hitrosti ne obljubljamo. Izmerite jo v svojem programu z zahtevo na izbrano stran.',
      },
      {
        q: 'Kolikšna je cena?',
        a: `Izhodiščna cena je od ${M} za GB. Višja polnjenja znižajo ceno na GB, cenik pa je v nadzorni plošči.`,
      },
      {
        q: 'Ali lahko uporabim trajno sejo?',
        a: `Da. Trajna seja drži isti naslov od 1 do ${S} minut.`,
      },
    ],
  },
  {
    market: 'sl',
    slug: 'datacenter-proxy',
    group: 'datacenter',
    nav: 'Datacenter proxy',
    pool: 'datacenter',
    keywords: ['datacenter proxy', 'datacenter proksi', 'kupiti datacenter proxy', 'podatkovni center proxy'],
    title: 'Datacenter proxy: strežniški IP, plačilo na GB | BurnerProxy',
    description: `Datacenter proxy iz podatkovnih centrov. Izhodiščna cena od ${D} za GB, rotacija ali trajna seja do ${S} minut, polnjenje s kriptovaluto ali kartico.`,
    h1: 'Datacenter proxy: strežniški naslovi, plačilo za porabljene GB',
    lead: `Datacenter proxy uporablja naslove iz podatkovnih centrov. Izberete ga, kadar vam ustreza strežniški naslov in ne domači priključek. Pri strežniškem poolu začnete pri ${D} za GB.`,
    sections: [
      {
        h2: 'Kaj je datacenter proxy',
        html: `<p>Podatkovni center je prostor, v katerem stojijo strežniki. Naslovi iz tega poola ne prihajajo iz domačih priključkov, zato so drugačni od rezidenčnih. Če potrebujete domači naslov, glejte <a href="/sl/rezidencni-proxy">rezidenčni proxy</a>.</p>
<p>Strežniški pool je primeren za skripte, ki tečejo na strežniku, in za avtomatizirane zahteve, kjer domači naslov ni potreben.</p>`,
      },
      {
        h2: 'Kupiti datacenter proxy za skripte',
        html: `<p>Kupiti datacenter proxy pomeni odpreti linijo v strežniškem poolu in proxy vpisati v skripto ali program. V ukazni vrstici izgleda takole:</p>
<pre>curl --proxy socks5://uporabnik:geslo@gostitelj:vrata https://example.com</pre>
<p>Gostitelj, vrata, uporabniško ime in geslo so v nadzorni plošči pri vsaki liniji. Linija deluje prek HTTP, HTTPS in SOCKS5.</p>`,
      },
      {
        h2: 'Podatkovni center proxy: država in pokritost',
        html: `<p>Pokritost po državah se spreminja. Prikazana je v nadzorni plošči, ko ustvarite linijo, zato je to zanesljiv vir za izbrano državo.</p>
<p>Za določeno državo strežniškega poola ne obljubljamo. Če je v seznamu na voljo, ga izberete pri izdelavi linije.</p>`,
      },
      {
        h2: 'Cena strežniškega poola',
        html: `<p>Izhodiščna cena strežniškega poola je ${D} za GB. Višje polnjenje cenu na GB zniža, stopnja, ki jo enkrat dosežete, pa ostane veljavna.</p>
<p>Polnite s kriptovaluto od ${C} ali s kartico od ${K}. Kredit ne poteče in naročnina se ne obnavlja. Primerjavo vseh poolov najdete na strani <a href="/sl/kupi-proxy">kupi proxy</a>.</p>`,
      },
      {
        h2: 'Datacenter proksi, rotacija in trajna seja',
        html: `<p>Datacenter proksi lahko deluje z rotacijo, ki vzame nov naslov pri vsaki novi povezavi, ali s trajno sejo. Trajna seja drži isti naslov najdlje ${S} minut.</p>
<p>Izbira med njima je v seznamu linij, cena na GB pa je enaka.</p>`,
      },
      {
        h2: 'Ni na voljo: IPv6 in statični IP',
        html: `<p>Vsi izhodi so IPv4. IPv6 ne ponujamo. Statičnih IP naslovov ne prodajamo, najdaljša trajna seja traja ${S} minut.</p>
<p>Linije delujejo prek HTTP, HTTPS in SOCKS5 z uporabniškim imenom in geslom. Za SOCKS5 glejte <a href="/sl/socks5-proxy">socks5 proxy</a>.</p>`,
      },
    ],
    faqs: [
      {
        q: 'Ali je datacenter proxy isto kot rezidenčni?',
        a: 'Ne. Strežniški naslovi prihajajo iz podatkovnih centrov, rezidenčni pa iz domačih priključkov. Izberite glede na to, kaj pričakuje spletno mesto.',
      },
      {
        q: 'Ali za Slovenijo obstaja strežniški pool?',
        a: 'Za določeno državo ne obljubljamo strežniškega poola. Pokritost je prikazana v nadzorni plošči ob ustvarjanju linije.',
      },
      {
        q: 'Kako vpišem proxy v skripto?',
        a: 'Vpišete gostitelja, vrata, uporabniško ime in geslo iz nadzorne plošče. Primer z ukazno vrstico je na tej strani.',
      },
      {
        q: 'Kaj pomeni plačilo na GB?',
        a: 'Plačate samo GB, ki jih porabite. Naročnine ni, nič se ne obnavlja, kredit ne poteče.',
      },
      {
        q: 'Ali lahko uporabim IPv6?',
        a: 'Ne. Vsi izhodi so IPv4.',
      },
      {
        q: 'Ali je število hkratnih povezav omejeno?',
        a: 'Da, linija datacenter ima zgornjo mejo. Pred velikim delom vprašajte ali odprite še eno linijo, ki ima svojo.',
      },
    ],
  },
]
