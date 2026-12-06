/**
 * Norwegian (Bokmål) pages of BurnerProxy, part B: what a proxy is, changing the
 * IP address, anonymity, Norway, and Telegram. Prices, minimums, the sticky maximum
 * and pool sizes come from no-util.ts.
 */
import type { IntlPage } from '../intl-markets'
import { B, C, D, K, M, R, S, facts, over } from './no-util'

const perGb = Number(R.slice(1))
const twoGb = `$${(2 * perGb).toFixed(2)}`

export const NO_B: IntlPage[] = [
  {
    market: 'no',
    slug: 'hva-er-en-proxy',
    group: 'guide-proxy',
    nav: 'Hva er en proxy',
    keywords: ['proxy server', 'proxyserver', 'hva er proxy', 'hva er en proxy', 'sette opp proxy', 'hva er en proxyserver', 'proxy oppsett'],
    title: 'Proxy server: hva det er og hvordan det virker | BurnerProxy',
    description: 'Proxy server forklart på norsk: en mellomstasjon som viser en annen adresse for nettstedet. Lær hvordan du setter opp proxy og hva den ikke gjør.',
    h1: 'Hva er en proxy server? Enkel forklaring',
    lead: 'En proxy server står mellom programmet ditt og nettsiden du besøker. Nettsiden ser adressen til proxyen, ikke din egen. Under forklarer vi hva det betyr i praksis, hvordan du setter opp en proxy, og hva en proxy ikke gjør.',
    sections: [
      {
        h2: 'Hva er proxy? Hvordan det virker',
        html: `<p>En proxy er en mellomstasjon. Når programmet ditt ber om en side, sender det forespørselen til proxyen først. Proxyen henter siden fra nettstedet og sender svaret tilbake til deg. Nettstedet ser da IP adressen til proxyen, og ikke adressen til datamaskinen eller telefonen din.</p>
<p>Mange som spør hva er proxy vil egentlig vite én ting: hvilken adresse siden ser. Svaret avhenger av typen. En boligproxy bruker adresser fra vanlige hjemmenettverk, og en datasenter proxy bruker adresser fra servere. Forskjellen er forklart på <a href="/no/bolig-proxy">boligproxy</a> og <a href="/no/datasenter-proxy">datasenter proxy</a>.</p>`,
      },
      {
        h2: 'Hva er en proxyserver, egentlig?',
        html: `<p>Begrepene proxy og proxyserver brukes om det samme i hverdagen. Du kobler programmet til en proxyserver med en vert, en port, et brukernavn og et passord. Hver linje i panelet hos oss er en slik forbindelse, og den virker over HTTP, HTTPS og SOCKS5.</p>
<p>Ordet server betyr her bare at det er en maskin som tar imot forespørselen din. Den lagrer ikke innholdet du ser, og du trenger ingen egen server for å bruke den.</p>`,
      },
      {
        h2: 'Sette opp proxy i programmet ditt',
        html: `<p>Alle linjer bruker det samme oppsettet: vert, port, brukernavn og passord. Porten står ved hver linje i panelet etter innlogging, så bruk den som står der. Brukernavn og passord er private for deg.</p>
<p>I et terminalverktøy som curl skriver du brukernavn og passord foran verten. Bytt ut de store ordene med verdiene fra din linje:</p>
<pre>curl -x http://BRUKERNAVN:PASSORD@VERT:PORT https://example.com</pre>
<p>I nettleseren er det en annen sak. Chrome og Firefox kan ikke logge inn på en SOCKS5-proxy med passord, så der bruker du HTTP-porten til samme linje. Veien fra konto til første linje står under <a href="/no/kjope-proxy">kjøpe proxy</a>.</p>`,
      },
      {
        h2: 'Et proxy oppsett: fire felt',
        html: `<p>Et proxy oppsett består av fire felt. Vert er adressen til proxyen. Port er inngangen på den adressen, og HTTP og SOCKS5 har hver sin port. Brukernavn og passord bekrefter at forespørselen er din.</p>
<p>Du kan ha mange linjer samtidig, og det er ingen grense for hvor mange tilkoblinger en linje kan ha åpne. Samme oppsett kan derfor brukes i flere programmer på en gang, så lenge hvert program får riktig vert og port.</p>`,
      },
      {
        h2: 'Hva en proxy ikke gjør',
        html: `<p>En proxy krypterer ikke trafikken din. Den er heller ikke en VPN. Den dekker bare programmet der du har lagt den inn, ikke hele datamaskinen. Og den endrer ikke nettleserens kjennetegn, for eksempel skjermstørrelse eller installerte skrifter.</p>
<p>Sider med HTTPS er kryptert mellom nettleseren og nettstedet, uansett hvilken proxy du bruker. Proxyen er et ledd i kjeden, ikke et sikkerhetslag rundt alt du gjør.</p>`,
      },
      {
        h2: 'Velg type og betal per GB',
        html: `<p>Det finnes tre typer adresser. Boligproxy bruker adresser fra hjemmenettverk. <a href="/no/mobil-proxy">Mobilproxy</a> bruker adresser fra mobiloperatører. Datasenteradresser kommer fra servere. Alle tre bruker samme saldo.</p>
<p>Du betaler per GB: fra ${R} per GB i boligpuljen, fra ${M} i mobilpuljen og fra ${D} i datasenterpuljen. Dette er laveste pris. Prisen per GB synker etter hvert som påfyllene blir større, og den styres av ditt største enkeltpåfyll. En pris du har nådd, går ikke tilbake. Hele prislisten ser du i panelet etter registrering.</p>`,
      },
    ],
    faqs: [
      { q: 'Hva er en proxy server?', a: 'En proxy server er en mellomstasjon. Nettstedet du besøker ser adressen til proxyen i stedet for din egen.' },
      { q: 'Er en proxy det samme som en VPN?', a: 'Nei. En proxy dekker bare programmet der den er lagt inn, og den krypterer ikke trafikken. En VPN virker vanligvis på hele enheten.' },
      { q: 'Krypterer en proxy trafikken min?', a: 'Nei. Proxyen krypterer ikke. Sider med HTTPS er kryptert mellom nettleseren og nettstedet, uansett proxy.' },
      { q: 'Hvilken port skal jeg bruke i Chrome?', a: 'Bruk HTTP-porten som står ved linjen i panelet. Chrome og Firefox kan ikke logge inn på SOCKS5 med passord.' },
      { q: 'Trenger jeg ID for å bruke proxy?', a: 'Nei. Registrering krever bare e-post og passord, uansett beløp.' },
      { q: 'Hvordan betaler jeg?', a: `Med krypto fra ${C} på hvert påfyll, eller med kort fra ${K}. Første påfyll gir ${B} ekstra kreditt. Kreditt utløper ikke.` },
    ],
  },
  {
    market: 'no',
    slug: 'endre-ip-adresse',
    group: 'rotating',
    nav: 'Endre ip adresse',
    keywords: ['endre ip adresse', 'bytte ip adresse', 'bytte ip', 'endre ip', 'roterende proxy', 'roterende proxy norge'],
    title: 'Endre ip adresse: ny IP for hver forespørsel | BurnerProxy',
    description: `Endre ip adresse med en roterende proxy: ny adresse for hver forespørsel, eller samme adresse i inntil ${S} minutter. Betal per GB med krypto eller kort.`,
    h1: 'Endre ip adresse med en roterende proxy',
    lead: 'Du endrer ikke adressen din ved å slå av og på nettverket. Du sender forespørslene dine gjennom en proxy, og proxyen velger en adresse fra puljen. Med roterende modus får hver forespørsel en ny adresse. Med sesjon beholder du én adresse en stund.',
    sections: [
      {
        h2: 'Hvordan endre ip adresse med proxy',
        html: `<p>En proxy endrer ikke adressen i datamaskinen din. Det som skjer er at trafikken går via en annen adresse. Nettstedet ser bare adressen til proxyen, og når du velger en ny adresse i listen, ser nettstedet en annen.</p>
<p>Mange skriver bytte ip adresse, bytte ip eller endre ip når de mener det samme. Det de egentlig trenger, er en proxy som leverer flere adresser etter tur. Det er akkurat det en roterende proxy gjør.</p>`,
      },
      {
        h2: 'Roterende proxy: ny adresse for hver forespørsel',
        html: `<p>En roterende proxy gir en ny IP adresse ved hver forespørsel. Det passer når du henter mange sider og ikke vil at de skal komme fra samme adresse. Søket «roterende proxy norge» gjelder norske adresser, og dem finner du under <a href="/no/proxy-norge">proxy Norge</a>.</p>
<p>Alle adressene er IPv4. Vi lover ikke at et nettsted aksepterer adressen. Hvordan siden reagerer på trafikken, er opp til nettstedet, ikke til oss.</p>`,
      },
      {
        h2: 'Sesjon: samme adresse en stund',
        html: `<p>En sesjon holder samme IP adresse fra 1 minutt opp til ${S} minutter. Det er nyttig når en innlogging eller en handlekurv må være på samme adresse hele tiden. Rotering og sesjon velges per liste, og prisen per GB er den samme.</p>
<p>En sesjon gir ikke en adresse som er din alene. Adressene kommer fra en felles pulje, og sesjonen holder én av dem oppe i den tiden du har valgt. Når tiden er ute, velges en ny.</p>`,
      },
      {
        h2: 'Oppsett i praksis: HTTP eller SOCKS5',
        html: `<p>Oppsettet er det samme som for alle linjer: vert, port, brukernavn og passord. Modusen, rotering eller sesjon, bestemmer hvordan adressen byttes. Porten finner du ved linjen i panelet.</p>
<p>Verktøy og skript kan bruke SOCKS5 med brukernavn og passord:</p>
<pre>curl -x socks5://BRUKERNAVN:PASSORD@VERT:PORT https://example.net/</pre>
<p>I nettleseren bruker du HTTP-porten til samme linje, fordi Chrome og Firefox ikke kan logge inn på SOCKS5 med passord. Mer om selve oppsettet står på <a href="/no/hva-er-en-proxy">hva er en proxy</a>.</p>`,
      },
      {
        h2: 'Det vi ikke lover',
        html: `<p>Vi lover ikke at du ikke blir blokkert, og heller ikke at en adresse er fri for kontroller. Det avgjøres av nettstedet, og en adresse fra en delt pulje kan ha vært brukt før.</p>
<p>Det vi kan si, er hva linjen har: en ny adresse per forespørsel eller en adresse i en sesjon, ingen liste over tillatte IP adresser og ingen grense på samtidige tilkoblinger. Om anonymitet og hva som lagres, se <a href="/no/anonym-proxy">anonym proxy</a>.</p>`,
      },
      {
        h2: 'Pris: betal per GB',
        html: `<p>Du betaler per GB, og det finnes ingen abonnement. Boligpulje fra ${R} per GB, mobilpulje fra ${M} og datasenterpulje fra ${D}. Krypto fra ${C} på hvert påfyll, kort fra ${K}, og første påfyll gir ${B} ekstra kreditt. Kreditt utløper ikke.</p>
<p>Hva hver type passer til, står på <a href="/no/bolig-proxy">boligproxy</a>, <a href="/no/mobil-proxy">mobilproxy</a> og <a href="/no/kjope-proxy">kjøpe proxy</a>.</p>`,
      },
    ],
    faqs: [
      { q: 'Hvordan endrer jeg IP adresse med en proxy?', a: 'Koble programmet til proxyen med vert, port, brukernavn og passord. Velg rotering for en ny adresse per forespørsel, eller sesjon for samme adresse en stund.' },
      { q: 'Hva er forskjellen mellom rotering og sesjon?', a: `Rotering gir en ny adresse for hver forespørsel. Sesjon holder samme adresse fra 1 minutt til ${S} minutter. Prisen per GB er den samme.` },
      { q: 'Kan jeg velge land for adressen?', a: 'Ja, land velges når du lager listen. Norge har både boligpulje og mobilpulje.' },
      { q: 'Er en ny IP adresse det samme som å være anonym?', a: 'Nei. Den nye adressen skjuler din egen for nettstedet, men proxyen krypterer ikke, og nettleserens kjennetegn endres ikke. Detaljene står på siden om anonym proxy.' },
      { q: 'Kan jeg beholde samme adresse i en lang økt?', a: `Ja, i en sesjon på inntil ${S} minutter. Etter det velges en ny adresse fra puljen.` },
      { q: 'Garanterer dere at nettstedet ikke blokkerer adressen?', a: 'Nei, det kan vi ikke garantere. Hvordan et nettsted behandler trafikken, bestemmer nettstedet selv.' },
    ],
  },
  {
    market: 'no',
    slug: 'anonym-proxy',
    group: 'anonymous',
    nav: 'Anonym proxy',
    keywords: ['anonym proxy', 'anonym surfing', 'anonym proxy norge'],
    title: 'Anonym proxy: hva den skjuler og hva ikke | BurnerProxy',
    description: 'Anonym proxy skjuler IP adressen din for nettstedet. Vi lagrer e-post og forbruk, ikke besøkte sider. Ingen ID, betal per GB med krypto eller kort.',
    h1: 'Anonym proxy: skjul IP adressen din uten ID',
    lead: 'En anonym proxy skjuler IP adressen din for nettstedet du besøker, fordi nettstedet ser adressen til proxyen. Det er jobben den gjør. Den krypterer ikke, den er ikke en VPN, og innlogging og informasjonskapsler følger med som før. Under står hva som skjules, hva som ikke gjør det, og hva vi lagrer.',
    sections: [
      {
        h2: 'Hva en anonym proxy skjuler',
        html: `<p>En anonym proxy skjuler din egen IP adresse for nettstedet. Nettstedet ser adressen til proxyen. Det gjelder de programmene som er satt opp med proxyen. Andre programmer på maskinen går som før, med din egen adresse.</p>
<p>Den som søker på anonym surfing vil som regel at nettstedet ikke skal se hvor de er. Adressen tilhører landet du velger, og den er ikke din egen. Det er hele effekten, og det er det vi kan si.</p>`,
      },
      {
        h2: 'Hva en anonym proxy ikke gjør',
        html: `<p>Den krypterer ikke trafikken. Den er ikke en VPN, og den dekker ikke alt på maskinen. Nettleserens kjennetegn, som skjermstørrelse og språk, endres ikke.</p>
<p>Informasjonskapsler, innlogging og det du selv skriver inn i et skjema, følger med til nettstedet som før. Logger du inn på en konto, vet kontoen hvem du er. Proxyen kan ikke endre det.</p>`,
      },
      {
        h2: 'Hva vi lagrer og hva vi ikke lagrer',
        html: `<p>Vi lagrer e-postadressen din, GB-forbruket per linje og påfyllene dine. Vi lagrer ikke hvilke sider du besøker, og heller ikke innholdet som går gjennom linjen.</p>
<p>Registrering krever bare e-post og passord, uansett beløp. Ingen ID, ingen selfie og ingen telefonnummer. Dette beskriver hva vi lagrer, ikke hva andre gjør med trafikken din. Det de lagrer hos seg, styrer de selv.</p>`,
      },
      {
        h2: 'Slik kommer du i gang med anonym proxy',
        html: `<p>Lag en konto med e-post og passord. Legg inn påfyll fra ${C} i krypto, eller fra ${K} med kort. Første påfyll gir ${B} ekstra kreditt.</p>
<p>Lag en liste, velg land og modus, og bruk vert, port, brukernavn og passord i programmet. Nettleseren bruker HTTP-porten, mens verktøy og skript kan bruke SOCKS5. Oppsettet er forklart på <a href="/no/hva-er-en-proxy">hva er en proxy</a>, og valget mellom modi på <a href="/no/endre-ip-adresse">endre ip adresse</a>.</p>`,
      },
      {
        h2: 'Anonym proxy norge: norske adresser',
        html: `<p>Søk på anonym proxy norge gjelder som regel norske adresser. Dem finner du under <a href="/no/proxy-norge">proxy Norge</a>, både i boligpulje og i mobilpulje, og i boligpulje kan du velge by.</p>
<p>Også her gjelder det samme: adressen er norsk, men den skjuler ikke alt annet. Velg linjen som passer til det du gjør, og les hva vi lagrer før du går i gang.</p>`,
      },
    ],
    faqs: [
      { q: 'Er en anonym proxy det samme som en VPN?', a: 'Nei. En proxy krypterer ikke trafikken og dekker bare programmet den er satt opp i. En VPN virker vanligvis på hele enheten.' },
      { q: 'Skjuler en anonym proxy IP adressen min for alle nettsteder?', a: 'Den skjuler adressen din for nettstedene som programmet kobler til gjennom proxyen. Andre programmer på maskinen bruker adressen din som før.' },
      { q: 'Hva lagrer dere om meg?', a: 'E-postadressen din, GB-forbruket per linje og påfyllene dine. Vi lagrer ikke besøkte sider eller innhold.' },
      { q: 'Trenger jeg ID for å registrere meg?', a: 'Nei. Du trenger e-post og passord, uansett beløp. Ingen ID, ingen selfie og ingen telefonnummer.' },
      { q: 'Hvilke betalingsmåter har dere?', a: `Krypto: Bitcoin, Monero, USDT på TRC20 eller ERC20, Ethereum, Litecoin, USDC og Solana. Kort går også. Minimum er ${C} for krypto og ${K} for kort.` },
      { q: 'Gir en anonym proxy full sikkerhet mot sporing?', a: 'Nei. Det er ett lag blant flere. Den endrer ikke nettleserens kjennetegn, og innlogging på en konto identifiserer deg uansett. Vi kan ikke love at et nettsted lar være å spore deg.' },
    ],
  },
  {
    market: 'no',
    slug: 'proxy-norge',
    group: 'geo-no',
    nav: 'Proxy Norge',
    keywords: ['proxy norge', 'norsk proxy', 'norsk IP proxy', 'socks5 proxy norge'],
    title: 'Proxy Norge: norske IP adresser, betal per GB | BurnerProxy',
    description: `Proxy Norge med bolig- og mobil IP adresser i Norge. Velg by som Oslo eller Trondheim, betal per GB fra ${R} med krypto eller kort.`,
    h1: 'Proxy Norge: norske IP adresser for hvert program',
    lead: `Proxy Norge gir deg adresser som ligger i Norge. Det finnes boligpulje og mobilpulje for Norge, og i boligpulje kan du velge by. I boligpulje finnes det ${over('NO')} IP adresser.`,
    sections: [
      {
        h2: 'Hvorfor norske IP adresser',
        html: `<p>Mange nettsteder viser ulikt innhold etter hvor besøkende er. Priser, varelager og søkeresultater kan se annerledes ut fra en norsk adresse enn fra en utenlandsk. Med en norsk IP adresse ser du de samme sidene som en bruker i Norge ser fra sin egen forbindelse.</p>
<p>Søk på norsk proxy og norsk IP proxy gjelder de samme linjene. Finn.no, Komplett og Google.no er eksempler på norske sider mange besøker, og de er det vi har i tankene når vi sier norske adresser.</p>`,
      },
      {
        h2: 'Bolig og mobil i Norge',
        html: `<p>Boligproxy for Norge bruker adresser fra hjemmenettverk. Mobilproxy for Norge bruker adresser fra mobiloperatører, og en ny mobil linje åpnes når saldoen din har omtrent én GB mobilkreditt. Begge bruker samme lommebok og betales per GB.</p>
<p>Les mer på <a href="/no/bolig-proxy">boligproxy</a> og <a href="/no/mobil-proxy">mobilproxy</a>. Om rotering og sesjon finner du på <a href="/no/endre-ip-adresse">endre ip adresse</a>.</p>`,
      },
      {
        h2: 'Oslo, Trondheim, Lillestrøm og Myre',
        html: `<p>I boligpulje kan du velge by når du lager listen. Oslo og Trondheim er store byer. Lillestrøm ligger like utenfor Oslo, og Myre er et lite sted. Alle fire står i listen.</p>
<p>I små steder kan det være få adresser tilgjengelig i et øyeblikk, og det gjelder også Myre. Gir en by for få adresser, velg Norge som land i stedet.</p>`,
      },
      {
        h2: 'SOCKS5 proxy norge: oppsett',
        html: `<p>En SOCKS5 proxy norge er samme linje som alle andre. Du får vert, port, brukernavn og passord, og linjen virker over HTTP, HTTPS og SOCKS5. Chrome og Firefox kan ikke logge inn på SOCKS5 med passord, så i nettleseren bruker du HTTP-porten. Verktøy og skript kan bruke SOCKS5 direkte.</p>`,
      },
      {
        h2: 'Eksempel: to GB med norsk boligproxy',
        html: `<p>Anta at du henter to GB fra norske sider i løpet av en måned, med boligpulje. Ved den laveste prisen, ${R} per GB, som bare nås med de største påfyllene, blir kostnaden 2 GB × ${R} = ${twoGb}. Du betaler for det du bruker, ikke for en pakke.</p>`,
      },
      {
        h2: 'Norske IP adresser i tall',
        html: facts([
          ['IP adresser i boligpulje', over('NO')],
          ['Byer i boligpulje', 'Oslo, Trondheim, Lillestrøm og Myre'],
          ['Mobilpulje', 'finnes'],
          ['Krypto', `fra ${C} per påfyll`],
          ['Kort', `fra ${K} per påfyll`],
          ['Sesjon', `fra 1 minutt til ${S} minutter`],
        ]) + `
<p>Første påfyll gir ${B} ekstra kreditt. Kreditt utløper ikke, og det finnes ingen abonnement.</p>`,
      },
    ],
    faqs: [
      { q: 'Har dere en norsk proxy?', a: 'Ja. For Norge finnes boligpulje og mobilpulje. Land velges når du lager listen.' },
      { q: 'Kan jeg velge by i Norge?', a: 'Ja, i boligpulje: Oslo, Trondheim, Lillestrøm og Myre står i listen. I mobilpulje velger du Norge som land.' },
      { q: 'Finnes det datasenter-IP i Norge?', a: 'Vi lover ikke en datasenterpulje for Norge. Dekningen per land endrer seg, og den vises i panelet når du lager en liste.' },
      { q: 'Hvorfor bruke en norsk IP adresse?', a: 'Noen nettsteder viser innhold, priser eller søkeresultater etter hvor besøkende er. En norsk adresse gir det en norsk bruker ville sett. Vi kan ikke garantere hvordan et nettsted behandler trafikken.' },
      { q: 'Er en norsk proxy en VPN?', a: 'Nei. Den dekker bare programmet den er satt opp i, og den krypterer ikke trafikken. En VPN omfatter vanligvis hele enheten.' },
      { q: 'Hva koster det å komme i gang?', a: `Fra ${R} per GB i boligpulje. Krypto fra ${C}, kort fra ${K}. Første påfyll gir ${B} ekstra kreditt.` },
    ],
  },
  {
    market: 'no',
    slug: 'proxy-for-telegram',
    group: 'telegram',
    nav: 'Proxy for Telegram',
    pool: 'datacenter',
    keywords: ['proxy for telegram', 'proxy for instagram', 'proxy sosiale medier'],
    title: 'Proxy for Telegram: slik setter du den opp | BurnerProxy',
    description: `Proxy for Telegram: koble appen til en IP adresse i landet du velger, med SOCKS5, brukernavn og passord. Betal per GB fra ${D}.`,
    h1: 'Proxy for Telegram: SOCKS5 i Telegram-innstillingene',
    lead: 'Med proxy for Telegram går forbindelsen til Telegram gjennom en IP adresse i landet du har valgt. Telegram tar SOCKS5 med brukernavn og passord i proxyinnstillingene sine, og det er linjen du setter opp. Under står hva en proxy gjør, hvordan du setter den opp, og hva den ikke lover.',
    sections: [
      {
        h2: 'Hva en proxy gjør for Telegram',
        html: `<p>Telegram kobler seg til servere over nettverket ditt. Med en proxy går forbindelsen i stedet gjennom en IP adresse i landet du har valgt. Appen kobler seg til proxyen, og proxyen videresender trafikken.</p>
<p>Det er alt en proxy gjør her. Den endrer ikke hva du skriver, og den gjør ikke kontoen din sikrere. Det er en endring i adressen som forbindelsen bruker, ikke mer.</p>`,
      },
      {
        h2: 'Oppsett i Telegram: SOCKS5',
        html: `<p>I proxyinnstillingene i Telegram velger du SOCKS5. Fyll inn vert, port, brukernavn og passord fra linjen din i panelet. Porten står ved linjen, og den kan være en annen enn den du bruker i nettleseren.</p>
<p>Telegram tar brukernavn og passord for SOCKS5. Lim inn verdiene uten mellomrom. Hvis forbindelsen ikke går, kontroller først at verten og porten er kopiert riktig fra panelet.</p>`,
      },
      {
        h2: 'Sesjon eller rotering for appen',
        html: `<p>En sesjon holder én IP adresse oppe i inntil ${S} minutter, fra 1 minutt. Velg sesjon hvis du vil at appen beholder samme adresse en stund. Rotering gir en ny adresse for hver forespørsel.</p>
<p>Velg modus i listen før du kopierer oppsettet, for modusen følger med listen og ikke med appen.</p>`,
      },
      {
        h2: 'Instagram og sosiale medier',
        html: `<p>Proxy for instagram og proxy sosiale medier er søk etter samme oppsett i andre apper. Oppsettet er det samme: SOCKS5 eller HTTP, med vert, port, brukernavn og passord. Kontoen din må du selv holde i tråd med reglene til tjenesten.</p>
<p>Vi kan ikke love at en konto blir godtatt, eller at den ikke blir blokkert. Det avgjøres av plattformen, og reglene for bruk gjelder deg, ikke oss.</p>`,
      },
      {
        h2: 'Pris og oppstart',
        html: `<p>Datasenterpuljen starter fra ${D} per GB. Det er ingen abonnement, og du betaler bare for det du bruker. Krypto fra ${C} per påfyll eller kort fra ${K}. Første påfyll gir ${B} ekstra kreditt.</p>
<p>Hvilke land som har datasenteradresser, vises i panelet når du lager listen, og vi lover ikke en dekning for et bestemt land på forhånd. Mer om datasenteradresser står på <a href="/no/datasenter-proxy">datasenter proxy</a>. Vil du se alle typene, start på <a href="/no/kjope-proxy">kjøpe proxy</a>, og les <a href="/no/anonym-proxy">anonym proxy</a> for hva som lagres.</p>`,
      },
    ],
    faqs: [
      { q: 'Hvordan setter jeg opp proxy for Telegram?', a: 'Åpne proxyinnstillingene i Telegram, velg SOCKS5 og fyll inn vert, port, brukernavn og passord fra linjen i panelet.' },
      { q: 'Støtter Telegram SOCKS5 med passord?', a: 'Ja. Telegram tar SOCKS5 med brukernavn og passord, og det er den linjen du bruker i Telegram.' },
      { q: 'Kan jeg velge land for proxy for Telegram?', a: 'Ja, land velges når du lager listen. Dekningen for datasenteradresser per land endrer seg, og den vises i panelet.' },
      { q: 'Blir kontoen min blokkert?', a: 'Vi kan ikke love at det ikke skjer. Reglene til plattformen gjelder deg, og en proxy endrer ikke det.' },
      { q: 'Hvor lenge beholder jeg samme IP adresse?', a: `I en sesjon beholder du samme adresse fra 1 minutt til ${S} minutter. Velger du rotering, får hver forespørsel en ny adresse.` },
      { q: 'Trenger jeg ID eller telefonnummer?', a: 'Nei. Registrering krever bare e-post og passord. Ingen telefonnummer og ingen ID.' },
    ],
  },
]
