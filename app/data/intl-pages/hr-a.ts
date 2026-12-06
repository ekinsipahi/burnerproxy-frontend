/** Croatian pages, part A for BurnerProxy: home (buy), residential, mobile, datacenter. */
import type { IntlPage } from '../intl-markets'
import { R, M, D, C, K, S, B } from './hr-util'

export const HR_A: IntlPage[] = [
  {
    market: 'hr',
    slug: 'kupiti-proxy',
    group: 'home',
    nav: 'Proksi server',
    pool: 'datacenter',
    keywords: ['proksi server', 'proxy server', 'proksi', 'proxy poslužitelj', 'kupiti proxy', 'kupiti proksi', 'proxy posluzitelj'],
    title: 'Proksi server: plaćate samo po GB | BurnerProxy',
    description: `Proksi server s rezidencijalnim, mobilnim ili datacenter adresama. Rotacija ili ista adresa u sesiji, uplata kriptovalutom od ${C}, plaćate samo potrošene GB.`,
    h1: 'Kupite proksi server, plaćate po GB',
    lead: 'Proksi server je posrednik između vašeg programa i web-mjesta koje posjećujete. Kupujete ga na jednom računu, otvarate liniju u nadzornoj ploči i plaćate samo GB koje potrošite. Adrese se mogu mijenjati pri svakom zahtjevu ili ostati iste u sesiji, a biraju se za svaku listu po istoj cijeni.',
    sections: [
      {
        h2: 'Tri vrste pristupa na jednom računu',
        html: `<p>Svaka linija je proxy server s korisničkim imenom i lozinkom. Jedan račun ima tri poola, a sva tri se plaćaju iz istog stanja, pa možete početi s jednim i kasnije dodati drugi.</p>
<ul>
<li><strong><a href="/hr/rezidencijalni-proxy">Rezidencijalni proxy</a></strong>: adrese kućnih priključaka, od ${R} po GB.</li>
<li><strong><a href="/hr/mobilni-proxy">Mobilni proxy</a></strong>: adrese mobilnih operatera na 4G i 5G mreži, od ${M} po GB.</li>
<li><strong><a href="/hr/datacenter-proxy">Datacenter proxy</a></strong>: adrese iz podatkovnih centara, od ${D} po GB.</li>
</ul>
<p>Imamo više od 26 milijuna IP adresa u više od 180 zemalja. Ako prvi put koristite proxy, najprije pročitajte kratki <a href="/hr/sto-je-proxy">vodič</a>.</p>`,
      },
      {
        h2: 'Kako kupiti proxy u četiri koraka',
        html: `<ol>
<li>Otvorite račun. Treba samo e-mail adresa i lozinka, bez osobne iskaznice, fotografije lica i broja mobitela.</li>
<li>Uplatite sredstva kriptovalutom od ${C} ili karticom od ${K}, uz potvrdu 3-D Secure. Prvoj uplati dodajemo bonus od ${B}.</li>
<li>Otvorite liniju u nadzornoj ploči i odaberite pool, državu, rotaciju ili sesiju.</li>
<li>Kopirajte korisničko ime, lozinku i port u svoj program.</li>
</ol>
<p>Ako ne znate kako postaviti proxy u program, <a href="/hr/sto-je-proxy">vodič</a> pokazuje to korak po korak. Za provjeru linije koristite stranicu za <a href="/hr/proxy-checker">provjeru proxyja</a>.</p>`,
      },
      {
        h2: 'Proxy server koji se mijenja ili ostaje isti',
        html: `<p>Proxy poslužitelj može slati svaki zahtjev s novom IP adresom (rotacija) ili držati istu adresu u sesiji od 1 minute do ${S} minuta.</p>
<p>Rotacija odgovara programima koji šalju mnogo zahtjeva, a sesija onima kojima treba ista adresa nekoliko minuta. Izbor vrijedi za cijelu listu.</p>`,
      },
      {
        h2: 'Plaćanje po GB, bez pretplate',
        html: `<p>Plaćate samo GB koje potrošite. Nema pretplate, ništa se ne obnavlja samo od sebe, a sredstva na računu nemaju rok trajanja.</p>
<p>Na cijenu utječe najveća pojedinačna uplata: veća uplata znači nižu cijenu po GB. Jednom dostignuta cijena ne vraća se gore. Cjelovit cjenik vidite u nadzornoj ploči nakon registracije.</p>`,
      },
      {
        h2: 'Što čuvamo, a što ne',
        html: `<p>Za račun čuvamo e-mail adresu, potrošene GB po svakoj liniji i uplate. Ne čuvamo posjećena web-mjesta ni sadržaj.</p>
<p>Korisničko ime i lozinka linije privatni su za vas. Adrese dolaze iz zajedničkog poola, pa nije riječ o adresi koja je samo vaša.</p>`,
      },
      {
        h2: 'Protokoli, API i podrška',
        html: `<p>Linija radi preko HTTP, HTTPS i SOCKS5 s korisničkim imenom i lozinkom. Nema popisa dopuštenih IP adresa, a broj istovremenih veza nije ograničen. Postoje API i program za preprodavače.</p>
<p>Chrome i Firefox ne mogu se prijaviti na SOCKS5 s lozinkom, pa u pregledniku koristite HTTP port iste linije. Port je prikazan uz svaku liniju u nadzornoj ploči.</p>`,
      },
    ],
    faqs: [
      { q: 'Koja je najmanja uplata?', a: `Kriptovalutom od ${C}, a karticom od ${K}. Najmanji iznos vrijedi za svaku uplatu.` },
      { q: 'Koje kriptovalute prihvaćate?', a: 'Bitcoin, Monero, USDT (TRC20 ili ERC20), Ethereum, Litecoin, USDC i Solana. Novčanik vodimo u američkim dolarima.' },
      { q: 'Mogu li kupiti proksi karticom?', a: `Da, karticom od ${K} uz potvrdu 3-D Secure. Prihvaćamo samo kriptovalute i kartice.` },
      { q: 'Treba li mi pretplata?', a: 'Ne. Ništa se ne obnavlja, a sredstva na računu nemaju rok trajanja.' },
      { q: 'Koliko IP adresa imate?', a: 'Pool obuhvaća više od 26 milijuna IP adresa u više od 180 zemalja.' },
      { q: 'Što proxy ne radi?', a: 'Ne šifrira promet i ne mijenja digitalni otisak preglednika. Vrijedi samo za program u kojem ga postavite.' },
      { q: 'Na kojem jeziku je podrška?', a: 'Tiketi u nadzornoj ploči dobivaju odgovor od ljudi, na engleskom jeziku.' },
    ],
  },
  {
    market: 'hr',
    slug: 'rezidencijalni-proxy',
    group: 'residential',
    nav: 'Rezidencijalni proxy',
    pool: 'residential',
    keywords: ['rezidencijalni proxy', 'rezidencijalni proksi', 'rezidencijalni proxy hrvatska'],
    title: 'Rezidencijalni proxy: kućne IP adrese po GB | BurnerProxy',
    description: `Rezidencijalni proxy s IP adresama kućnih priključaka i odabirom države i grada. Plaćate po GB, od ${R}. Uplata kriptovalutom od ${C}, karticom od ${K}.`,
    h1: 'Rezidencijalni proxy za odabir države i grada',
    lead: `Rezidencijalni proxy šalje vaš promet kroz IP adrese kućnih priključaka. Web-mjesto tada vidi adresu obične kućne veze, a ne adresu servera. Plaćate samo potrošene GB, od ${R} po GB, a cijena pada kako rastu uplate.`,
    sections: [
      {
        h2: 'Kad vam trebaju kućne adrese',
        html: `<p>Kućni priključak ima adresu koja pripada običnom korisniku, a ne serveru. Zato se rezidencijalni pool koristi kad želite vidjeti stranicu onako kako je vidi korisnik iz određene zemlje.</p>
<p>Primjer: lokalna pretraga na Googleovoj domeni google.hr, oglasi na Njuškalu ili cijene u trgovinama koje su dostupne lokalnim kupcima. Za to birate državu, a grad birate tamo gdje ga pool pokriva.</p>`,
      },
      {
        h2: 'Gradovi u odabiru',
        html: `<p>U odabiru su gradovi <strong>Zagreb</strong>, <strong>Osijek</strong>, <strong>Rijeka</strong> i <strong>Varaždin</strong>. Grad se bira samo u rezidencijalnom poolu i samo tamo gdje pool pokriva taj grad.</p>
<p>Ljudi u pretrazi često upisuju „rezidencijalni proxy hrvatska“ ili „rezidencijalni proksi“, a za oba izraza odgovor je isti: rezidencijalni pool, s izborom države.</p>
<p>U manjim mjestima u određenom trenutku može biti malo slobodnih adresa. Ako je lista prazna, pokušajte drugi grad ili samo državu.</p>`,
      },
      {
        h2: 'Rotacija ili ista adresa u sesiji',
        html: `<p>Rezidencijalna linija može mijenjati adresu pri svakom zahtjevu ili držati istu adresu u sesiji od 1 minute do ${S} minuta. Izbor radite za svaku listu, po istoj cijeni.</p>
<p>Kad sesija istekne, sljedeći zahtjev ide preko nove adrese.</p>`,
      },
      {
        h2: 'Cijena po GB',
        html: `<p>Rezidencijalni pool kreće od ${R} po GB. Plaćate samo GB koje potrošite, bez pretplate i bez obnavljanja.</p>
<p>Odlučuje najveća pojedinačna uplata, pa što uplatite više odjednom, to je cijena po GB niža. Jednom dostignuta cijena ostaje i ne vraća se gore. Potpuni cjenik ćete vidjeti u nadzornoj ploči.</p>`,
      },
      {
        h2: 'Protokoli i prijava',
        html: `<p>Linija radi preko HTTP, HTTPS i SOCKS5, s korisničkim imenom i lozinkom. Nema popisa dopuštenih IP adresa.</p>
<p>U pregledniku se linija spaja preko HTTP porta, jer preglednici s lozinkom ne otvaraju SOCKS5.</p>`,
      },
      {
        h2: 'Što rezidencijalni proxy ne čini',
        html: `<p>Linija ne šifrira vaš promet i ne mijenja digitalni otisak vašeg preglednika. Djeluje samo u programu u kojem ga postavite.</p>
<p>Adrese dolaze iz zajedničkog poola, a sesija drži jednu adresu do ${S} minuta. Nije to adresa koja je samo vaša.</p>`,
      },
    ],
    faqs: [
      { q: 'Što je rezidencijalni proksi?', a: 'Proxy čije IP adrese pripadaju kućnim priključcima, a ne serverima podatkovnog centra.' },
      { q: 'Koliko košta rezidencijalni proxy?', a: `Od ${R} po GB. Plaćate samo potrošene GB, a minimalna uplata je ${C} kriptovalutom ili ${K} karticom.` },
      { q: 'Mogu li odabrati grad?', a: 'Da, u rezidencijalnom poolu i samo tamo gdje pool pokriva grad. Zagreb, Osijek, Rijeka i Varaždin su u odabiru.' },
      { q: 'Je li adresa samo moja?', a: `Ne. Adrese dolaze iz zajedničkog poola. Sesija drži jednu adresu do ${S} minuta, a korisničko ime i lozinka pripadaju vama.` },
      { q: 'Mogu li ga koristiti u pregledniku?', a: 'Da, preko HTTP porta iste linije. SOCKS5 s lozinkom preglednici ne podržavaju.' },
      { q: 'Kakva je podrška?', a: 'Pišete tiket u nadzornoj ploči, a odgovara vam osoba. Odgovori su na engleskom.' },
    ],
  },
  {
    market: 'hr',
    slug: 'mobilni-proxy',
    group: 'mobile',
    nav: 'Mobilni proxy',
    pool: 'mobile',
    keywords: ['mobilni proxy', 'mobilni proksi', 'mobilni proxy hrvatska'],
    title: 'Mobilni proxy: IP adrese mobilnih operatera | BurnerProxy',
    description: `Mobilni proxy s adresama 4G i 5G mreže, odabir države, rotacija ili sesija. Plaćate po GB, od ${M}. Uplata kriptovalutom od ${C}, karticom od ${K}.`,
    h1: 'Mobilni proxy s adresama mobilnih operatera',
    lead: `Mobilni proxy šalje promet kroz adrese koje mobilni operateri dodjeljuju telefonima na 4G i 5G mreži. Web-mjesto vidi adresu mobilne mreže. Plaćate samo potrošene GB, od ${M} po GB.`,
    sections: [
      {
        h2: 'Kad web-mjesto očekuje telefon',
        html: `<p>Neke stranice i aplikacije očekuju da zahtjev dolazi s telefona na mobilnoj mreži, a ne s kućne veze ili servera. Za takve slučajeve služi mobilni pool.</p>
<p>Ako vam ne treba baš mobilna adresa, dovoljno je <a href="/hr/rezidencijalni-proxy">rezidencijalni proxy</a> ili <a href="/hr/datacenter-proxy">datacenter proxy</a>.</p>`,
      },
      {
        h2: 'Otvaranje mobilne linije',
        html: `<p>Novu mobilnu liniju možete otvoriti kad na računu ima sredstava za oko 1 GB mobilnog prometa. Dok taj iznos nije na računu, liniju ne možete otvoriti.</p>`,
      },
      {
        h2: 'Mobilni pool u Hrvatskoj',
        html: `<p>Ljudi u pretrazi upisuju „mobilni proxy hrvatska“ kad traže mobilnu adresu iz Hrvatske. Mobilni pool postoji u Hrvatskoj.</p>
<p>Nije u svakoj zemlji, pa državu birate prije otvaranja linije. Grad se u mobilnom poolu ne bira; birate samo državu.</p>`,
      },
      {
        h2: 'Rotacija i sesija',
        html: `<p>Mobilna linija rotira adresu pri svakom zahtjevu ili drži istu u sesiji do ${S} minuta. Izbor vrijedi za svaku listu i ne mijenja cijenu.</p>`,
      },
      {
        h2: 'Cijena po GB',
        html: `<p>Mobilni pool kreće od ${M} po GB. Plaćate samo GB koje potrošite, a sredstva na računu nemaju rok trajanja.</p>
<p>Što je veća najveća pojedinačna uplata, to je niža cijena po GB. Jednom dostignuta cijena više se ne vraća gore.</p>`,
      },
      {
        h2: 'Postavljanje u program',
        html: `<p>Protokoli su HTTP, HTTPS i SOCKS5, a prijava ide korisničkim imenom i lozinkom. Za curl ili skriptu dovoljan je jedan redak:</p>
<pre>curl -x http://KORISNIK:LOZINKA@HOST:PORT https://example.com</pre>
<p>Vrijednosti za HOST, PORT, KORISNIK i LOZINKU uzimate iz nadzorne ploče za svaku liniju.</p>`,
      },
    ],
    faqs: [
      { q: 'Što je mobilni proksi?', a: 'Proxy čija je IP adresa dodijeljena telefonu mobilnog operatera na 4G ili 5G mreži.' },
      { q: 'Koliko košta mobilni proxy?', a: `Od ${M} po GB. Plaćate samo potrošene GB, bez pretplate.` },
      { q: 'Koliki je najmanji iznos za mobilnu liniju?', a: `Minimalna uplata je ${C} kriptovalutom ili ${K} karticom. Liniju otvarate kad na računu ima oko 1 GB mobilnog prometa.` },
      { q: 'Ima li mobilni pool u Hrvatskoj?', a: 'Da. Nije u svakoj zemlji, pa provjerite državu prije odabira.' },
      { q: 'Mogu li odabrati grad?', a: 'Ne. Za mobilni pool birate državu. Grad se bira samo u rezidencijalnom poolu.' },
      { q: 'Mogu li platiti karticom?', a: `Kartica je moguća od ${K}, uz potvrdu 3-D Secure. Prihvaćamo kriptovalute i kartice, ništa više.` },
      { q: 'Radi li mobilna linija u pregledniku?', a: 'U pregledniku koristite HTTP port. Chrome i Firefox ne prijavljuju se na SOCKS5 s lozinkom.' },
    ],
  },
  {
    market: 'hr',
    slug: 'datacenter-proxy',
    group: 'datacenter',
    nav: 'Datacenter proxy',
    pool: 'datacenter',
    keywords: ['datacenter proxy', 'proxy ipv4', 'datacenter proksi'],
    title: 'Datacenter proxy: IPv4 adrese, plaćanje po GB | BurnerProxy',
    description: `Datacenter proxy s adresama iz podatkovnih centara. Svi izlazi su IPv4, plaćate po GB od ${D}. Uplata kriptovalutom od ${C} ili karticom od ${K}.`,
    h1: 'Datacenter proxy: IPv4 adrese iz podatkovnih centara',
    lead: `Datacenter proxy šalje promet kroz adrese podatkovnih centara, a ne kroz kućne priključke ili mobilne mreže. Plaćate samo GB koje potrošite, od ${D} po GB, a rotaciju ili sesiju birate za svaku listu.`,
    sections: [
      {
        h2: 'Što znači datacenter pool',
        html: `<p>Datacenter pool koristi IP adrese koje pripadaju serverima u podatkovnom centru. Web-mjesto tada vidi adresu centra, a ne adresu kućne ili mobilne veze.</p>
<p>Ako vam treba kućna adresa, pogledajte <a href="/hr/rezidencijalni-proxy">rezidencijalni proxy</a>. Ako vam treba mobilna, pogledajte <a href="/hr/mobilni-proxy">mobilni proxy</a>.</p>`,
      },
      {
        h2: 'Proxy IPv4 adrese',
        html: `<p>Svi izlazi datacenter poola su IPv4 adrese. Ako vaš program traži neki drugi tip adrese, provjerite to prije uplate.</p>
<p>U programu linija ide kao jedan redak: adresa, port, korisničko ime i lozinka. Isti podaci rade i u skriptama.</p>`,
      },
      {
        h2: 'Pokrivenost po državama',
        html: `<p>Pokrivenost datacenter adresa po državi se mijenja. Dostupne države prikazuju se uživo kad otvorite listu, pa prije kupnje provjerite državu koju trebate.</p>
<p>Ne obećavamo datacenter adrese ni za jednu određenu državu unaprijed.</p>`,
      },
      {
        h2: 'Cijena po GB',
        html: `<p>Datacenter pool kreće od ${D} po GB. Plaćate samo potrošene GB, a sredstva nemaju rok trajanja.</p>
<p>Visina cijene ovisi o najvećoj pojedinačnoj uplati. Ono što jednom dostignete, više se ne vraća na višu cijenu.</p>`,
      },
      {
        h2: 'Rotacija i sesija za svaku listu',
        html: `<p>Lista može slati svaki zahtjev s novom adresom ili držati jednu adresu do ${S} minuta. Trajanje sesije birate pri otvaranju liste, a ono ne mijenja cijenu po GB.</p>`,
      },
      {
        h2: 'Primjer u terminalu',
        html: `<p>Za provjeru iz terminala koristite curl. Zamijenite vrijednosti vlastitima iz nadzorne ploče:</p>
<pre>curl --proxy http://HOST:PORT -U KORISNIK:LOZINKA https://example.com</pre>
<p>Ista linija radi i preko SOCKS5 s korisničkim imenom i lozinkom.</p>`,
      },
    ],
    faqs: [
      { q: 'Što je datacenter proksi?', a: 'Proxy s IP adresama iz podatkovnih centara, a ne iz kućnih ili mobilnih mreža.' },
      { q: 'Koja je cijena datacenter proxyja?', a: `Od ${D} po GB. Plaćate samo potrošene GB, bez pretplate.` },
      { q: 'Jesu li adrese IPv4?', a: 'Da. Svi izlazi su IPv4 adrese.' },
      { q: 'Koje države su dostupne?', a: 'Pokrivenost se mijenja i vidi se uživo pri otvaranju liste. Nijednu državu ne obećavamo unaprijed.' },
      { q: 'Mogu li platiti kriptovalutom?', a: `Da, od ${C}. Karticom od ${K}, uz potvrdu 3-D Secure.` },
      { q: 'Radi li u pregledniku?', a: 'Preko HTTP porta iste linije. Chrome i Firefox ne prijavljuju se na SOCKS5 s lozinkom.' },
      { q: 'Tko odgovara na tikete?', a: 'Osoba, ne automat. Odgovori su na engleskom jeziku.' },
    ],
  },
]
