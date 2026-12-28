/**
 * Latvian pages, part A (BurnerProxy, 2026-12-06): the buying page, the residential,
 * mobile and datacenter pages. Prices, minimums, sticky limit and bonus come from lv-util.ts.
 */
import type { IntlPage } from '../intl-markets'
import { R, M, D, C, K, S, B } from './lv-util'

export const LV_A: IntlPage[] = [
  {
    market: 'lv',
    slug: 'proxy-pirkt',
    group: 'home',
    nav: 'Proxy',
    pool: 'datacenter',
    keywords: ['proxy', 'proksi', 'proxy serveris', 'proksi serveris', 'kas ir proxy', 'premium proxy', 'latvijas proxy', 'proxy pirkt', 'iegādāties proxy', 'proxy ar karti', 'proxy ar kriptovalūtu'],
    title: 'Proxy: maksa par GB, karte vai kripto | BurnerProxy',
    description: `Proxy ar rotāciju vai sesiju un izvēli pēc valsts. Maksājiet tikai par izmantotajiem GB: kriptovalūtā no ${C}, ar karti no ${K}. Reģistrācijai pietiek ar e-pastu.`,
    h1: 'Proxy: starpnieks ar maksu par izmantotajiem GB',
    lead: 'Proxy ir starpnieks: jūsu pieprasījumi iet caur citu adresi, un vietne redz šo adresi. Pakalpojums domāts tiem, kas pārbauda vietnes, veic datu ieguvi vai automatizē darbu un vēlas maksāt tikai par pārsūtītajiem gigabaitiem.',
    sections: [
      {
        h2: 'Kas ir proxy?',
        html: `<p>Proxy ir starpnieks. Jūsu programma nosūta pieprasījumu nevis tieši vietnei, bet proxy serverim, un tas to pārsūta tālāk. Tad vietne redz proxy adresi, nevis jūsu datora adresi. Proxy nešifrē savienojumu un nemaina pārlūkprogrammas pirkstu nospiedumu, un tas darbojas tikai tajā programmā, kurā to iestatāt. Tas nav VPN.</p>
<p>Angliski to sauc par proxy serveri, latviski par proksi serveri vai vienkārši proksi. Visi vārdi apzīmē vienu un to pašu: starpnieku starp jums un tīmekli.</p>`,
      },
      {
        h2: 'Kur iegādāties proxy un kā sākt?',
        html: `<p>Sākums ir vienkāršs, un dokumenti nav vajadzīgi:</p>
<ol>
<li>Reģistrējieties ar e-pastu un paroli. Pases, selfiju vai telefona numuru nelūdzam, neatkarīgi no summas.</li>
<li>Papildiniet bilanci ar kriptovalūtu no ${C} vai ar karti no ${K}. Pirmajai papildināšanai pievienojam ${B} bonusu.</li>
<li>Atveriet līniju panelī un izvēlieties pulu, valsti, režīmu un protokolu.</li>
<li>Ielīmējiet lietotājvārdu, paroli un portu savā programmā.</li>
</ol>
<p>Līnija darbojas caur HTTP, HTTPS un SOCKS5 ar lietotājvārdu un paroli, bez IP saraksta. Liels darbs? Atveriet vēl vienu līniju.</p>`,
      },
      {
        h2: 'Maksa par GB, bez abonementa',
        html: `<p>Maksājat par izmantotajiem gigabaitiem, nevis par mēnesi. Nekas automātiski neatjaunojas, un kredīts nebeidzas. Sākuma likmes ir ${R} par GB rezidenciālajā pulā, ${M} par GB mobilajā un ${D} par GB datu centra pulā. Lielāks vienreizējs papildinājums samazina likmi, un sasniegta likme vairs nepieaug. Pilno cenu tabulu redzēsiet panelī pēc reģistrācijas.</p>
<p>Meklētāji raksta „proxy pirkt”, „proxy ar karti” vai „proxy ar kriptovalūtu”. Kartes maksājumam tiek prasīts 3-D Secure apstiprinājums, un minimālā summa kriptovalūtā ir ${C}.</p>`,
      },
      {
        h2: 'Trīs pulu izvēle',
        html: `<ul>
<li><strong><a href="/lv/rezidencialais-proxy">Rezidenciālie</a></strong>: adreses no mājas interneta savienojumiem, ar valsts un pilsētas izvēli.</li>
<li><strong><a href="/lv/mobilais-proxy">Mobilie</a></strong>: adreses no mobilo operatoru 4G un 5G tīkla.</li>
<li><strong><a href="/lv/datacentra-proxy">Datu centra</a></strong>: IPv4 adreses no serveriem, zemākā sākuma cena no trim pulām.</li>
</ul>
<p>Meklētāji dažreiz raksta „premium proxy”. Mēs savu pakalpojumu par premium nenosaucam; mēs piedāvājam trīs pulus ar vienu maksu par GB. Daudzi Latvijā meklē „latvijas proxy”. Latvijas adrešu skaitu nepublicējam, tāpēc to šeit neminam, bet valsti izvēlaties katrā sarakstā.</p>`,
      },
      {
        h2: 'Rotācija, sesija un protokoli',
        html: `<p>Režīmu izvēlaties katram sarakstam, cena ir tāda pati. Rotācija maina IP adresi katrā jaunā savienojumā, sesija tur vienu adresi līdz ${S} minūtēm. Par rotāciju plašāk lasiet <a href="/lv/rotejosais-proxy">rotējošā proxy</a> lapā. Ja jums vajag tieši SOCKS5, skatiet <a href="/lv/socks5-proxy">SOCKS5 proxy</a> lapu.</p>`,
      },
      {
        h2: 'Ko mēs glabājam',
        html: `<ul>
<li><strong>Glabājam</strong>: e-pastu, GB pa katru līniju un jūsu papildinājumus.</li>
<li><strong>Neglabājam</strong>: vietnes, kuras apmeklējat, un saturu, ko pārsūtāt.</li>
</ul>
<p>Atbalsta biļetes panelī atbild cilvēki angļu valodā. Ir arī API, un visu, ko var panelī, var izdarīt caur API. Partneru programma pieejama tiem, kas pārdod proksi tālāk.</p>`,
      },
    ],
    faqs: [
      { q: 'Kas ir proxy vienkāršiem vārdiem?', a: 'Starpnieks, kas pārsūta jūsu pieprasījumus. Vietne redz proxy adresi, nevis jūsu savienojumu. Tas darbojas tikai programmā, kurā to iestatāt.' },
      { q: 'Vai vajag dokumentus, lai sāktu?', a: 'Nē. Pietiek ar e-pastu un paroli, neatkarīgi no summas.' },
      { q: 'Vai var maksāt ar karti?', a: `Jā. Kartes maksājumam tiek prasīts 3-D Secure apstiprinājums, un minimālā summa ir ${K}. Kriptovalūtā minimālā summa ir ${C}.` },
      { q: 'Kuras kriptovalūtas pieņemat?', a: 'Bitcoin, Monero, USDT (TRC20 vai ERC20), Ethereum, Litecoin, USDC un Solana. Bilance tiek turēta ASV dolāros.' },
      { q: 'Vai kredīts nebeidzas?', a: 'Nebeidzas. Nav abonementa, nekas automātiski neatjaunojas.' },
      { q: 'Vai atbild latviski?', a: 'Nē. Biļetes atbild cilvēki angļu valodā; latviski atbalstu nesniedzam.' },
      { q: 'Vai proxy ir VPN?', a: 'Nē. Proxy nešifrē savienojumu un darbojas tikai programmā, kurā to iestatāt.' },
    ],
  },
  {
    market: 'lv',
    slug: 'rezidencialais-proxy',
    group: 'residential',
    nav: 'Rezidenciālie',
    pool: 'residential',
    keywords: ['rezidenciālais proxy', 'rezidenciālais proksi', 'kas ir rezidenciālais proxy', 'proxy rīga'],
    title: 'Rezidenciālais proxy: mājas IP pēc valsts | BurnerProxy',
    description: `Rezidenciālais proxy ar adresēm no mājas savienojumiem. Izvēlieties valsti, rotāciju vai sesiju līdz ${S} minūtēm. Maksa par GB, sākot no ${R}.`,
    h1: 'Rezidenciālais proxy: mājas adreses valstī un pilsētā',
    lead: `Rezidenciālais proxy izmanto adreses, kas pieder parastiem mājas interneta savienojumiem, nevis datu centriem. Tāpēc izejas adrese ir mājas tīkla adrese. Visos pulos kopā ir vairāk nekā 26 miljoni IP adrešu vairāk nekā 180 valstīs, un maksa sākas no ${R} par GB.`,
    sections: [
      {
        h2: 'Kas ir rezidenciālais proxy',
        html: `<p>Starpnieks darbojas tāpat kā jebkurš cits proxy: jūsu programma sūta pieprasījumus caur citu adresi. Atšķirība ir adreses izcelsmē. Rezidenciālā adrese pieder mājas interneta savienojumam, serveru adrese pieder datu centram. Dažas vietnes atšķirīgi izturas pret serveru adresēm, bet mēs nesolām, kā konkrētā vietne rīkosies.</p>`,
      },
      {
        h2: 'Valsts un pilsēta',
        html: `<p>Valsti var norādīt katrā sarakstā. Pilsētu var izvēlēties rezidenciālajā pulā tur, kur pulā ir pietiekami adrešu. Meklētāji raksta „proxy rīga”, un Rīga ir viena no pilsētām, ko var izvēlēties. Mazākās pilsētās adrešu vienlaikus var būt mazāk. Ja tas traucē, izvēlieties valsti vai lielāku pilsētu.</p>`,
      },
      {
        h2: 'Rotācija vai sesija',
        html: `<p>Rotācija maina IP adresi katrā jaunā savienojumā. Sesija tur vienu adresi no vienas minūtes līdz ${S} minūtēm. Režīmu izvēlaties katram sarakstam, cena ir vienāda. Par rotāciju plašāk lasiet <a href="/lv/rotejosais-proxy">rotējošā proxy</a> lapā, bet visu trīs pulu pārskatu atradīsiet <a href="/lv/proxy-pirkt">proxy</a> lapā.</p>`,
      },
      {
        h2: 'Kā sākt ar rezidenciālo pulu',
        html: `<ol>
<li>Reģistrējieties ar e-pastu un paroli.</li>
<li>Pievienojiet bilancei naudu: kriptovalūtu no ${C} vai karti no ${K}. Pirmajai papildināšanai ir ${B} bonuss.</li>
<li>Izveidojiet līniju, izvēlieties rezidenciālo pulu, valsti, pilsētu un režīmu.</li>
<li>Nokopējiet lietotājvārdu, paroli un portu uz pārlūku, skreiperi vai citu programmu.</li>
</ol>
<p>Chrome un Firefox nevar autorizēties SOCKS5 ar paroli, tāpēc pārlūkā izmantojiet tās pašas līnijas HTTP portu. Portu panelī rāda blakus katrai līnijai.</p>`,
      },
      {
        h2: 'Ko rezidenciālajā pulā nav',
        html: `<p>Pastāvīgas IP mēs nepārdodam. Adreses nāk no kopīga pula; sesijā tās tur, bet neapsolām, ka adrese paliks tikai jūsu. Lietotājvārds un parole ir privāti. Proxy nav VPN: tas nešifrē savienojumu un darbojas tikai programmā, kurā to iestatāt. Visu pulu pārskats ir lapā <a href="/lv/proxy-pirkt">proxy</a>.</p>`,
      },
      {
        h2: 'Maksa un bilance',
        html: `<p>Maksājat par izmantotajiem GB, un kredīts nebeidzas. Kriptovalūtā minimālā summa ir ${C}, ar karti ${K} ar 3-D Secure apstiprinājumu. Cenas sākas no ${R} par GB, un lielāks papildinājums samazina likmi. Ja vajag mobilo adresi, skatiet <a href="/lv/mobilais-proxy">mobilo proxy</a>, bet datu centra variantu <a href="/lv/datacentra-proxy">datu centra proxy</a> lapā.</p>`,
      },
    ],
    faqs: [
      { q: 'Vai rezidenciālais proksi ir pastāvīgs?', a: `Nē. Rotācijā katrs jauns savienojums saņem jaunu adresi, sesijā adrese paliek līdz ${S} minūtēm. Pastāvīgas IP nepārdodam.` },
      { q: 'Kāda ir atšķirība starp rezidenciālo un datu centra adresi?', a: `Rezidenciālā adrese pieder mājas savienojumam, datu centra adrese serverim. Rezidenciālais sākas no ${R} par GB, datu centra pulā no ${D} par GB.` },
      { q: 'Vai var izvēlēties Rīgu?', a: 'Jā, rezidenciālajā pulā, kur tur ir pietiekami adrešu. Ja adrešu nav pietiekami, izvēlieties valsti.' },
      { q: 'Vai darbojas SOCKS5?', a: 'Jā, ar lietotājvārdu un paroli, protokoli HTTP, HTTPS un SOCKS5.' },
      { q: 'Vai var maksāt ar kriptovalūtu?', a: `Jā. Minimālā kriptovalūtas summa ir ${C}, un pieņemam arī USDT, Solana un Bitcoin.` },
      { q: 'Vai pirmajam papildinājumam ir bonuss?', a: `Jā. Tikai pirmajai papildināšanai pievienojam ${B} kredītu.` },
      { q: 'Vai mēnesī maksāju automātiski?', a: 'Nē. Nav abonementa, nekas neatjaunojas. Maksājat tikai par izmantotajiem GB.' },
    ],
  },
  {
    market: 'lv',
    slug: 'mobilais-proxy',
    group: 'mobile',
    nav: 'Mobilie',
    pool: 'mobile',
    keywords: ['4G proxy', 'mobilais proxy', 'mobilais proksi', 'mobilie proxy', 'mobilais proxy 4g'],
    title: '4G proxy: mobilie IP no operatoru tīkla | BurnerProxy',
    description: `4G proxy ar adresēm no mobilo operatoru 4G un 5G tīkla. Valsti izvēlaties katrā sarakstā, maksa par GB sākas no ${M}, kartes vai kriptovalūtas maksājums.`,
    h1: '4G proxy: adreses no mobilo operatoru tīkla',
    lead: `Mobilā adrese iziet internetā caur mobilo operatoru 4G un 5G tīklu, tāpēc tā pieder mobilajam savienojumam, nevis mājas līnijai vai serverim. Maksa ir par GB, sākot no ${M}, un kredīts nebeidzas.`,
    sections: [
      {
        h2: 'Kāpēc mobilā adrese',
        html: `<p>Dažreiz vajag adresi, kas pieder mobilajam operatoram, nevis mājas interneta līnijai vai datu centram. Piemēram, lai pārbaudītu, kā vietne izskatās no mobilā tīkla, vai lai sakārtotu darbu ar mobilām lietotnēm. Meklētāji dažreiz raksta „mobilais proksi” vai „mobilie proxy”, un šī lapa ir par to.</p>
<p>Ja jums vajadzīga mājas adrese, skatiet <a href="/lv/rezidencialais-proxy">rezidenciālo proxy</a>. Ja svarīgāka ir serveru adrese, skatiet <a href="/lv/datacentra-proxy">datu centra proxy</a>.</p>`,
      },
      {
        h2: 'Valstis mobilajā pulā',
        html: `<p>Mobilais pulā nav visās valstīs. Panelī, veidojot sarakstu, redzat, kur tāds ir. Pilsētu mobilajā pulā neizvēlaties; izvēle ir valsts līmenī. Mobilais pulā nav pastāvīgas adreses: rotācijā IP mainās, sesijā tas paliek vienāds līdz ${S} minūtēm.</p>`,
      },
      {
        h2: 'Kā atvērt mobilo līniju',
        html: `<ol>
<li>Reģistrējieties ar e-pastu un paroli.</li>
<li>Papildiniet bilanci. Jaunu mobilo līniju var atvērt, kad bilancē ir mobilā kredīta aptuveni 1 GB vērtībā.</li>
<li>Izveidojiet līniju, izvēlieties valsti, kas ir mobilā pulā, un režīmu.</li>
<li>Nokopējiet lietotājvārdu, paroli un portu savā programmā.</li>
</ol>`,
      },
      {
        h2: 'Maksa un režīmi',
        html: `<p>Maksa ir par GB, sākot no ${M}. Kartes maksājumam ir 3-D Secure apstiprinājums, bet kriptovalūtā minimālā summa ir ${C}. Rotāciju un sesiju aprakstām lapā <a href="/lv/rotejosais-proxy">rotējošais proxy</a>, bet cenu pārskatu lapā <a href="/lv/proxy-cena">proxy cenas</a>.</p>`,
      },
      {
        h2: 'Ko mobilais proxy nedara',
        html: `<p>Proxy nešifrē savienojumu, nemaina pārlūkprogrammas pirkstu nospiedumu un nav VPN. Ātruma skaitļus nesolām: savienojuma ātrums atkarīgs no operatora, vietas un brīža. Pastāvīgu IP nepārdodam, un piekļuvei IP saraksts nav vajadzīgs.</p>`,
      },
    ],
    faqs: [
      { q: 'Ko nozīmē mobilā adrese?', a: `Adrese pieder mobilā operatora tīklam. Sesijā to tur līdz ${S} minūtēm, rotācijā tā mainās katrā jaunā savienojumā.` },
      { q: 'Vai visās valstīs ir mobilie IP?', a: 'Ne. Mobilais pulā ir tikai dažās valstīs. Panelī redzat, kur tas ir pieejams.' },
      { q: 'Vai mobilais proxy 4g ir tas pats, kas 4G proxy?', a: 'Jā, tas pats pakalpojums. Abi meklējumi attiecas uz mobilajiem IP no 4G un 5G tīkla.' },
      { q: 'Cik maksā mobilā adrese?', a: `Mobilajā pulā maksa sākas no ${M} par GB. Maksājat tikai par izmantotajiem GB.` },
      { q: 'Kāpēc nevaru atvērt mobilo līniju?', a: 'Līniju atver, kad bilancē ir aptuveni 1 GB mobilā kredīta vērtībā. Ja atlikums ir mazāks, papildiniet bilanci.' },
      { q: 'Vai darbojas SOCKS5?', a: 'Jā, HTTP, HTTPS un SOCKS5 ar lietotājvārdu un paroli.' },
      { q: 'Vai ir pastāvīga IP?', a: `Nē. Pastāvīgu IP nepārdodam. Sesija tur adresi līdz ${S} minūtēm, pēc tam tā var mainīties.` },
    ],
  },
  {
    market: 'lv',
    slug: 'datacentra-proxy',
    group: 'datacenter',
    nav: 'Datu centra',
    pool: 'datacenter',
    keywords: ['datacentra proxy', 'datacentra proksi', 'datacentra proxy cena', 'datu centra proksi', 'ipv4 proxy'],
    title: 'Datacentra proxy: IPv4 adreses, maksa par GB | BurnerProxy',
    description: `Datacentra proxy ar IPv4 adresēm no serveru pula. Valsti izvēlaties, kur tā ir pieejama, maksa par GB sākas no ${D}, bez abonementa.`,
    h1: 'Datacentra proxy: serveru IPv4 adreses ar maksu par GB',
    lead: `Datacentra proxy iziet internetā caur datu centru adresēm, un visas izejas ir IPv4. Visos pulos kopā ir vairāk nekā 26 miljoni IP adrešu vairāk nekā 180 valstīs, bet katrā valstī pieejamība ir atšķirīga. Maksa sākas no ${D} par GB.`,
    sections: [
      {
        h2: 'Kad datu centra adrese der',
        html: `<p>Ja mājas adrese nav svarīga un vajag lielāku apjomu par zemāku sākuma cenu, datu centra pulā maksa ir zemākā no trim pulām. Meklētāji raksta „datacentra proksi”, bet „datu centra proksi” raksta tie, kas meklē to pašu.</p>
<p>Ja vajadzīga mājas adrese, skatiet <a href="/lv/rezidencialais-proxy">rezidenciālo proxy</a>, bet ja vajadzīga mobilā, skatiet <a href="/lv/mobilais-proxy">mobilo proxy</a>.</p>`,
      },
      {
        h2: 'IPv4 proxy: ko tas nozīmē',
        html: `<p>Visas izejas ir IPv4 adreses. IPv6 nepiedāvājam. Ja vietne vai programma prasa IPv6, šis risinājums nav piemērots.</p>`,
      },
      {
        h2: 'Valstis un pieejamība',
        html: `<p>Datu centra pulā valstu kopa mainās. Veidojot sarakstu, panelī redzat, kurās valstīs šobrīd ir serveru adreses. Mēs nesolām konkrētu valsti, tāpēc, ja jums vajag noteiktu valsti, pārbaudiet to pirms papildināšanas. Meklētāji raksta „datacentra proxy cena”: atbilde ir maksa par GB, kas sākas no ${D}, nevis fiksēts mēneša tarifs.</p>`,
      },
      {
        h2: 'Kā sākt',
        html: `<ol>
<li>Reģistrējieties ar e-pastu un paroli, bez dokumentiem.</li>
<li>Bilanci var papildināt kriptovalūtā (no ${C}) vai ar karti (no ${K}). Pirmajai papildināšanai pievienojam ${B}.</li>
<li>Izveidojiet līniju datu centra pulā, izvēlieties valsti, ja tā ir redzama, un protokolu.</li>
<li>Ielīmējiet lietotājvārdu, paroli un portu programmā. Pārlūkā izmantojiet HTTP portu.</li>
</ol>`,
      },
      {
        h2: 'Ko datu centra proxy nav',
        html: `<p>Pastāvīgas vai dedicētas IP nepārdodam. Adreses nāk no pula, un tās tiek rotētas katrā jaunā savienojumā vai turētas sesijā līdz ${S} minūtēm. Piekļuvei IP saraksta nav. Proxy nešifrē savienojumu un nav VPN.</p>`,
      },
      {
        h2: 'Maksa, kredīts un API',
        html: `<p>Maksājat par izmantotajiem GB. Nav abonementa, kredīts nebeidzas. API ir pieejams, un ar to var darīt to pašu, ko panelī. Visu pulu pārskats ir lapā <a href="/lv/proxy-pirkt">proxy</a>, bet cenas pēc apjoma lapā <a href="/lv/proxy-cena">proxy cenas</a>.</p>`,
      },
    ],
    faqs: [
      { q: 'Vai datu centra adrese ir pastāvīga?', a: `Nē. Pastāvīgas adreses nepārdodam. Rotācijā katrs jauns savienojums saņem citu IP, sesijā adrese paliek līdz ${S} minūtēm.` },
      { q: 'Vai ir IPv6?', a: 'Nē. Visas izejas ir IPv4.' },
      { q: 'Kuras valstis ir pieejamas?', a: 'Pieejamība katrā valstī mainās. Panelī, veidojot sarakstu, redzat tieši tās valstis, kurās ir serveru adreses.' },
      { q: 'Cik maksā par GB?', a: `Sākot no ${D} par GB. Lielāks papildinājums samazina likmi, un sasniegta likme paliek spēkā.` },
      { q: 'Vai darbojas SOCKS5?', a: 'Jā, ar lietotājvārdu un paroli: HTTP, HTTPS un SOCKS5.' },
      { q: 'Kā sazināties ar atbalstu?', a: 'Biļetes panelī. Atbild cilvēki angļu valodā, latviski atbalstu nesniedzam.' },
      { q: 'Vai pastāv abonements?', a: 'Nē. Nav mēneša tarifa, kredīts nebeidzas un nekas neatjaunojas.' },
    ],
  },
]
