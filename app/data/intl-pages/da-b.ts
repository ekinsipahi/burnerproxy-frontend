// Danish pages, part B: what a proxy is, rotating IPs, SOCKS5, the proxy
// checker and the Denmark country page. Prices, limits and pool sizes come
// from da-util.ts; the pages never type a number of their own.
import type { IntlPage } from '../intl-markets'
import { B, C, D, K, M, R, S, facts, over } from './da-util'

/** price per GB times a number of GB, for the worked example */
const times = (p: string, n: number) => `$${(Number(p.slice(1)) * n).toFixed(2)}`

export const DA_B: IntlPage[] = [
  {
    market: 'da',
    slug: 'hvad-er-proxy',
    group: 'guide-proxy',
    nav: 'Hvad er proxy',
    keywords: ['hvad er proxy', 'hvad er en proxyserver', 'hvad er en proxy server', 'hvad er en proxy', 'proxy ip adresse', 'proxy opsætning', 'sådan opsætter man proxy'],
    title: 'Hvad er proxy? Sådan virker en proxyserver | BurnerProxy',
    description: 'Hvad er proxy? En proxy sender din trafik gennem en mellemstation, så sitet ser proxyens IP-adresse. Læs hvordan en proxyserver virker og hvordan du opsætter den.',
    h1: 'Hvad er proxy?',
    lead: 'Hvad er proxy? Kort svar: en proxy er en mellemstation mellem dit program og det site, du henter. Forespørgslen går først til proxyen, og proxyen henter siden og sender svaret videre. Sitet ser proxyens IP-adresse, ikke din egen.',
    sections: [
      {
        h2: 'Hvordan en proxyserver virker',
        html: `<p>En proxyserver er en computer, der står mellem dit program og internettet. Din browser, et script eller en app sender forespørgslen til proxyen i stedet for direkte til siden. Proxyen henter siden og returnerer svaret til dig.</p>
<p>Derfor kan et site kun se den adresse, som proxyen bruger. Mange søger efter „hvad er en proxyserver“, når de første gang møder ordet. Spørgsmålene „hvad er en proxy server“ og „hvad er en proxy“ handler om det samme, og svaret er det samme.</p>
<p>Hos os gemmes e-mailadressen, de forbrugte GB pr. liste og dine opladninger. De sider, du besøger, gemmes ikke.</p>`,
      },
      {
        h2: 'Hvad en proxy ikke gør',
        html: `<ul>
<li>Den krypterer ikke din trafik. HTTPS-sider er krypteret mellem din computer og siden, men proxyen lægger ikke selv et lag på.</li>
<li>Den ændrer ikke din browsers fingeraftryk, altså de oplysninger browseren viser om sig selv.</li>
<li>Den dækker kun det program, den er sat op i. En proxy er ikke en VPN, der sender hele computerens trafik.</li>
</ul>`,
      },
      {
        h2: 'Hvad sker der med proxy ip adresse?',
        html: `<p>Når du bruger en proxy, er det proxyens IP-adresse, der står i de logs, sitet selv fører. Mange søger efter „proxy ip adresse“, fordi de vil vide, om adressen ændrer sig. Svaret afhænger af listen: en roterende liste får en ny adresse ved hver forespørgsel, mens en sticky session holder den samme i op til ${S} minutter.</p>
<p>Adresserne kommer fra en fælles pulje. Ingen adresse er din alene, og brugernavn og adgangskode er private for dig.</p>`,
      },
      {
        h2: 'Sådan opsætter man proxy',
        html: `<p>Opsætningen ligner den samme i de fleste programmer. Fra din liste i panelet skal du bruge fire oplysninger: værtsnavn, port, brugernavn og adgangskode. Porten står ved siden af hver liste.</p>
<pre>http://USER:PASS@HOST:PORT</pre>
<p>Proxy opsætning sker i programmets egne indstillinger, og når oplysningerne er indtastet, sender programmet trafik gennem proxyen. Chrome og Firefox kan ikke logge ind på en SOCKS5-proxy med adgangskode, så der bruger du HTTP-porten fra samme liste.</p>`,
      },
      {
        h2: 'Hvor en proxy bruges',
        html: `<ul>
<li>Sammenligning af priser og varer, når et site viser forskelligt efter land. Se <a href="/da/proxy-danmark">proxy Danmark</a>, hvis det er danske priser, du vil se.</li>
<li>Scripts, der skal have en ny adresse ved hver forespørgsel. Se <a href="/da/roterende-proxy">roterende proxy</a>.</li>
<li>Test af en opsætning, hvor du vil se, hvilken adresse siden får. Se <a href="/da/proxy-checker">proxy checker</a>.</li>
</ul>
<p>Vil du have en adresse fra danske hjemmeforbindelser, står det på <a href="/da/boligproxy">boligproxy</a>. Mobile adresser fra operatører findes på <a href="/da/mobilproxy">mobilproxy</a>, og datacenteradresser på <a href="/da/datacenterproxy">datacenterproxy</a>.</p>`,
      },
    ],
    faqs: [
      { q: 'Er en proxy det samme som en VPN?', a: 'Nej. En proxy dækker kun det program, den er sat op i, og den krypterer ikke din trafik. En VPN sender typisk hele computerens trafik gennem en forbindelse.' },
      { q: 'Skal jeg oplyse mit navn for at bruge en proxy?', a: 'Nej. Oprettelse kræver kun en e-mailadresse og en adgangskode. Der er ingen ID, ingen selfie og intet telefonnummer, uanset hvor meget du oplader.' },
      { q: 'Hvad koster det at bruge en proxy?', a: `Du betaler pr. GB, og prisen pr. GB falder, når din største enkeltopladning bliver større. Laveste pris er ${R} pr. GB for boligproxy, ${M} for mobil og ${D} for datacenter. Krypto kræver mindst ${C} pr. opladning, kort mindst ${K}.` },
      { q: 'Er der et abonnement?', a: 'Nej. Der er intet abonnement, og intet fornyes automatisk. Kredit udløber ikke.' },
      { q: 'Hvilke protokoller virker?', a: 'HTTP, HTTPS og SOCKS5, alle med brugernavn og adgangskode. Der er ingen IP-liste og ingen grænse for samtidige forbindelser.' },
      { q: 'Kan jeg få hjælp på dansk?', a: 'Support svarer i panelet, og svarene er på engelsk.' },
    ],
  },
  {
    market: 'da',
    slug: 'roterende-proxy',
    group: 'rotating',
    nav: 'Roterende proxy',
    keywords: ['skift ip adresse', 'skift ip', 'roterende proxy', 'ip skifter', 'skift ip automatisk', 'proxy til scraping'],
    title: 'Skift IP adresse med roterende proxy | BurnerProxy',
    description: 'Skift IP adresse ved hver forespørgsel med en roterende proxy. Vælg land, betal pr. GB og brug HTTP, HTTPS eller SOCKS5 med brugernavn og adgangskode.',
    h1: 'Skift IP adresse med en roterende proxy',
    lead: 'En roterende proxy giver en ny IP ved hvert kald. Den, der søger på „skift ip adresse“, vil netop have det: et site ser ikke den samme besøgende igen og igen. Du vælger land og betaler pr. GB.',
    sections: [
      {
        h2: 'Skift IP i panelet: roterende eller sticky',
        html: `<p>Der er to tilstande på samme pris. Roterende betyder en ny IP ved hver forespørgsel. Sticky session betyder den samme IP i op til ${S} minutter, og du kan vælge en varighed fra 1 minut. Tilstanden vælges for hver liste, så du kan have en roterende og en sticky liste samtidig.</p>
<p>Den, der søger på „skift ip automatisk“, skal typisk bare vælge roterende. Så kommer den nye adresse uden et manuelt skift i programmet.</p>`,
      },
      {
        h2: 'Proxy til scraping i et script',
        html: `<p>Mange søger efter „proxy til scraping“, fordi de vil hente mange sider i et script. Her gør det en forskel at fordele forespørgslerne over mange adresser, og det gør en roterende liste af sig selv. Scriptet skal blot pege på proxyen med HTTP, HTTPS eller SOCKS5, brugernavn og adgangskode.</p>
<p>Du er selv ansvarlig for, at scriptet følger de regler, det site du henter fra har.</p>`,
      },
      {
        h2: 'Ip skifter i en browser',
        html: `<p>Søgningen „ip skifter“ dækker over det samme behov. I en browser sætter du HTTP-porten op i proxyindstillingerne, og listen skifter adresse uden at du rører ved browseren igen.</p>`,
      },
      {
        h2: 'Roterende boligproxy',
        html: `<p>En roterende boligproxy kombinerer en ny adresse ved hver forespørgsel med IP-adresser fra almindelige hjemmeforbindelser. Den type har sin egen side: <a href="/da/boligproxy">boligproxy</a>. Har du brug for danske adresser, står de på <a href="/da/proxy-danmark">proxy Danmark</a>.</p>
<p>Boligadresser starter fra ${R} pr. GB. Det er den samme pris, uanset om listen er roterende eller sticky.</p>`,
      },
      {
        h2: 'Pris og fakturering',
        html: `<p>Du betaler pr. GB, der går gennem listen. Prisen sættes af din største enkeltopladning, og en sats, du først har nået, stiger ikke igen. Minimum for krypto er ${C}, og for kort ${K}. Første opladning får ${B} ekstra kredit.</p>`,
      },
      {
        h2: 'Fakta om roterende proxy',
        html: facts([
          ['Ny IP', 'ved hver forespørgsel i roterende tilstand'],
          ['Sticky session', `fra 1 minut til ${S} minutter`],
          ['Protokoller', 'HTTP, HTTPS og SOCKS5 med brugernavn og adgangskode'],
          ['Fra-pris, bolig', `${R} pr. GB`],
          ['Adgang', 'ingen IP-liste og ingen grænse for samtidige forbindelser'],
        ]),
      },
    ],
    faqs: [
      { q: 'Hvad betyder roterende proxy?', a: 'Roterende betyder, at listen giver en ny IP-adresse ved hver forespørgsel. Det modsatte er sticky session, hvor den samme adresse holder i den periode, du vælger.' },
      { q: 'Kan jeg skifte IP adresse uden kode?', a: 'Ja. Du vælger roterende i panelet og peger dit program på listen. Et script er dog den mest direkte vej, når mange sider skal hentes.' },
      { q: 'Hvor længe holder en sticky session?', a: `Fra 1 minut op til ${S} minutter. Derefter får forbindelsen en ny adresse.` },
      { q: 'Får jeg en IP, der kun er min?', a: 'Nej. Adresserne kommer fra en fælles pulje. En sticky session holder en adresse, men den er ikke eksklusiv for dig.' },
      { q: 'Koster det ekstra at skifte IP?', a: 'Nej. Der er ingen særskilt pris for et skift. Du betaler pr. GB, uanset om adressen skifter eller bliver den samme.' },
      { q: 'Virker det i en browser?', a: 'Ja, men i Chrome og Firefox skal du bruge HTTP-porten, fordi de ikke kan logge ind på SOCKS5 med adgangskode. Porten står i panelet ved siden af listen.' },
    ],
  },
  {
    market: 'da',
    slug: 'socks5-proxy',
    group: 'socks5',
    nav: 'SOCKS5 proxy',
    pool: 'datacenter',
    keywords: ['proxy socks5', 'køb socks5 proxy', 'socks5 proxy dansk', 'socks5 proxy danmark'],
    title: 'Proxy SOCKS5 med brugernavn og adgangskode | BurnerProxy',
    description: 'Proxy SOCKS5 med brugernavn og adgangskode, og de samme lister virker også over HTTP og HTTPS. Betal pr. GB med krypto eller kort, og vælg land i listen.',
    h1: 'Proxy SOCKS5 til scripts og værktøjer',
    lead: 'SOCKS5 er en protokol, der videresender forbindelser for et program. Mange værktøjer har ingen egen HTTP-indstilling, men kan alligevel tale SOCKS5. Hos os er listen den samme, og du logger ind med brugernavn og adgangskode.',
    sections: [
      {
        h2: 'Hvad SOCKS5 er',
        html: `<p>SOCKS5 er femte version af SOCKS-protokollen. Programmet beder proxyen om at åbne en forbindelse til en adresse, og proxyen står for den videre trafik. Protokollen siger ikke noget om indholdet af siderne, kun om forbindelsen.</p>
<p>Den største forskel til en HTTP-proxy er, at SOCKS5 ikke er bundet til webtrafik. Derfor er den nyttig til scripts og programmer, der taler andre protokoller end HTTP.</p>`,
      },
      {
        h2: 'Login med brugernavn og adgangskode',
        html: `<p>Hver liste har et brugernavn og en adgangskode, og de er private for dig. Der er ingen IP-liste, så du skal ikke registrere din adresse hos os, og der er ingen grænse for samtidige forbindelser.</p>
<pre>curl -x socks5://USER:PASS@HOST:PORT https://ECHO-ADRESSE</pre>
<p>Kommandoen sender forespørgslen gennem listen. ECHO-ADRESSE er en side, der svarer med den adresse, den ser. Erstat den med en side, du selv bruger, og erstat USER, PASS, HOST og PORT med værdierne fra din liste.</p>`,
      },
      {
        h2: 'Køb socks5 proxy: hvad du betaler',
        html: `<p>Du køber ikke en SOCKS5-proxy som en særskilt vare. Du opretter en liste, vælger protokol og land, og betaler for de GB, der går igennem. Prisen pr. GB falder, når dine opladninger bliver større, og den laveste sats for datacenterpuljen er ${D} pr. GB.</p>
<p>Første opladning får ${B} ekstra kredit oveni. Kredit udløber ikke, og du kan oplade igen, når du vil.</p>`,
      },
      {
        h2: 'Chrome og Firefox: brug HTTP-porten',
        html: `<p>Chrome og Firefox kan ikke logge ind på en SOCKS5-proxy med adgangskode. Når du vil bruge listen i en af dem, vælger du HTTP-porten på samme liste. Login er det samme, og porten står i panelet ved siden af listen.</p>
<p>Skal du bruge SOCKS5 direkte, må dit program kunne sende brugernavn og adgangskode til proxyen. Det er en indstilling i programmet, ikke noget vi ændrer i listen.</p>`,
      },
      {
        h2: 'Socks5 proxy dansk og Danmark',
        html: `<p>Mange søger efter „socks5 proxy dansk“ eller „socks5 proxy danmark“, når de vil have en dansk adresse. Vælg Danmark som land, når du opretter listen. Hvor mange adresser der findes i Danmark, står på <a href="/da/proxy-danmark">proxy Danmark</a>.</p>
<p>Vil du se, hvilken adresse siden får gennem listen, kan du bruge <a href="/da/proxy-checker">proxy checker</a>. Den viser IP-adressen og landet, og intet andet.</p>`,
      },
      {
        h2: 'Fakta om SOCKS5 på BurnerProxy',
        html: facts([
          ['Protokoller', 'HTTP, HTTPS og SOCKS5 på samme liste'],
          ['Login', 'brugernavn og adgangskode, ingen IP-liste'],
          ['Samtidige forbindelser', 'ingen grænse'],
          ['Browser', 'HTTP-porten, fordi Chrome og Firefox ikke kan logge ind på SOCKS5 med adgangskode'],
          ['Fra-pris, datacenter', `${D} pr. GB`],
        ]),
      },
    ],
    faqs: [
      { q: 'Er SOCKS5 det samme som en HTTP-proxy?', a: 'Nej. En HTTP-proxy er beregnet til webtrafik. SOCKS5 videresender forbindelser og kender ikke webprotokollen. På vores lister virker begge med brugernavn og adgangskode.' },
      { q: 'Kan jeg bruge SOCKS5 i Chrome?', a: 'Ikke med adgangskode. Brug HTTP-porten fra samme liste i Chrome.' },
      { q: 'Hvilket portnummer har SOCKS5?', a: 'Porten står i panelet ved siden af hver liste, så du kan kopiere den direkte.' },
      { q: 'Kan jeg vælge dansk IP til SOCKS5?', a: 'Ja. Vælg Danmark som land, når du opretter listen. Antallet af adresser i Danmark står på landesiden.' },
      { q: 'Er der en grænse for samtidige forbindelser?', a: 'Nej. Der er ingen grænse for samtidige forbindelser, og der er ingen IP-liste.' },
      { q: 'Hvordan betaler jeg?', a: `Med krypto fra ${C} eller med kort fra ${K}. Der er intet abonnement, og intet fornyes automatisk.` },
    ],
  },
  {
    market: 'da',
    slug: 'proxy-checker',
    group: 'proxy-check',
    nav: 'Proxy checker',
    tool: 'my-ip',
    keywords: ['proxy checker', 'proxy test', 'test proxy', 'tjek proxy'],
    title: 'Proxy checker: se din IP gennem proxyen | BurnerProxy',
    description: 'Proxy checker: åbn siden gennem din proxy, så viser boksen øverst den IP-adresse og det land, websitet ser. Tjek proxyen uden at installere noget.',
    h1: 'Proxy checker til IP-adresse og land',
    lead: 'Denne proxy checker viser den IP-adresse og det land, websitet ser lige nu. Boksen står mellem overskriften og denne tekst. Åbn siden gennem din proxy, og boksen viser proxyens adresse i stedet for din egen.',
    sections: [
      {
        h2: 'Sådan tester du en proxy i browseren',
        html: `<ol>
<li>Åbn denne side uden proxy. Boksen viser din egen IP-adresse og dit land.</li>
<li>Sæt proxyen op i browseren med HTTP-porten fra din liste, og brug brugernavn og adgangskode.</li>
<li>Åbn siden igen. Hvis boksen viser en anden adresse, går trafikken gennem proxyen.</li>
</ol>
<p>Søgningen „proxy test“ bruges om det samme: en side, der viser, hvilken adresse du har lige nu. Søgningen „test proxy“ også.</p>`,
      },
      {
        h2: 'Hvad boksen viser, og hvad den ikke viser',
        html: `<p>Boksen viser to ting: IP-adressen og landet. Den viser ikke hastighed, ikke en anonymitetsscore, ikke en by og ikke en internetudbyder, og den kontrollerer ikke, om en port er åben.</p>
<p>Den er altså et enkelt tjek af, hvilken adresse siden får. Har du brug for mere end det, må du teste med andre værktøjer.</p>`,
      },
      {
        h2: 'Tjek proxy fra kommandolinjen',
        html: `<p>Vil du tjekke en liste i et script, kan du hente den samme oplysning med curl. Kommandoen sender en forespørgsel gennem proxyen og skriver den adresse ud, som websitet ser.</p>
<pre>curl -x http://USER:PASS@HOST:PORT https://ECHO-ADRESSE</pre>
<p>ECHO-ADRESSE er en side, der svarer med en IP-adresse som ren tekst. Erstat USER, PASS, HOST og PORT med værdierne fra din liste. Har du en sticky liste, går den samme adresse igen inden for samme session.</p>`,
      },
      {
        h2: 'Når adressen ikke skifter',
        html: `<p>Hvis boksen viser din egen adresse efter opsætningen, er proxyen ikke sat op i det program, du tester. Kontroller HTTP-porten, brugernavnet og adgangskoden. Chrome og Firefox kan ikke logge ind på SOCKS5 med adgangskode, og det er derfor, vi peger på HTTP-porten.</p>`,
      },
      {
        h2: 'Roterende eller sticky: hvad testen viser',
        html: `<p>I en roterende liste får hver forespørgsel en ny adresse, så to kald giver to forskellige adresser. I en sticky session holder listen den samme adresse i op til ${S} minutter. Begge tilstande kan du teste her, fordi boksen viser det, der er aktivt lige nu.</p>
<p>Læs mere om forskellen på <a href="/da/roterende-proxy">roterende proxy</a>, og om boligadresser på <a href="/da/boligproxy">boligproxy</a>.</p>`,
      },
      {
        h2: 'Hvor du går videre',
        html: `<p>Har du endnu ikke en liste, står hvad en proxy er på <a href="/da/hvad-er-proxy">hvad er proxy</a>. Til en dansk adresse kan du bruge <a href="/da/proxy-danmark">proxy Danmark</a>, og til SOCKS5 står det på <a href="/da/socks5-proxy">SOCKS5</a>.</p>`,
      },
    ],
    faqs: [
      { q: 'Hvad er en proxy checker?', a: 'En proxy checker er en side, der viser den IP-adresse og det land, websitet ser. Åbnes siden gennem en proxy, viser den proxyens adresse.' },
      { q: 'Viser siden hastigheden for min proxy?', a: 'Nej. Siden viser kun IP-adresse og land.' },
      { q: 'Kan jeg se en anonymitetsscore eller en port?', a: 'Nej. Der er ingen anonymitetsscore, og der er ingen portkontrol på siden.' },
      { q: 'Hvorfor viser boksen mit eget land uden proxy?', a: 'Fordi websitet ser din egen internetforbindelse, når du ikke bruger en proxy. Det er den adresse, du har uden listen.' },
      { q: 'Virker siden med SOCKS5?', a: 'Ja, hvis dit program kan sende brugernavn og adgangskode til SOCKS5. I Chrome og Firefox bruger du HTTP-porten.' },
      { q: 'Kan jeg teste flere lande?', a: 'Ja. Lav en liste pr. land, eller skift land på listen, og åbn siden igen.' },
    ],
  },
  {
    market: 'da',
    slug: 'proxy-danmark',
    group: 'geo-dk',
    nav: 'Proxy Danmark',
    keywords: ['proxy danmark', 'dansk proxy', 'dansk ip proxy', 'proxy dk', 'proxy til danmark', 'køb proxy til danmark', 'proxy københavn', 'proxy danske ip'],
    title: 'Proxy Danmark: danske IP-adresser pr. GB | BurnerProxy',
    description: 'Proxy Danmark med danske IP-adresser i en liste. Vælg Danmark som land, betal pr. GB med krypto eller kort, og brug HTTP, HTTPS eller SOCKS5 med login.',
    h1: 'Proxy Danmark: danske IP-adresser til din liste',
    lead: `Proxy Danmark giver dig adresser fra danske internetforbindelser. Det er nyttigt, når et site viser andre priser, varer eller søgeresultater til folk i Danmark. Danmark har ${over('DK')} IP-adresser i vores pulje, og du betaler pr. GB.`,
    sections: [
      {
        h2: 'Hvorfor danske IP-adresser',
        html: `<p>Mange danske sider viser noget andet til besøgende, afhængigt af hvor de kommer fra. Det gælder søgeresultater på Google.dk, annoncer på DBA og boliger på Boligsiden. Hvis forespørgslen kommer fra et andet land, kan svaret se anderledes ud.</p>
<p>Med en dansk adresse ser sitet en besøgende fra Danmark. Derfor søger mange efter „dansk proxy“ eller „dansk ip proxy“, og de to ord peger mod samme behov.</p>`,
      },
      {
        h2: 'Bolig og mobil i Danmark',
        html: `<p>Boligadresser kommer fra danske hjemmeforbindelser, og den laveste pris for en boligproxy er ${R} pr. GB. Der findes også en mobilpulje i Danmark, med en laveste pris på ${M} pr. GB, for adresser fra operatørernes mobilnet.</p>
<p>En ny mobil linje åbnes, når saldoen rækker til omkring 1 GB mobiltrafik. Før du har den saldo, kan du bruge boligadresserne. Se <a href="/da/boligproxy">boligproxy</a> og <a href="/da/mobilproxy">mobilproxy</a>.</p>`,
      },
      {
        h2: 'København som by',
        html: `<p>I byvalget for Danmark finder du København. Det er den eneste by på listen for landet. Søgningen „proxy københavn“ går til samme side, og den gælder kun den by.</p>
<p>Vi oplyser ikke, hvor mange adresser der er i København. I mindre byer kan der i et øjeblik være få adresser, så vælg landet, hvis du ikke har brug for en bestemt by.</p>`,
      },
      {
        h2: 'Eksempel: 20 GB i Danmark',
        html: `<p>Antag at du henter 20 GB med boligproxy til Danmark ved den laveste sats, som først nås med store opladninger. Det er 20 gange ${R}, altså ${times(R, 20)}.</p>
<p>En mobil linje har sin egen pris, og den kan du se i panelet, før du opretter listen.</p>`,
      },
      {
        h2: 'Dansk proxy i tal',
        html: facts([
          ['IP-adresser i Danmark', over('DK')],
          ['By i valget', 'København'],
          ['Mobil', 'ja, der findes en mobilpulje'],
          ['Laveste pris pr. GB, bolig', R],
          ['Laveste pris pr. GB, mobil', M],
          ['Krypto fra', C],
          ['Kort fra', K],
        ]),
      },
      {
        h2: 'Kom i gang med en dansk liste',
        html: `<p>Opret en konto med e-mail og adgangskode. Der kræves ingen ID, ingen selfie og intet telefonnummer. Opret derefter en liste, vælg Danmark, og kopier login til dit program.</p>
<p>Søgningerne „proxy til danmark“ og „køb proxy til danmark“ går til samme side, og det gør „proxy dk“ også. Søgningen „proxy danske ip“ peger ligeledes hertil. Vil du først se, hvilken adresse siden får, kan du bruge <a href="/da/proxy-checker">proxy checker</a>.</p>
<p>Den generelle opsætning står på <a href="/da/hvad-er-proxy">hvad er proxy</a>, og SOCKS5 står på <a href="/da/socks5-proxy">SOCKS5 proxy</a>.</p>`,
      },
    ],
    faqs: [
      { q: 'Kan jeg få en dansk IP-adresse?', a: 'Ja. Vælg Danmark som land, når du opretter listen. Boligadresser og mobiladresser fra Danmark er tilgængelige.' },
      { q: 'Hvor mange danske IP-adresser er der?', a: `Danmark har ${over('DK')} IP-adresser i vores pulje. Tallet kan ændre sig over tid.` },
      { q: 'Kan jeg vælge en dansk by?', a: 'Ja, København er den by, du kan vælge for Danmark. I små byer kan der i et øjeblik være få adresser, og vi lover ikke et bestemt antal.' },
      { q: 'Er der datacenter-adresser i Danmark?', a: 'Dækningen for datacenter ændrer sig, og den vises i panelet, når du opretter listen. Vi lover ikke en bestemt dansk datacenterpulje på forhånd.' },
      { q: 'Hvad koster en dansk proxy?', a: `Du betaler pr. GB. Laveste pris er ${R} for boligadresser og ${M} for mobil, og prisen falder, når dine opladninger bliver større.` },
      { q: 'Kan jeg bruge den til hele computeren?', a: 'Nej, den dækker kun det program, den er sat op i. Brug listen i hvert program, hvor du vil have en dansk adresse.' },
    ],
  },
]
