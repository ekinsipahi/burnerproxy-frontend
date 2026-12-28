/**
 * Latvian pages, part B for BurnerProxy (market `lv`): rotation, SOCKS5,
 * Telegram and social apps, the proxy checker and the price per GB.
 * Figures come from lv-util.ts.
 */
import type { IntlPage } from '../intl-markets'
import { R, M, D, C, K, S, B, facts } from './lv-util'

export const LV_B: IntlPage[] = [
  {
    market: 'lv',
    slug: 'rotejosais-proxy',
    group: 'rotating',
    nav: 'Rotējošais proksi',
    keywords: ['IP adreses maiņa', 'proxy seo', 'seo proxy', 'sticky proxy', 'rotējošais proxy', 'mainīt ip adresi', 'nomainīt ip adresi', 'proxy skrāpēšanai'],
    title: 'IP adreses maiņa ar rotējošo proksi | BurnerProxy',
    description: `IP adreses maiņa katram jaunam savienojumam vai viena adrese līdz ${S} minūtēm. Rotējošais proksi ar lietotājvārdu un paroli, maksa tikai par GB.`,
    h1: 'IP adreses maiņa ar rotējošo proksi',
    lead: 'Rotējošais proksi dod jaunu IP adresi katram jaunam savienojumam. Tas noder, kad adrese vajadzīga bieži: datu vākšanai, meklēšanas rezultātu pārbaudei vai tad, kad vēlaties nomainīt IP adresi, neskarot savu tīklu. Ja tā pati adrese vajadzīga ilgāk, izvēlieties sticky sesiju.',
    sections: [
      {
        h2: 'Kā darbojas rotācija',
        html: `<p>Meklētāji raksta „rotējošais proxy”, un tieši to mēs piedāvājam. Katrs jauns savienojums caur līniju saņem adresi no pula. Programmā iestatāt tikai vienu adresi, portu, lietotājvārdu un paroli, bet IP adreses mainās pašas.</p>
<ul>
<li>Protokoli: HTTP, HTTPS un SOCKS5.</li>
<li>Nav jāreģistrē sava IP adrese: pieslēgums notiek ar lietotājvārdu un paroli.</li>
<li>Lielu darbu var sadalīt pa vairākām līnijām.</li>
<li>Valsti izvēlaties, veidojot sarakstu panelī.</li>
</ul>`,
      },
      {
        h2: 'Proxy skrāpēšanai un datu vākšanai',
        html: `<p>Skrāpēšana nozīmē, ka programma pati apmeklē daudzas lapas un saglabā to saturu. Ja visi pieprasījumi nāk no vienas adreses, visa plūsma iet caur vienu pieslēgumu. Rotācija sadala pieprasījumus starp adresēm no pula, tāpēc viena adrese nekļūst par vienīgo avotu.</p>
<p>Tas, ko drīkst vākt un kā, ir jūsu izvēle un jūsu atbildība. Pirms darba pārbaudiet noteikumus tajā vietnē, ar kuru strādājat.</p>`,
      },
      {
        h2: `Sticky proxy: viena adrese līdz ${S} minūtēm`,
        html: `<p>Sticky sesija ir rotējošā režīma otrs variants. Tā tur vienu un to pašu IP adresi no vienas minūtes līdz ${S} minūtēm, pēc tam adrese mainās. Režīmu izvēlaties sarakstā, un maksa par GB ir tāda pati kā rotācijai.</p>
<p>Ņemiet vērā: adrese nav jūsu vienīgā. Tā nāk no kopīga pula, un sticky sesija to tur tikai noteiktu laiku. Lietotājvārds un parole ir privāti, tos zina tikai jūs.</p>`,
      },
      {
        h2: 'Proxy seo: meklēšanas rezultāti no izvēlētas valsts',
        html: `<p>Vaicājumi „proxy seo” un „seo proxy” attiecas uz vienu lietu: pārbaudīt, ko meklētājs rāda lietotājam izvēlētajā valstī. Pieslēdzieties caur līniju ar vajadzīgo valsti, veiciet meklēšanu un salīdziniet rezultātus ar to, ko redzat no savas valsts.</p>
<p>Mēs nesolām, ka kāda lapa pacelsies augstāk. Rangu nosaka meklētājs, nevis proksi. Proksi tikai parāda, kā rezultāti izskatās no citas vietas.</p>`,
      },
      {
        h2: 'Kā mainīt IP adresi bez pārslēgšanās',
        html: `<p>Ja meklējat, kā mainīt IP adresi, rotācija to dara pati: katrs jauns savienojums var saņemt citu adresi, un nekas nav jāpārstartē. Ja vēlaties nomainīt IP adresi tikai vienai programmai, iestatiet proksi tikai tajā, nevis visā datorā. Proksi strādā tikai tajā programmā, kurā to iestatāt.</p>`,
      },
      {
        h2: 'Kā sākt',
        html: `<p>Pirmo papildinājumu var veikt ar kriptovalūtu no ${C} vai ar karti no ${K}. Pēc tam izveidojiet līniju, izvēlieties valsti un režīmu un iestatiet programmu. Sāciet ar <a href="/lv/proxy-pirkt">proxy pirkšanas</a> lapu, pēc tam pārbaudiet adresi <a href="/lv/proxy-parbaude">proxy pārbaudes</a> lapā.</p>
<p>Cenu par GB un to, kā tā krītas, skaidro <a href="/lv/proxy-cena">proxy cenas</a> lapa. Ja vajag SOCKS5, skatiet <a href="/lv/socks5-proxy">SOCKS5 proksi</a>.</p>`,
      },
    ],
    faqs: [
      { q: 'Vai var iegūt vienu un to pašu IP adresi vienmēr?', a: `Nē, tādu nepārdodam. Sticky sesija tur vienu adresi līdz ${S} minūtēm, pēc tam adrese mainās.` },
      { q: 'Vai rotācija un sticky sesija maksā atšķirīgi?', a: 'Nē. Režīmu izvēlaties katram sarakstam, un maksa par GB ir tāda pati.' },
      { q: 'Vai man jāreģistrē sava IP adrese?', a: 'Nē. Pieslēgums notiek ar lietotājvārdu un paroli, IP saraksta nav.' },
      { q: 'Vai kredīts nebeidzas?', a: 'Kredīts nebeidzas. Abonementa nav, un nekas automātiski neatjaunojas.' },
      { q: 'Vai rotējošais proxy garantē vietu augšā meklēšanā?', a: 'Nē. Rezultātus nosaka meklētājs. Proksi tikai parāda, kā lapa izskatās no izvēlētās valsts.' },
      { q: 'Vai proksi atbild par manu darbību vietnē?', a: 'Nē. Vietņu noteikumi un likumi, kas attiecas uz jūsu darbu, ir jūsu atbildība.' },
    ],
  },
  {
    market: 'lv',
    slug: 'socks5-proxy',
    group: 'socks5',
    nav: 'SOCKS5 proksi',
    pool: 'datacenter',
    keywords: ['socks5 proxy', 'socks5 serveris', 'socks5 pirkt', 'socks5 proxy pirkt', 'socks5 proksi'],
    title: 'SOCKS5 proxy ar lietotājvārdu un paroli | BurnerProxy',
    description: 'SOCKS5 proxy ar lietotājvārdu un paroli, arī HTTP un HTTPS. Pirkt var ar karti vai kriptovalūtu, maksa tikai par izmantotajiem GB bez abonementa.',
    h1: 'SOCKS5 proxy: pieslēgums ar lietotājvārdu un paroli',
    lead: 'Līnijas darbojas caur HTTP, HTTPS un SOCKS5, un visiem trim protokoliem pietiek ar lietotājvārdu un paroli. Šajā lapā paskaidrojam, ko nozīmē SOCKS5, kā to iestatīt un kāpēc pārlūks var atteikties pieslēgties.',
    sections: [
      {
        h2: 'Kas ir SOCKS5 proxy',
        html: `<p>SOCKS5 ir tīkla protokols. Programma nosūta savu datu plūsmu caur proksi serveri, un tas to pārsūta tālāk. Protokols nenosaka, kāds saturs iet caur pieslēgumu; tas tikai nosaka, kā programma sazinās ar proksi.</p>
<p>Meklēšanā „socks5 serveris” un „socks5 proksi” nozīmē to pašu protokolu. Atšķirībā no HTTP proksi, SOCKS5 pārsūta datus jebkuram savienojumam, ne tikai tīmekļa pieprasījumiem. Tāpēc to bieži izvēlas lietotnēm, kas nav pārlūki. Mūsu līnija pieņem SOCKS5 ar lietotājvārdu un paroli, bez IP saraksta.</p>`,
      },
      {
        h2: 'Kā iestatīt SOCKS5 proxy',
        html: `<ol>
<li>Panelī atveriet līniju un nokopējiet adresi, portu, lietotājvārdu un paroli. Ports ir rādīts blakus katrai līnijai.</li>
<li>Programmā izvēlieties SOCKS5 un ievadiet šos datus.</li>
<li>Pārbaudiet, vai adrese mainījusies, piemēram, ar <a href="/lv/proxy-parbaude">proxy pārbaudes</a> lapu.</li>
</ol>
<p>Komandrindā tas izskatās šādi. Aizvietojiet vietturus ar savas līnijas datiem:</p>
<pre>curl -x socks5h://USER:PASS@HOST:PORT https://api.ipify.org</pre>`,
      },
      {
        h2: 'Pārlūkprogrammas: izmantojiet HTTP portu',
        html: `<p>Chrome un Firefox nevar pieteikties SOCKS5 proksi ar paroli. Ja proksi vajag pārlūkā, izmantojiet tās pašas līnijas HTTP portu, kas rādīts panelī. Programmās, kas prasa SOCKS5, lietojiet SOCKS5 portu.</p>`,
      },
      {
        h2: 'Socks5 pirkt: maksa par GB',
        html: `<p>Vaicājums „socks5 proxy pirkt” parasti meklē tieši to: līniju ar lietotājvārdu un paroli, nevis atsevišķu serveri. SOCKS5 darbojas visos trijos pulos, un maksa tiek skaitīta par izmantotajiem GB. Sākumcena serveru pulā ir no ${D} par GB.</p>
<p>Bilanci papildiniet ar kriptovalūtu no ${C} vai ar karti no ${K}. Pirmajam papildinājumam ir ${B} papildu kredīts. Kredīts nebeidzas. Kā cena krītas, lasiet <a href="/lv/proxy-cena">proxy cenas</a> lapā.</p>`,
      },
      {
        h2: 'Ko SOCKS5 līnija nedara',
        html: `<p>Proksi nešifrē datus un nemaina programmas uzvedību. Tas maina tikai adresi, no kuras serveris redz pieprasījumu. Visas izejas ir IPv4 adreses, un statiskas vai atsevišķas adreses mēs nepārdodam.</p>`,
      },
      {
        h2: 'Telegram un citas programmas',
        html: `<p>Telegram proksi iestatījumos SOCKS5 pieņem lietotājvārdu un paroli, tāpēc šī līnija der arī Telegram. Sīkāk par to skatiet lapā <a href="/lv/telegram-proxy">Telegram proksi</a>. Ja vajag rotāciju vai sticky sesiju, izvēlieties režīmu lapā <a href="/lv/rotejosais-proxy">rotējošais proksi</a>.</p>`,
      },
    ],
    faqs: [
      { q: 'Vai SOCKS5 prasa lietotājvārdu un paroli?', a: 'Jā. Mūsu līnija pieņem pieslēgumu tikai ar abiem, un IP saraksta nav.' },
      { q: 'Kāpēc Chrome vai Firefox nepieslēdzas?', a: 'Abi pārlūki nevar pieteikties SOCKS5 proksi ar paroli. Pārlūkā lietojiet tās pašas līnijas HTTP portu.' },
      { q: 'Vai var izmantot SOCKS5 un HTTPS?', a: 'Jā. Līnija strādā ar HTTP, HTTPS un SOCKS5, un protokolu izvēlaties programmā.' },
      { q: 'Vai SOCKS5 strādā visos pulos?', a: 'Jā. SOCKS5 darbojas rezidenciālajā, mobilajā un serveru pulā.' },
      { q: 'Kur redzēt portu?', a: 'Ports ir rādīts panelī blakus katrai līnijai, kopā ar adresi.' },
      { q: 'Vai iestatījums attiecas uz visu datoru?', a: 'Parasti nē. Proksi darbojas tikai tajā programmā, kurā to iestatāt, un katrai programmai jāiestata atsevišķi.' },
    ],
  },
  {
    market: 'lv',
    slug: 'telegram-proxy',
    group: 'telegram',
    nav: 'Telegram proksi',
    pool: 'datacenter',
    keywords: ['telegram proxy', 'telegram proksi', 'proxy telegram', 'instagram proxy', 'tiktok proxy', 'proxy sociālajiem tīkliem'],
    title: 'Telegram proxy ar SOCKS5 un izvēlētu valsti | BurnerProxy',
    description: `Telegram proxy ar SOCKS5 lietotājvārdu un paroli. Lietotne pieslēdzas caur IP izvēlētā valstī, sticky sesija tur vienu adresi līdz ${S} minūtēm.`,
    h1: 'Telegram proxy: pieslēgums caur izvēlētu valsti',
    lead: 'Telegram proxy ļauj lietotnei pieslēgties caur IP adresi valstī, kuru izvēlaties. Telegram proksi iestatījumos SOCKS5 pieņem lietotājvārdu un paroli, un tā pati līnija der arī citām sociālajām lietotnēm, piemēram, Instagram un TikTok.',
    sections: [
      {
        h2: 'Kā Telegram proxy darbojas',
        html: `<p>Vaicājumi „proxy telegram” un „telegram proksi” attiecas uz to pašu: Telegram lietotne sūta savus datus caur proksi līniju, nevis tieši no jūsu tīkla. Serveris, ko redz Telegram, ir proksi adrese, nevis jūsu mājas pieslēgums. Kad līnija ir iestatīta, pieslēgums iet caur to.</p>
<p>Ja vēlaties, lai lietotne visu laiku redz vienu adresi, izvēlieties sticky sesiju: tā tur adresi no vienas minūtes līdz ${S} minūtēm. Rotācija var dot citu adresi katrā jaunā savienojumā.</p>`,
      },
      {
        h2: 'Kā iestatīt Telegram proxy',
        html: `<ol>
<li>Panelī izveidojiet līniju, izvēlieties valsti un režīmu: sticky vai rotācija.</li>
<li>Nokopējiet adresi, portu, lietotājvārdu un paroli.</li>
<li>Telegram proksi iestatījumos izvēlieties SOCKS5 un ievadiet šos datus.</li>
<li>Saglabājiet un pārbaudiet, vai lietotne pieslēdzas.</li>
</ol>
<p>Ja vajag citas programmas iestatījumus, skatiet <a href="/lv/socks5-proxy">SOCKS5 proksi</a> lapu. Ports ir rādīts panelī blakus līnijai.</p>`,
      },
      {
        h2: 'Instagram proxy un TikTok proxy',
        html: `<p>Vienu līniju bieži izmanto ne tikai Telegram, bet arī Instagram proxy un TikTok proxy vajadzībām, kad lietotnei vajag adresi citā valstī. Katrai lietotnei ieteicams izveidot atsevišķu līniju vai atsevišķu sticky sesiju, lai adreses nesajauktos.</p>
<p>Mēs nesolām, ka konts nekad netiks bloķēts. Katras platformas noteikumi ir jūsu atbildība, un tie var mainīties bez brīdinājuma.</p>`,
      },
      {
        h2: 'Proxy sociālajiem tīkliem: valsts un sesija',
        html: `<p>Proxy sociālajiem tīkliem var izmantot, ja lietotnei vajag adresi noteiktā valstī. Valsti izvēlaties, veidojot līniju. Pilsētu var izvēlēties tikai rezidenciālajā pulā, kur tā ir pieejama. Skatiet <a href="/lv/rezidencialais-proxy">rezidenciālais proksi</a>.</p>
<p>Ja tā pati adrese vajadzīga ilgāk, izvēlieties sticky sesiju. Pēc ${S} minūtēm sesijas adrese mainās.</p>`,
      },
      {
        h2: 'Ko proksi nedara',
        html: `<p>Proksi nešifrē datus un nemaina lietotnes pirkstu nospiedumu. Tas darbojas tikai tajā programmā, kurā to iestatāt.</p>`,
      },
      {
        h2: 'Sākums un maksa',
        html: `<p>Kredīts nebeidzas, un maksājat tikai par izmantotajiem GB. Minimālais kriptovalūtas papildinājums ir ${C}, bet kartes ${K}. Sāciet ar <a href="/lv/proxy-pirkt">proxy pirkšanas</a> lapu, pārbaudiet adresi ar <a href="/lv/proxy-parbaude">proxy pārbaudes</a> lapu un cenu skaidro <a href="/lv/proxy-cena">proxy cena</a> lapa.</p>`,
      },
    ],
    faqs: [
      { q: 'Vai Telegram proxy prasa lietotājvārdu un paroli?', a: 'Jā. Telegram proksi iestatījumos SOCKS5 pieņem lietotājvārdu un paroli, kas rādīti panelī.' },
      { q: 'Vai var izvēlēties valsti?', a: 'Jā, valsti izvēlaties, veidojot līniju. Pilsētu var izvēlēties rezidenciālajā pulā, kur tā ir pieejama.' },
      { q: 'Vai konts netiks bloķēts?', a: 'Nesolām. Platformas noteikumi ir jūsu atbildība, un mēs nevaram tos garantēt.' },
      { q: 'Vai proksi šifrē sarunas?', a: 'Nē. Proksi nešifrē datus; tas maina tikai adresi, no kuras pieslēdzas.' },
      { q: 'Cik ilgi var turēt vienu adresi?', a: `Sticky sesijā no vienas minūtes līdz ${S} minūtēm. Pēc tam adrese mainās.` },
      { q: 'Vai to var lietot Instagram un TikTok?', a: 'Var iestatīt tāpat kā jebkuru SOCKS5 līniju. Katras platformas noteikumi paliek jūsu atbildībā.' },
    ],
  },
  {
    market: 'lv',
    slug: 'proxy-parbaude',
    group: 'proxy-check',
    nav: 'Proxy pārbaude',
    tool: 'my-ip',
    keywords: ['proxy checker', 'proxy pārbaude', 'proksi pārbaude', 'proxy pārbaudītājs'],
    title: 'Proxy checker: pārbaudiet IP adresi un valsti | BurnerProxy',
    description: 'Proxy checker lapa: atveriet to caur proksi un redzēsiet, vai IP adrese un valsts ir mainījusies. Lodziņā ir tikai adrese un valsts, nekas cits.',
    h1: 'Proxy checker: kā pārbaudīt, vai proksi darbojas',
    lead: 'Lapas augšā redzamajā lodziņā ir adrese un valsts, ko vietnes šobrīd redz jūsu pieslēgumam. Ja atverat šo lapu caur savu proksi, lodziņā būs proksi adrese un valsts. Tā ir vienkārša pārbaude, vai līnija darbojas un vai valsts atbilst izvēlētajai.',
    sections: [
      {
        h2: 'Ko rāda lodziņš',
        html: `<p>Lodziņš rāda pašreizējo IP adresi un valsti, no kuras lapa tiek atvērta. Tajā nav pakalpojumu sniedzēja nosaukuma un pilsētas.</p>
<p>Ja lodziņā redzat savu mājas adresi, pārlūks vai programma neizmanto proksi. Pārbaudiet iestatījumus un atkārtojiet pārbaudi.</p>`,
      },
      {
        h2: 'Proxy pārbaude pārlūkā',
        html: `<ol>
<li>Panelī nokopējiet līnijas adresi, HTTP portu, lietotājvārdu un paroli.</li>
<li>Pārlūkā iestatiet proksi. Chrome un Firefox nepieslēdzas SOCKS5 ar paroli, tāpēc izmantojiet HTTP portu.</li>
<li>Atveriet šo lapu un salīdziniet adresi un valsti ar panelī redzamo.</li>
</ol>
<p>Ja adrese un valsts atbilst, līnija strādā tā, kā paredzēts. Ja nē, pārbaudiet, vai pārlūkā nav citu proksi iestatījumu.</p>`,
      },
      {
        h2: 'Proxy pārbaude no komandrindas',
        html: `<p>Ar curl var redzēt izejas adresi, nepārlūkojot lapu. Aizvietojiet vietturus ar savas līnijas datiem:</p>
<pre>curl -x http://USER:PASS@HOST:PORT https://api.ipify.org</pre>
<p>Ja izvadē redzamā adrese atšķiras no jūsu mājas adreses, pieslēgums iet caur proksi. Valsti šajā komandā neredzēsiet; to rāda lodziņš lapā.</p>`,
      },
      {
        h2: 'Pārbaude rotācijai un sticky sesijai',
        html: `<p>Rotējošai līnijai adrese var mainīties katrā jaunā savienojumā, tāpēc lodziņš pēc atkārtotas ielādes var rādīt citu adresi. Tas ir normāli. Sticky sesijā adrese ir tā pati līdz ${S} minūtēm.</p>
<p>Lai saprastu režīmus, skatiet <a href="/lv/rotejosais-proxy">rotējošais proksi</a> lapu.</p>`,
      },
      {
        h2: 'Ko pārbaude nerāda',
        html: `<p>Pārbaude parāda, ko redz vietne šobrīd. Tā neparāda, cik ātri proksi strādā, nedod anonimitātes vērtējumu un nepārbauda atvērtos portus. Ja meklējat „proxy pārbaudītājs”, ņemiet vērā, ka šī lapa rāda tikai adresi un valsti.</p>`,
      },
      {
        h2: 'Kur sākt',
        html: `<p>Ja līnijas vēl nav, sāciet ar <a href="/lv/proxy-pirkt">proxy pirkšanu</a>. Vaicājums „proksi pārbaude” ved uz šo lapu, bet par maksu skatiet <a href="/lv/proxy-cena">proxy cenu</a>, un SOCKS5 iestatījumus aplūkojiet <a href="/lv/socks5-proxy">SOCKS5 proksi</a> lapā.</p>`,
      },
    ],
    faqs: [
      { q: 'Ko rāda proxy checker lodziņš?', a: 'Pašreizējo IP adresi un valsti, no kuras lapa tiek atvērta. Nekas cits.' },
      { q: 'Vai lapa parāda ātrumu?', a: 'Nē. Lapa neparāda ātrumu, kavēšanos vai anonimitātes vērtējumu.' },
      { q: 'Vai lapa pārbauda atvērtos portus?', a: 'Nē. Tā parāda tikai adresi un valsti.' },
      { q: 'Kāpēc adrese mainās pie katras ielādes?', a: 'Rotējošā līnijā katrs jauns savienojums var saņemt citu adresi. Sticky sesijā adrese paliek ilgāk.' },
      { q: 'Kur atrast HTTP portu?', a: 'Ports ir rādīts panelī blakus katrai līnijai. Pārlūkā lietojiet HTTP portu.' },
      { q: 'Ko darīt, ja adrese nemainās?', a: 'Pārbaudiet, vai programma vai pārlūks lieto proksi un vai iestatīti tie paši lietotājvārds un parole.' },
    ],
  },
  {
    market: 'lv',
    slug: 'proxy-cena',
    group: 'per-gb',
    nav: 'Proxy cena',
    pool: 'datacenter',
    keywords: ['proxy cena', 'cik maksā proxy', 'proxy cenas', 'proxy cena par GB', 'proxy maksa par GB'],
    title: 'Proxy cena: maksa tikai par GB, bez abonementa | BurnerProxy',
    description: `Proxy cena par GB: sākumcenas no ${R} rezidenciālajam, ${M} mobilajam un ${D} serveru pulam. Likme krītas, kad papildinājums kļūst lielāks.`,
    h1: 'Proxy cena: maksa par GB, bez abonementa',
    lead: 'Proxy maksā par izmantotajiem GB. Nav abonementa, nav nedēļas vai mēneša nomas, un kredīts nebeidzas. Šī lapa paskaidro, kā veidojas proxy cenas. Pilnu tabulu redzēsiet panelī pēc reģistrācijas.',
    sections: [
      {
        h2: 'Cik maksā proxy: sākumcenas par GB',
        html: `<p>Zemākā cena par GB ir atkarīga no pula. Šie skaitļi ir sākumlikmes, nevis visa cenu skala:</p>
${facts([['Rezidenciālais pulis', `no ${R} par GB`], ['Mobilais pulis', `no ${M} par GB`], ['Serveru pulis', `no ${D} par GB`]])}
<p>Mobilajā pulā jauna līnija atveras, kad bilancē ir apmēram 1 GB mobilā kredīta. Ne visām valstīm ir mobilais pulis.</p>`,
      },
      {
        h2: 'Kā krītas likme',
        html: `<p>Proxy cena par GB samazinās, kad jūsu lielākais vienreizējais papildinājums sasniedz lielāku slieksni. Svarīgs ir lielākais viens papildinājums, nevis kopējā summa, ko esat iemaksājis.</p>
<p>Sasniegta likme nepaaugstinās. Ja vēlāk iztērēsiet mazāk, likme paliek tā pati, ko reiz sasniedzāt.</p>`,
      },
      {
        h2: 'Proxy maksa par GB bez abonementa',
        html: `<p>Maksājat tikai par GB, ko izmantojat. Nav mēneša maksas, nav nedēļas maksas un nav automātiska atjaunojuma. Ja meklējat nomu uz noteiktu laiku, to nepiedāvājam: nav nomas perioda, ir tikai kredīts.</p>
<p>Kredīts nekad nebeidzas, tāpēc bilanci varat papildināt tad, kad vajag.</p>`,
      },
      {
        h2: 'Kā papildināt bilanci',
        html: `<p>Bilance tiek turēta ASV dolāros. Maksāt var ar bitcoin, monero, USDT, ethereum, litecoin, USDC vai solana, vai ar karti ar 3-D Secure apstiprinājumu.</p>
<p>Minimālais kriptovalūtas papildinājums ir ${C}, kartes ${K}. Pirmajam papildinājumam pievienojam ${B} papildu kredītu. Pēc reģistrācijas sākat ar <a href="/lv/proxy-pirkt">proxy pirkšanu</a>.</p>`,
      },
      {
        h2: 'Ko no cenas nevaram solīt',
        html: `<p>Cena nav fiksēta visiem vienādi: tā ir atkarīga no pula, valsts un papildinājuma lieluma. Mēs neapgalvojam, ka esam visizdevīgākā iespēja, un neierobežota plāna nav. Katrs GB tiek maksāts.</p>`,
      },
      {
        h2: 'Kur redzēt pilnu cenu',
        html: `<p>Pilna cenu tabula ir panelī pēc reģistrācijas. Tur redzat visus pakāpienus un varat pārbaudīt, kā tie attiecas uz jūsu papildinājumu. Pirms lielāka papildinājuma izmantojiet <a href="/lv/proxy-parbaude">proxy pārbaudi</a>, lai pārliecinātos, ka līnija strādā.</p>`,
      },
    ],
    faqs: [
      { q: 'Cik maksā proxy par GB?', a: `Zemākā cena par GB ir atkarīga no pula: rezidenciālajam no ${R}, mobilajam no ${M}, serveru pulam no ${D}. Pilna tabula ir panelī.` },
      { q: 'Vai ir abonements?', a: 'Nav. Nekas automātiski neatjaunojas, un maksājat tikai par izmantotajiem GB.' },
      { q: 'Vai kredīts nebeidzas?', a: 'Nē. Kredīts nekad nebeidzas, un to var izmantot jebkurā laikā.' },
      { q: 'Kāds ir mazākais papildinājums?', a: `Ar kriptovalūtu no ${C}, ar karti no ${K} (3-D Secure).` },
      { q: 'Vai pirmais papildinājums dod bonusu?', a: `Jā, pirmajam papildinājumam ir ${B} bonuss kā papildu kredīts.` },
      { q: 'Kāpēc cena mainās?', a: 'Likmi nosaka jūsu lielākais vienreizējais papildinājums. Kad tā sasniegta, tā paliek.' },
    ],
  },
]
