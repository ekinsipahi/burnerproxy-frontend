/**
 * Croatian pages for BurnerProxy, part B: rotation, SOCKS5, the Croatia
 * country page, the proxy checker (live IP box) and the what-is-a-proxy guide.
 * Prices, minimums, sticky limit and bonus come from hr-util.ts.
 */
import type { IntlPage } from '../intl-markets'
import { R, M, D, C, K, S, B } from './hr-util'

export const HR_B: IntlPage[] = [
  {
    market: 'hr',
    slug: 'promjena-ip-adrese',
    group: 'rotating',
    nav: 'Promjena IP adrese',
    pool: 'residential',
    keywords: ['promjena ip adrese', 'promjena ip', 'rotirajući proxy', 'rotirajući proksi', 'rotacijski proxy', 'promijeniti ip adresu'],
    title: 'Promjena IP adrese: rotacija ili sesija | BurnerProxy',
    description: `Promjena IP adrese uz proxy: nova adresa pri svakoj novoj vezi ili ista do ${S} minuta, uz cijenu po GB. Plaćate samo potrošene gigabajte.`,
    h1: 'Promjena IP adrese: rotirajući proxy ili sesija',
    lead: `Promjena IP adrese znači da vaš zahtjev stiže s druge adrese. Kod nas to radi rotacija: svaka nova veza dobiva novu adresu iz poola. Ako treba ostati na istoj adresi, uključite sesiju, koja drži jedan IP do ${S} minuta.`,
    sections: [
      {
        h2: 'Rotirajući proxy: nova adresa pri svakoj novoj vezi',
        html: `<p>Rotirajući proxy otvara svaku novu vezu s druge IP adrese iz poola. Ako u skripti pošaljete stotinu zahtjeva, dobit ćete stotinu različitih adresa. Ovo je najčešći način kad treba prikupiti podatke s mnogo stranica ili vidjeti kako se stranica prikazuje s različitih mjesta.</p>
<p>Mnogi u tražilici upisuju „rotacijski proxy“, a misle na isti režim. Rotacija se bira u listi, pa jedna linija može raditi i u jednom i u drugom režimu, ovisno o listi.</p>`,
      },
      {
        h2: 'Sesija: ista IP adresa do 120 minuta',
        html: `<p>Sesija drži istu IP adresu od jedne minute do najviše ${S} minuta. Korisna je kad se prijavljujete na račun ili kad obrazac traje duže nego što bi se jedna adresa smjela mijenjati. Režim birate za svaku listu posebno, a cijena je za oba režima ista.</p>
<p>Adresa u sesiji nije vaša zauvijek. Nakon isteka vremena sljedeći zahtjev dobiva novi IP iz istog poola.</p>`,
      },
      {
        h2: 'Kako promijeniti IP adresu u programu',
        html: `<p>Ako želite promijeniti IP adresu bez ručnog ponovnog spajanja, uključite rotaciju. Postupak je kratak:</p>
<ol>
<li>U nadzornoj ploči napravite listu i odaberite zemlju, a u rezidencijalnom poolu i grad ako je pokriven.</li>
<li>Odaberite rotaciju ili sesiju i protokol: HTTP, HTTPS ili SOCKS5.</li>
<li>Kopirajte korisničko ime, lozinku i adresu iz liste u svoj program ili skriptu.</li>
</ol>
<p>Nakon promjene postavki provjerite adresu u kućici na stranici <a href="/hr/proxy-checker">proxy checker</a>, pa tek onda pokrećete veći posao.</p>`,
      },
      {
        h2: 'Što se ovime ne mijenja',
        html: `<p>Promjena IP adrese ne mijenja vaše računalo ni preglednik. Proxy ne šifrira promet i ne mijenja otisak preglednika, a vrijedi samo za program u kojem je postavljen. Adrese dolaze iz zajedničkog poola, pa jedna konkretna adresa nije isključivo vaša.</p>
<p>Ako vam treba samo jedan režim za pregledavanje, pogledajte i stranicu <a href="/hr/rezidencijalni-proxy">rezidencijalni proxy</a>, gdje su opisane adrese domaćih kućnih priključaka.</p>`,
      },
      {
        h2: 'Cijena i punjenje',
        html: `<p>Plaćate po GB, a rezidencijalni pool kreće od ${R} po GB. Punjenje je kriptovalutom od ${C}, a karticom od ${K}, uz potvrdu 3-D Secure. Kod prvog punjenja dodajemo ${B} bonusa na kredit.</p>
<p>Kredit ne istječe i nema pretplate. Ako ne koristite liniju, ništa se ne naplaćuje. Više o načinu prodaje piše na stranici <a href="/hr/kupiti-proxy">kupiti proxy</a>.</p>`,
      },
    ],
    faqs: [
      { q: 'Što je promjena IP adrese?', a: `Promjena IP adrese znači da web-mjesto vidi drugu adresu. Kod nas to radi rotacija, s novom adresom za svaku novu vezu, ili sesija, s istom adresom do ${S} minuta.` },
      { q: 'Mogu li promijeniti IP adresu bez ponovnog pokretanja programa?', a: 'Da, s rotacijom. Svaki novi zahtjev ide s novom adresom, pa program ne treba ponovno pokretati. Ako program mora zadržati vezu, odaberite sesiju.' },
      { q: 'Je li rotirajući proksi isto što i rotirajući proxy?', a: 'Da. Riječ je o istom pojmu, samo pisanom drukčije.' },
      { q: 'Koliko dugo traje sesija?', a: `Od jedne minute do najviše ${S} minuta. Režim se bira za svaku listu.` },
      { q: 'Plaća li se promjena IP adrese posebno?', a: 'Ne. Plaća se potrošeni GB po cijeni poola. Rotacija i sesija imaju istu cijenu.' },
      { q: 'Mogu li platiti karticom?', a: `Da, karticom od ${K}, uz potvrdu 3-D Secure. Kriptovalutama je minimum ${C}.` },
      { q: 'Na kojem jeziku je podrška?', a: 'Zahtjeve za podršku šaljete kroz nadzornu ploču, a odgovara se na engleskom.' },
    ],
  },
  {
    market: 'hr',
    slug: 'socks5-proxy',
    group: 'socks5',
    nav: 'SOCKS5 proxy',
    pool: 'datacenter',
    keywords: ['socks5 proxy', 'socks5 proksi', 'socks5 proxy hrvatska'],
    title: 'SOCKS5 proxy: postavke za programe i skripte | BurnerProxy',
    description: `SOCKS5 proxy s korisničkim imenom i lozinkom za programe, skripte i automatizaciju. Bez popisa dopuštenih IP adresa, od ${D} po GB.`,
    h1: 'SOCKS5 proxy: korisničko ime, lozinka i pristup iz skripte',
    lead: 'SOCKS5 proxy šalje promet programa preko našeg poslužitelja. Svaka linija radi preko SOCKS5, HTTP i HTTPS, a prijava ide korisničkim imenom i lozinkom. Ne tražimo popis dopuštenih IP adresa, pa se spajate samo s korisničkim imenom i lozinkom.',
    sections: [
      {
        h2: 'Što je SOCKS5 i kome treba',
        html: `<p>SOCKS5 je protokol za prosljeđivanje mrežnog prometa. Koriste ga skripte, alati za automatizaciju i programi koji sami šalju zahtjeve. Oblik <strong>socks5 proksi</strong> ljudi također upisuju u tražilicu, a riječ je o istom protokolu.</p>
<p>Ako vam treba samo HTTP, dovoljna je linija s HTTP portom i ne treba je mijenjati. Pregled svih vrsta pogledajte na stranici <a href="/hr/kupiti-proxy">kupiti proxy</a>.</p>
<p>Upit <strong>socks5 proxy hrvatska</strong> dolazi od ljudi koji žele izlaz s hrvatske adrese. Za zemlju i gradove pogledajte <a href="/hr/proxy-hrvatska">proxy Hrvatska</a>.</p>`,
      },
      {
        h2: 'Korisničko ime i lozinka',
        html: `<p>Svaka linija ima vlastito korisničko ime i lozinku. Oni su privatni za vas i ne traže se za dopuštene adrese. Vrijednosti za host, port, korisničko ime i lozinku kopirate iz nadzorne ploče, zajedno s protokolom koji program traži.</p>
<p>Ako se spajate s više programa, svi mogu koristiti istu liniju. Cijena se računa po potrošenom GB, bez obzira na broj veza.</p>`,
      },
      {
        h2: 'Chrome i Firefox: koristite HTTP port',
        html: `<p>Chrome i Firefox ne mogu se prijaviti na SOCKS5 proxy s lozinkom. U pregledniku zato upotrijebite HTTP port iste linije. Port je ispisan uz svaku liniju u nadzornoj ploči. SOCKS5 s lozinkom ostavite za skripte i programe koji ga podržavaju.</p>`,
      },
      {
        h2: 'Primjer u terminalu',
        html: `<p>Ova naredba šalje zahtjev kroz SOCKS5 liniju i ispisuje adresu izlaza. Vrijednosti zamijenite onima iz nadzorne ploče:</p>
<pre>curl -x socks5h://USER:PASS@HOST:PORT https://api.ipify.org</pre>
<p>Ispisana adresa treba biti adresa iz poola, a ne vaša kućna. Ako je ista, provjerite je li u naredbi ispravna linija.</p>`,
      },
      {
        h2: 'Cijena i sigurnost podataka',
        html: `<p>Plaćate samo potrošene gigabajte. Polazna cijena za podatkovni pool je ${D} po GB, a stopa pada kako rastu vaša punjenja. Kriptovalutom punite od ${C}, karticom od ${K}, a na prvo punjenje ide ${B} dodatnog kredita.</p>
<p>Čuvamo e-mail, potrošene GB po liniji i punjenja. Ne čuvamo koja web-mjesta posjećujete ni sadržaj prometa. Za prijavu treba samo e-mail i lozinka, bez osobne iskaznice i broja telefona.</p>`,
      },
    ],
    faqs: [
      { q: 'Što je SOCKS5 proxy?', a: 'Protokol za prosljeđivanje prometa programa kroz posrednika. Kod nas se linija prijavljuje korisničkim imenom i lozinkom.' },
      { q: 'Može li Chrome koristiti SOCKS5 s lozinkom?', a: 'Ne. Chrome i Firefox se ne mogu prijaviti na SOCKS5 s lozinkom, pa u pregledniku koristite HTTP port iste linije.' },
      { q: 'Je li socks5 proksi isto što i SOCKS5 proxy?', a: 'Da, riječ je o istom protokolu, samo napisanom drukčije.' },
      { q: 'Mogu li koristiti SOCKS5 i HTTP na istoj liniji?', a: 'Da. Linija radi preko HTTP, HTTPS i SOCKS5 s istim korisničkim imenom i lozinkom.' },
      { q: 'Dobivam li fiksnu IP adresu za SOCKS5?', a: `Fiksnu adresu ne obećavamo. Adrese dolaze iz zajedničkog poola. Za istu adresu tijekom rada koristite sesiju do ${S} minuta.` },
      { q: 'Je li SOCKS5 dostupan u svim zemljama?', a: 'Zemlju birate u listi. Pokrivenost podatkovnog poola po zemljama se mijenja i prikazuje se kad napravite listu.' },
      { q: 'Na kojem jeziku je podrška?', a: 'Zahtjeve šaljete kroz nadzornu ploču, a odgovara se na engleskom.' },
    ],
  },
  {
    market: 'hr',
    slug: 'proxy-hrvatska',
    group: 'geo-hr',
    nav: 'Proxy Hrvatska',
    keywords: ['proxy hrvatska', 'proksi hrvatska'],
    title: 'Proxy Hrvatska: IP adrese iz Hrvatske | BurnerProxy',
    description: `Proxy Hrvatska s rezidencijalnim i mobilnim adresama: birate Zagreb, Osijek, Rijeka ili Varaždin, rotacija ili sesija do ${S} minuta.`,
    h1: 'Proxy Hrvatska: IP adrese iz Hrvatske za rezidencijalni i mobilni pool',
    lead: 'Proxy Hrvatska daje IP adrese iz Hrvatske. Zemlju birate u listi, a u rezidencijalnom poolu i grad, ako je pool pokriven. Mobilni pool u Hrvatskoj postoji. Broj adresa za Hrvatsku nije javno objavljen, pa ga ovdje ne navodimo.',
    sections: [
      {
        h2: 'Zašto IP adresa iz Hrvatske',
        html: `<p>Hrvatska adresa je potrebna kad web-mjesto želi vidjeti posjetitelja iz Hrvatske: lokalne cijene, rezultate pretrage i oglase. Mnogi u Hrvatskoj svakodnevno koriste domaće stranice poput <strong>Njuškala</strong> ili <strong>google.hr</strong>, pa je razumno da provjera ide s domaće adrese.</p>
<p>Ako prvo želite vidjeti što vaš proxy pokazuje, otvorite <a href="/hr/proxy-checker">proxy checker</a> i usporedite adresu i zemlju.</p>`,
      },
      {
        h2: 'Proksi Hrvatska: rezidencijalni i mobilni pool',
        html: `<ul>
<li><strong><a href="/hr/rezidencijalni-proxy">Rezidencijalni proxy</a></strong>: adrese domaćih kućnih priključaka, s izborom grada gdje ga pool pokriva. Od ${R} po GB.</li>
<li><strong><a href="/hr/mobilni-proxy">Mobilni proxy</a></strong>: adrese mobilnih operatera. Postoji i za Hrvatsku. Od ${M} po GB.</li>
</ul>
<p>U malom gradu u istom trenutku može biti malo slobodnih adresa. Ako posao ovisi o određenom mjestu, provjerite listu prije velikog punjenja.</p>`,
      },
      {
        h2: 'Gradovi za Hrvatsku',
        html: `<p>Grad se bira samo u rezidencijalnom poolu. Popis gradova za Hrvatsku je: Zagreb, Osijek, Rijeka i Varaždin. Za mobilni pool birate zemlju, a grad se ne bira.</p>
<p>Za rotaciju ili sesiju u istom gradu vrijede ista pravila kao i u drugim zemljama. Režim se bira za svaku listu, po istoj cijeni.</p>`,
      },
      {
        h2: 'Kako početi',
        html: `<ol>
<li>Prijavite se e-mailom i lozinkom.</li>
<li>Napunite račun: kriptovalutom od ${C} ili karticom od ${K}. Prvo punjenje dobiva ${B} bonusa.</li>
<li>Napravite listu: zemlja Hrvatska, grad ako ga birate, rotacija ili sesija do ${S} minuta.</li>
<li>Kopirajte korisničko ime, lozinku i adresu u program ili preglednik.</li>
</ol>`,
      },
      {
        h2: 'Što proxy ne radi',
        html: `<p>Proxy ne šifrira promet i ne mijenja otisak preglednika. Vrijedi samo za program u kojem je postavljen. Adrese dolaze iz zajedničkog poola, pa jedna adresa nije isključivo vaša.</p>
<p>Pokrivenost datacenter poola po zemljama se mijenja, pa je za Hrvatsku ne obećavamo. Ako treba datacenter, provjerite listu u nadzornoj ploči prije punjenja. Pregled tipova je na stranici <a href="/hr/datacenter-proxy">datacenter proxy</a>.</p>`,
      },
    ],
    faqs: [
      { q: 'Imate li proxy za Hrvatsku?', a: 'Da. Rezidencijalne i mobilne adrese možete birati s zemljom Hrvatska. Datacenter pokrivenost za Hrvatsku ne obećavamo, a vidi se kad napravite listu.' },
      { q: 'Koliko IP adresa ima u Hrvatskoj?', a: 'Broj adresa za Hrvatsku nije javno objavljen, pa ga ne navodimo. Pool se mijenja, a slobodne adrese u malom gradu mogu biti ograničene u istom trenutku.' },
      { q: 'Mogu li birati Zagreb?', a: 'Da, u rezidencijalnom poolu, ako je Zagreb pokriven. Zagreb, Osijek, Rijeka i Varaždin su gradovi s popisa za Hrvatsku.' },
      { q: 'Ima li mobilni proxy u Hrvatskoj?', a: 'Da, mobilni pool za Hrvatsku postoji. Grad se u mobilnom poolu ne bira, birate zemlju.' },
      { q: 'Kako plaćam?', a: `Kriptovalutama od ${C} (Bitcoin, Monero, USDT na TRC20 ili ERC20, Ethereum, Litecoin, USDC ili Solana), ili karticom od ${K}.` },
      { q: 'Na kojem jeziku je podrška?', a: 'Odgovore šalju ljudi kroz nadzornu ploču, na engleskom.' },
    ],
  },
  {
    market: 'hr',
    slug: 'proxy-checker',
    group: 'proxy-check',
    nav: 'Proxy checker',
    keywords: ['proxy checker', 'test proxy', 'provjeriti proxy'],
    tool: 'my-ip',
    title: 'Proxy checker: provjerite IP adresu i zemlju | BurnerProxy',
    description: 'Proxy checker: otvorite stranicu kroz proxy i provjerite mijenja li se IP adresa i zemlja. Kućica na vrhu pokazuje adresu koju sada vide web-mjesta.',
    h1: 'Proxy checker: provjera IP adrese i zemlje kroz proxy',
    lead: 'Proxy checker je kratka provjera. Kućica na vrhu stranice pokazuje IP adresu i zemlju kojima vas web-mjesta vide sada. Otvorite istu stranicu kroz svoj proxy: ako se adresa i zemlja promijene, proxy je promijenio vašu adresu.',
    sections: [
      {
        h2: 'Kako provjeriti proxy u tri koraka',
        html: `<p>Za provjeru ne treba ništa instalirati. Samo usporedite dvije vrijednosti.</p>
<ol>
<li>Pogledajte kućicu na vrhu stranice i zapišite adresu i zemlju.</li>
<li>Otvorite istu stranicu kroz proxy: u pregledniku, skripti ili programu.</li>
<li>Usporedite. Ako su adresa i zemlja drukčije, proxy je promijenio vašu adresu.</li>
</ol>`,
      },
      {
        h2: 'Test proxy iz terminala',
        html: `<p>Mnogi upisuju „test proxy“ kad žele brzo vidjeti radi li postavka. U terminalu to možete provjeriti ovom naredbom, s HTTP portom linije:</p>
<pre>curl -x http://USER:PASS@HOST:PORT https://api.ipify.org</pre>
<p>Vrijednosti USER, PASS, HOST i PORT zamijenite onima iz nadzorne ploče. Ispisana adresa treba biti adresa proxyja, a ne vaša.</p>`,
      },
      {
        h2: 'Što provjera pokazuje, a što ne',
        html: `<p>Kućica pokazuje adresu i zemlju, ništa drugo. Ne pokazuje ni brzinu ni kašnjenje, ne pokazuje ISP ni grad i ne ocjenjuje anonimnost. Zato ovu stranicu nemojte koristiti kao dokaz o kvaliteti linije.</p>`,
      },
      {
        h2: 'Rotacija i sesija u provjeri',
        html: `<p>Pri rotaciji svaka nova veza dobiva novu adresu, pa dvije provjere mogu dati različite brojeve. Za jednu adresu tijekom dužeg rada koristite sesiju do ${S} minuta. Režim birate u listi, a o razlici piše na stranici <a href="/hr/promjena-ip-adrese">promjena IP adrese</a>.</p>`,
      },
      {
        h2: 'Gdje dalje',
        html: `<p>Ako još ne znate što je proxy, pročitajte stranicu <a href="/hr/sto-je-proxy">što je proxy</a>. Za kupnju pogledajte <a href="/hr/kupiti-proxy">kupiti proxy</a>, a za adrese iz Hrvatske stranicu <a href="/hr/proxy-hrvatska">proxy Hrvatska</a>.</p>`,
      },
    ],
    faqs: [
      { q: 'Što je proxy checker?', a: 'Alat koji pokazuje IP adresu i zemlju kojima vas web-mjesto vidi. Provjera je u tome da stranicu otvorite kroz proxy i usporedite rezultat.' },
      { q: 'Pokazuje li alat brzinu proxyja?', a: 'Ne. Alat pokazuje samo IP adresu i zemlju.' },
      { q: 'Provjerava li alat popise blokiranih adresa ili otvorene portove?', a: 'Ne. Alat ne provjerava popise i ne skenira portove.' },
      { q: 'Što je test proxy?', a: 'Provjera da linija radi i da mijenja adresu. Otvorite stranicu kroz liniju i usporedite kućicu.' },
      { q: 'Zašto kućica pokazuje drugu adresu od moje?', a: 'Zato što je to adresa koju vidi web-mjesto. Kad koristite proxy, to je adresa izlaza iz poola, a ne vaša kućna.' },
      { q: 'Mogu li provjeriti SOCKS5 liniju?', a: 'Kućica radi preko HTTP-a. Za SOCKS5 s lozinkom koristite program koji ga podržava, a u pregledniku HTTP port.' },
      { q: 'Na kojem jeziku je podrška?', a: 'Pitanja o liniji šaljete kroz nadzornu ploču, a odgovara se na engleskom.' },
    ],
  },
  {
    market: 'hr',
    slug: 'sto-je-proxy',
    group: 'guide-proxy',
    nav: 'Što je proxy',
    keywords: ['što je proxy', 'što je proxy server', 'što je proksi', 'kako postaviti proxy', 'kako postaviti proksi', 'kako podesiti proxy'],
    title: 'Što je proxy: jednostavno objašnjenje | BurnerProxy',
    description: 'Što je proxy: posrednik između vas i web-mjesta. Kratko objašnjenje, kako postaviti proxy u pregledniku i programu te kako se plaća po GB.',
    h1: 'Što je proxy: posrednik između vas i web-mjesta',
    lead: 'Proxy je posrednik koji šalje vaše zahtjeve s IP adrese iz svog poola. Web-mjesto vidi tu adresu, a ne vašu kućnu. Ova stranica objašnjava pojam, razliku između rotacije i sesije te kako postaviti proxy u pregledniku i programu.',
    sections: [
      {
        h2: 'Što je proxy server',
        html: `<p>Proxy server je posrednik. Vaš program ne šalje zahtjev izravno na stranicu, nego preko posrednika, koji ga dalje prosljeđuje. Mnogi u tražilici upisuju „što je proxy server“, a odgovor je upravo ovaj.</p>
<p>Proxy ne šifrira promet i ne mijenja otisak preglednika. Vrijedi samo za program u kojem je postavljen.</p>`,
      },
      {
        h2: 'Vrste na ovom mjestu',
        html: `<p>Oblik <strong>što je proksi</strong> ljudi također pišu, a odgovor je isti. Kod nas su tri vrste: <a href="/hr/rezidencijalni-proxy">rezidencijalni</a> s adresama domaćih kućnih priključaka, <a href="/hr/mobilni-proxy">mobilni</a> s adresama mobilnih operatera i <a href="/hr/datacenter-proxy">datacenter</a> s adresama poslužitelja. Sve se plaća po GB.</p>`,
      },
      {
        h2: 'Rotacija ili sesija',
        html: `<p>Rotacija mijenja IP adresu pri svakoj novoj vezi. Sesija drži jednu adresu od jedne do ${S} minuta. Režim se bira za svaku listu, po istoj cijeni. Više o tome piše na stranici <a href="/hr/promjena-ip-adrese">promjena IP adrese</a>.</p>`,
      },
      {
        h2: 'Kako postaviti proxy u pregledniku',
        html: `<p>Ljudi to pitaju i kao <strong>kako postaviti proksi</strong>, a koraci su isti.</p>
<ol>
<li>Napravite listu i kopirajte host, port, korisničko ime i lozinku.</li>
<li>U postavkama preglednika unesite HTTP port linije kao proxy poslužitelj.</li>
<li>Ako preglednik traži prijavu, unesite korisničko ime i lozinku.</li>
</ol>
<p>Preglednici ne prijavljuju se na SOCKS5 s lozinkom, zato u pregledniku uvijek koristite HTTP port.</p>`,
      },
      {
        h2: 'Kako podesiti proxy u programu',
        html: `<p>Većina programa ima polje za proxy. U njega upišite host i port. Ako program podržava SOCKS5, unesite i korisničko ime i lozinku. Vrijednosti kopirate iz nadzorne ploče, bez ručnog pisanja.</p>`,
      },
      {
        h2: 'Cijena',
        html: `<p>Plaćate po potrošenom GB. Rezidencijalni pool kreće od ${R} po GB, mobilni od ${M}, a datacenter od ${D}. Punjenje je kriptovalutom od ${C} ili karticom od ${K}, a prvo punjenje dobiva ${B} bonusa. Kredit ne istječe i nema pretplate.</p>`,
      },
    ],
    faqs: [
      { q: 'Što je proxy?', a: 'Posrednik između vašeg programa i web-mjesta. Web-mjesto vidi adresu posrednika, a ne vašu kućnu.' },
      { q: 'Mogu li koristiti proxy u pregledniku?', a: 'Da. Postavite HTTP port linije kao proxy u postavkama preglednika. SOCKS5 s lozinkom preglednici ne podržavaju.' },
      { q: 'Zašto adresa proxyja nije moja?', a: 'Zahtjev izlazi iz adrese u poolu, a ne iz vaše kućne veze. Zato stranica vidi adresu posrednika.' },
      { q: 'Mogu li birati zemlju?', a: 'Da, zemlju birate u listi. Pokrivenost po zemljama vidite kad napravite listu.' },
      { q: 'Kako provjeriti da proxy radi?', a: 'Otvorite proxy checker na ovom mjestu i usporedite adresu i zemlju s onima kad ne koristite proxy.' },
      { q: 'Na kojem jeziku je podrška?', a: 'Zahtjeve šaljete kroz nadzornu ploču, a odgovara se na engleskom.' },
    ],
  },
]
