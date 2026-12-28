/**
 * Danish pages, part A (BurnerProxy, 2026-12-06): koeb-proxy, boligproxy,
 * mobilproxy, datacenterproxy. Prices, minimums and limits come from da-util.ts.
 */
import type { IntlPage } from '../intl-markets'
import { R, M, D, C, K, S, B } from './da-util'

export const DA_A: IntlPage[] = [
  {
    market: 'da',
    slug: 'koeb-proxy',
    group: 'home',
    nav: 'Køb proxy',
    pool: 'datacenter',
    keywords: ['proxy', 'proksi', 'proxy server', 'proxyserver', 'køb proxy', 'køb proxy server', 'anonym proxy', 'telegram proxy', 'proxy kryptovaluta', 'proxy pris'],
    title: 'Køb proxy: betal pr. GB, kryptovaluta eller kort | BurnerProxy',
    description: `Køb proxy med IP-adresser fra bolig-, mobil- og datacenterpuljer. Betal pr. GB, krypto fra ${C}, kort fra ${K}. Kun email for at oprette dig.`,
    h1: 'Køb proxy: rotation, land og betaling pr. GB',
    lead: `Her køber du proxy hos BurnerProxy. Du betaler for de GB, du bruger, med kryptovaluta eller kort. Oprettelsen kræver kun en email og en adgangskode, der er intet abonnement, og saldoen udløber ikke.`,
    sections: [
      {
        h2: 'Hvad du køber',
        html: `<p>En proxy er en mellemstation. Din trafik går gennem den, og siden du besøger ser en anden IP-adresse. BurnerProxy har tre pools, og alle betales af samme saldo:</p>
<ul>
<li><strong><a href="/da/boligproxy">Boligproxy</a></strong>: IP-adresser fra almindelige hjemmeforbindelser, fra ${R} pr. GB.</li>
<li><strong><a href="/da/mobilproxy">Mobilproxy</a></strong>: IP-adresser fra mobilnet på 4G og 5G, fra ${M} pr. GB.</li>
<li><strong><a href="/da/datacenterproxy">Datacenter proxy</a></strong>: IP-adresser fra servercentre, fra ${D} pr. GB.</li>
</ul>
<p>Mange søger på "proxy server" eller "proxyserver", og det er samme produkt. Skriver man "proksi", mener man det samme ord på dansk. Vælg pool efter den side, du skal ramme.</p>
<p>Priserne ovenfor er de laveste satser pr. GB i hver pool. Prisen pr. GB falder, når din største enkelte indbetaling bliver større, og et trin, du har nået, beholder du. Søgningen "proxy pris" handler om netop det. Den fulde prisoversigt står i panelet, når du har oprettet en konto.</p>`,
      },
      {
        h2: 'Køb proxy i fire trin',
        html: `<ol>
<li>Opret en konto med email og adgangskode. Der kræves ingen ID, selfie eller telefonnummer, uanset beløb.</li>
<li>Fyld saldoen op med kryptovaluta fra ${C}, eller med kort fra ${K} med 3-D Secure. Første indbetaling får ${B} ekstra kredit.</li>
<li>Åbn en linje i panelet, og vælg land, pool, rotation eller fastholdt session samt protokol.</li>
<li>Kopiér adresse, port, brugernavn og adgangskode ind i dit program. Porten står ved hver linje i panelet.</li>
</ol>
<p>Søgningen "køb proxy server" fører til de samme fire trin, fordi oprettelsen er den samme, uanset hvilken pool du vælger.</p>`,
      },
      {
        h2: 'Betaling med kryptovaluta eller kort',
        html: `<p>Vi tager Bitcoin, Monero, USDT på TRC20 eller ERC20, Ethereum, Litecoin, USDC og Solana. Søgningen "proxy kryptovaluta" peger på det: du kan betale uden at lægge et kort ind. Kort er også en mulighed, og din bank kan bede om en godkendelse med 3-D Secure.</p>
<p>Kryptoindbetalinger starter ved ${C}, og den mindste kortindbetaling er ${K}. Saldoen føres i amerikanske dollar, uanset hvordan du betaler. Der er intet abonnement, og intet fornyes af sig selv.</p>`,
      },
      {
        h2: 'Anonym proxy og telegram proxy',
        html: `<p>Søgningen "anonym proxy" handler typisk om, at siden ikke skal se din egen IP-adresse. Det gør en proxy, for siden ser adressen fra puljen. Proxyen krypterer dog ikke trafikken, og den er ikke en VPN. Den gælder kun for det program, hvor du har indstillet den. Begreberne forklares i <a href="/da/hvad-er-proxy">hvad er proxy</a>.</p>
<p>Også "telegram proxy" søges en del. Vores linjer er HTTP og SOCKS5 med brugernavn og adgangskode, og de forklares i <a href="/da/socks5-proxy">socks5 proxy</a>. Om en bestemt app kan bruge dem, afgør appens egne indstillinger, og det kan vi ikke garantere.</p>`,
      },
      {
        h2: 'Hvad vi gemmer, og hvad vi ikke sælger',
        html: `<ul>
<li><strong>Vi gemmer:</strong> email, antal GB pr. linje og dine indbetalinger.</li>
<li><strong>Vi gemmer ikke:</strong> hvilke sider du besøger, og hvad der går igennem proxyen.</li>
</ul>
<p>Der findes ingen ubegrænset pakke, for hver GB betales. Vi sælger ikke faste eller dedikerede IP-adresser. Alle udgange er IPv4. En sticky session holder én adresse i op til ${S} minutter, men adressen kommer stadig fra en fælles pulje, og brugernavn og adgangskode er kun dine.</p>
<p>Har du et spørgsmål, skriver du en billet i panelet. Billetterne besvares af mennesker, på engelsk.</p>`,
      },
    ],
    faqs: [
      { q: 'Kan jeg købe proxy uden ID?', a: 'Ja. Oprettelsen kræver kun en email og en adgangskode. Der skal ikke bruges ID, selfie eller telefonnummer, uanset hvor meget du indbetaler.' },
      { q: 'Hvad er den mindste indbetaling?', a: `Med kryptovaluta fra ${C} pr. indbetaling og med kort fra ${K}. Første indbetaling får ${B} ekstra kredit.` },
      { q: 'Skal jeg betale et abonnement?', a: 'Nej. Der er ingen abonnementsperiode, intet fornyes automatisk, og saldoen udløber ikke. Du betaler kun for de GB, du bruger.' },
      { q: 'Kan jeg vælge land for min proxy server?', a: 'Ja. Land kan vælges i alle tre pools. By kan vælges i boligpuljen, hvor den dækker byen. Dækningen pr. land i datacenter-puljen vises i panelet, når du opretter listen.' },
      { q: 'Er proxy og VPN det samme?', a: 'Nej. En proxy krypterer ikke trafikken, og den virker kun i det program, hvor du har indstillet den.' },
      { q: 'Får jeg support på dansk?', a: 'Nej. Support sker via billetter i panelet, og billetterne besvares af mennesker på engelsk.' },
      { q: 'Kan jeg få en proxy, der kun er min?', a: `Nej. IP-adresserne kommer fra en fælles pulje. En session kan holde én adresse i op til ${S} minutter, og brugernavn og adgangskode er kun dine.` },
    ],
  },
  {
    market: 'da',
    slug: 'boligproxy',
    group: 'residential',
    nav: 'Dansk boligproxy',
    pool: 'residential',
    keywords: ['boligproxy', 'dansk boligproxy', 'boligproxy danmark', 'køb boligproxy'],
    title: 'Boligproxy med danske IP-adresser, betaling pr. GB | BurnerProxy',
    description: `Boligproxy med IP-adresser fra hjemmeforbindelser. Vælg land og by, rotation eller fastholdt session. Betal pr. GB fra ${R}.`,
    h1: 'Boligproxy: IP-adresser fra danske hjemmeforbindelser',
    lead: `En boligproxy sender din trafik gennem en IP-adresse fra et almindeligt hjemmenet, så siden ser en besøgende fra det valgte land. Du kan vælge Danmark som land, og du betaler pr. GB fra ${R}, med en konto der kun kræver email.`,
    sections: [
      {
        h2: 'Hvad er en boligproxy',
        html: `<p>En boligproxy bruger IP-adresser fra almindelige hjemmeforbindelser, ikke fra servercentre. Siden du besøger ser altså en adresse, der hører til en bruger i et hjem. Vi kalder poolen for boligproxy, og den er den pool, du vælger, når du vil have adresser fra almindelige forbindelser.</p>
<p>Hvis du endnu ikke ved, hvad en proxy er, kan du læse <a href="/da/hvad-er-proxy">hvad er proxy</a> først. Derefter giver det mening at se på land og by.</p>`,
      },
      {
        h2: 'Hvornår en boligproxy bruges',
        html: `<p>Det afgør ofte, hvilket net en besøgende kommer fra. Typiske opgaver er:</p>
<ul>
<li>overvågning af priser og lagerstatus i webshops, også danske;</li>
<li>tjek af søgeresultater og annoncer i en bestemt by;</li>
<li>kontrol af, hvordan en side ser ud for kunder i Danmark.</li>
</ul>
<p>Hvordan en side reagerer, er op til siden. Vi kan ikke love et bestemt resultat for en bestemt side.</p>`,
      },
      {
        h2: 'Dansk boligproxy: land, by og rotation',
        html: `<p>Søgningen boligproxy danmark betyder, at siden skal se en dansk adresse. Her vælger du Danmark som land, og det gælder i alle pools. Byvalg findes i boligpuljen, hvor den dækker byen. For Danmark står København på listen over byer. I mindre byer kan der være få ledige adresser i et bestemt øjeblik.</p>
<p>Der er to måder at bruge adresserne på:</p>
<ul>
<li><strong>Rotation</strong>: en ny IP-adresse ved hver ny forbindelse.</li>
<li><strong>Fastholdt session</strong>: samme adresse fra 1 minut op til ${S} minutter.</li>
</ul>
<p>Begge koster det samme pr. GB, og valget gøres pr. liste. Mere om rotation står på <a href="/da/roterende-proxy">roterende proxy</a>.</p>`,
      },
      {
        h2: 'Køb boligproxy og betal pr. GB',
        html: `<p>Prisen starter fra ${R} pr. GB, og det er den laveste sats for boligpuljen. Prisen falder, når din største enkelte indbetaling bliver større, og et nået trin forsvinder ikke igen. Hele prisoversigten vises i panelet efter oprettelsen.</p>
<p>Du betaler for de GB, du faktisk bruger. Kredit udløber ikke. Indbetalinger sker med kryptovaluta fra ${C} eller med kort fra ${K}, og første indbetaling får ${B} ekstra. Oprettelsen af konto og pakke foregår på <a href="/da/koeb-proxy">køb proxy</a>.</p>`,
      },
      {
        h2: 'Opsætning i et script',
        html: `<p>Hver linje i panelet viser værten, porten, brugernavnet og adgangskoden. Et kald med curl kan se sådan ud, hvor store bogstaver erstattes med dine egne værdier:</p>
<pre>curl -x http://BRUGERNAVN:ADGANGSKODE@VÆRT:PORT https://example.com</pre>
<p>I en browser bruger man HTTP-porten, for Chrome og Firefox kan ikke logge ind på en SOCKS5-proxy med adgangskode.</p>`,
      },
      {
        h2: 'Hvad boligproxy ikke er',
        html: `<p>En boligproxy er ikke en VPN og krypterer ikke trafikken. Den virker kun i det program, hvor du har sat den op, og den ændrer ikke din browsers fingeraftryk. IP-adresserne deles i en pulje, og brugernavn og adgangskode er kun dine. Vi sælger ikke faste adresser.</p>`,
      },
    ],
    faqs: [
      { q: 'Hvad er en boligproxy?', a: 'En proxy med IP-adresser fra almindelige hjemmeforbindelser. Siden du besøger ser en adresse fra det valgte land og ikke din egen.' },
      { q: 'Kan jeg vælge en dansk IP-adresse?', a: 'Ja. Vælg Danmark som land i boligpuljen. Byen København står på listen, og den kan vælges i panelet.' },
      { q: 'Hvad koster en boligproxy?', a: `Fra ${R} pr. GB. Prisen falder med større indbetalinger, og du betaler kun for de GB, du bruger.` },
      { q: 'Er det en fast IP-adresse?', a: `Nej. Med rotation skifter adressen ved hver ny forbindelse. Med fastholdt session holdes en adresse i op til ${S} minutter, og den kommer stadig fra en fælles pulje.` },
      { q: 'Kan jeg bruge den i Chrome?', a: 'Ja, med HTTP-porten. Chrome og Firefox kan ikke logge ind på SOCKS5 med adgangskode.' },
      { q: 'Hvilke betalingsmåder tager I?', a: `Kryptovaluta fra ${C} og kort fra ${K}. Bitcoin, Monero, USDT, Ethereum, Litecoin, USDC og Solana.` },
    ],
  },
  {
    market: 'da',
    slug: 'mobilproxy',
    group: 'mobile',
    nav: 'Mobilproxy 4G og 5G',
    pool: 'mobile',
    keywords: ['mobilproxy', 'mobil proxy', '4g proxy', '5g proxy', 'mobilproxy 4g', 'mobil proxy danmark', 'køb mobil proxy'],
    title: 'Mobilproxy: 4G- og 5G-IP-adresser, betaling pr. GB | BurnerProxy',
    description: `Mobilproxy med IP-adresser fra danske mobilnet på 4G og 5G. Rotation eller fastholdt session, betaling pr. GB fra ${M}, og kun email for at oprette dig.`,
    h1: 'Mobilproxy: IP-adresser fra mobilnet med 4G og 5G',
    lead: `En mobilproxy sender din trafik gennem en IP-adresse fra et mobilselskabs net. Siden ser en mobilforbindelse i det valgte land. Mobilpuljen har en dansk del, og prisen starter ved ${M} pr. GB.`,
    sections: [
      {
        h2: '4G proxy og 5G proxy i samme pulje',
        html: `<p>Mobil-IP-adresser kommer fra mobilselskabernes net, både 4G og 5G. De er en anden type end <a href="/da/boligproxy">boligproxy</a> og <a href="/da/datacenterproxy">datacenter proxy</a>, og de vælges i samme panel med de andre pools. Begreberne står forklaret i <a href="/da/hvad-er-proxy">hvad er proxy</a>.</p>
<p>Man vælger land og ikke et bestemt net. Hvilket net en adresse kommer fra, afgøres af puljen i det øjeblik, du bruger den.</p>`,
      },
      {
        h2: 'Hvornår en mobil IP-adresse bruges',
        html: `<p>Nogle opgaver handler om, hvad en mobilbruger ser:</p>
<ul>
<li>kontrol af mobile sider og af annoncer, der vises på telefoner;</li>
<li>test af, hvordan en mobilside svarer, når den kaldes fra et mobilnet;</li>
<li>indsamling af mobile søgeresultater i et bestemt land.</li>
</ul>
<p>Hvis din opgave kun kræver en almindelig hjemmeadresse, er <a href="/da/roterende-proxy">roterende proxy</a> og boligpuljen ofte nok.</p>`,
      },
      {
        h2: 'Mobil proxy i Danmark',
        html: `<p>Søgningen mobil proxy danmark dækker netop den pulje. Danmark har en mobilpulje, og den vælges som land i panelet. For mobil vælger du land, mens byvalget hører til boligproxy.</p>
<p>Hvis du kun vil vide, om en mobil linje kan åbnes i Danmark, står det i panelet, for pulje og dækning ændrer sig over tid.</p>`,
      },
      {
        h2: 'Køb mobil proxy og betal pr. GB',
        html: `<p>En mobil linje kan åbnes, når saldoen har nok mobilkredit til det. Panelet viser, hvor meget der skal være. Derefter betales hver GB fra ${M}, og prisen falder med større indbetalinger efter den samme regel som i de andre pools.</p>
<p>Indbetalinger sker med kryptovaluta fra ${C} eller med kort fra ${K} med 3-D Secure. Første indbetaling får ${B} ekstra, og mobil og bolig deler samme saldo. Der er ingen ekstra konto for mobilpuljen.</p>`,
      },
      {
        h2: 'Rotation eller fastholdt session',
        html: `<p>En mobil linje kan rotere: ny adresse ved hver ny forbindelse. Den kan også holde én adresse i en fastholdt session fra 1 minut til ${S} minutter. Valget gøres pr. liste og koster det samme.</p>
<p>Linjen virker over HTTP, HTTPS og SOCKS5 med brugernavn og adgangskode. Der er ingen IP-liste, du skal godkende på forhånd.</p>`,
      },
      {
        h2: 'Hvad mobilproxy ikke er',
        html: `<p>Mobilproxy er heller ikke en VPN. Proxyen krypterer ikke din trafik, og den gælder kun for det program, hvor linjen er sat op. Mobil-IP-adresser er ikke faste. Det eneste, der er dit, er brugernavn og adgangskode.</p>`,
      },
    ],
    faqs: [
      { q: 'Hvad er en mobilproxy?', a: 'En proxy med IP-adresser fra mobilselskabers net på 4G og 5G. Siden ser en mobilforbindelse i det valgte land.' },
      { q: 'Hvad er mobilproxy 4G?', a: 'Det er mobilproxy på 4G-net. Mobilpuljen dækker både 4G og 5G, og du vælger land, ikke et bestemt net.' },
      { q: 'Kan jeg vælge en dansk mobil IP-adresse?', a: 'Ja. Vælg Danmark som land. For mobil vælger man land og ikke by.' },
      { q: 'Hvornår kan jeg oprette en mobil linje?', a: 'Når saldoen har nok mobilkredit til at åbne en linje. Panelet viser, hvor meget der skal være.' },
      { q: 'Hvad koster mobilproxy?', a: `Fra ${M} pr. GB. Prisen falder, når din største enkelte indbetaling bliver større.` },
      { q: 'Kan jeg betale med kort?', a: `Ja, fra ${K} med 3-D Secure. Med kryptovaluta fra ${C}.` },
    ],
  },
  {
    market: 'da',
    slug: 'datacenterproxy',
    group: 'datacenter',
    nav: 'Proxy datacenter',
    pool: 'datacenter',
    keywords: ['proxy datacenter', 'datacenterproxy', 'datacenter proxy danmark', 'køb datacenter proxy'],
    title: 'Proxy datacenter: serverproxyer, betaling pr. GB | BurnerProxy',
    description: `Proxy datacenter med IP-adresser fra servercentre, land og rotation eller fastholdt session. Betal pr. GB fra ${D}. Dækning pr. land vises i panelet.`,
    h1: 'Proxy datacenter til web scraping og store jobs',
    lead: `Datacenter proxy bruger IP-adresser fra servercentre. Det er den pulje, der har den laveste pris pr. GB hos os, fra ${D}. Den passer til opgaver, hvor volumen og pris pr. GB betyder mest, og hvor adressen ikke skal ligne en hjemmeforbindelse.`,
    sections: [
      {
        h2: 'Hvad er en datacenter proxy',
        html: `<p>Det er en proxy, hvor IP-adresserne hører til servercentre og ikke til hjemmeforbindelser. Siden ser altså en serveradresse. Søgningerne datacenterproxy og proxy datacenter går begge til den samme pulje.</p>
<p>Er du i tvivl om, hvilken pool der passer, kan du sammenligne med <a href="/da/boligproxy">boligproxy</a> og <a href="/da/mobilproxy">mobilproxy</a>. Forskellen er adressetypen, og prisen pr. GB er den laveste af de tre.</p>`,
      },
      {
        h2: 'Til web scraping, overvågning og store jobs',
        html: `<p>Typiske opgaver er indsamling af offentlige sider i stor mængde, overvågning af priser og indhold, og tests, der sender mange forespørgsler i træk. Ved mange forespørgsler bruger man ofte rotation, hvor hver ny forbindelse får en ny IP-adresse. Det er beskrevet på <a href="/da/roterende-proxy">roterende proxy</a>.</p>`,
      },
      {
        h2: 'Datacenter proxy i Danmark',
        html: `<p>Søgningen "datacenter proxy danmark" er forståelig, men dækningen pr. land i datacenter-puljen ændrer sig. Den vises live, når du opretter en liste. Derfor lover vi ikke en bestemt pulje i et bestemt land. Vælg land i panelet, og se hvilke adresser der er ledige.</p>`,
      },
      {
        h2: 'Køb datacenter proxy og betal pr. GB',
        html: `<p>Du køber datacenter proxy ved at fylde saldoen op. Kryptovaluta starter ved ${C}, kort ved ${K}, og første indbetaling får ${B} ekstra. Prisen starter ved ${D} pr. GB og falder med større indbetalinger. Der er ingen månedlig pakke, og kredit udløber ikke.</p>`,
      },
      {
        h2: 'Opsætning med HTTP, HTTPS og SOCKS5',
        html: `<p>Hver linje har et brugernavn og en adgangskode, og de virker over HTTP, HTTPS og SOCKS5. Der er ingen IP-liste, du skal godkende. Et eksempel med SOCKS5 i curl ser sådan ud, hvor store bogstaver erstattes med dine værdier:</p>
<pre>curl --proxy socks5h://BRUGERNAVN:ADGANGSKODE@VÆRT:PORT https://example.com</pre>`,
      },
      {
        h2: 'Hvad datacenter proxy ikke er',
        html: `<p>Den er ikke en VPN, og den krypterer ikke trafikken. Den virker kun i det program, hvor du har sat den. IP-adresserne er ikke faste, og vi sælger ikke en adresse, der kun er din.</p>`,
      },
    ],
    faqs: [
      { q: 'Hvad er forskellen på datacenter og bolig?', a: 'Datacenter-IP-adresser hører til servercentre, boligadresser til almindelige hjemmeforbindelser. Datacenter-puljen har den laveste pris pr. GB hos os.' },
      { q: 'Findes der datacenter proxy i Danmark?', a: 'Dækningen pr. land ændrer sig. Du ser den live i panelet, når du opretter listen, og vi lover ingen bestemt pulje i Danmark.' },
      { q: 'Kan jeg bruge datacenterproxy med SOCKS5?', a: 'Ja. Linjen virker over SOCKS5 med brugernavn og adgangskode.' },
      { q: 'Kan jeg skifte IP-adresse?', a: `Ja. Med rotation får hver ny forbindelse en ny adresse. Med fastholdt session holdes én adresse i op til ${S} minutter.` },
      { q: 'Skal jeg betale et abonnement?', a: 'Nej. Der er ingen månedlig pakke. Du betaler pr. GB, og kredit udløber ikke.' },
      { q: 'Er der en grænse for samtidige forbindelser?', a: 'Ja, en datacenterlinje har et loft. Skal du bruge mange forbindelser på én gang, så spørg, før du fylder op, eller åbn en linje mere. Den har sit eget loft.' },
    ],
  },
]
