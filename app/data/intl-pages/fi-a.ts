/**
 * Finnish pages, part A (BurnerProxy, 2026-12-06): buying, residential,
 * mobile and datacenter. Prices, minimums, sticky limit and bonus come from fi-util.ts.
 */
import type { IntlPage } from '../intl-markets'
import { R, M, D, C, K, S, B } from './fi-util'

export const FI_A: IntlPage[] = [
  {
    market: 'fi',
    slug: 'osta-proxy',
    group: 'home',
    nav: 'Osta proxy',
    pool: 'datacenter',
    keywords: ['proxy', 'proksi', 'proxy palvelin', 'proxy suomi', 'proxy-palvelin', 'suomalainen proxy', 'anonyymi välityspalvelin', 'osta proxy', 'osta proxy palvelin', 'proxy palvelu', 'anonyymi proxy'],
    title: 'Osta proxy, maksat vain käytetyt GB | BurnerProxy',
    description: `Osta proxy ilman henkilöllisyystodistusta: sähköposti ja salasana riittävät. Täydennät saldon kryptolla vähintään ${C} tai kortilla vähintään ${K}, maksat per GB.`,
    h1: 'Osta proxy, maksat vain käytetyt GB',
    lead: `Proxy lähettää yhteydesi eteenpäin toisesta IP-osoitteesta. Ostat sen täyttämällä saldon, josta kuluu GB kerrallaan. Rekisteröityminen vaatii vain sähköpostin ja salasanan, eikä saldo vanhene.`,
    sections: [
      {
        h2: 'Kolme poolia yhdellä saldolla',
        html: `<p>Saldo on yksi, mutta linjoja voi avata kolmesta poolista. <a href="/fi/asuinkayttoinen-proxy">Asuinkäyttöiset</a> osoitteet tulevat kotitalouksien liittymistä, <a href="/fi/mobiili-proxy">mobiilipooli</a> käyttää operaattoreiden 4G- ja 5G-verkkoja, ja <a href="/fi/datacenter-proxy">datacenter</a>-pooli antaa palvelinkeskusten osoitteet. Asuinkäyttöisen alin hinta on ${R} per GB, mobiilin ${M} ja datacenterin ${D}.</p>
<p>Ilmoitetut hinnat ovat alimpia. Mitä suuremman kertatäydennyksen teet, sitä alempi GB-hinta on, eikä kerran saavutettu hinta nouse takaisin. Koko hintataulukon näet kirjautumisen jälkeen.</p>`,
      },
      {
        h2: 'Osta proxy palvelin neljällä askeleella',
        html: `<ol>
<li>Luo tili sähköpostilla ja salasanalla.</li>
<li>Tee ensimmäinen täydennys: krypto käy vähintään ${C} ja kortti vähintään ${K}. Ensimmäiseen täydennykseen tulee ${B} lisää.</li>
<li>Avaa linja paneelissa. Valitse maa, vaihtuva IP tai sessio sekä HTTP, HTTPS tai SOCKS5.</li>
<li>Kopioi käyttäjätunnus, salasana ja portti ohjelmaasi. Portti näkyy linjan vieressä.</li>
</ol>
<p>Linja toimii ilman IP-listaa, eikä samanaikaisten yhteyksien määrää ole rajattu. Vaihtuvasta osoitteesta ja sessiosta on tarkemmin sivulla <a href="/fi/vaihda-ip">vaihda IP</a>.</p>`,
      },
      {
        h2: 'Kryptolla tai kortilla',
        html: `<p>Hyväksymme Bitcoinin, Moneron, USDT:n TRC20- tai ERC20-verkossa, Ethereumin, Litecoinin, USDC:n ja Solanan. Saldo pidetään Yhdysvaltain dollareina. Kortilla maksu vahvistetaan 3-D Secure -tunnistautumisella. Kortin hyväksyy kortinmyöntäjä, joten tiettyä korttia ei voi taata. Jos maksu hylätään, kokeile toista maksutapaa.</p>`,
      },
      {
        h2: 'Suomen osoitteet ja hakusanat',
        html: `<p>Kun maaksi valitset Suomen, linja antaa Suomen IP-osoitteen. Hakusanat <strong>proxy suomi</strong> ja <strong>suomalainen proxy</strong> kuvaavat juuri tätä. Osa kirjoittaa hakuun <strong>proksi</strong> tai <strong>proxy-palvelin</strong>, ja tarkoitamme samaa palvelua. Kun puhutaan <strong>anonyymi välityspalvelin</strong>, tarkoitetaan tässä sitä, että kohdesivusto näkee linjan osoitteen eikä sinun omaasi.</p>`,
      },
      {
        h2: 'Mitä tallennamme',
        html: `<ul>
<li><strong>Tallennamme</strong>: sähköpostin, GB-määrän linjoittain ja täydennykset.</li>
<li><strong>Emme tallenna</strong>: vierailemiasi sivuja tai välitettyä sisältöä.</li>
<li><strong>Emme pyydä</strong>: henkilöllisyystodistusta, selfietä tai puhelinnumeroa, missään summassa.</li>
</ul>`,
      },
      {
        h2: 'Tämä proxy palvelu ja tekniset käyttäjät',
        html: `<p>Tämä proxy palvelu sopii ohjelmille, skripteille ja selaimille. Tekniset käyttäjät liittävät linjan omaan koodiinsa tai työkaluunsa ja käyttävät sitä niin kuin mitä tahansa välityspalvelinta. Proxy ei ole VPN: se koskee vain ohjelmaa, johon se on asetettu.</p>`,
      },
    ],
    faqs: [
      { q: 'Mistä ostan proxyn ilman henkilöllisyystodistusta?', a: 'Rekisteröidy sähköpostilla ja salasanalla. Henkilöllisyystodistusta, selfietä tai puhelinnumeroa ei pyydetä, missään summassa.' },
      { q: 'Mikä on pienin täydennys?', a: `Kryptolla ${C} ja kortilla ${K}. Ensimmäinen täydennys saa ${B} lisää.` },
      { q: 'Vanheneeko saldo?', a: 'Ei. Tilausta ei ole, mikään ei uusiudu automaattisesti, ja saldo pysyy, kunnes käytät sen.' },
      { q: 'Onko anonyymi proxy sama kuin VPN?', a: 'Ei. Proxy ei salaa liikennettä, eikä sen tarkoitus ole peittää kaikkea koneesi verkkoliikennettä.' },
      { q: 'Onko proxy palvelu sama kuin proxy palvelin?', a: 'Kyllä, tarkoitamme samaa. Tuote on sama, kumman sanan käytät.' },
      { q: 'Voiko proxy palvelin antaa Suomen osoitteen?', a: 'Kyllä, kun valitset maaksi Suomen. Maan voi vaihtaa seuraavaan linjaan.' },
      { q: 'Puhutteko suomea?', a: 'Tukipyynnöt tehdään paneelin tikettinä. Vastaa ihminen, ja vastaukset ovat englanniksi.' },
    ],
  },
  {
    market: 'fi',
    slug: 'asuinkayttoinen-proxy',
    group: 'residential',
    nav: 'Asuinkäyttöinen proxy',
    pool: 'residential',
    keywords: ['asuinkäyttöinen proxy', 'osta asuinkäyttöinen proxy', 'asuin proxy'],
    title: 'Asuinkäyttöinen proxy, maksat vain GB:t | BurnerProxy',
    description: `Asuinkäyttöinen proxy kotitalouksien IP-osoitteilla: maa, kaupunki, vaihtuva IP tai sessio jopa ${S} minuuttia. Maksat per GB, alkaen ${R}.`,
    h1: 'Asuinkäyttöinen proxy: kotiliittymien IP-osoitteet maan ja kaupungin mukaan',
    lead: `Asuinkäyttöinen proxy lähettää yhteydet henkilöiden kotiliittymien IP-osoitteista, joten kohdesivusto näkee tavallisen käyttäjän valitsemastasi maasta. Hinta alkaa ${R} per GB, eikä saldolla ole aikarajaa.`,
    sections: [
      {
        h2: 'Mihin kotiliittymän osoite auttaa',
        html: `<p>Kotiliittymän osoitetta kannattaa käyttää silloin, kun sivusto suhtautuu palvelinosoitteisiin epäluuloisesti. Tyypillisiä tehtäviä ovat hintojen ja saatavuuden tarkistus verkkokaupoissa, hakutulosten vertailu eri kaupungeissa ja mainosten katselu paikallisena. Jos tarvitset operaattorin osoitteen, katso <a href="/fi/mobiili-proxy">mobiili proxy</a> -sivu.</p>`,
      },
      {
        h2: 'Maa, kaupunki ja tila',
        html: `<p>Maan voi valita aina. Kaupungin voi valita siellä, missä pooli sen kattaa. Pienissä kaupungeissa vapaita osoitteita voi hetkellä olla vähän, joten suuremmissa töissä kannattaa valita maa. Tiloja on kaksi: vaihtuva IP vaihtuu jokaisella pyynnöllä, ja sessio pitää saman osoitteen 1 minuutista ${S} minuuttiin. Tilan valitset linjaa luodessa, ja hinta on sama. Lisätietoja vaihtuvasta osoitteesta on sivulla <a href="/fi/vaihda-ip">vaihda IP</a>.</p>`,
      },
      {
        h2: 'Osta asuinkäyttöinen proxy neljässä vaiheessa',
        html: `<ol>
<li>Rekisteröidy sähköpostilla ja salasanalla.</li>
<li>Lisää saldoa kryptolla, vähintään ${C}, tai kortilla, vähintään ${K}. Ensimmäiseen täydennykseen tulee ${B} lisää.</li>
<li>Luo linja: maa, tila sekä protokolla HTTP, HTTPS tai SOCKS5.</li>
<li>Kopioi käyttäjätunnus, salasana ja portti. Portti näkyy linjan vieressä paneelissa.</li>
</ol>
<p>Chrome ja Firefox eivät kirjaudu SOCKS5-proxyyn salasanalla. Selaimessa käytä siksi saman linjan HTTP-porttia. SOCKS5-porttia kannattaa käyttää ohjelmissa, jotka osaavat kirjautua siihen.</p>`,
      },
      {
        h2: 'Mitä kotiliittymän proxy ei ole',
        html: `<p>Osoite ei ole sinun pysyvä osoitteesi. Osoitteet tulevat yhteisestä poolista, ja sessio pitää yhden enintään ${S} minuuttia. Käyttäjätunnus ja salasana ovat vain sinun. Emme takaa, ettei sivusto estä pyyntöjä tai ettei tiliäsi rajoiteta, koska nämä ratkaisee sivuston päässä.</p>`,
      },
      {
        h2: 'Hinta ja maksut',
        html: `<p>Asuinkäyttöisen alin hinta on ${R} per GB, ja se laskee suuremmilla kertatäydennyksillä. Maksat vain käytetyt GB:t, joten tilausta, vuokraa tai automaattista uusimista ei ole. Kryptoa hyväksymme Bitcoinin, Moneron, USDT:n (TRC20 tai ERC20), Ethereumin, Litecoinin, USDC:n ja Solanan. Saldo on dollareissa. Kaikki tyypit yhdellä saldolla löytyvät <a href="/fi/osta-proxy">pääsivulta</a>.</p>`,
      },
    ],
    faqs: [
      { q: 'Mitä asuinkäyttöinen proxy tarkoittaa?', a: 'Se on proxy, joka lähettää liikenteen henkilöiden kotiliittymien IP-osoitteista. Sivusto näkee tavallisen kotikäyttäjän osoitteen eikä palvelimen osoitetta.' },
      { q: 'Voiko asuinkäyttöisen linjan valita kaupungin mukaan?', a: 'Kyllä, siellä missä pooli kattaa kaupungin. Pienessä kaupungissa vapaita osoitteita voi hetkellä olla vähän.' },
      { q: 'Onko asuin proxy eri hintainen kuin datacenter?', a: `Kyllä. Asuinkäyttöisen alin hinta on ${R} per GB ja datacenterin ${D}.` },
      { q: 'Vanheneeko saldo tai onko kuukausivuokra?', a: 'Saldo ei vanhene. Vuokra-aikaa ei ole, sillä maksat käytetyt GB:t.' },
      { q: 'Onko API?', a: 'Kyllä. Kaikki, mitä paneeli tekee, onnistuu myös API:n kautta. Jälleenmyyjille on oma ohjelma.' },
      { q: 'Mikä on pienin täydennys?', a: `Krypto ${C} ja kortti ${K}.` },
      { q: 'Missä kielellä saan tukea?', a: 'Tukipyyntö tehdään paneelin tikettinä. Vastaa ihminen, ja vastaukset ovat englanniksi.' },
    ],
  },
  {
    market: 'fi',
    slug: 'mobiili-proxy',
    group: 'mobile',
    nav: 'Mobiili proxy',
    pool: 'mobile',
    keywords: ['4g proxy', '5g proxy', 'mobiili proxy', 'osta mobiili proxy', 'mobiili proxy suomi', 'matkapuhelin proxy'],
    title: '4G proxy ja 5G proxy, maksat per GB | BurnerProxy',
    description: `4G proxy ja 5G proxy operaattorien IP-osoitteilla: vaihtuva IP tai sessio jopa ${S} minuuttia. Alkaen ${M} per GB, sähköposti riittää rekisteröintiin.`,
    h1: '4G proxy ja 5G proxy: operaattoreiden IP-osoitteet per GB',
    lead: `Mobiilipooli vie yhteyden matkapuhelinoperaattorin IP-osoitteeseen, jolloin sivusto näkee operaattorin mobiiliosoitteen. Hinta alkaa ${M} per GB, ja uuden linjan voi avata, kun saldolla on noin yhden GB:n verran mobiilikrediittiä.`,
    sections: [
      {
        h2: 'Milloin mobiili proxy kannattaa',
        html: `<p>Mobiilipooli valitaan, kun kohdesivusto luottaa matkapuhelimiin enemmän kuin kotiliittymiin tai palvelinosoitteisiin. Tyypillisiä tehtäviä ovat mobiiliversioiden testaus ja mainosten tarkistus sovelluksissa. Jos tehtävä on yksinkertaisempi, <a href="/fi/asuinkayttoinen-proxy">asuinkäyttöinen proxy</a> tai <a href="/fi/datacenter-proxy">datacenter-proxy</a> riittää, ja niiden GB-hinta on alempi.</p>`,
      },
      {
        h2: '5G proxy samassa poolissa 4G:n kanssa',
        html: `<p>4G- ja 5G-osoitteet kulkevat samassa poolissa samalla saldolla, eikä verkkotyypille ole omaa hintaa. Mobiilipooli ei ole joka maassa. Maat näkyvät paneelissa, ja maan valitset linjaa luodessa. Kaupunkia mobiilipoolissa ei lupaa, joten valitse maa. Protokollat ovat HTTP, HTTPS ja SOCKS5 käyttäjätunnuksella ja salasanalla.</p>`,
      },
      {
        h2: 'Osta mobiili proxy: neljä askelta',
        html: `<ol>
<li>Rekisteröidy sähköpostilla ja salasanalla.</li>
<li>Krypto käy vähintään ${C} täydennyksenä, kortti vähintään ${K}. Ensimmäinen täydennys saa ${B} bonuksen.</li>
<li>Kun saldolla on noin yhden GB:n verran mobiilikrediittiä, avaa mobiililinja.</li>
<li>Valitse maa ja tila, ja kopioi käyttäjätunnus, salasana ja portti.</li>
</ol>`,
      },
      {
        h2: 'Vaihtuva IP ja sessio mobiilissa',
        html: `<p>Vaihtuva IP vaihtuu jokaisella pyynnöllä. Sessio tarjoaa saman osoitteen 1 minuutista enintään ${S} minuuttiin, ja sitä kannattaa käyttää pidemmissä työjaksoissa, joissa sama osoite on tarpeen. Tila valitaan listaa luodessa, eikä hinta riipu siitä.</p>`,
      },
      {
        h2: 'Hinta per GB',
        html: `<p>Maksat vain käytetyt GB:t, alkaen ${M}. Hinta laskee suuremmilla kertatäydennyksillä, eikä kerran saavutettu hinta nouse takaisin. Tilausta tai kuukausivuokraa ei ole. Haku mobiili proxy suomi tarkoittaa Suomen mobiilipoolia, ja sen saatavuus näkyy paneelin maalistassa. Muut tyypit löytyvät <a href="/fi/osta-proxy">pääsivulta</a>.</p>`,
      },
    ],
    faqs: [
      { q: 'Mikä on 4G proxy?', a: 'Proxy, joka lähettää liikenteen matkapuhelinverkon 4G- tai 5G-osoitteesta. Sivusto näkee operaattorin osoitteen, ei kotiliittymän.' },
      { q: 'Onko 5G proxy eri hintainen kuin 4G proxy?', a: `Ei. Molemmat kuuluvat samaan mobiilipooliin, ja alin hinta on ${M} per GB.` },
      { q: 'Onko mobiili proxy joka maassa?', a: 'Ei. Mobiilipooli on vain joissakin maissa. Paneelin maalistasta näet, mihin maihin linjan voi avata.' },
      { q: 'Voiko mobiilista valita kaupungin?', a: 'Kaupunkia ei lupaa. Valitse maa.' },
      { q: 'Mikä on matkapuhelin proxy?', a: 'Se on sama asia kuin mobiili proxy: osoite matkapuhelinoperaattorin verkosta.' },
      { q: 'Milloin uusi mobiililinja aukeaa?', a: 'Heti, kun saldolla on noin yhden GB:n verran mobiilikrediittiä.' },
      { q: 'Puhutteko suomea?', a: 'Tukea ei anneta suomeksi. Kirjoita paneelin tikettiin, ja ihminen vastaa englanniksi.' },
    ],
  },
  {
    market: 'fi',
    slug: 'datacenter-proxy',
    group: 'datacenter',
    nav: 'Datacenter proxy',
    pool: 'datacenter',
    keywords: ['datacenter proxy', 'osta datacenter proxy', 'datacenter proxy suomi', 'datakeskus proxy'],
    title: `Datacenter proxy, alkaen ${D} per GB | BurnerProxy`,
    description: `Datacenter proxy palvelinkeskusten IP-osoitteilla. Alkaen ${D} per GB, krypto vähintään ${C} tai kortti vähintään ${K}, rekisteröinti sähköpostilla.`,
    h1: 'Datacenter proxy: palvelinkeskusten IP-osoitteet per GB',
    lead: `Datacenter-proxy lähettää liikenteen palvelinkeskusten IP-osoitteista, ei kotiliittymistä. Se on eri tuote kuin asuinkäyttöinen proxy, ja sen alin hinta, ${D} per GB, on kolmesta tyypistä alin.`,
    sections: [
      {
        h2: 'Milloin palvelinosoite riittää',
        html: `<p>Ihmiset kirjoittavat hakuun usein datacenter proxy, kun he tarkoittavat juuri palvelinkeskuksen osoitetta. Se sopii tehtäviin, joissa sivusto ei vaadi kotiliittymää tai matkapuhelinta: julkisten tietojen hakuun, testiympäristöihin ja automaatioon, jossa osoitteen tyyppi ei ratkaise. Jos sivusto vaatii kotiosoitteen, valitse <a href="/fi/asuinkayttoinen-proxy">asuinkäyttöinen proxy</a>.</p>`,
      },
      {
        h2: 'Maat ja saatavuus',
        html: `<p>Datacenter-pooli ei kata kaikkia maita, eikä kattavuutta voi luvata yhdelle maalle. Haku datacenter proxy suomi ei siis takaa Suomen palvelinosoitteita: saatavuus näkyy paneelissa senhetkisen tilanteen mukaan, kun luot listan. Maan valitset listalta, ja lista voi muuttua.</p>`,
      },
      {
        h2: 'Osta datacenter proxy paneelista',
        html: `<ol>
<li>Luo tili sähköpostilla ja salasanalla.</li>
<li>Lataa saldo kryptolla vähintään ${C} tai kortilla vähintään ${K}. Ensimmäiseen lataukseen tulee ${B} lisää.</li>
<li>Luo linja ja valitse listalta maa sekä HTTP, HTTPS tai SOCKS5.</li>
<li>Kopioi käyttäjätunnus, salasana ja portti ohjelmaasi.</li>
</ol>
<p>Suuremmat kertatäydennykset laskevat GB-hintaa, ja alin hinta on ${D}. Koko taulukon näet kirjautumisen jälkeen.</p>`,
      },
      {
        h2: 'Datakeskus proxy ja muut tyypit',
        html: `<p>Sama tuote löytyy myös hakusanalla datakeskus proxy. Kaikki kolme tyyppiä ovat saman saldon takana, joten voit avata niistä sen, mitä tehtävä vaatii. Asuinkäyttöisen alin hinta on ${R} per GB ja mobiilin ${M}. Mobiililinjan voi avata vasta, kun saldolla on noin yhden GB:n verran krediittiä.</p>`,
      },
      {
        h2: 'Mitä proxy ei tee',
        html: `<p>Se ei kryptaa yhteyttä eikä peitä selaimen tunnistetietoja. Se koskee vain ohjelmaa, johon se on asetettu, eikä se ole VPN. Kohde näkee palvelinosoitteen, ei sinun omaasi.</p>`,
      },
    ],
    faqs: [
      { q: 'Mikä on datacenter proxy?', a: 'Proxy, joka lähettää yhteydet palvelinkeskuksen IP-osoitteesta. Se ei ole kotiliittymä, joten se on eri tuote kuin asuinkäyttöinen proxy.' },
      { q: 'Mikä on datakeskus proxy?', a: 'Se on sama asia kuin datacenter proxy. Lähtöpisteenä on palvelinkeskuksen osoite.' },
      { q: 'Mikä on alin hinta datacenter proxylle?', a: `Alin hinta on ${D} per GB, ja se saavutetaan suurimmilla kertatäydennyksillä. Pienemmillä täydennyksillä hinta on korkeampi.` },
      { q: 'Voinko valita Suomen palvelinosoitteen?', a: 'Maan voit valita listalta, jos se on saatavilla. Kattavuutta yhdelle maalle ei lupaa, ja paneeli näyttää tilanteen, kun luot linjan.' },
      { q: 'Pitääkö käyttää salasanaa?', a: 'Kyllä, jokainen linja käyttää käyttäjätunnusta ja salasanaa. IP-listaa ei tarvitse rekisteröidä.' },
      { q: 'Onko datacenter proxy tilaus?', a: 'Ei. Maksat käytetyt GB:t, eikä saldo vanhene.' },
      { q: 'Missä kielellä saan tukea?', a: 'Tikettejä vastataan englanniksi. Kirjoita paneelin kautta.' },
    ],
  },
]
