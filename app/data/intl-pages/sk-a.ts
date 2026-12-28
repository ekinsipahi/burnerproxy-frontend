/**
 * Slovak pages, part A (BurnerProxy, market `sk`): buying, residential,
 * mobile and datacenter. Figures come from sk-util.ts.
 */
import type { IntlPage } from '../intl-markets'
import { R, M, D, C, K, S, B } from './sk-util'

export const SK_A: IntlPage[] = [
  {
    market: 'sk',
    slug: 'kupit-proxy',
    group: 'home',
    nav: 'Kúpiť proxy',
    pool: 'datacenter',
    keywords: ['proxy server', 'proxy', 'kupit proxy', 'kupit proxy server', 'kupit proxy slovensko', 'kupit proxy kryptomenou', 'proxy s kreditnou kartou'],
    title: 'Proxy server: kúpiť, použiť a zabudnúť | BurnerProxy',
    description: `Proxy server na platbu za GB: krajina, rotácia alebo relácia do ${S} minút. Registrácia len e-mailom, krypto od ${C}, karta od ${K}.`,
    h1: 'Proxy server: kúpiť a platiť len za použité GB',
    lead: `Ak chcete kúpiť proxy server, nemusíte si prenajímať žiadny stroj. Doplníte kredit a platíte len za gigabajty, ktoré skutočne prenesiete. Na registráciu stačí e-mail a heslo. Žiadne predplatné, žiadne mesačné poplatky a kredit nevyprší.`,
    sections: [
      {
        h2: 'Čo kupujete',
        html: `<p>Kupujete prístup k zdieľanej sieti IP adries, nie vlastný server. Každý prístup má login, heslo a port a funguje cez HTTP, HTTPS alebo SOCKS5. Podľa IP adresy nemusíte nič povoľovať. Veľká úloha? Otvorte si ďalší prístup. Ak ešte neviete, na čo proxy slúži, prečítajte si najprv <a href="/sk/co-je-proxy">čo je proxy</a>.</p>
<p>Pre skript stačí jeden riadok. Adresu a port nájdete v paneli:</p>
<pre>curl -x http://HOST:PORT -U LOGIN:HESLO https://example.com</pre>`,
      },
      {
        h2: 'Ako kúpiť proxy za štyri kroky',
        html: `<ol>
<li>Zaregistrujte sa e-mailom a heslom.</li>
<li>Doplňte kredit kryptomenou od ${C} alebo kartou od ${K}. Kartu overujeme cez 3-D Secure. Pri prvom doplnení dostanete ${B} bonusového kreditu.</li>
<li>V paneli vytvorte prístup a zvoľte krajinu, režim a protokol.</li>
<li>Skopírujte login, heslo a port do prehliadača, skriptu alebo aplikácie.</li>
</ol>`,
      },
      {
        h2: 'Rotácia alebo relácia',
        html: `<p>Každý prístup pracuje v jednom z dvoch režimov. Pri <strong>rotácii</strong> dostane každé nové spojenie novú IP adresu. Pri <strong>relácii</strong> zostane tá istá adresa od jednej minúty až do ${S} minút. Cena za GB je v oboch režimoch rovnaká. Podrobnosti o zmene adresy nájdete na stránke <a href="/sk/zmena-ip-adresy">zmena IP adresy</a>.</p>`,
      },
      {
        h2: 'Typ proxy a krajina',
        html: `<p>Mnohí píšu do vyhľadávača „kúpiť proxy slovensko“. Krajinu vyberáte pri vytváraní prístupu, nie na tejto stránke, a dostupnosť sa mení podľa typu proxy. Pre domáce pripojenia zvoľte <a href="/sk/rezidencny-proxy">rezidenčné proxy</a>, pre operátorov 4G a 5G <a href="/sk/mobilny-proxy">mobilné proxy</a> a pre serverové adresy <a href="/sk/datacenter-proxy">datacentrum proxy</a>. Sieť má viac ako 26 miliónov IP adries vo viac ako 180 krajinách.</p>`,
      },
      {
        h2: 'Platba kryptou alebo kartou',
        html: `<p>Ľudia hľadajú aj „proxy s kreditnou kartou“ a „kúpiť proxy kryptomenou“. Na obe otázky je odpoveď jedna: kartou doplníte od ${K}, kryptou od ${C}. Peňaženka sa vedie v amerických dolároch. Kryptomenou platíte Bitcoin, Monero, USDT (TRC20 alebo ERC20), Ethereum, Litecoin, USDC alebo Solana.</p>
<p>Predplatné neexistuje a nič sa automaticky neobnovuje. Za prestávku v používaní neplatíte. Sadzba za GB sa určuje podľa vášho najväčšieho jednorazového doplnenia, a raz dosiahnutá sadzba sa už nevracia späť.</p>`,
      },
      {
        h2: 'Prehliadač, API a údaje',
        html: `<p>Chrome a Firefox sa na SOCKS5 s heslom neprihlásia. V prehliadači preto použite HTTP port toho istého prístupu; port vidíte v paneli. Všetko, čo robí panel, zvláda aj API, takže nákup a nastavenie môžete automatizovať.</p>
<ul>
<li><strong>Ukladáme</strong>: e-mail, počet GB na každý prístup a vaše doplnenia kreditu.</li>
<li><strong>Neukladáme</strong>: zoznam navštívených stránok ani obsah, ktorý cez proxy prenesiete.</li>
<li><strong>Nežiadame</strong>: občiansky preukaz, selfie ani telefónne číslo, bez ohľadu na sumu.</li>
</ul>`,
      },
    ],
    faqs: [
      { q: 'Kde kúpiť proxy bez dokladov?', a: 'Na tejto stránke, po registrácii e-mailom a heslom. Doklady, selfie ani telefónne číslo sa nepýtajú, ani pri väčšej sume.' },
      { q: 'Koľko stojí proxy server?', a: `Najnižšia sadzba pri datacentre je ${D} za GB. Pri vyššom doplnení klesá, presnú tabuľku uvidíte v paneli po registrácii. Žiadny paušál neexistuje.` },
      { q: 'Čo znamená kúpiť proxy kryptomenou?', a: `Doplníte kredit v jednej z podporovaných kryptomien. Minimálne doplnenie je ${C}, peňaženka sa vedie v dolároch.` },
      { q: 'Musím si kúpiť proxy na celý mesiac?', a: 'Nie. Nič sa neobnovuje a kredit nevyprší. Platíte za GB, ktoré vaše programy skutočne prenesú.' },
      { q: 'Dostanem IP adresu, ktorá bude len moja?', a: `Nie. IP adresy pochádzajú zo zdieľanej siete. Relácia drží jednu adresu až ${S} minút a prihlasovacie údaje sú súkromné pre vás.` },
      { q: 'Je podpora po slovensky?', a: 'Tikety v paneli rieši človek, odpovedáme po anglicky.' },
      { q: 'Dá sa proxy server ovládať cez API?', a: 'Áno. Všetko, čo robí panel, zvláda aj API. Pre preprodajcov existuje samostatný program.' },
    ],
  },
  {
    market: 'sk',
    slug: 'rezidencny-proxy',
    group: 'residential',
    nav: 'Rezidenčné proxy',
    pool: 'residential',
    keywords: ['rezidenčný proxy', 'rezidenčné proxy', 'kúpiť rezidenčné proxy', 'rotujúce rezidenčné proxy'],
    title: 'Rezidenčný proxy: domáca IP na jednu úlohu | BurnerProxy',
    description: `Rezidenčný proxy s IP adresami domácich pripojení. Výber krajiny a mesta, rotácia alebo relácia do ${S} minút. Od ${R} za GB.`,
    h1: 'Rezidenčný proxy: domáce IP adresy podľa krajiny a mesta',
    lead: `Rezidenčný proxy posiela vaše požiadavky z IP adries bežných domácich pripojení. Web vidí adresu domácej siete z vybranej krajiny, nie adresu dátového centra. Od ${R} za GB, a platíte len za použité gigabajty.`,
    sections: [
      {
        h2: 'Kedy sa rezidenčný proxy hodí',
        html: `<p>Hľadá sa ako „rezidenčné proxy“ aj „rezidenčný proxy“, oba výrazy znamenajú to isté. Používa sa tam, kde záleží na tom, z akej siete požiadavka prichádza: kontrola cien a dostupnosti v obchodoch, sledovanie výsledkov vyhľadávania v jednotlivých mestách, testovanie reklamy pre konkrétnu krajinu alebo zber verejne dostupných údajov. Ak ešte neviete, čím sa líši od iných typov, prečítajte si <a href="/sk/co-je-proxy">čo je proxy</a>.</p>`,
      },
      {
        h2: 'Krajina, mesto a dva režimy',
        html: `<p>Sieť má viac ako 26 miliónov IP adries v krajinách, ktorých je viac ako 180. Krajinu zvolíte vždy. Mesto je k dispozícii tam, kde ho rezidenčná sieť pokrýva, napríklad v Bratislave alebo v Žiline. V menších mestách môže byť voľných adries v danú chvíľu málo.</p>
<p>Režim vyberáte pri každom zozname. Ak hľadáte „rotujúce rezidenčné proxy“, zvoľte <strong>rotáciu</strong>: každé nové spojenie dostane novú adresu. <strong>Relácia</strong> drží jednu adresu od jednej minúty až do ${S} minút. Cena je v oboch režimoch rovnaká.</p>`,
      },
      {
        h2: 'Kúpiť rezidenčné proxy v štyroch krokoch',
        html: `<ol>
<li>Zaregistrujte sa e-mailom a heslom.</li>
<li>Doplňte kredit kryptomenou od ${C} alebo kartou od ${K}. Pri prvom doplnení dostanete ${B} bonusového kreditu.</li>
<li>Vytvorte prístup, zvoľte krajinu, prípadne mesto, režim a protokol HTTP, HTTPS alebo SOCKS5.</li>
<li>Údaje skopírujte do prehliadača, scrapera alebo skriptu.</li>
</ol>
<p>Pri prehliadači pozor: Chrome a Firefox nevedia overiť SOCKS5 s heslom, preto použite HTTP port toho istého prístupu.</p>`,
      },
      {
        h2: 'Čo rezidenčný proxy nerobí',
        html: `<p>Proxy nešifruje prenos a nemení fingerprint prehliadača. Platí len pre program, v ktorom ho nastavíte, a na ostatné aplikácie v počítači nepôsobí. Trvalé IP adresy, ktoré by patrili len vám, nepredávame. Adresy pochádzajú zo zdieľanej siete a prihlasovacie údaje sú súkromné pre vás.</p>`,
      },
      {
        h2: 'Cena a platba',
        html: `<p>Platíte za GB, ktoré prenesiete. Od ${R} za GB, a sadzba klesá podľa najväčšieho jednorazového doplnenia. Dosiahnutú sadzbu si zachováte. Kredit nevyprší, peňaženka je v dolároch a predplatné neexistuje. Ukladáme e-mail, počet GB a doplnenia, nie navštívené stránky.</p>`,
      },
    ],
    faqs: [
      { q: 'Čo je rezidenčný proxy jednoducho?', a: 'Je to sprostredkovateľ, ktorý posiela vaše požiadavky z IP adresy domáceho pripojenia. Web vidí adresu z vybranej krajiny.' },
      { q: 'Je rezidenčný proxy drahší než datacentrum?', a: `Áno. Rezidenčné sú od ${R} za GB, datacentrum od ${D} za GB. Adresa domáceho pripojenia je iný typ adresy ako serverová.` },
      { q: 'Dá sa vybrať konkrétne mesto?', a: 'Áno, tam, kde rezidenčná sieť mesto pokrýva, napríklad Bratislava alebo Žilina. V malých mestách môže byť adries v danú chvíľu málo.' },
      { q: 'Účtuje sa trafik aj vtedy, keď proxy nepoužívam?', a: 'Nie. Platíte iba za GB, ktoré prenesiete. Predplatné neexistuje a kredit nevyprší.' },
      { q: 'Sú to čisté IP adresy?', a: 'Čistotu jednotlivej adresy negarantujeme. Adresy sú zo zdieľanej siete a v rotácii dostanete pri každom novom spojení inú adresu.' },
      { q: 'Aké kryptomeny prijímate?', a: 'Bitcoin, Monero, USDT (TRC20 alebo ERC20), Ethereum, Litecoin, USDC a Solana. Peňaženka sa vedie v dolároch.' },
      { q: 'Je k dispozícii API?', a: 'Áno, prístupy sa dajú vytvárať a riadiť cez API.' },
    ],
  },
  {
    market: 'sk',
    slug: 'mobilny-proxy',
    group: 'mobile',
    nav: 'Mobilné proxy',
    pool: 'mobile',
    keywords: ['mobilne proxy', 'mobilný proxy', 'mobilný proxy server', 'mobilná ip', '4g proxy slovensko'],
    title: 'Mobilné proxy 4G/5G: jedna úloha a môžete ísť ďalej | BurnerProxy',
    description: `Mobilné proxy na IP adresy operátorov 4G a 5G: rotácia alebo relácia do ${S} minút, platba len za GB. Registrácia e-mailom, krypto od ${C}.`,
    h1: 'Mobilné proxy: IP adresy operátorov 4G a 5G',
    lead: `Mobilné proxy posielajú požiadavky z adries mobilných operátorov, takže cieľová služba vidí mobilnú sieť. Od ${M} za GB, bez predplatného a bez mesačného poplatku. Kredit nevyprší.`,
    sections: [
      {
        h2: 'Kedy sa mobilné proxy hodia',
        html: `<p>Mobilnú sieť použijete tam, kde služba očakáva skutočný telefón a sieť operátora. Typicky ide o testovanie mobilných verzií stránok, overenie reklamy zobrazenej v mobilnej sieti alebo prácu s aplikáciami, ktoré očakávajú telefón. Ak stačí iná adresa, zvážte <a href="/sk/rezidencny-proxy">rezidenčné proxy</a> alebo <a href="/sk/datacenter-proxy">datacentrum proxy</a>.</p>`,
      },
      {
        h2: 'Mobilné IP, 4G a 5G',
        html: `<p>Ľudia píšu „mobilná ip“ aj „4G proxy Slovensko“. Adresy patria operátorom 4G a 5G, a pre Slovensko je mobilná sieť k dispozícii. Zoznam ďalších krajín uvidíte v paneli pri vytváraní prístupu, pretože mobilná sieť nie je v každej krajine.</p>
<p>Pri hľadaní „mobilný proxy server“ ide o to isté: prístup, ktorý posiela požiadavky cez mobilnú adresu. Mesto pri mobilnej sieti nevyberiete, zvolíte krajinu.</p>`,
      },
      {
        h2: 'Ako kúpiť mobilné proxy',
        html: `<ol>
<li>Zaregistrujte sa e-mailom a heslom.</li>
<li>Doplňte kredit: kryptomenou od ${C}, kartou od ${K}. Pri prvom doplnení pridáme ${B} bonus.</li>
<li>Nový mobilný prístup sa otvorí, keď je na peňaženke zhruba 1 GB mobilného kreditu.</li>
<li>Zvoľte krajinu, režim a protokol, potom skopírujte údaje do aplikácie.</li>
</ol>`,
      },
      {
        h2: 'Rotácia alebo relácia pri mobilnej sieti',
        html: `<p>Pri rotácii dostane každé nové spojenie novú adresu operátora. Relácia drží tú istú adresu od jednej minúty až do ${S} minút, čo sa hodí pri prihlásení do účtu, ktorý má zostať na jednej adrese. Oba režimy stoja rovnako za GB a vyberiete ich pri vytváraní prístupu.</p>`,
      },
      {
        h2: 'Čo mobilné proxy nerobia',
        html: `<p>Adresa je zo zdieľanej mobilnej siete. Trvalú mobilnú IP, ktorá by patrila iba vám, nepredávame. Proxy nešifruje prenos, nemení nastavenia prehliadača ani nepôsobí mimo programu, v ktorom ho nastavíte.</p>
<p>Platba je len za GB. Od ${M} za GB a sadzba klesá podľa najväčšieho jednorazového doplnenia. Dosiahnutá sadzba sa nevracia späť.</p>`,
      },
    ],
    faqs: [
      { q: 'Čím sa mobilné proxy líšia od rezidenčných?', a: `Rezidenčná adresa patrí domácemu pripojeniu, mobilná adresa patrí sieti operátora. Mobilné sú od ${M} za GB, rezidenčné od ${R}.` },
      { q: 'Dá sa mobilné proxy kúpiť v každej krajine?', a: 'Nie. Mobilná sieť nie je v každej krajine. Pre Slovensko je k dispozícii, ostatné krajiny uvidíte v paneli.' },
      { q: 'Je 4G proxy Slovensko iná služba?', a: 'Nie, je to mobilná sieť. Zvolíte ju ako krajinu Slovensko pri vytváraní prístupu.' },
      { q: 'Musím mať mobilný kredit, aby som prístup otvoril?', a: 'Áno, nový mobilný prístup sa otvorí, keď je na peňaženke zhruba 1 GB mobilného kreditu.' },
      { q: 'Vyberiem si mesto pre mobilnú sieť?', a: 'Nie. Výber mesta je dostupný v rezidenčnej sieti, pri mobilnej vyberiete krajinu.' },
      { q: 'Za nečinnosť nič neplatím?', a: 'Áno. Za nečinnosť nič neplatíte, kredit nevyprší a predplatné neexistuje.' },
      { q: 'Je pomoc v slovenčine?', a: 'Nie. Správy v paneli spracúvame, odpoveď je v angličtine.' },
    ],
  },
  {
    market: 'sk',
    slug: 'datacenter-proxy',
    group: 'datacenter',
    nav: 'Datacentrum proxy',
    pool: 'datacenter',
    keywords: ['datacentrum proxy', 'datacenter proxy server'],
    title: 'Datacentrum proxy: serverové IP na jednorazovú prácu | BurnerProxy',
    description: `Datacentrum proxy z adries serverových sietí: rotácia alebo relácia do ${S} minút, výber krajiny v paneli a platba len za GB. Od ${D} za GB.`,
    h1: 'Datacentrum proxy: serverové IP adresy a platba za GB',
    lead: `Datacentrum proxy používa IP adresy z dátových centier. Od ${D} za GB, vhodné pre úlohy, kde nejde o domácu adresu. Dostupnosť krajín sa mení a zobrazí sa vtedy, keď vytvárate zoznam.`,
    sections: [
      {
        h2: 'Čo znamená datacentrum proxy',
        html: `<p>Adresa datacentra patrí serverovej sieti. Vyzerá ako server, nie ako domáce pripojenie, a to je hlavný rozdiel oproti <a href="/sk/rezidencny-proxy">rezidenčným proxy</a>. Pre úlohy, kde na type adresy nezáleží, je datacentrum praktická voľba. Ak si nie ste istí typom, prečítajte si <a href="/sk/co-je-proxy">čo je proxy</a>.</p>`,
      },
      {
        h2: 'Datacenter proxy server pre skripty',
        html: `<p>Kto hľadá „datacenter proxy server“, chce zvyčajne adresu zo serverovej siete. U nás ide o prístup k zdieľanej sieti serverových IP adries. Login, heslo a port dostanete v paneli a do Pythonu ich vložíte takto:</p>
<pre>import requests

proxies = {"https": "http://LOGIN:HESLO@HOST:PORT"}
r = requests.get("https://example.com", proxies=proxies)</pre>`,
      },
      {
        h2: 'Režim, krajina a protokol',
        html: `<p>Datacentrum má rotáciu aj reláciu. Rotácia dá novú IP adresu pri každom novom spojení, relácia drží jednu adresu od jednej minúty do ${S} minút. Krajinu zvolíte v paneli. Pokrytie datacentra sa pre jednotlivé krajiny mení, preto ho nesľubujeme pre konkrétnu krajinu. Protokoly sú HTTP, HTTPS a SOCKS5.</p>`,
      },
      {
        h2: 'Ako začať s datacentrum proxy',
        html: `<ol>
<li>Zaregistrujte sa e-mailom a heslom.</li>
<li>Doplňte kredit od ${C} kryptomenou alebo od ${K} kartou.</li>
<li>Vytvorte prístup a zvoľte krajinu, ktorú panel práve ponúka.</li>
<li>Nastavte program alebo skript na HOST, PORT, LOGIN a HESLO.</li>
</ol>`,
      },
      {
        h2: 'Cena a čo sa platí',
        html: `<p>Platíte za GB, žiadny paušál neexistuje. Od ${D} za GB a sadzba klesá podľa najväčšieho jednorazového doplnenia. Nič sa neobnovuje a kredit nevyprší. Konkrétne čísla vždy uvidíte v paneli, nie na tejto stránke.</p>`,
      },
    ],
    faqs: [
      { q: 'Čím sa datacentrum proxy líši od rezidenčného?', a: `Adresa datacentra patrí serverovej sieti, adresa rezidenčného proxy domácemu pripojeniu. Datacentrum je od ${D} za GB, rezidenčné od ${R}.` },
      { q: 'Mám datacenter proxy server v konkrétnej krajine?', a: 'Krajinu zvolíte v paneli, ale dostupnosť pre datacentrum sa mení. Pri vytváraní zoznamu vidíte aktuálny stav.' },
      { q: 'Je to server, ktorý si musím prenajať?', a: 'Nie. Nič si neprenajímate ani nekonfigurujete. Kupujete kredit a platíte za GB, ktoré prenesiete.' },
      { q: 'Dá sa použiť s Python skriptom?', a: 'Áno. Stačí proxy adresa s loginom, heslom a portom, ako v ukážke na tejto stránke.' },
      { q: 'Môžem to ovládať cez API?', a: 'Áno, všetko z panelu sa dá urobiť aj cez API.' },
      { q: 'Kde vidím, ktoré krajiny sú dostupné?', a: 'V paneli pri vytváraní prístupu. Zoznam sa zobrazuje živo a môže sa meniť.' },
      { q: 'Ak niečo nefunguje, na koho sa obrátiť?', a: 'Napíšte tiket v paneli. Odpoveď prichádza od človeka a je po anglicky.' },
    ],
  },
]
