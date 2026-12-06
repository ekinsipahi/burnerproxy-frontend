/**
 * Norwegian (Bokmål) pages for BurnerProxy, part A: the buying page (home) and the
 * three pool pages (residential, mobile, datacenter). Figures come from no-util.ts.
 */
import type { IntlPage } from '../intl-markets'
import { R, M, D, C, K, S, B } from './no-util'

export const NO_A: IntlPage[] = [
  {
    market: 'no',
    slug: 'kjope-proxy',
    group: 'home',
    nav: 'Kjøp proxy',
    pool: 'datacenter',
    keywords: ['proxy', 'proksi', 'beste proxy', 'kjøpe proxy', 'proxy pris', 'proxy per gb', 'kjøpe proxy med krypto'],
    title: 'Kjøp proxy med krypto, betal per GB | BurnerProxy',
    description: 'Kjøp proxy på én saldo: bolig, mobil og datasenter. Registrer med e-post, betal med krypto eller kort, og betal bare for GB du bruker.',
    h1: 'Kjøp proxy: én saldo, tre typer, betal per GB',
    lead: 'Du fyller på saldoen i dollar og åpner linjer fra tre pooler: bolig, mobil og datasenter. Registrering krever bare e-postadresse og passord. Det finnes ingen abonnement og ingen fornyelse, og saldoen utløper ikke.',
    sections: [
      {
        h2: 'Hvilken proxy passer deg?',
        html: `<p>Velg etter hva nettstedet du besøker forventer å se:</p>
<ul>
<li><strong><a href="/no/bolig-proxy">Boligproxy</a></strong>: IP-adresser fra vanlige hjemmenettverk, fra ${R} per GB.</li>
<li><strong><a href="/no/mobil-proxy">Mobilproxy</a></strong>: adresser fra mobiloperatører på 4G og 5G, fra ${M} per GB.</li>
<li><strong><a href="/no/datasenter-proxy">Datasenter proxy</a></strong>: adresser fra datasentre, fra ${D} per GB.</li>
</ul>
<p>Alle tre typene føres på samme saldo. Du kan starte med én og legge til en annen senere, uten å registrere noe nytt. Er du ny i emnet, les <a href="/no/hva-er-en-proxy">hva er en proxy</a> først.</p>`,
      },
      {
        h2: 'Kjøpe proxy i fire steg',
        html: `<ol>
<li>Opprett konto med e-postadresse og passord.</li>
<li>Fyll på saldoen med krypto fra ${C}, eller med kort fra ${K}. Første påfylling får ${B} i bonuskreditt.</li>
<li>Åpne en linje i panelet, og velg land, modus og protokoll.</li>
<li>Kopier innlogging, passord og port inn i nettleseren, skriptet eller programmet.</li>
</ol>
<p>Linjene fungerer over HTTP, HTTPS og SOCKS5, med brukernavn og passord. Det er ingen IP-liste å fylle ut, og ingen grense for samtidige forbindelser. Alt panelet gjør, kan også gjøres via API.</p>`,
      },
      {
        h2: 'Proxy pris: betal for GB du bruker',
        html: `<p>Proxy per GB betyr at du betaler for hver GB som går gjennom proxyen. Prisen per GB synker når påfyllingene blir større. Hvilket trinn du står på, avgjøres av den største enkeltpåfyllingen din, og et trinn du har nådd, går ikke tilbake. Hele prisstigen finner du i panelet etter registrering.</p>
<p>Det finnes ingen månedlig leie og ingen ubegrenset plan. Alle GB er målt og betalt.</p>`,
      },
      {
        h2: 'Slik finner du den beste proxy for deg',
        html: `<p>Ingen tjeneste passer alle. Se etter fire ting når du sammenligner:</p>
<ul>
<li>betaling per GB, ikke en fast pakke som utløper;</li>
<li>roterende liste og sticky-sesjon, begge tilgjengelige;</li>
<li>valg av land, og tydelig oppgitt hvilke land som har hvilken pool;</li>
<li>hva tjenesten lagrer om deg, og hva den ikke lagrer.</li>
</ul>
<p>Mer om roterende adresser og sesjoner finner du under <a href="/no/endre-ip-adresse">endre IP-adresse</a>.</p>`,
      },
      {
        h2: 'Proksi og proxy: samme tjeneste',
        html: `<p>Noen skriver «proksi», andre skriver «proxy». Begge ordene betyr det samme: en mellomtjener som sender forespørslene dine videre med en annen IP-adresse. Hvis du vil ha proxy for Norge spesifikt, se <a href="/no/proxy-norge">proxy i Norge</a>.</p>`,
      },
      {
        h2: 'Hva vi lagrer',
        html: `<ul>
<li><strong>Vi lagrer</strong> e-postadressen, GB brukt per linje og påfyllingene dine.</li>
<li><strong>Vi lagrer ikke</strong> hvilke nettsteder du besøker, eller innholdet som går gjennom.</li>
<li><strong>Vi ber aldri om</strong> pass, selfie eller telefonnummer, uansett beløp.</li>
</ul>`,
      },
    ],
    faqs: [
      { q: 'Kan jeg kjøpe proxy med krypto?', a: `Ja. Vi tar Bitcoin, Monero, USDT (TRC20 eller ERC20), Ethereum, Litecoin, USDC og Solana. Minstebeløpet for krypto er ${C}. Saldoen føres i amerikanske dollar.` },
      { q: 'Kan jeg betale med kort?', a: `Ja, fra ${K}. Betalingen går gjennom 3-D Secure, så banken din kan be deg bekrefte den.` },
      { q: 'Må jeg oppgi ID for å kjøpe proxy?', a: 'Nei. Registrering krever bare e-post og passord, også for store beløp.' },
      { q: 'Finnes det en månedlig plan?', a: 'Nei. Det finnes ingen leieperiode og ingen abonnement. Du betaler per GB, og saldoen utløper ikke.' },
      { q: 'Er proxy det samme som VPN?', a: 'Nei. En proxy gjelder bare for programmet der den er satt opp. Den krypterer ikke trafikken og endrer ikke nettleserens fingeravtrykk.' },
      { q: 'Svarer dere på norsk?', a: 'Henvendelser sendes som ticket i panelet. Svarene kommer fra mennesker, på engelsk.' },
    ],
  },
  {
    market: 'no',
    slug: 'bolig-proxy',
    group: 'residential',
    nav: 'Boligproxy',
    pool: 'residential',
    keywords: ['boligproxy', 'bolig proxy', 'kjøpe boligproxy', 'roterende boligproxy'],
    title: 'Boligproxy med land og by, betal per GB | BurnerProxy',
    description: `Boligproxy med IP-adresser fra hjemmenettverk, valgt etter land og by. Roterende eller sticky, fra ${R} per GB, betalt med krypto eller kort.`,
    h1: 'Boligproxy: hjemme-IP-adresser etter land og by',
    lead: `En boligproxy sender forespørslene dine fra IP-adresser som hører til vanlige hjemmenettverk. Mottakeren ser da en adresse fra et hjem i landet du valgte. Prisen starter på ${R} per GB, og du betaler bare for det du bruker.`,
    sections: [
      {
        h2: 'Hva boligproxy brukes til',
        html: `<p>Mange vil ha en adresse som ligner en vanlig hjemmebruker. Søket skrives både «bolig proxy» og «boligproxy»; det er samme tjeneste. Vanlige bruksområder er:</p>
<ul>
<li>sjekke priser og varetilgang i nettbutikker i ett bestemt land;</li>
<li>se søkeresultater og annonser slik de vises lokalt;</li>
<li>hente offentlige data over lengre tid;</li>
<li>teste hvordan en nettside ser ut for brukere i et land.</li>
</ul>
<p>Hva en proxy er, og hvordan den skiller seg fra en vanlig tilkobling, står i <a href="/no/hva-er-en-proxy">hva er en proxy</a>.</p>`,
      },
      {
        h2: 'Roterende boligproxy eller sticky',
        html: `<p>En roterende liste gir ny IP-adresse for hver forespørsel. En sticky-sesjon beholder samme adresse i inntil ${S} minutter, fra ett minutt og opp. Modusen velger du for hver liste, og prisen er den samme. Vil du bytte adresse på en side, les <a href="/no/endre-ip-adresse">endre IP-adresse</a>.</p>`,
      },
      {
        h2: 'Land og by i boligpoolen',
        html: `<p>Boligpoolen har over 26 millioner IP-adresser i over 180 land. Land kan du alltid velge. By velger du der poolen dekker byen, og Oslo og Trondheim står i listen. I mindre steder kan det være få ledige adresser i et gitt øyeblikk. Ved store volumer er det lurt å velge et helt land i stedet for en liten by.</p>`,
      },
      {
        h2: 'Hvordan kjøpe boligproxy i fire steg',
        html: `<ol>
<li>Registrer deg med e-post og passord.</li>
<li>Fyll på saldoen: krypto fra ${C}, eller kort fra ${K}. Første påfylling får ${B} ekstra.</li>
<li>Opprett listen i boligpoolen, og velg land, eventuelt by, modus og protokoll.</li>
<li>Bruk HTTP-porten til linjen i nettleseren. Portnummeret står ved linjen i panelet.</li>
</ol>
<p>Protokollen SOCKS5 med passord fungerer ikke i nettleseren, så der bruker du alltid HTTP-porten.</p>`,
      },
      {
        h2: 'Hva boligproxy ikke er',
        html: `<p>Boligproxy er ikke en fast IP som er din alene. Adresser i poolen deles med andre kunder. En sticky-sesjon holder én adresse i inntil ${S} minutter, og deretter kan den bytte. Brukernavn og passord er bare dine. Proxyen krypterer ikke trafikken.</p>`,
      },
    ],
    faqs: [
      { q: 'Hva er forskjellen på boligproxy og datasenter proxy?', a: `Boligproxy bruker adresser fra hjemmenettverk, datasenter proxy bruker adresser fra datasentre. Startprisen er ${R} per GB for bolig og ${D} for datasenter.` },
      { q: 'Kan jeg velge by?', a: 'Ja, i boligpoolen der poolen dekker byen. Oslo og Trondheim står i listen. Mindre byer kan ha få ledige adresser om gangen.' },
      { q: 'Hva er en roterende boligproxy?', a: 'En liste der hver forespørsel får en ny IP-adresse fra boligpoolen.' },
      { q: 'Hvor lenge varer en sticky-sesjon?', a: `Fra ett minutt og opp til ${S} minutter. Du velger lengden for hver liste.` },
      { q: 'Må jeg oppgi pass eller telefonnummer?', a: 'Nei. E-post og passord er nok, også for store beløp.' },
      { q: 'Hvilke betalingsmetoder tar dere?', a: `Kort, med 3-D Secure, og krypto: Bitcoin, Monero, USDT, Ethereum, Litecoin, USDC og Solana. Saldoen føres i dollar.` },
      { q: 'Virker boligproxy med alle nettsteder?', a: 'Det kan vi ikke love. Proxyen gir en IP-adresse, men hva nettstedet gjør med den, avgjør nettstedet selv.' },
    ],
  },
  {
    market: 'no',
    slug: 'mobil-proxy',
    group: 'mobile',
    nav: 'Mobilproxy',
    pool: 'mobile',
    keywords: ['mobilproxy', 'mobil proxy', 'mobilproxy norge', 'kjøpe mobilproxy'],
    title: 'Mobilproxy fra 4G og 5G-nett, betal per GB | BurnerProxy',
    description: `Mobilproxy med IP-adresser fra mobiloperatører på 4G og 5G. Velg land, roter eller behold samme adresse. Fra ${M} per GB, med krypto eller kort.`,
    h1: 'Mobilproxy: IP-adresser fra mobilnettet, betalt per GB',
    lead: `Mobilproxy sender trafikken din gjennom IP-adresser som tilhører mobiloperatører på 4G og 5G. Startprisen er ${M} per GB. Du trenger bare e-post og passord for å komme i gang.`,
    sections: [
      {
        h2: 'Når mobil IP er riktig valg',
        html: `<p>En mobil IP-adresse hører til et mobilnett, ikke til et hjemmenettverk eller et datasenter. Det kan være nyttig når du vil se en side slik en mobilbruker ser den, eller når du tester hvordan en tjeneste fungerer på mobil.</p>
<p>Er du i tvil mellom mobil og bolig, se <a href="/no/bolig-proxy">boligproxy</a>. Trenger du store mengder adresser uten mobilnett, er <a href="/no/datasenter-proxy">datasenter proxy</a> et annet alternativ.</p>`,
      },
      {
        h2: 'Mobil proxy i Norge og andre land',
        html: `<p>Ikke alle land har en mobilpool. For Norge finnes den, så mobilproxy norge er et gyldig valg når du vil ha en norsk mobiladresse. Modusen er den samme som i de andre poolene: roterende, eller sticky-sesjon fra ett minutt til ${S} minutter. Prisen per GB er den samme for begge.</p>`,
      },
      {
        h2: 'Slik kjøper du mobilproxy',
        html: `<ol>
<li>Registrer deg med e-post og passord.</li>
<li>Fyll på saldoen med krypto fra ${C}, eller kort fra ${K}. Første påfylling gir ${B} ekstra kreditt.</li>
<li>Åpne en mobillinje når saldoen din dekker omtrent én GB mobilkreditt.</li>
<li>Velg land, roterende eller sticky, og protokoll. Kopier brukernavn, passord og port inn i programmet.</li>
</ol>`,
      },
      {
        h2: 'Hva mobilproxy koster',
        html: `<p>Vi tar betalt per GB, og du bestemmer selv hvor mye du legger inn. Startprisen er ${M} per GB. Den største enkeltpåfyllingen din bestemmer hvilket trinn du står på, og et trinn du har nådd, mister du ikke igjen. Trinnene står i panelet, ikke på denne siden.</p>`,
      },
      {
        h2: 'Det mobilproxy ikke lover',
        html: `<p>Vi lover ikke at en bestemt operatør eller et bestemt abonnement gir en bestemt adresse. Mobiladressene er delt, og en sticky-sesjon holder én adresse i inntil ${S} minutter. Vi lover heller ikke en bestemt hastighet eller oppetid. Proxyen krypterer heller ikke trafikken.</p>`,
      },
    ],
    faqs: [
      { q: 'Hva er en mobilproxy?', a: 'En proxy som sender trafikken din via IP-adresser fra mobilnett på 4G og 5G.' },
      { q: 'Kan jeg kjøpe mobilproxy uten ID?', a: 'Ja. Registrering krever e-post og passord, uansett beløp.' },
      { q: 'Finnes det mobilproxy i alle land?', a: 'Nei. Ikke alle land har en mobilpool. Norge har en.' },
      { q: 'Hva koster mobilproxy?', a: `Fra ${M} per GB. Du betaler for det du bruker, og prisen per GB synker med større påfyllinger.` },
      { q: 'Er det månedlig leie?', a: 'Nei. Det finnes ingen leieperiode, og saldoen utløper ikke.' },
      { q: 'Kan jeg betale mobilproxy med Bitcoin?', a: `Ja, Bitcoin er blant valgene. Minstebeløpet for krypto er ${C}.` },
      { q: 'Kan jeg bytte adresse midt i en økt?', a: `Med roterende liste får du ny adresse for hver forespørsel. Med sticky-sesjon beholder du adressen til sesjonen er over, og den varer i inntil ${S} minutter.` },
    ],
  },
  {
    market: 'no',
    slug: 'datasenter-proxy',
    group: 'datacenter',
    nav: 'Datasenter proxy',
    pool: 'datacenter',
    keywords: ['datasenter proxy', 'datasenterproxy', 'webskraping proxy', 'proxy for webskraping'],
    title: 'Datasenter proxy til webskraping, betal per GB | BurnerProxy',
    description: `Datasenter proxy med IP-adresser fra datasentre, til webskraping og store kjøringer. Velg land der poolen dekker det. Fra ${D} per GB, med krypto eller kort.`,
    h1: 'Datasenter proxy: IP-adresser fra datasentre, betalt per GB',
    lead: `Datasenter proxy bruker IP-adresser fra datasentre. Startprisen er ${D} per GB, og du betaler etter hvor mye som faktisk går gjennom linjen. Det er en egnet pool når du kjører mange forespørsler etter hverandre.`,
    sections: [
      {
        h2: 'Når datasenter proxy passer',
        html: `<p>Datasentre gir mange adresser i store kjøringer. Søket skrives både «datasenter proxy» og «datasenterproxy». Typiske bruksområder er:</p>
<ul>
<li>webskraping av offentlige sider, der du henter store mengder data over tid;</li>
<li>masseskjekk av en liste med nettsteder;</li>
<li>automatiserte tester som ikke trenger en hjemmeadresse.</li>
</ul>
<p>Trenger du adresser fra hjemmenettverk, les om <a href="/no/bolig-proxy">boligproxy</a>.</p>`,
      },
      {
        h2: 'Proxy for webskraping: roter adressen',
        html: `<p>Mange skriver «webskraping proxy», andre «proxy for webskraping». Begge gjelder den samme poolen. En roterende liste gir ny adresse for hver forespørsel, og det er vanligvis det som trengs når du skraper mange sider. En sticky-sesjon brukes når en innlogging eller en handlekurv må følge samme adresse, i inntil ${S} minutter. Forklaringen på rotasjon finner du under <a href="/no/endre-ip-adresse">endre IP-adresse</a>.</p>`,
      },
      {
        h2: 'Land i datasenterpoolen',
        html: `<p>Dekningen av datasenteradresser per land endrer seg. Vi lover derfor ikke at et bestemt land har datasenteradresser. Når du oppretter listen, ser du hvilke land som er tilgjengelige akkurat da. Land kan du velge i alle pooler.</p>`,
      },
      {
        h2: 'Slik setter du opp datasenter proxy',
        html: `<ol>
<li>Opprett konto med e-post og passord.</li>
<li>Fyll på saldo fra ${C} i krypto, eller fra ${K} med kort. Første påfylling får ${B} ekstra.</li>
<li>Opprett listen i datasenterpoolen, og velg land, modus og protokoll.</li>
<li>Legg inn innlogging og port i skriptet, slik:</li>
</ol>
<pre>curl -x http://BRUKER:PASSORD@VERT:PORT https://example.com</pre>
<p>Ved nettleser bruker du HTTP-porten til samme linje, ikke SOCKS5.</p>`,
      },
      {
        h2: 'Hva datasenter proxy ikke er',
        html: `<p>Datasenter proxy er ikke en fast IP som bare er din. Adressene kommer fra en delt pool. Proxyen krypterer heller ikke trafikken, og den endrer ikke nettleserens fingeravtrykk. Den er altså ikke en VPN.</p>`,
      },
    ],
    faqs: [
      { q: 'Hva er forskjellen mellom datasenter proxy og boligproxy?', a: `Datasenter proxy bruker adresser fra datasentre, boligproxy bruker adresser fra hjemmenettverk. Startprisen er ${D} per GB mot ${R} for bolig.` },
      { q: 'Kan jeg velge land for datasenter proxy?', a: 'Land kan du velge, men dekningen per land endrer seg. Se listen når du oppretter linjen.' },
      { q: 'Hva er en proxy for webskraping?', a: 'En proxy som gir skriptet ditt adresser fra datasentre, ofte med ny adresse for hver forespørsel.' },
      { q: 'Kan jeg bruke datasenter proxy i nettleseren?', a: 'Ja, med HTTP-porten til linjen. Protokollen SOCKS5 med passord fungerer ikke der.' },
      { q: 'Finnes det API?', a: 'Ja. Alt panelet kan gjøres via API. Det finnes også et reselgerprogram.' },
      { q: 'Må jeg oppgi ID?', a: 'Nei. E-post og passord er nok, uansett beløp.' },
      { q: 'Er datasenter proxy anonym?', a: 'Proxyen skjuler ikke alt. Den bytter IP-adressen i programmet der den er satt opp, men den krypterer ikke trafikken og endrer ikke nettleserens fingeravtrykk.' },
    ],
  },
]
