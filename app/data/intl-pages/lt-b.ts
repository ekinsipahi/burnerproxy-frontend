/** Lithuanian pages, part B: rotating IP, what a proxy is, Telegram, Instagram and TikTok. Figures come from lt-util.ts. */
import type { IntlPage } from '../intl-markets'
import { R, M, D, C, K, S, B } from './lt-util'

export const LT_B: IntlPage[] = [
  {
    market: 'lt',
    slug: 'ip-keitiklis',
    group: 'rotating',
    nav: 'IP keitiklis',
    keywords: ['ip keitiklis', 'ip keitimas', 'keisti IP adresą', 'rotuojantys proxy', 'rotacinis proxy'],
    title: 'IP keitiklis: naujas IP kiekvienam naujam ryšiui | BurnerProxy',
    description: `IP keitiklis: kiekvienas naujas ryšys gali gauti naują IP adresą, arba ta pati sesija išlaiko vieną iki ${S} min. Mokate už GB.`,
    h1: 'IP keitiklis: kiekvienas naujas ryšys su nauju IP adresu',
    lead: `IP keitiklis tai linija, kuri kiekvieną naują ryšį atidaro per kitą IP adresą iš jūsų pasirinktos šalies. Yra du režimai: rotuojantis, kai adresas keičiasi kiekvienam naujam ryšiui, ir pastovi sesija, kai tas pats adresas išlieka iki ${S} minučių. Abu režimai kainuoja tiek pat už GB, ir juos pasirenkate kiekvienam sąrašui atskirai.`,
    sections: [
      {
        h2: 'Rotuojantys proxy: nauja IP kiekvienam naujam ryšiui',
        html: `<p>Rotuojantis režimas reiškia, kad kiekvienas naujas ryšys per proxy gauna kitą IP adresą. Jūsų programa ar skriptas nieko papildomai neturi daryti. Pakanka nukreipti ryšį į liniją, o adresus parenka pati paslauga iš pasirinktos šalies.</p>
<p>Frazė „rotacinis proxy“ reiškia tą patį, ką ir „rotuojantys proxy“. Šis režimas tinka, kai reikia daug skirtingų adresų: pavyzdžiui, patikrinti, kaip puslapis atrodo iš kelių vietų, arba paskirstyti užklausas per daugelį IP vienoje šalyje.</p>
<p>Rotuojančiame režime nėra prasmės laukti, kad adresas pasikartotų. Jei jums reikia, kad vienas adresas išliktų kelias minutes, pasirinkite pastovią sesiją.</p>`,
      },
      {
        h2: 'Keisti IP adresą: kaip tai veikia',
        html: `<p>Žmonės ieško ir frazės „ip keitimas“, bet praktiškai kalbama apie tą patį: kad svetainė matytų kitą adresą nei jūsų ryšio. Keitiklis tai daro tik tos programos, kuriai nustatėte proxy, ryšiui.</p>
<p>Pastovi sesija laiko vieną adresą nuo vienos minutės iki ${S} minučių. Po to ateina kitas adresas. Tai patogu, kai programa turi matyti tą pačią vietą per visą darbo seansą, o ne kaskart naują.</p>
<p>Rezidentinių IP kaina prasideda nuo ${R} už GB, mobiliųjų nuo ${M}, duomenų centro nuo ${D}. Kaina už GB mažėja, kai didėja jūsų didžiausias vienas papildymas, o pasiekta pakopa lieka jūsų.</p>`,
      },
      {
        h2: 'Ar tai telefono ar naršyklės nustatymas',
        html: `<p>Ne. IP keitiklis nėra telefono ar naršyklės funkcija. Liniją sukuriate valdymo skydelyje, o jos vartotojo vardą ir slaptažodį įrašote į savo programą ar skriptą.</p>
<p>Proxy keičia tik tos programos ryšį, kuriai jį nurodėte. Kitos programos ir pats prietaisas lieka savo adresu.</p>
<p>Chrome ir Firefox negali prisijungti prie SOCKS5 su slaptažodžiu. Naršyklei naudokite to paties ryšio HTTP prievadą, kuris rodomas valdymo skydelyje šalia kiekvienos linijos.</p>`,
      },
      {
        h2: 'Kaip pradėti su IP keitikliu',
        html: `<ol>
<li>Susikurkite paskyrą: užtenka el. pašto ir slaptažodžio.</li>
<li>Papildykite balansą kriptovaliuta nuo ${C} arba kortele nuo ${K}. Pirmas papildymas gauna ${B} bonusą.</li>
<li>Sukurkite sąrašą, pasirinkite šalį ir režimą: rotuojantį arba pastovią sesiją.</li>
<li>Nukopijuokite prisijungimo duomenis ir prievadą į savo programą ar skriptą.</li>
</ol>
<p>Linija veikia per HTTP, HTTPS ir SOCKS5. Dideliam darbui atidarykite dar vieną liniją. Kreditai neturi galiojimo termino, todėl balansą galite papildyti tada, kada reikia.</p>
<p>Jei dar tik pradedate, pirmiausia perskaitykite <a href="/lt/kas-yra-proxy">kas yra proxy</a> ir palyginkite tipus puslapiuose <a href="/lt/rezidentiniai-proxy">rezidentiniai proxy</a> ir <a href="/lt/mobilieji-proxy">mobilieji proxy</a>.</p>`,
      },
      {
        h2: 'Kur ieškoti kitų tipų ir pirkimo',
        html: `<p>Pasirinkimas tarp tipų priklauso nuo to, ko tikisi svetainė. Namų ryšio adresas skiriasi nuo operatoriaus adreso ir nuo serverio adreso, todėl ir kainos skiriasi.</p>
<p>Visus tris tipus rasite <a href="/lt/pirkti-proxy">pirkimo puslapyje</a>, kur viename balanse galite turėti ir rezidentines, ir mobilias, ir duomenų centro linijas. Kiekvienai linijai nurodote šalį, o miestas galimas tik ten, kur rezidentinis pulas jį apima.</p>`,
      },
    ],
    faqs: [
      {
        q: 'Ar IP keitiklis veikia telefone?',
        a: 'Pats keitiklis nėra telefono funkcija. Proxy veikia tada, kai programa ar skriptas, kuris siunčia užklausas, leidžia nurodyti proxy serverį. Kur tokio nustatymo nėra, proxy tai programai netaikomas.',
      },
      {
        q: 'Kiek kartų keičiasi IP adresas?',
        a: `Rotuojančiame režime kiekvienas naujas ryšys gauna kitą adresą. Pastovioje sesijoje adresas išlieka nuo vienos minutės iki ${S} minučių, po to ateina kitas.`,
      },
      {
        q: 'Ar galima turėti pastovų IP adresą visam laikui?',
        a: 'Ne. Mes nepardavinėjame pastovių ar atskirų IP adresų. Pastovi sesija laiko adresą tik tam tikrą laiką, o adresai ateina iš bendro rinkinio. Vartotojo vardas ir slaptažodis yra jūsų, bet pats adresas nėra jūsų vienų.',
      },
      {
        q: 'Ar keitiklis veikia per SOCKS5?',
        a: 'Taip. Liniją galima naudoti per HTTP, HTTPS arba SOCKS5 su vartotojo vardu ir slaptažodžiu. Chrome ir Firefox su slaptažodžiu prie SOCKS5 neprisijungia, todėl jiems naudokite HTTP prievadą.',
      },
      {
        q: 'Ar proxy šifruoja duomenis?',
        a: 'Ne. Proxy nešifruoja duomenų. Jei reikia šifravimo, jį turi užtikrinti pati programa, pavyzdžiui, naudodama HTTPS.',
      },
      {
        q: 'Kaip mokama už IP keitiklį?',
        a: `Kriptovaliuta mokate nuo ${C}, kortele nuo ${K} su 3-D Secure patvirtinimu. Mokate tik už suvartotus GB, prenumeratos nėra.`,
      },
    ],
  },
  {
    market: 'lt',
    slug: 'kas-yra-proxy',
    group: 'guide-proxy',
    nav: 'Kas yra proxy',
    keywords: ['kas yra proxy', 'kas yra proksi serveris', 'kas yra proksi'],
    title: 'Kas yra proxy: paprastai apie tarpinį serverį | BurnerProxy',
    description: 'Kas yra proxy: tarpinis serveris, per kurį jūsų užklausos keliauja su kitu IP adresu. Sužinokite, kuo skiriasi rezidentiniai, mobilieji ir duomenų centro proxy.',
    h1: 'Kas yra proxy: tarpinis serveris paprastais žodžiais',
    lead: 'Proxy yra tarpinis serveris. Jūsų užklausa pirmiausia nueina į proxy, o iš ten į svetainę. Svetainė mato proxy IP adresą, o ne jūsų. Žemiau paaiškiname, kaip tai veikia, kokie tipai egzistuoja ir kuris iš jų tinka kuriai užduočiai.',
    sections: [
      {
        h2: 'Kas yra proksi serveris',
        html: `<p>Proksi serveris, dar vadinamas tarpiniu serveriu, stovi tarp jūsų programos ir svetainės. Vietoj tiesioginio ryšio programa kreipiasi į proxy, o proxy persiunčia užklausą toliau. Atsakymas grįžta tuo pačiu keliu.</p>
<p>Jūsų prietaiso nustatymų keisti nereikia. Tiesiog nurodote programai proxy adresą, prievadą ir prisijungimo duomenis, o likusį darbą atlieka linija.</p>`,
      },
      {
        h2: 'Kaip proxy keičia matomą adresą',
        html: `<p>Svetainė, gavusi užklausą per proxy, mato tą IP adresą, kurį proxy turi. Jūsų namų ar mobiliojo ryšio adresas jai nematomas, jei proxy yra tarp jūsų ir jos.</p>
<p>Proxy veikia tik ten, kur jį nustatėte. Jei proxy įjungtas vienoje programoje, kitos programos ir naršyklė lieka su savo adresu. Proxy taip pat nekeičia naršyklės pirštų atspaudo ir nešifruoja duomenų.</p>`,
      },
      {
        h2: 'Rezidentiniai, mobilieji ar duomenų centro proxy',
        html: `<p>Yra trys pagrindiniai tipai, kurie skiriasi tuo, iš kur ateina adresas:</p>
<ul>
<li><strong><a href="/lt/rezidentiniai-proxy">Rezidentiniai proxy</a></strong>: adresai iš namų interneto ryšių. Tinka, kai svetainė turi matyti paprastą vartotoją. Kaina nuo ${R} už GB.</li>
<li><strong><a href="/lt/mobilieji-proxy">Mobilieji proxy</a></strong>: adresai iš mobiliojo ryšio operatorių tinklų, 4G ir 5G. Kaina nuo ${M} už GB.</li>
<li><strong><a href="/lt/duomenu-centro-proxy">Duomenų centro proxy</a></strong>: adresai iš serverių centrų. Tinka darbams, kuriems nereikia namų ar operatoriaus adreso. Kaina nuo ${D} už GB.</li>
</ul>
<p>Ne visose šalyse yra kiekvieno tipo pulas, todėl prieš pirkdami pasirinkite šalį ir pažiūrėkite, kokios galimybės rodomos.</p>`,
      },
      {
        h2: 'Kam žmonės naudoja proxy',
        html: `<p>Dažniausiai proxy naudojamas patikrinti, kaip puslapis atrodo iš kitos šalies, peržiūrėti reklamą ar kainas tam tikroje vietoje, testuoti programinę įrangą ar dirbti su skriptais, kuriems reikia skirtingų adresų.</p>
<p>Kai kas nori jungtis prie pokalbių programų ar socialinių tinklų per kitą adresą. Tokiems atvejams yra atskiri puslapiai: <a href="/lt/telegram-proxy">Telegram</a> ir <a href="/lt/instagram-tiktok-proxy">Instagram bei TikTok</a>. Ten paaiškinta, ką proxy daro ir ko jis nežada.</p>`,
      },
      {
        h2: 'Ką reikia žinoti prieš pirkdami',
        html: `<ul>
<li><strong>Paskyra</strong>: tik el. paštas ir slaptažodis. Asmens dokumentų ar telefono numerio nereikia.</li>
<li><strong>Mokėjimas</strong>: kriptovaliuta nuo ${C} arba kortele nuo ${K}.</li>
<li><strong>Balansas</strong>: kreditai neturi galiojimo termino, o prenumerata nieko neatnaujina automatiškai.</li>
</ul>
<p>Visą pirkimo eigą ir visas galimybes aprašome <a href="/lt/pirkti-proxy">pirkimo puslapyje</a>.</p>`,
      },
    ],
    faqs: [
      {
        q: 'Kas yra proxy paprastais žodžiais?',
        a: 'Tai tarpinis serveris. Jūsų užklausos keliauja per jį, o svetainė mato jo IP adresą, o ne jūsų.',
      },
      {
        q: 'Ar proxy šifruoja duomenis?',
        a: 'Ne. Proxy nešifruoja duomenų. Šifravimą turi užtikrinti pati programa, pavyzdžiui, naudodama HTTPS.',
      },
      {
        q: 'Kuris proxy tipas man tinka?',
        a: 'Pasirinkite pagal tai, ko tikisi svetainė: namų ryšio adreso, operatoriaus mobiliojo adreso ar serverio adreso. Kiekvienas tipas turi savo kainą už GB.',
      },
      {
        q: 'Ar proxy veikia telefone?',
        a: 'Taip, jei programa leidžia nurodyti proxy serverį. Chrome ir Firefox su slaptažodžiu prie SOCKS5 neprisijungia, todėl naršyklei naudokite HTTP prievadą, kuris rodomas valdymo skydelyje.',
      },
      {
        q: 'Ar reikia dokumentų registracijai?',
        a: 'Ne. Užtenka el. pašto ir slaptažodžio. Asmens dokumentų, asmens nuotraukos ar telefono numerio nereikia, nepriklausomai nuo sumos.',
      },
      {
        q: 'Ką saugo paslauga?',
        a: 'Saugome el. paštą, kiekvienos linijos suvartotus GB ir jūsų papildymus. Nesaugome aplankytų svetainių ar jų turinio.',
      },
    ],
  },
  {
    market: 'lt',
    slug: 'telegram-proxy',
    group: 'telegram',
    nav: 'Telegram proxy',
    pool: 'datacenter',
    keywords: ['telegram proxy', 'proxy telegram', 'proksi telegram', 'telegramui proxy'],
    title: 'Telegram proxy: SOCKS5 su vartotojo vardu | BurnerProxy',
    description: `Telegram proxy su IP iš pasirinktos šalies. SOCKS5 su vartotojo vardu ir slaptažodžiu, mokate už GB. Kriptovaliuta nuo ${C}.`,
    h1: 'Telegram proxy: SOCKS5 su vartotojo vardu ir slaptažodžiu',
    lead: `Telegram programa gali jungtis per proxy serverį. Mūsų linija priima SOCKS5 ryšį su vartotojo vardu ir slaptažodžiu, todėl ją galima įrašyti į Telegram proxy nustatymus. Programa jungiasi per IP adresą pasirinktoje šalyje, o pastovi sesija gali išlaikyti vieną adresą.`,
    sections: [
      {
        h2: 'Ką daro telegram proxy',
        html: `<p>Žmonės ieško frazių „telegram proxy“, „proxy telegram“, „proksi telegram“ ir „telegramui proxy“, kai nori, kad Telegram jungtųsi per kitą adresą. Proxy veikia taip: programa prisijungia per IP tos šalies, kurią pasirinkote, o ne per savo tiesioginį ryšį.</p>
<p>Kiti jūsų prietaiso ryšiai lieka tokie patys. Proxy keičia tik tai, ką nurodėte Telegram nustatymuose.</p>`,
      },
      {
        h2: 'Kaip nustatyti SOCKS5 Telegram programoje',
        html: `<ol>
<li>Sukurkite liniją valdymo skydelyje ir pasirinkite šalį.</li>
<li>Pasirinkite SOCKS5 protokolą ir nukopijuokite serverio adresą, prievadą, vartotojo vardą ir slaptažodį.</li>
<li>Telegram proxy nustatymuose įveskite šiuos duomenis kaip SOCKS5 su vartotojo vardu ir slaptažodžiu.</li>
</ol>
<p>Linija palaiko SOCKS5 su vartotojo vardu ir slaptažodžiu, todėl šiuos duomenis galima įvesti Telegram nustatymuose.</p>`,
      },
      {
        h2: 'Pastovi sesija Telegram ryšiui',
        html: `<p>Pastovi sesija laiko tą patį IP adresą nuo vienos minutės iki ${S} minučių. Telegram ryšiui tai patogu, nes programa nekeičia adreso kiekvieną kartą, kai prisijungia.</p>
<p>Trukmę pasirenkate kiekvienam sąrašui, prieš jį sukurdami. Ilgiau nei ${S} minučių adresas nelaikomas, po to ateina kitas. Kaina už GB nesikeičia nuo trukmės.</p>`,
      },
      {
        h2: 'Kokią šalį pasirinkti',
        html: `<p>Šalį nurodote kiekvienam sąrašui. Ji lemia, iš kokios vietos ateina IP adresas, kurį mato Telegram.</p>
<p>Duomenų centro pulo padengimas kiekvienai šaliai keičiasi, todėl galimos šalys rodomos, kai kuriate sąrašą. Jei norima šalies nėra, ją galima pasirinkti kitu kartu, kai pulas ten atsiras.</p>`,
      },
      {
        h2: 'Ko šis puslapis nežada',
        html: `<p>Proxy keičia tik ryšio adresą. Telegram paskyros naudojimas ir platformos taisyklės lieka jūsų atsakomybe, o proxy jų nekeičia.</p>
<p>Šis puslapis nieko nežada dėl paskyrų saugumo ar jų būklės. Jei dar nesate nusprendę, pradėkite nuo <a href="/lt/kas-yra-proxy">kas yra proxy</a> ir pažiūrėkite <a href="/lt/pirkti-proxy">pirkimo puslapį</a>.</p>`,
      },
    ],
    faqs: [
      {
        q: 'Ar telegram proxy veikia per SOCKS5?',
        a: 'Taip. Telegram proxy nustatymuose galima įvesti SOCKS5 su vartotojo vardu ir slaptažodžiu, o mūsų linija tokį ryšį palaiko.',
      },
      {
        q: 'Ar proxy padaro Telegram paskyrą saugesnę?',
        a: 'Proxy keičia tik ryšio adresą. Paskyros saugumą ir jos naudojimą reglamentuoja platformos taisyklės, už kurias atsakote jūs.',
      },
      {
        q: 'Kaip pasirinkti šalį?',
        a: 'Šalį nurodote kuriant sąrašą. Sąrašas parodo, kurios šalys prieinamos duomenų centro pului tuo metu.',
      },
      {
        q: 'Kiek kainuoja duomenų centro pulas?',
        a: `Duomenų centro pulas kainuoja nuo ${D} už GB. Mokate tik už suvartotus GB, nes prenumeratos nėra.`,
      },
      {
        q: 'Kaip galima papildyti balansą?',
        a: `Balansą papildote kriptovaliuta nuo ${C} arba kortele nuo ${K}. Pirmas papildymas gauna ${B} bonusą.`,
      },
      {
        q: 'Ar reikia paskyros?',
        a: 'Reikia tik el. pašto ir slaptažodžio. Asmens dokumentų ar telefono numerio nereikia.',
      },
    ],
  },
  {
    market: 'lt',
    slug: 'instagram-tiktok-proxy',
    group: 'social',
    nav: 'Instagram ir TikTok',
    keywords: ['instagram proxy', 'proxy instagram', 'tiktok proxy', 'proxy socialiniams tinklams'],
    title: 'Instagram proxy: IP pasirinktoje šalyje | BurnerProxy',
    description: `Instagram proxy su IP iš pasirinktos šalies ir pastovia sesija iki ${S} min. Tinka ir TikTok bei kitiems socialiniams tinklams. Mokate už GB.`,
    h1: 'Instagram proxy: pastovi sesija ir pasirinkta šalis',
    lead: `Proxy leidžia įrankiui ar naršyklei jungtis per IP adresą iš jūsų pasirinktos šalies. Pastovi sesija išlaiko tą patį adresą tam tikrą laiką, todėl programa mato vieną vietą viso darbo metu. Čia paaiškiname, kaip tai veikia su Instagram ir TikTok, ir ką proxy daro, o ko ne.`,
    sections: [
      {
        h2: 'Kaip proxy veikia su Instagram',
        html: `<p>Frazės „instagram proxy“ ir „proxy instagram“ dažnai reiškia tą patį klausimą: kaip įrankis prisijungia per kitą adresą. Jei įrankis ar naršyklė leidžia nurodyti proxy, ji jungiasi per IP tos šalies, kurią pasirinkote.</p>
<p>Ne visos programos leidžia nurodyti proxy. Jei nustatymų nėra, proxy tai programai netaikomas, ir reikia rinktis kitą būdą.</p>`,
      },
      {
        h2: 'TikTok proxy ir kiti socialiniai tinklai',
        html: `<p>Frazės „tiktok proxy“ ir „proxy socialiniams tinklams“ rodo, kad žmonės ieško tos pačios paslaugos ir kitiems socialiniams tinklams. Mechanizmas tas pats: įrankis jungiasi per pasirinktos šalies IP, o pastovi sesija laiko vieną adresą.</p>
<p>Patikrinkite, kad jūsų įrankis palaiko SOCKS5 arba HTTP su vartotojo vardu ir slaptažodžiu. Kitaip proxy neįsijungs.</p>`,
      },
      {
        h2: 'Pastovi sesija ir rotuojantis režimas',
        html: `<p>Pastovi sesija laiko IP adresą nuo vienos minutės iki ${S} minučių. Jei darbas reikalauja, kad adresas nesikeistų per visą seansą, rinkitės pastovų režimą.</p>
<p>Rotuojantis režimas duoda naują adresą kiekvienam naujam ryšiui, todėl jis geriau tinka atskiroms užklausoms, o ne vienam seansui. Režimą pasirenkate kiekvienam sąrašui, kaina už GB abiem vienoda.</p>`,
      },
      {
        h2: 'Kokį IP tipą rinktis',
        html: `<p>Socialiniams tinklams dažnai renkamasi <a href="/lt/rezidentiniai-proxy">rezidentinis</a> arba <a href="/lt/mobilieji-proxy">mobilusis</a> tipas, nes jų adresai ateina iš namų ar mobiliojo ryšio tinklų. Ne visose šalyse yra mobilusis pulas, todėl prieš pirkdami patikrinkite šalį.</p>
<p>Jei reikia kitokio darbo, pavyzdžiui, kai nesvarbu, iš kokio tinklo ateina adresas, galite rinktis <a href="/lt/duomenu-centro-proxy">duomenų centro proxy</a>. Kiekvienam tipui kaina už GB skiriasi.</p>`,
      },
      {
        h2: 'Ko šis puslapis nežada',
        html: `<p>Šis puslapis nieko nežada dėl paskyrų. Platformos taisyklės lieka jūsų atsakomybe, o proxy jų nekeičia. Ką daryti su paskyra, sprendžiate jūs.</p>
<p>Jei norite pirmiausia suprasti, kaip proxy keičia adresą, pradėkite nuo <a href="/lt/kas-yra-proxy">kas yra proxy</a>, o IP režimus aprašome puslapyje <a href="/lt/ip-keitiklis">IP keitiklis</a>.</p>`,
      },
    ],
    faqs: [
      {
        q: 'Ar proxy veikia tiesiogiai Instagram programėlėje?',
        a: 'Ne visos programos leidžia nurodyti proxy serverį. Jei programa to neleidžia, proxy jai netaikomas. Tada reikia rinktis įrankį ar naršyklę, kuri proxy palaiko.',
      },
      {
        q: 'Ar proxy padaro paskyrą saugią?',
        a: 'Ne. Proxy keičia tik ryšio adresą. Saugumą, blokavimus ir paskyros taisykles nustato platforma, o jų laikymasis lieka jūsų atsakomybe.',
      },
      {
        q: 'Kiek laiko išlieka tas pats IP adresas?',
        a: `Pastovioje sesijoje adresas išlieka nuo vienos minutės iki ${S} minučių. Ilgiau jis nelaikomas, po to ateina kitas.`,
      },
      {
        q: 'Ar TikTok proxy kainuoja kaip kiti?',
        a: `Kaina priklauso nuo pulo tipo. Mobilusis pulas kainuoja nuo ${M} už GB, rezidentinis nuo ${R} už GB. Mokate tik už suvartotus GB.`,
      },
      {
        q: 'Ar galima kiekvienai TikTok užklausai gauti naują adresą?',
        a: 'Taip, jei programa kiekvienai užklausai atidaro naują ryšį: rotuojančiame režime IP keičiasi su kiekvienu nauju ryšiu. Tam verta sukurti atskirą sąrašą, kad jis nesimaišytų su pastovios sesijos darbu.',
      },
      {
        q: 'Kaip mokama?',
        a: `Kriptovaliuta mokate nuo ${C}, kortele nuo ${K} su 3-D Secure patvirtinimu. Pirmas papildymas gauna ${B} bonusą.`,
      },
    ],
  },
]
