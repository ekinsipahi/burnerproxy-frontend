/**
 * Lithuanian pages, part A: the home page (pirkti-proxy) and the three pool
 * pages (rezidentiniai-proxy, mobilieji-proxy, duomenu-centro-proxy).
 * Written 2026-12-06 from seo-audits/new-sites/arastirma/burnerproxy-lt-plan.md.
 * Prices, minimums and session limits come from lt-util.ts.
 */
import type { IntlPage } from '../intl-markets'
import { R, M, D, C, K, S, B, facts } from './lt-util'

export const LT_A: IntlPage[] = [
  {
    market: 'lt',
    slug: 'pirkti-proxy',
    group: 'home',
    nav: 'Pirkti proxy',
    pool: 'datacenter',
    keywords: ['proxy', 'proksi', 'proxy serveris', 'proksi serveris', 'proxy lietuva', 'proxy kaina', 'proxy pirkti', 'proxy kriptovaliuta', 'socks5 proksi'],
    title: 'Pirkti proxy: rotuojantys IP, mokėjimas už GB | BurnerProxy',
    description: `Pirkti proxy su mokėjimu už GB: rezidentiniai, mobilieji ir duomenų centro pulai. Registracija tik el. paštu, mokėti galima kriptovaliuta arba kortele.`,
    h1: 'Pirkti proxy: mokėkite tik už GB ir pasirinkite IP režimą',
    lead: `Pirkti proxy reiškia įkrauti balansą doleriais ir atidaryti eilutes, kurios veikia per HTTP, HTTPS arba SOCKS5. Mokate už GB, tiek, kiek sunaudojate. Registracijai užtenka el. pašto ir slaptažodžio, prenumeratos nėra, o kredito galiojimas nesibaigia.`,
    sections: [
      {
        h2: 'Ką reiškia pirkti proxy',
        html: `<p>Proxy yra tarpininkas tarp jūsų programos ir svetainės. Svetainė mato proxy adresą, o ne jūsų namų ar biuro tinklo IP. Tokio tarpininko pavadinimas yra proxy serveris, o tas pats daiktas vadinamas ir proksi serveris. Tą patį žodį žmonės rašo ir lietuviškai, proksi, ir lotyniškai, proxy, todėl šiame puslapyje naudojame abi rašybas.</p>
<p>Jei ieškote frazės „proxy pirkti“, pirmiausia žinokite, ką perkate: duomenų kiekį, o ne laiką ar mėnesinį planą. Balansas išleidžiamas tik tada, kai eilutė perduoda duomenis.</p>`,
      },
      {
        h2: 'Proxy kaina už GB',
        html: `<p>Mokate už GB, o ne už mėnesį. Mažiausia kaina už GB rezidentinėms eilutėms yra ${R}, mobiliosioms ${M}, o duomenų centro ${D}. Kaina priklauso nuo didžiausio vienu kartu įneštos sumos: kuo ji didesnė, tuo mažesnė kaina už GB. Kai kaina jau pasiekta, ji nebedidėja. Visą kainų lentelę matysite valdymo skydelyje po registracijos.</p>`,
      },
      {
        h2: 'Proxy kriptovaliuta ir kortelė',
        html: `<p>Balansą galima papildyti kriptovaliuta arba kortele. Mažiausias kriptovaliutos papildymas yra ${C}, mažiausias kortelės papildymas ${K}. Kortelės mokėjimas patvirtinamas pagal 3-D Secure. Priimamos monetos: Bitcoin, Monero, USDT (TRC20 arba ERC20), Ethereum, Litecoin, USDC ir Solana. Balansas laikomas JAV doleriais. Pirmasis papildymas gauna ${B} papildomo kredito.</p>`,
      },
      {
        h2: 'Socks5 proksi ir HTTP prievadai',
        html: `<p>Kiekviena eilutė veikia per HTTP, HTTPS ir SOCKS5, o prisijungiama vartotojo vardu ir slaptažodžiu. IP prieigos sąrašo nėra, todėl jūsų adreso nereikia įtraukti. Didelis darbas? Atidarykite dar vieną eilutę.</p>
<p>Jei programa reikalauja socks5 proksi, pasirinkite SOCKS5 prievadą. Chrome ir Firefox negali prisijungti prie SOCKS5 su slaptažodžiu, todėl naršyklėje naudokite tos pačios eilutės HTTP prievadą. Prievadas rodomas šalia kiekvienos eilutės valdymo skydelyje.</p>`,
      },
      {
        h2: 'Rotuojantis IP ar pastovi sesija',
        html: `<p>Rotuojantis režimas duoda naują IP kiekvienam naujam ryšiui. Pastovi sesija išlaiko tą patį IP nuo vienos minutės iki ${S} minučių. Režimą parenkate kiekvienam sąrašui atskirai, o kaina nuo to nepriklauso. Daugiau apie IP keitimą rasite puslapyje <a href="/lt/ip-keitiklis">IP keitiklis</a>.</p>`,
      },
      {
        h2: 'Pulai ir kur ieškoti daugiau',
        html: `<ul>
<li><strong><a href="/lt/rezidentiniai-proxy">Rezidentiniai proxy</a></strong>: IP iš namų interneto ryšių, nuo ${R} už GB.</li>
<li><strong><a href="/lt/mobilieji-proxy">Mobilieji proxy</a></strong>: 4G ir 5G operatorių IP, nuo ${M} už GB.</li>
<li><strong><a href="/lt/duomenu-centro-proxy">Duomenų centro proxy</a></strong>: serverių IP, nuo ${D} už GB.</li>
</ul>
<p>Jei dar tik sužinojote, kas tai yra, pradėkite nuo puslapio <a href="/lt/kas-yra-proxy">kas yra proxy</a>. Lietuvai IP adresų skaičiaus neskelbiame. Šalį pasirenkate eilutės kūrimo metu, o miestus rodo pasirinkimo sąrašas. Jei ieškote „proxy lietuva“, žinokite, kad šalis parenkama kiekvienai eilutei atskirai, ne visam balansui.</p>`,
      },
    ],
    faqs: [
      {
        q: 'Ar reikia prenumeratos?',
        a: 'Ne. Nieko automatiškai neatsinaujina. Mokate tik už sunaudotus GB, o įnešti pinigai nesudega, nes kredito galiojimas nesibaigia.',
      },
      {
        q: 'Ar reikia pateikti asmens dokumentą?',
        a: 'Ne. Registracijai reikia tik el. pašto ir slaptažodžio. Nereikia asmens dokumento, selfie ar telefono numerio, nesvarbu, kokia suma įnešama.',
      },
      {
        q: 'Ką saugo paslauga?',
        a: 'Saugomas el. paštas, kiekvienos eilutės sunaudoti GB ir papildymai. Nesaugomi aplankyti puslapiai ar turinys.',
      },
      {
        q: 'Ar galima mokėti kortele?',
        a: `Taip. Mažiausias kortelės papildymas yra ${K}, o patvirtinimas vyksta pagal 3-D Secure. Kriptovaliuta mažiausias papildymas yra ${C}.`,
      },
      {
        q: 'Ar proxy užšifruoja ryšį?',
        a: 'Ne. Proxy neužšifruoja ryšio, nekeičia naršyklės piršto atspaudo ir veikia tik toje programoje, kurioje jį nustatėte. Tai nėra VPN.',
      },
      {
        q: 'Ar palaikymas atsako lietuviškai?',
        a: 'Ne. Pagalbos bilietai valdymo skydelyje atsakomi angliškai.',
      },
    ],
  },
  {
    market: 'lt',
    slug: 'rezidentiniai-proxy',
    group: 'residential',
    nav: 'Rezidentiniai proxy',
    pool: 'residential',
    keywords: ['rezidentiniai proxy', 'rezidentiniai proxy pirkti', 'rezidentiniai proxy lietuva', 'gyvenamieji proxy'],
    title: 'Rezidentiniai proxy: namų IP, mokėjimas už GB | BurnerProxy',
    description: `Rezidentiniai proxy iš namų interneto ryšių: pasirinkite šalį, miestą ir rotuojantį arba pastovų IP. Mažiausia kaina ${R} už GB, registracija el. paštu.`,
    h1: 'Rezidentiniai proxy: IP iš namų interneto ryšių, mokėjimas už GB',
    lead: `Rezidentiniai proxy naudoja IP adresus, kuriuos operatoriai skyrė įprastiems namų interneto ryšiams, o ne serverių centrams. Kiekvienai eilutei parenkate šalį, o kur pulas turi IP, ir miestą. Mažiausia kaina už GB yra ${R}, ir kiekvienas sunaudotas GB yra apmokamas.`,
    sections: [
      {
        h2: 'Kaip veikia rezidentinis proxy',
        html: `<p>Rezidentinė eilutė siunčia jūsų užklausas per IP adresą, kurį turi namų interneto ryšys. Serverių centrų IP čia nėra. Pastovios sesijos metu adresas išlieka tas pats iki ${S} minučių, o rotuojančioje eilutėje jis keičiasi kiekvienam naujam ryšiui.</p>`,
      },
      {
        h2: 'Ką nustatyti prieš įsigyjant',
        html: `<p>Frazė „rezidentiniai proxy pirkti“ rodo, kad žmogus nori įsigyti eilutę, o ne tik skaityti apie ją. Prieš mokėdami patikrinkite šiuos dalykus:</p>
<ol>
<li>Pasirinkite šalį. Sąrašas parodo, kur rezidentinis pulas dengia IP.</li>
<li>Pasirinkite miestą, jei jis rodomas sąraše.</li>
<li>Pasirinkite rotuojantį arba pastovų režimą, kuris tinka jūsų programai.</li>
<li>Įneškite balansą kriptovaliuta nuo ${C} arba kortele nuo ${K}.</li>
</ol>
<p>Pirkimo detalės aprašytos pagrindiniame puslapyje: <a href="/lt/pirkti-proxy">pirkti proxy</a>.</p>`,
      },
      {
        h2: 'Kur pulas turi IP: šalys ir miestai',
        html: `<p>Rezidentinis pulas parenkamas pagal šalį kiekvienoje eilutėje. Lietuvoje miestai, kuriuos rodo pasirinkimo sąrašas, yra Vilnius, Kaunas, Klaipėda, Panevėžys ir Šiauliai. Mažuose miestuose kartais tuo pat metu gali būti mažai laisvų IP adresų, todėl eilutė gali rasti mažiau adresų nei didmiestyje.</p>
<p>Jei ieškote „rezidentiniai proxy lietuva“, žinokite: Lietuvai IP skaičiaus neskelbiame. Jei jums reikia būtent Lietuvos adresų, pirmiausia patikrinkite sąrašą, kuris rodomas kuriant eilutę.</p>`,
      },
      {
        h2: 'Gyvenamieji proxy: kam tai tinka',
        html: `<p>Paieškos frazė „gyvenamieji proxy“ reiškia tą patį dalyką: IP iš namų tinklų. Tinka, kai reikia pamatyti, kaip vietinės parduotuvės ar paieškos rodo turinį iš namų tinklo. Kitiems tikslams gali tikti kiti pulai:</p>
<ul>
<li>Mobilieji IP ateina iš mobiliojo ryšio operatorių, žr. <a href="/lt/mobilieji-proxy">mobilieji proxy</a>.</li>
<li>Duomenų centro IP ateina iš serverių, žr. <a href="/lt/duomenu-centro-proxy">duomenų centro proxy</a>.</li>
</ul>`,
      },
      {
        h2: 'Kaina ir pastovi sesija',
        html: `<p>Mažiausia kaina už GB rezidentiniam pului yra ${R}. Kaina keičiasi pagal didžiausią vienu kartu įneštą sumą. Pastovi sesija laiko IP nuo vienos minutės iki ${S} minučių, ir ji nekainuoja daugiau nei rotuojanti eilutė.</p>
${facts([['Pulas', 'rezidentinis'], ['Mažiausia kaina už GB', R], ['Pastovi sesija', `nuo 1 iki ${S} min.`], ['Šalis', 'Lietuva, miestai pasirinkimo sąraše']])}`,
      },
    ],
    faqs: [
      {
        q: 'Ar rezidentinis IP yra tik mano?',
        a: 'IP adresai ateina iš bendro pulo, todėl pastovi sesija tik laiko adresą tam tikrą laiką. Prisijungimo vardas ir slaptažodis yra tik jūsų.',
      },
      {
        q: 'Ar galima pasirinkti miestą?',
        a: 'Taip, kai rezidentinis pulas turi IP tame mieste. Jei miesto nėra sąraše, pasirinkite šalį. Lietuvoje sąrašas rodo Vilnių, Kauną, Klaipėdą, Panevėžį ir Šiaulius.',
      },
      {
        q: 'Kiek kainuoja pradžia?',
        a: `Mažiausias kriptovaliutos papildymas yra ${C}, kortele ${K}. Mažiausia kaina už GB yra ${R}, ir ją pasiekiate didesniais papildymais.`,
      },
      {
        q: 'Kuo skiriasi nuo mobiliojo pulo?',
        a: `Rezidentinis pulas naudoja namų interneto IP, o mobilusis operatorių 4G ir 5G IP. Mažiausia kaina už GB rezidentiniam yra ${R}, mobiliam ${M}.`,
      },
      {
        q: 'Ar palaikymas atsako lietuviškai?',
        a: 'Ne. Pagalbos bilietai atsakomi angliškai, todėl klausimus geriau rašyti angliškai.',
      },
    ],
  },
  {
    market: 'lt',
    slug: 'mobilieji-proxy',
    group: 'mobile',
    nav: 'Mobilieji proxy',
    pool: 'mobile',
    keywords: ['4G proxy', '5G proxy', 'LTE proxy', 'mobilieji proxy', 'mobilusis proxy', 'kas yra mobilusis proxy'],
    title: '4G proxy: mobilieji IP, mokėjimas už GB | BurnerProxy',
    description: `4G proxy ir 5G proxy eilutės su mobiliaisiais IP operatorių tinkluose. Mokate už GB, mažiausia kaina ${M} už GB, registracija el. paštu.`,
    h1: '4G proxy: mobilieji IP iš operatorių, mokėjimas už GB',
    lead: `Mobilieji proxy eilutės siunčia užklausas per 4G ir 5G operatorių tinklų IP adresus. Lietuvoje mobilusis pulas yra, o šalį pasirenkate eilutės kūrimo metu. Mažiausia kaina už GB yra ${M}, ir mokate tik už tai, ką sunaudojate.`,
    sections: [
      {
        h2: 'Kas yra mobilusis proxy',
        html: `<p>Mobilusis proxy naudoja IP, kuriuos mobiliojo ryšio operatorius skiria telefono duomenų ryšiui. Tai 4G, LTE ar 5G tinklai. Paieškos frazės „4G proxy“, „5G proxy“ ir „LTE proxy“ rodo, kad žmonės ieško būtent tokio ryšio, o ne namų ar serverių IP.</p>`,
      },
      {
        h2: '4G, 5G ir LTE eilutės',
        html: `<p>Eilutę kuriate pasirinkdami šalį ir režimą. Rotuojantis režimas duoda naują IP kiekvienam naujam ryšiui, o pastovi sesija laiko tą patį IP nuo vienos minutės iki ${S} minučių. LTE dažnai vadinamas 4G, todėl frazės „LTE proxy“ ir „4G proxy“ ieškomos tuo pačiu tikslu.</p>`,
      },
      {
        h2: 'Mobilusis pulas Lietuvoje',
        html: `<p>Lietuvoje mobilusis pulas yra. Šalį pasirenkate sąraše, o miestus rodo tai, ką sąrašas siūlo tuo metu. Nauja mobili eilutė atsidaro, kai balanse yra apie 1 GB vertės mobiliojo kredito. Kreditas visiems pulams laikomas viename balanse.</p>
<p>Mobiliųjų IP skaičiaus Lietuvai neskelbiame.</p>`,
      },
      {
        h2: 'Kaina už GB ir papildymai',
        html: `<p>Mažiausia kaina už GB mobiliesiems yra ${M}. Didesnis vienu kartu įneštas papildymas duoda mažesnę kainą, o pasiekta kaina nebeatsinaujina ir nebebrangsta. Mažiausias kriptovaliutos papildymas yra ${C}, mažiausias kortelės ${K}.</p>`,
      },
      {
        h2: 'Kai mobilusis pulas nėra vienintelis pasirinkimas',
        html: `<ul>
<li>Namų IP: <a href="/lt/rezidentiniai-proxy">rezidentiniai proxy</a>, kai reikia namų interneto adresų.</li>
<li>Serverių IP: <a href="/lt/duomenu-centro-proxy">duomenų centro proxy</a>, kai svarbiausia žemiausia kaina už GB.</li>
<li>Socialiniams tinklams: <a href="/lt/instagram-tiktok-proxy">Instagram ir TikTok proxy</a>.</li>
</ul>
<p>Jei dar nežinote, ką rinktis, pirmiausia perskaitykite <a href="/lt/kas-yra-proxy">kas yra proxy</a> puslapį.</p>`,
      },
    ],
    faqs: [
      {
        q: 'Ar mobilus IP keičiasi?',
        a: `Rotuojantis režimas duoda naują IP kiekvienam naujam ryšiui. Pastovi sesija išlaiko IP iki ${S} minučių, o po jos adresas gali pasikeisti.`,
      },
      {
        q: 'Kiek reikia kredito, kad atsidarytų mobili eilutė?',
        a: `Nauja mobili eilutė atsidaro, kai balanse yra apie 1 GB vertės mobiliojo kredito. Mažiausia kaina už GB yra ${M}.`,
      },
      {
        q: 'Ar mobilieji IP yra visose šalyse?',
        a: 'Ne. Ne kiekviena šalis turi mobilųjį pulą. Lietuva jį turi, o kitų šalių galimybes rodo sąrašas.',
      },
      {
        q: 'Kuo mokėti už mobilųjį pulą?',
        a: `Tuo pačiu balansu, kriptovaliuta arba kortele, kaip ir kituose pulose. Kortele mažiausias papildymas ${K}, kriptovaliuta ${C}.`,
      },
      {
        q: 'Ar palaikymas kalba lietuviškai?',
        a: 'Ne. Bilietus atsakome angliškai, todėl ir klausimus geriau rašyti angliškai.',
      },
    ],
  },
  {
    market: 'lt',
    slug: 'duomenu-centro-proxy',
    group: 'datacenter',
    nav: 'Duomenų centro proxy',
    pool: 'datacenter',
    keywords: ['duomenų centro proxy', 'duomenų centro proksi', 'duomenų centrų proxy', 'datacenter proksi'],
    title: 'Duomenų centro proxy: serverių IP, mokėjimas už GB | BurnerProxy',
    description: `Duomenų centro proxy iš serverių IP: pasirinkite šalį ir režimą, mokėkite tik už GB. Mažiausia kaina už GB yra ${D}, registracija el. paštu.`,
    h1: 'Duomenų centro proxy: serverių IP ir mokėjimas už GB',
    lead: `Duomenų centro proxy eilutės naudoja IP adresus, kurie kyla iš serverių centrų, o ne iš namų ar mobiliųjų tinklų. Tai pulas su žemiausia kaina už GB: ${D}, ir mokate tik už perduotus duomenis.`,
    sections: [
      {
        h2: 'Ką reiškia duomenų centro proxy',
        html: `<p>Duomenų centro IP priklauso serverių infrastruktūrai. Tokie adresai naudojami programoms, kurioms nereikia namų ar mobiliojo ryšio. Paieškos forma „datacenter proksi“ reiškia tą patį pulą, o duomenų centrų proxy rašyba yra tik gramatinė forma.</p>`,
      },
      {
        h2: 'Duomenų centro proksi kaina ir mokėjimas',
        html: `<p>Mažiausia kaina už GB duomenų centro pului yra ${D}. Kaina priklauso nuo didžiausio vienu kartu įneštos sumos, ir pasiekta kaina lieka. Mokėti galima kriptovaliuta nuo ${C} arba kortele nuo ${K}. Pirmam papildymui taikomas ${B} bonusas. Visi pirkimo žingsniai aprašyti <a href="/lt/pirkti-proxy">pagrindiniame puslapyje</a>.</p>`,
      },
      {
        h2: 'Šalys ir pulo padengimas',
        html: `<p>Duomenų centro pulo padengimas kiekvienai šaliai keičiasi. Šalį pasirenkate, o ar ji prieinama, sąrašas parodo kuriant eilutę. Konkrečios šalies pulo mes nežadame, todėl prieš įsigyjant patikrinkite sąrašą.</p>
<p>Jei reikia būtent Lietuvos adresų, pirmiausia žiūrėkite <a href="/lt/rezidentiniai-proxy">rezidentinius proxy</a>, nes ten parodomi Lietuvos miestai.</p>`,
      },
      {
        h2: 'Rotuojantis ar pastovus režimas',
        html: `<p>Rotuojantis režimas keičia IP su kiekvienu nauju ryšiu. Pastovi sesija laiko vieną IP iki ${S} minučių. Pastovi sesija tinka tada, kai programa turi išlaikyti tą patį adresą visą darbo seansą.</p>`,
      },
      {
        h2: 'Kaip prisijungti prie eilutės',
        html: `<ol>
<li>Valdymo skydelyje sukurkite eilutę ir pasirinkite šalį.</li>
<li>Nusikopijuokite vartotojo vardą, slaptažodį ir prievadą, kuris rodomas šalia eilutės.</li>
<li>Programoje nustatykite serverį, prievadą, vartotojo vardą ir slaptažodį. SOCKS5 programoms naudokite SOCKS5 prievadą.</li>
<li>Mokėkite tik už sunaudotus GB.</li>
</ol>
<p>Jei ieškote ryšio su Telegram, žiūrėkite <a href="/lt/telegram-proxy">telegram proxy</a> puslapį.</p>`,
      },
    ],
    faqs: [
      {
        q: 'Ar duomenų centro proxy yra namų IP?',
        a: 'Ne. Tai serverių centrų IP. Jei reikia namų adresų, žiūrėkite rezidentinį pulą.',
      },
      {
        q: 'Kuo skiriasi nuo rezidentinio?',
        a: `Rezidentinis pulas naudoja namų interneto IP, o duomenų centro serverių IP. Mažiausia kaina už GB duomenų centro pului yra ${D}, rezidentiniam ${R}.`,
      },
      {
        q: 'Ar galima įsigyti konkrečią šalį?',
        a: 'Šalį pasirenkate kuriant eilutę, bet ar ji prieinama, sąrašas parodo tuo metu. Konkrečios šalies pulo garantuoti negalime.',
      },
      {
        q: 'Ar pastovi sesija galima?',
        a: `Taip. Pastovi sesija laiko IP nuo vienos minutės iki ${S} minučių.`,
      },
      {
        q: 'Kur rašyti, jei eilutė neveikia?',
        a: 'Valdymo skydelyje atsidarykite bilietą. Bilietus atsako žmonės, angliškai.',
      },
    ],
  },
]
