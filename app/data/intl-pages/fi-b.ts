/**
 * Finnish pages for BurnerProxy, part B (market `fi`): IP rotation, SOCKS5,
 * Telegram, the proxy checker and the guide to what a proxy is. Figures come
 * from fi-util.ts; no price, minimum or limit is typed here.
 */
import type { IntlPage } from '../intl-markets'
import { R, M, D, C, K, S, B } from './fi-util'

export const FI_B: IntlPage[] = [
  {
    market: 'fi',
    slug: 'vaihda-ip',
    group: 'rotating',
    nav: 'Vaihda IP',
    keywords: ['vaihda ip', 'ip vaihto', 'ip vaihtaja', 'ip osoitteen vaihto', 'vaihda ip osoite', 'rotating proxy', 'sticky proxy', 'rotating proxy suomi', 'vaihtuva ip proxy', 'proxy vaihtuva ip'],
    title: 'Vaihda IP: uusi osoite joka yhteydellä | BurnerProxy',
    description: `Vaihda IP jokaisella uudella yhteydellä tai pidä sama IP-osoite jopa ${S} minuuttia. Rotating ja sticky samassa listassa, maksat vain käyttämäsi GB:t.`,
    h1: 'Vaihda IP jokaisella uudella yhteydellä, tai pidä sama osoite',
    lead: 'Kun sivusto näkee joka kerta eri IP-osoitteen, valitset rotating. Kun sama osoite pitää pysyä hetken, valitset sticky. Molemmat ovat samassa listassa, ja hinta per GB on sama.',
    sections: [
      {
        h2: 'Rotating: uusi IP-osoite jokaisella uudella yhteydellä',
        html: `<p>Rotating-tilassa jokainen uusi yhteys lähtee uudesta IP-osoitteesta. Englanniksi haetaan usein termillä ”rotating proxy”. Suomeksi kysytään sanoilla ”vaihda ip”, ”vaihda ip osoite”, ”ip vaihto”, ”ip vaihtaja” ja ”ip osoitteen vaihto”. Hakusanat ”vaihtuva ip proxy” ja ”proxy vaihtuva ip” kuvaavat saman tilan. Kaikki nämä tarkoittavat samaa asiaa: osoite vaihtuu, kun uusi yhteys avataan.</p>
<p>Rotating sopii silloin, kun jokaisen kyselyn kannattaa näkyä eri osoitteesta, esimerkiksi sivujen tarkistuksessa tai hintojen vertailussa. Maksat vain sen liikenteen, jonka ohjelma siirtää.</p>`,
      },
      {
        h2: `Sticky: sama IP-osoite enintään ${S} minuuttia`,
        html: `<p>Sticky-tilassa sama IP-osoite pysyy samana, kunnes istunto päättyy. Istunnon pituus valitaan minuutista enintään ${S} minuuttiin. Englanniksi tila kulkee nimellä ”sticky proxy”, ja sitä käytetään silloin, kun palvelu odottaa, että sama osoite näkyy useammassa pyynnössä peräkkäin.</p>
<p>IP-osoitteet tulevat jaetusta altaasta, eikä sticky-istunto tee osoitteesta yksinomaista. Käyttäjätunnus ja salasana ovat yksityisiä.</p>`,
      },
      {
        h2: 'Näin vaihtotila asetetaan listaan',
        html: `<ol>
<li>Luo lista hallintapaneelissa ja valitse rotating tai sticky.</li>
<li>Jos valitset sticky, aseta istunnon pituus minuutteina, enintään ${S}.</li>
<li>Valitse maa. Kaupunki on valittavissa asuinkäyttöisessä altaassa, jos kaupunki on katettu. Katso myös <a href="/fi/asuinkayttoinen-proxy">asuinkäyttöinen proxy</a>.</li>
<li>Kopioi isäntä, portti, käyttäjätunnus ja salasana. Portti näkyy jokaisen rivin kohdalla.</li>
</ol>
<p>Saman voi tehdä myös rajapinnan kautta, koska kaikki, mitä hallintapaneeli tekee, onnistuu API:lla. Vaihdon toimivuuden voi tarkistaa sivulla <a href="/fi/proxy-checker">proxy checker</a>.</p>`,
      },
      {
        h2: 'Hinta ja maksu',
        html: `<p>Saldo on dollareissa. Kryptovaluutalla lataus alkaa vähintään ${C}, ja kortilla vähintään ${K} 3-D Secure -vahvistuksella. Ensimmäinen lataus saa ${B} lisäkrediittiä. Asuinkäyttöisen altaan hinta alkaa ${R} per GB, ja se laskee, kun lataukset kasvavat. Kun hinta on laskenut, se ei palaa ylös.</p>
<p>Tilausta ei ole, eikä mikään uusiudu. Krediitti ei vanhene, joten saldon voi jättää odottamaan. Hinta on sama, kumpi tila valitaan.</p>`,
      },
      {
        h2: 'Mitä vaihto ei ratkaise',
        html: `<p>Osoitteen vaihtuminen ei salaa liikennettä, eikä se muuta selaimen sormenjälkeä. Vaihto koskee vain ohjelmaa, johon lista on asetettu, joten se ei ole VPN. Se ei myöskään takaa tilin turvallisuutta, koska se on eri asia kuin salaus. Lue lisää <a href="/fi/valityspalvelin">välityspalvelimesta</a>.</p>`,
      },
    ],
    faqs: [
      { q: 'Mikä ero on rotating proxy ja sticky proxy välillä?', a: `Rotating antaa uuden IP-osoitteen jokaiseen uuteen yhteyteen. Sticky pitää saman osoitteen enintään ${S} minuuttia, jonka jälkeen tulee uusi. Hinta per GB on molemmissa sama.` },
      { q: 'Mitä ip vaihtaja tarkoittaa?', a: 'Sana tarkoittaa samaa kuin rotating: osoite vaihtuu pyynnöstä toiseen. Valitse listassa rotating-tila.' },
      { q: 'Onko IP-osoite vain minun?', a: 'Ei. IP-osoitteet tulevat jaetusta altaasta. Käyttäjätunnus ja salasana ovat yksityisiä.' },
      { q: 'Miten usein IP-osoite vaihtuu rotating-tilassa?', a: `Jokaisessa pyynnössä. Sticky-tilassa osoite pysyy samana enintään ${S} minuuttia.` },
      { q: 'Voiko samassa listassa olla sekä rotating että sticky?', a: 'Ei. Tila valitaan listakohtaisesti. Jos tarvitset molempia, luo kaksi listaa. Hinta on molemmissa sama.' },
      { q: 'Voiko valita maan rotating-listalle?', a: 'Kyllä. Maa valitaan jokaisessa listassa. Kaupunkivalinta on mahdollinen asuinkäyttöisessä altaassa, jos kaupunki on katettu.' },
      { q: 'Mitä hakusana rotating proxy suomi kysyy?', a: 'Se kysyy saman asian ja lisäksi maata. Valitset maan listaa luodessa, ja osoite vaihtuu silloin kuten muissakin rotating-listoissa.' },
    ],
  },
  {
    market: 'fi',
    slug: 'socks5-proxy',
    group: 'socks5',
    nav: 'SOCKS5 proxy',
    pool: 'datacenter',
    keywords: ['socks5 proxy', 'osta socks5 proxy', 'socks5 proxy suomi', 'socks5 välityspalvelin'],
    title: 'SOCKS5 proxy: käyttäjätunnus ja salasana | BurnerProxy',
    description: 'SOCKS5 proxy kaikille riveille, käyttäjätunnus ja salasana, HTTP ja HTTPS samassa listassa. Valitse maa, maksat vain käytetyt GB:t eikä tilausta ole.',
    h1: 'SOCKS5 proxy: yhteys käyttäjätunnuksella ja salasanalla',
    lead: 'SOCKS5 on välityspalvelimen tapa siirtää yhteys ohjelmalta palvelimelle. Jokainen BurnerProxy-rivi toimii SOCKS5:llä, HTTP:llä ja HTTPS:llä, ja kirjautuminen tapahtuu käyttäjätunnuksella ja salasanalla.',
    sections: [
      {
        h2: 'Mikä SOCKS5 on ja mihin se sopii',
        html: '<p>SOCKS5 välittää yhteyden ohjelman ja palvelimen välillä. Se ei rajaa liikennettä selaimeen, joten se sopii ohjelmiin, jotka osaavat käyttää SOCKS5-asetusta. Ihmiset etsivät sitä usein sanoilla ”socks5 proxy” ja ”socks5 välityspalvelin”, kun he tarvitsevat juuri tätä protokollaa eivätkä yleistä HTTP-yhteyttä. Hakusana ”socks5 proxy suomi” kysyy saman asian maan kanssa, ja maa valitaan listassa.</p>',
      },
      {
        h2: 'Selain ja HTTP-portti',
        html: `<p>Chrome ja Firefox eivät kirjaudu SOCKS5-välityspalvelimeen salasanalla. Selaimessa käytetään saman rivin HTTP-porttia. Portti näkyy listan kohdalla hallintapaneelissa, eikä sitä tarvitse arvata.</p>
<p>Kun tiedät, mitä haet, ”osta socks5 proxy” on lyhyt polku. Tyypit ja niiden hinnat on koottu sivulle <a href="/fi/osta-proxy">osta proxy</a>.</p>`,
      },
      {
        h2: 'Yhteyden testaus komentoriviltä',
        html: `<p>Yhteyden voi testata komentoriviltä. Korvaa USER, PASS, HOST ja PORT oman listasi tiedoilla:</p>
<pre>curl -x socks5h://USER:PASS@HOST:PORT https://api.ipify.org</pre>
<p>Komento tulostaa IP-osoitteen, jonka palvelin näkee. Se on välityspalvelimen osoite, ei teidän oma. Saman voi tarkistaa selaimessa sivulla <a href="/fi/proxy-checker">proxy checker</a>, joka näyttää osoitteen ja maan.</p>`,
      },
      {
        h2: 'Mitä listaan kuuluu',
        html: `<ul>
<li>Jokainen rivi toimii HTTP:llä, HTTPS:llä ja SOCKS5:llä samalla käyttäjätunnuksella ja salasanalla.</li>
<li>IP-listaa ei tarvitse sallia, eli yhteys ei vaadi kiinteää lähdeosoitetta.</li>
<li>Ison työn voi jakaa usealle riville.</li>
<li>Maa valitaan jokaisessa listassa. Rotating ja sticky ovat listakohtaisia, katso <a href="/fi/vaihda-ip">vaihda ip</a>.</li>
</ul>`,
      },
      {
        h2: 'Hinta ja maksu',
        html: `<p>Datakeskusaltaan hinta alkaa ${D} per GB. Kryptolla voi ladata vähintään ${C}, kortilla vähintään ${K} 3-D Secure -vahvistuksella. Ensimmäinen lataus saa ${B} lisäkrediittiä.</p>
<p>Kaikki GB:t maksetaan, eikä krediitti vanhene. Datakeskuksen kattavuus vaihtelee maittain ja näkyy hallintapaneelissa, kun lista luodaan. Siksi emme lupaa datakeskusta mihinkään tiettyyn maahan.</p>`,
      },
    ],
    faqs: [
      { q: 'Toimiiko socks5 proxy kaikissa ohjelmissa?', a: 'Se toimii ohjelmissa, jotka tukevat SOCKS5-asetusta. Selaimessa käytä HTTP-porttia.' },
      { q: 'Mikä portti pitää valita?', a: 'Käytä sen rivin porttia, joka näkyy hallintapaneelissa juuri kyseisen rivin kohdalla.' },
      { q: 'Miksi selain ei kirjaudu socks5 välityspalvelimeen?', a: 'Chrome ja Firefox eivät tue salasanakirjautumista SOCKS5-välityspalvelimeen. Käytä saman rivin HTTP-porttia selaimessa.' },
      { q: 'Onko samanaikaisilla yhteyksillä raja?', a: 'Datakeskusrivillä on katto. Toisella rivillä on omansa, joten iso työ jaetaan usealle riville.' },
      { q: 'Mitä kirjataan käytöstä?', a: 'Kirjataan sähköposti, rivikohtainen GB-käyttö ja lataukset. Sivuja tai sisältöä ei kirjata.' },
      { q: 'Onko SOCKS5 sama kuin VPN?', a: 'Ei. Proxy vaikuttaa vain siihen ohjelmaan, johon se on asetettu, eikä se salaa liikennettä.' },
    ],
  },
  {
    market: 'fi',
    slug: 'telegram-proxy',
    group: 'telegram',
    nav: 'Telegram proxy',
    pool: 'datacenter',
    keywords: ['telegram proxy', 'proxy telegram', 'telegram välityspalvelin'],
    title: 'Telegram proxy: yhteys valitussa maassa | BurnerProxy',
    description: 'Telegram proxy SOCKS5-yhteydellä: valitset maan, ja yhteys kulkee sen maan IP-osoitteen kautta. Tunnukset syötetään Telegramin asetuksiin.',
    h1: 'Telegram proxy: yhteys valitun maan IP-osoitteen kautta',
    lead: 'Telegram-sovellus voi yhdistää palvelimeen välityspalvelimen kautta. Valitset maan, ja yhteys kulkee sen maan IP-osoitteen kautta. Käyttäjätunnus ja salasana syötetään Telegramin omiin asetuksiin.',
    sections: [
      {
        h2: 'Mitä proxy tekee Telegramissa',
        html: '<p>Proxy on väliportti. Telegram lähettää liikenteensä välityspalvelimelle, ja välityspalvelin lähettää sen eteenpäin valitusta maasta olevan IP-osoitteen kautta. Ihmiset etsivät aiheesta sanoilla ”telegram proxy”, ”proxy telegram” ja ”telegram välityspalvelin”. Vastaus on kaikilla sama: yhteys kulkee välityspalvelimen kautta.</p>',
      },
      {
        h2: 'Sticky vai rotating',
        html: `<p>Jos yhteyden kuuluu pysyä samassa osoitteessa, valitse sticky. Sticky pitää saman IP-osoitteen enintään ${S} minuuttia, minkä jälkeen tulee uusi. Rotating vaihtaa osoitteen jokaisessa pyynnössä, joten se ei sovi yhteyteen, jonka pitää pysyä samana.</p>
<p>Lisää tiloista sivulla <a href="/fi/vaihda-ip">vaihda ip</a>.</p>`,
      },
      {
        h2: 'Asetukset Telegramissa',
        html: `<ol>
<li>Luo lista ja valitse maa sekä sticky-tila ja istunnon pituus.</li>
<li>Avaa Telegramin asetukset ja etsi välityspalvelimen kohta.</li>
<li>Valitse tyypiksi SOCKS5 ja syötä palvelimen osoite ja portti listalta.</li>
<li>Syötä käyttäjätunnus ja salasana. Telegramin välityspalvelinasetukset hyväksyvät SOCKS5:n näillä tunnuksilla.</li>
</ol>
<p>Jos yhteys ei onnistu, tarkista ensin, että tunnukset ja portti on kopioitu oikein. Tarvittaessa avaa ohje <a href="/fi/valityspalvelin">välityspalvelimen asetuksista</a>.</p>`,
      },
      {
        h2: 'Rajat ja vastuu',
        html: '<p>Tili ja Telegramin omat säännöt ovat käyttäjän vastuulla. Emme lupaa, että tili on turvassa tai ettei sitä estetä. Proxy ei ole VPN: se vaikuttaa vain siihen ohjelmaan, johon se on asetettu.</p>',
      },
      {
        h2: 'Maksu ja hinta',
        html: `<p>Datakeskusaltaan hinta alkaa ${D} per GB. Kryptolla lataus on mahdollinen vähintään ${C}:lla, kortilla vähintään ${K}:lla 3-D Secure -vahvistuksella. Ensimmäinen lataus saa ${B} lisäkrediittiä.</p>
<p>Krediitti ei vanhene, eikä mitään uusiudu. Maksat vain niistä GB:stä, jotka lista on siirtänyt.</p>`,
      },
    ],
    faqs: [
      { q: 'Mitä Telegram proxy maksaa?', a: `Maksat vain käytetyt GB:t. Hinta alkaa ${D} per GB datakeskusaltaassa, ja latauksen voi tehdä kryptolla tai kortilla.` },
      { q: 'Voiko proxy telegram -asetuksen tehdä puhelimella?', a: 'Telegramin välityspalvelinasetukset löytyvät sovelluksen omista asetuksista. Tunnukset ja portti ovat samat kuin listassa.' },
      { q: 'Mikä on telegram välityspalvelin?', a: 'Se on välityspalvelin, jonka kautta Telegram-sovellus lähettää liikenteensä. Valitsit maan, joten yhteys kulkee sen maan IP-osoitteen kautta.' },
      { q: 'Hyväksyykö Telegram SOCKS5:n?', a: 'Telegramin omat välityspalvelinasetukset hyväksyvät SOCKS5:n käyttäjätunnuksella ja salasanalla.' },
      { q: 'Voiko proxy takaa, ettei tiliä estetä?', a: 'Ei. Tilien ja Telegramin sääntöjen noudattaminen on käyttäjän vastuulla, eikä välityspalvelin takaa tilin turvallisuutta.' },
      { q: 'Kuinka pitkään IP-osoite pysyy samana?', a: `Sticky-tilassa enintään ${S} minuuttia. Sen jälkeen tulee uusi osoite.` },
    ],
  },
  {
    market: 'fi',
    slug: 'proxy-checker',
    group: 'proxy-check',
    nav: 'Proxy checker',
    tool: 'my-ip',
    keywords: ['proxy checker', 'proxy tester', 'testaa proxy', 'proxy tarkistus'],
    title: 'Proxy checker: näe proxyn IP-osoite ja maa | BurnerProxy',
    description: 'Proxy checker: avaa sivu proxyn kautta ja katso, muuttuiko IP-osoite ja maa. Sivun yläosan laatikko näyttää osoitteen, jonka sivustot näkevät juuri nyt.',
    h1: 'Proxy checker: tarkista, vaihtuiko IP-osoite',
    lead: 'Sivun yläosassa oleva laatikko näyttää IP-osoitteen ja maan, jotka sivustot näkevät juuri nyt. Kun avaat tämän sivun välityspalvelimen kautta, laatikon pitäisi näyttää välityspalvelimen osoite ja maa.',
    sections: [
      {
        h2: 'Näin testaat proxyn selaimessa',
        html: `<ol>
<li>Katso laatikosta osoite ja maa ilman proxya.</li>
<li>Aseta selaimeen saman rivin HTTP-portti, käyttäjätunnus ja salasana.</li>
<li>Avaa tämä sivu uudelleen. Jos osoite ja maa ovat vaihtuneet, proxy toimii.</li>
</ol>
<p>Chrome ja Firefox eivät kirjaudu SOCKS5-proxyyn salasanalla, joten selaimessa käytetään HTTP-porttia. Lisätietoja löytyy sivulta <a href="/fi/socks5-proxy">SOCKS5 proxy</a>.</p>`,
      },
      {
        h2: 'Proxy tarkistus komentoriviltä',
        html: `<p>Sama tarkistus onnistuu komentoriviltä. Korvaa placeholderit listan tiedoilla:</p>
<pre>curl -x http://USER:PASS@HOST:PORT https://api.ipify.org</pre>
<p>Komento tulostaa välityspalvelimen IP-osoitteen. Jos tulostus on sama kuin ilman proxya, ohjelma ei käytä välityspalvelinta.</p>`,
      },
      {
        h2: 'Rotating ja sticky tarkistuksessa',
        html: `<p>Rotating-listalla jokainen tarkistus voi näyttää eri osoitteen, koska osoite vaihtuu pyynnöstä toiseen. Sticky-listalla sama osoite näkyy, kunnes istunto päättyy, enintään ${S} minuuttia.</p>
<p>Englanniksi hakijat kirjoittavat usein ”proxy tester”, ja suomeksi ”testaa proxy”. Lisää vaihdosta sivulla <a href="/fi/vaihda-ip">vaihda ip</a>.</p>`,
      },
      {
        h2: 'Mitä laatikko näyttää',
        html: '<p>Laatikko näyttää vain IP-osoitteen ja maan. Se ei näytä kaupunkia, operaattoria, nopeutta tai muita tietoja, joten siitä ei kannata lukea enempää kuin osoitteen ja maan.</p>',
      },
      {
        h2: 'Kun osoite ei vaihdu',
        html: '<p>Tarkista ensin kolme asiaa: että ohjelma käyttää proxya, että käyttäjätunnus ja salasana on kopioitu oikein ja että portti on saman rivin portti. Selaimessa pitää olla HTTP-portti. Jos proxy on sinulle uusi, aloita sivulta <a href="/fi/valityspalvelin">mikä on välityspalvelin</a>.</p>',
      },
    ],
    faqs: [
      { q: 'Mitä proxy checker näyttää?', a: 'Sivun yläosassa on laatikko, joka näyttää IP-osoitteen ja maan, joita sivustot näkevät juuri nyt.' },
      { q: 'Näyttääkö laatikko kaupungin?', a: 'Ei. Laatikko näyttää vain IP-osoitteen ja maan.' },
      { q: 'Miksi osoite ei muutu proxyn kautta?', a: 'Tarkista, että ohjelma tai selain käyttää proxya, ja että käyttäjätunnus, salasana ja portti ovat listalta. Selaimessa käytetään HTTP-porttia.' },
      { q: 'Mikä on proxy tarkistus?', a: 'Se tarkoittaa, että avaat sivun proxyn kautta ja vertaat näkyvää IP-osoitetta ja maata siihen, mikä näkyy ilman proxya.' },
      { q: 'Voiko SOCKS5-listaa testata?', a: 'Voi. Komentoriviltä käytetään curl-komennon socks5h-muotoa, ja ohjelmassa, joka tukee SOCKS5:tä, asetetaan sama lista.' },
    ],
  },
  {
    market: 'fi',
    slug: 'valityspalvelin',
    group: 'guide-proxy',
    nav: 'Mikä on välityspalvelin',
    keywords: ['välityspalvelin', 'mikä on välityspalvelin', 'mikä on proxy', 'välityspalvelimen asetukset', 'proxy asetukset', 'proxy asennus', 'miten asettaa proxy', 'mitä proxy on', 'mikä on mobiili proxy'],
    title: 'Välityspalvelin eli proxy: mikä se on | BurnerProxy',
    description: 'Välityspalvelin on väliportti, jonka kautta sivusto näkee toisen IP-osoitteen. Lue, mikä proxy on, miten asetukset tehdään ja mitä eri tyypit tarkoittavat.',
    h1: 'Mikä on välityspalvelin?',
    lead: 'Välityspalvelin on palvelin, jonka kautta yhteys kulkee. Sivusto näkee välityspalvelimen IP-osoitteen, ei teidän omaa. Tässä ohjeessa kerrotaan, mitä se tekee, miten sen asetukset tehdään ja mikä tyyppi sopii mihinkin.',
    sections: [
      {
        h2: 'Mitä välityspalvelin on käytännössä',
        html: '<p>Moni kysyy ensin ”mikä on proxy”. Vastaus on lyhyt: proxy tarkoittaa välityspalvelinta. Ohjelma lähettää pyynnön välityspalvelimelle, ja se lähettää pyynnön eteenpäin. Vastaus palaa ohjelmaan, joten ohjelma saa tuloksen, vaikka pyyntö kulki välin kautta.</p>',
      },
      {
        h2: 'Rajat: mitä proxy ei tee',
        html: '<p>Välityspalvelin ei salaa liikennettä, eikä se muuta selaimen tunnistetietoja. Se vaikuttaa vain siihen ohjelmaan, johon se on asetettu. Siksi se ei ole VPN, vaikka molemmat vaihtavat näkyvän osoitteen.</p>',
      },
      {
        h2: 'Välityspalvelimen asetukset ohjelmassa',
        html: `<p>Asetukset tehdään ohjelman omista asetuksista. Tarvitset isännän, portin, käyttäjätunnuksen ja salasanan. Hakijat kirjoittavat usein ”proxy asetukset”, ja sama asia on myös ”välityspalvelimen asetukset”.</p>
<ol>
<li>Kopioi isäntä ja portti listalta.</li>
<li>Valitse ohjelmassa proxy-tyyppi. HTTP toimii useimmissa selaimissa, SOCKS5 ohjelmissa, jotka sen tukevat.</li>
<li>Syötä käyttäjätunnus ja salasana, jos ohjelma kysyy niitä.</li>
</ol>`,
      },
      {
        h2: 'Miten asettaa proxy selaimeen',
        html: '<p>Selaimessa käytetään HTTP-porttia, koska Chrome ja Firefox eivät kirjaudu SOCKS5-välityspalvelimeen salasanalla. Proxy asennus on tässä vain asetus, eikä lisäohjelmaa tarvitse ladata. Kun asetus on tehty, avaa <a href="/fi/proxy-checker">proxy checker</a> ja katso, vaihtuiko osoite ja maa.</p>',
      },
      {
        h2: 'Mikä on mobiili proxy ja mihin muut tyypit sopivat',
        html: `<p>Mobiili proxy käyttää operaattoreiden 4G- ja 5G-osoitteita. Asuinkäyttöinen proxy käyttää kotitalouksien yhteyksiä, ja datakeskusproxy palvelimia. Hinta riippuu altaasta: mobiilin alkaa ${M} per GB, asuinkäyttöisen ${R} per GB ja datakeskuksen ${D} per GB.</p>
<p>Lisää tyypeistä löydät sivuilta <a href="/fi/mobiili-proxy">mobiili proxy</a>, <a href="/fi/asuinkayttoinen-proxy">asuinkäyttöinen proxy</a> ja <a href="/fi/datacenter-proxy">datacenter proxy</a>.</p>`,
      },
    ],
    faqs: [
      { q: 'Mikä on välityspalvelin?', a: 'Välityspalvelin on palvelin, jonka kautta yhteys kulkee. Sivusto näkee välityspalvelimen osoitteen.' },
      { q: 'Mitä proxy on?', a: 'Se on sama asia kuin välityspalvelin. Sana proxy on englanninkielinen, ja suomessa molempia käytetään.' },
      { q: 'Onko proxy sama kuin VPN?', a: 'Ei aivan. Proxy vaikuttaa vain siihen ohjelmaan, johon se on asetettu, eikä se salaa liikennettä.' },
      { q: 'Mikä on mobiili proxy?', a: 'Se käyttää operaattorien 4G- ja 5G-osoitteita. Asuinkäyttöinen proxy käyttää kotitalouksien yhteyksiä.' },
      { q: 'Mitä proxy asetukset tarvitsevat?', a: 'Isännän, portin, käyttäjätunnuksen ja salasanan. Ne näkyvät listalla.' },
      { q: 'Voiko välityspalvelin piilottaa koko koneen?', a: 'Ei. Se vaikuttaa vain ohjelmaan, johon se on asetettu.' },
    ],
  },
]
