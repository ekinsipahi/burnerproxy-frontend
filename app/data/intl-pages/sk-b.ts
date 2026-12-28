/**
 * Slovak pages, part B, for BurnerProxy (market `sk`, 2026-12-06): change of
 * IP (rotating and sticky), what a proxy is, anonymous surfing with the honest
 * account of what is kept, and the Slovakia country page. Prices, limits and
 * pool sizes come from sk-util.ts constants.
 */
import type { IntlPage } from '../intl-markets'
import { R, M, C, K, S, B, over, facts } from './sk-util'

// the lowest residential rate as a number, for the worked example (e.g. "$0.99" -> 0.99)
const rNum = Number(R.replace('$', ''))

export const SK_B: IntlPage[] = [
  {
    market: 'sk',
    slug: 'zmena-ip-adresy',
    group: 'rotating',
    nav: 'Zmena IP adresy',
    keywords: ['zmena ip adresy', 'zmenit ip adresu', 'zmeniť ip adresu', 'zmena ip', 'rotujúce proxy', 'rotujúca ip proxy', 'rotujúci proxy server'],
    title: 'Zmena IP adresy: rotácia alebo pevná relácia | BurnerProxy',
    description: `Zmena IP adresy pri každom novom spojení, alebo tá istá adresa až ${S} minút. Režim volíte pri zozname, cena za GB je rovnaká a platíte len za dáta.`,
    h1: 'Zmena IP adresy: nová adresa pri každom novom spojení',
    lead: `Zmena IP adresy znamená, že váš program pri každom spojení dostane inú adresu z poolu. Na BurnerProxy si zvolíte jeden z dvoch režimov: rotáciu, pri ktorej sa adresa mení pri každom novom spojení, alebo reláciu, pri ktorej zostane tá istá adresa až ${S} minút. Oba režimy stoja rovnako a platíte len za prenesené gigabajty.`,
    sections: [
      {
        h2: 'Rotujúce proxy: nová IP adresa pri každom novom spojení',
        html: `<p>Rotácia znamená, že každé nové spojenie odíde z inej adresy. Program o tom nemusí vedieť: nastavíte ho na jednu proxy a zvyšok rieši pool. Rotácia sa hodí na zber údajov z veľkého počtu stránok, kde je výhodnejšie rozdeliť požiadavky na viac adries.</p>
<p>Ľudia to hľadajú pod názvami „rotujúca IP proxy“ alebo „rotujúci proxy server“. Ide o ten istý riadok: zapnete rotáciu a každé nové spojenie dostane inú adresu.</p>`,
      },
      {
        h2: 'Relácia: rovnaká adresa do 120 minút',
        html: `<p>Pri relácii sa adresa drží pri vašom spojení od jednej minúty až po ${S} minút. Potom sa zmení. Hodí sa tam, kde web potrebuje rovnaké pripojenie počas prihlásenia, košíka alebo vyplnenia formulára.</p>
<p>Adresa nie je vaša výlučne. Pochádza zo spoločného poolu a na chvíľu ju držíte pri sebe. Pevnú adresu na dlhé obdobie nepredávame.</p>`,
      },
      {
        h2: 'Ako zmeniť IP adresu pri zozname',
        html: `<p>Ak chcete zmeniť IP adresu, nepotrebujete žiadnu inštaláciu. V programe nastavte proxy a v paneli zvoľte režim:</p>
<ol>
<li>Otvorte zoznam a zvoľte krajinu.</li>
<li>Zvoľte rotáciu, alebo reláciu a jej dĺžku do ${S} minút.</li>
<li>Skopírujte meno, heslo a port do programu.</li>
</ol>
<p>Zmena IP tak nevyžaduje úpravy kódu: stačí jedno nastavenie proxy a režim v zozname.</p>`,
      },
      {
        h2: 'Cena zmeny adresy',
        html: `<p>Režim nemení cenu. Rotácia aj relácia sú v rezidenčnom poolu od ${R} za GB. Pri menšom dobití je sadzba vyššia, sadzba klesá s väčším jednorazovým dobitím a raz dosiahnutá sa už nevracia späť. Celý cenník vidíte v paneli po registrácii.</p>`,
      },
      {
        h2: 'Kedy zmena adresy pomáha',
        html: `<ul>
<li>sledovanie cien v obchodoch, ktoré zobrazujú rozdielne ceny podľa krajiny,</li>
<li>kontrola výsledkov vyhľadávania v zvolenej krajine,</li>
<li>testovanie vlastnej aplikácie z viacerých adries,</li>
<li>skripty, ktoré zbierajú verejne dostupné údaje a potrebujú rozdeliť požiadavky.</li>
</ul>
<p>Ak si nie ste istí, ktorý typ adresy zvoliť, pozrite si <a href="/sk/rezidencny-proxy">rezidenčné proxy</a>, <a href="/sk/mobilny-proxy">mobilné proxy</a> alebo <a href="/sk/datacenter-proxy">datacentrum proxy</a>. Ak ešte neviete, čo proxy robí, začnite s <a href="/sk/co-je-proxy">čo je proxy</a>.</p>`,
      },
      {
        h2: 'Čo rotácia nezaručuje',
        html: `<p>Zmena adresy neznamená, že cieľový web váš prístup nebude vyhodnocovať. Web vidí len to, čo mu program pošle, a správanie cudzích stránok nesľubujeme. Ak potrebujete, aby sa adresa nemenila, vyberte si reláciu a dĺžku nastavte podľa úlohy. Pri anonymite čítajte aj <a href="/sk/anonymne-proxy">anonymné surfovanie</a>.</p>`,
      },
    ],
    faqs: [
      { q: 'Ako často sa IP adresa mení v rotácii?', a: `Pri rotácii dostane každé nové spojenie inú adresu z poolu. Pri relácii sa adresa mení až po čase, ktorý zvolíte, najviac po ${S} minútach.` },
      { q: 'Stojí rotácia viac ako relácia?', a: 'Nie. Oba režimy sú v rovnakej cene za gigabajt a režim volíte pri každom zozname.' },
      { q: 'Môžem režim nastaviť pre celý účet naraz?', a: 'Režim sa nastavuje pri každom zozname, nie pre celý účet. Ak chcete mať rotáciu aj reláciu, vytvorte dva zoznamy.' },
      { q: 'Prečo sa moja adresa nemenila?', a: 'Pri relácii sa adresa drží až do konca nastaveného času. Skontrolujte aj to, či program posiela požiadavky cez proxy a nie priamo.' },
      { q: 'Funguje zmena IP aj s SOCKS5?', a: 'Áno. Riadok prijíma HTTP, HTTPS aj SOCKS5 s menom a heslom. Chrome a Firefox sa však na SOCKS5 s heslom neprihlásia, preto v nich použite HTTP port, ktorý nájdete pri riadku v paneli.' },
      { q: 'Dá sa krajina zvoliť aj pri rotácii?', a: 'Áno. Krajinu nastavíte pri zozname a platí pre rotáciu aj reláciu. Mesto sa dá zvoliť v rezidenčnom poolu, ak ho pool pokrýva.' },
    ],
  },
  {
    market: 'sk',
    slug: 'co-je-proxy',
    group: 'guide-proxy',
    nav: 'Čo je proxy',
    keywords: ['co je proxy', 'co je proxy server', 'čo je proxy server', 'čo je proxy', 'čo je to proxy', 'čo sú proxy'],
    title: 'Čo je proxy server a na čo slúži | BurnerProxy',
    description: 'Čo je proxy: prostredník medzi vaším programom a webom. Vysvetlenie, na čo sa hodí, ako sa nastavuje a prečo platíte len za gigabajty, ktoré prenesiete.',
    h1: 'Čo je proxy: jednoducho a prakticky',
    lead: 'Proxy server je medzičlánok medzi vaším programom a webom. Program nepíše priamo na stránku, ale pošle požiadavku najprv proxy, a ten ju odošle ďalej pod svojou IP adresou. Táto stránka vysvetľuje, ako to funguje, na čo sa proxy používa a čo nerobí.',
    sections: [
      {
        h2: 'Čo je proxy server a ako pracuje',
        html: `<p>Proxy prijme spojenie od vášho programu a otvorí vlastné spojenie na cieľovú stránku. Odpoveď putuje späť tou istou cestou. Cieľová stránka teda vidí adresu proxy, nie adresu vášho počítača.</p>
<p>Odpoveď na otázku „čo je proxy server“ je jednoduchá: je to sprostredkovateľ. Vo vašom programe nastavíte tri údaje: adresu servera, port a prihlasovacie meno s heslom.</p>`,
      },
      {
        h2: 'Čo proxy nerobí',
        html: `<p>Proxy nešifruje vaše dáta. Ak web používa HTTPS, spojenie medzi prehliadačom a webom zostáva šifrované, ale samotné proxy šifrovanie nepridáva.</p>
<p>Nemení ani nastavenia prehliadača a nemení jeho odtlačok. Nie je to VPN. Pokrýva len program, v ktorom ho zapnete, a nie celý počítač.</p>`,
      },
      {
        h2: 'Čo sú proxy v praxi a na čo sa používajú',
        html: `<p>Čo sú proxy v praxi? Najčastejšie tam, kde treba vidieť stránku z inej krajiny alebo rozdeliť veľa požiadaviek na viac adries. Typické použitia sú tieto:</p>
<ul>
<li>kontrola cien a dostupnosti tovaru v inej krajine,</li>
<li>testovanie webu a aplikácií z viacerých adries,</li>
<li>skripty a nástroje, ktoré potrebujú meniť adresu,</li>
<li>čítanie verejných výsledkov vyhľadávania.</li>
</ul>`,
      },
      {
        h2: 'Technický príklad',
        html: `<p>Pre nástroj v termináli stačí jeden riadok. Údaje dosadíte v tvare používateľ:heslo@server:port, presné hodnoty nájdete v paneli pri riadku.</p>
<pre>curl -x http://POUZIVATEL:HESLO@SERVER:PORT https://example.com/</pre>`,
      },
      {
        h2: 'Ako vybrať typ proxy',
        html: `<p>Typ proxy volíte podľa toho, čo očakáva cieľový web. Domáce adresy nájdete v <a href="/sk/rezidencny-proxy">rezidenčnom poole</a>, adresy operátorov v <a href="/sk/mobilny-proxy">mobilnom poole</a> a serverové adresy v <a href="/sk/datacenter-proxy">datacentrum proxy</a>. Ak potrebujete meniť adresu, pozrite si <a href="/sk/zmena-ip-adresy">zmenu IP adresy</a>.</p>`,
      },
      {
        h2: 'Ako začať',
        html: `<ol>
<li>Založte si účet e-mailom a heslom.</li>
<li>Dobite kredit kryptomenou od ${C} alebo kartou od ${K}. Pri prvom dobití pridáme ${B} navyše.</li>
<li>Otvorte riadok, zvoľte krajinu a režim.</li>
</ol>
<p>Kredit nemá dátum expirácie a nič sa neobnovuje automaticky.</p>`,
      },
    ],
    faqs: [
      { q: 'Čo je proxy server v jednej vete?', a: 'Je to sprostredkovateľ, ktorý posiela vaše požiadavky na web svojou IP adresou.' },
      { q: 'Je proxy to isté ako VPN?', a: 'Nie. VPN zvyčajne smeruje premávku celého zariadenia a proxy pokrýva len program, v ktorom ho nastavíte.' },
      { q: 'Šifruje proxy moje spojenie?', a: 'Nie. Samotné proxy šifrovanie nepridáva. HTTPS spojenie k webu zostáva šifrované tak ako predtým.' },
      { q: 'Potrebujem programátorské znalosti?', a: 'Nie. Stačí nastaviť adresu, port a prihlasovacie údaje v programe. Technický príklad na tejto stránke je určený pre tých, ktorí pracujú v príkazovom riadku.' },
      { q: 'Vidí stránka moju pôvodnú adresu?', a: 'Ak program posiela všetko cez proxy, cieľový web sa pozerá na jeho adresu.' },
      { q: 'Čo je to proxy, keď ho chcem len vyskúšať?', a: `Proxy je riadok s prihlasovacími údajmi, ktorý používate v programe. Na začiatok stačí dobitie od ${C} kryptou alebo od ${K} kartou.` },
    ],
  },
  {
    market: 'sk',
    slug: 'anonymne-proxy',
    group: 'anonymous',
    nav: 'Anonymné surfovanie',
    keywords: ['anonymné surfovanie', 'anonymne surfovanie', 'anonymne proxy', 'proxy bez registrácie', 'anonymné proxy'],
    title: 'Anonymné surfovanie cez proxy: čo sa ukladá | BurnerProxy',
    description: 'Anonymné surfovanie cez proxy: účet stačí s e-mailom, bez dokladov. Vysvetľujeme presne, čo sa ukladá a čo proxy skrýva a čo nie.',
    h1: 'Anonymné surfovanie cez proxy: čo presne platí',
    lead: 'Anonymné surfovanie cez proxy znamená, že cieľový web vidí adresu proxy, nie adresu vášho počítača. Registrácia nevyžaduje doklady, selfie ani telefónne číslo. Čo sa ukladá, je tu vymedzené presne. Nižšie je napísané aj to, čo proxy neskryje.',
    sections: [
      {
        h2: 'Čo proxy skryje a čo nie',
        html: `<p>Proxy skryje IP adresu vášho počítača pred webom, na ktorý sa pripájate. Pri anonymnom surfovaní je to hlavný rozdiel oproti priamemu pripojeniu. Ostatné veci zostávajú takto:</p>
<ul>
<li>obsah vašich dát a formulárov proxy nešifruje,</li>
<li>nastavenia prehliadača a jeho odtlačok sa nemenia,</li>
<li>pokrýva len program, v ktorom proxy zapnete,</li>
<li>nie je to VPN, takže zvyšok zariadenia zostáva bez zmeny.</li>
</ul>`,
      },
      {
        h2: 'Čo sa ukladá a čo nie',
        html: `<p>Ukladáme e-mail, spotrebu v gigabajtoch pri každom riadku a záznamy o dobitiach. Tieto údaje potrebujeme na účet a doklady o platbách.</p>
<p>Navštívené stránky neukladáme. Obsah prenosu neukladáme. Meno a heslo k riadku patria len vám.</p>`,
      },
      {
        h2: 'Proxy bez registrácie?',
        html: `<p>Proxy bez registrácie u nás neexistuje. Účet je potrebný, ale stačí e-mail a heslo. Doklad, selfie ani telefónne číslo sa nepýtajú, a to pri žiadnej sume dobitia.</p>`,
      },
      {
        h2: 'Anonymné proxy v bežnej praxi',
        html: `<p>Anonymné proxy sa používajú hlavne vtedy, keď nechcete, aby webu zostala viditeľná vaša domáca adresa. Ľudia ich využívajú pri testovaní, pri kontrole obsahu v inej krajine alebo pri práci s verejnými údajmi. Ak chcete meniť adresu, pozrite si <a href="/sk/zmena-ip-adresy">zmenu IP adresy</a>. Ak potrebujete adresy domácností, ponuka <a href="/sk/rezidencny-proxy">rezidenčné proxy</a> je tá správna.</p>`,
      },
      {
        h2: 'Nastavenie v prehliadači',
        html: `<p>Prehliadač nastavte na proxy v jeho sieťových voľbách alebo cez rozšírenie. Pri SOCKS5 s heslom v ňom použite HTTP port riadku. Porty aj údaje nájdete v paneli, ktorý sa otvorí po vytvorení riadku.</p>
<p>Proxy sa zapína len pre prehliadač, ktorý ju dostane. Ostatné aplikácie v počítači zostávajú bez zmeny, ak ich nenastavíte samostatne.</p>`,
      },
    ],
    faqs: [
      { q: 'Je anonymné surfovanie cez proxy úplne skryté?', a: 'Nie. Cieľový web vidí adresu proxy. Vašu IP adresu nevidí, ale proxy nešifruje obsah a nemení odtlačok prehliadača.' },
      { q: 'Ukladá BurnerProxy moje navštívené stránky?', a: 'Nie. Ukladáme e-mail, spotrebu v GB a záznamy o dobitiach. Navštívené stránky ani obsah prenosu nie.' },
      { q: 'Potrebujem doklady, aby som si založil účet?', a: 'Nie. Stačí e-mail a heslo, bez občianskeho preukazu, selfie a telefónneho čísla, pri každej sume dobitia.' },
      { q: 'Je proxy to isté ako VPN?', a: 'Nie. VPN zvyčajne smeruje premávku celého zariadenia, proxy pokrýva iba jednu aplikáciu.' },
      { q: 'Dá sa proxy bez registrácie použiť?', a: 'Účet je potrebný. Stačí e-mail a heslo, a potom je riadok v paneli pripravený okamžite.' },
    ],
  },
  {
    market: 'sk',
    slug: 'proxy-slovensko',
    group: 'geo-sk',
    nav: 'Proxy Slovensko',
    keywords: ['proxy slovensko', 'slovenska ip adresa', 'slovenská ip proxy', 'slovenská ip', 'proxy slovensko ip'],
    title: 'Proxy Slovensko: slovenské IP adresy podľa miest | BurnerProxy',
    description: `Proxy Slovensko: slovenská IP adresa pre rotáciu alebo reláciu, mobilné adresy 4G a 5G a platba len za GB. Mestá v selektore a dobitie kryptou aj kartou.`,
    h1: 'Proxy Slovensko: slovenská IP adresa pre každý zoznam',
    lead: `Proxy Slovensko znamená riadok, ktorého IP adresa patrí do Slovenska. Krajinu zvolíte pri zozname, režim nastavíte podľa úlohy a platíte len za gigabajty. V poolu je ${over('SK')} IP adries a k dispozícii sú aj mobilné adresy operátorov.`,
    sections: [
      {
        h2: 'Prečo slovenská IP adresa',
        html: `<p>Ceny, dostupnosť a reklama na slovenských stránkach sa často menia podľa toho, odkiaľ návštevník prichádza. Porovnávač cien Heureka.sk, inzeráty na Bazos.sk, výsledky vyhľadávania na Zoznam.sk či google.sk ukážu inú situáciu, ak sa na ne pozeráte z iného miesta.</p>
<p>Ľudia to hľadajú ako „slovenská ip proxy“ alebo „proxy slovensko ip“. Slovenská adresa vám dá obraz, aký má domáci používateľ pred obrazovkou.</p>`,
      },
      {
        h2: 'Rotácia alebo relácia pre Slovensko',
        html: `<p>V rezidenčnom poolu pre Slovensko zvolíte rotáciu, pri ktorej každé nové spojenie dostane inú adresu. Alebo reláciu, ktorá držie jednu adresu od 1 minúty až po ${S} minút. Režim sa nastavuje pri zozname, takže jeden účet môže mať oba typy naraz.</p>`,
      },
      {
        h2: 'Mestá v selektore',
        html: `<p>V selektore sú tieto mestá: Bratislava, Košice, Žilina, Nitra, Prešov, Banská Bystrica, Trnava, Poprad, Ružomberok a Trebišov. Mesto sa uplatní tam, kde ho rezidenčný pool pokrýva. V malých mestách môže byť v danú chvíľu adries málo, takže pri väčšom objeme zvoľte celú krajinu.</p>`,
      },
      {
        h2: 'Mobilné adresy na Slovensku',
        html: `<p>Mobilné adresy operátorov 4G a 5G pre Slovensko existujú. Nový mobilný riadok sa otvorí, keď je na účte približne 1 GB mobilného kreditu. Mobilný kredit sa účtuje od ${M} za GB.</p>`,
      },
      {
        h2: 'Príklad výpočtu',
        html: `<p>Ak by ste celých 10 GB preniesli pri najnižšej sadzbe ${R} za GB, zaplatili by ste $${(10 * rNum).toFixed(2)}. Pri menšom dobití je sadzba za gigabajt vyššia, takže skutočná suma môže byť väčšia. Presnú sadzbu vidíte v paneli pri vytváraní zoznamu.</p>`,
      },
      {
        h2: 'Čo pre Slovensko nesľubujeme',
        html: `<p>Serverový pool pre Slovensko nesľubujeme. Jeho dostupnosť sa ukáže v paneli pri vytváraní zoznamu, a ak sa tam nezobrazí, nemáme ho na tejto krajine. Za dostupnosť a kvalitu cieľových stránok nič nesľubujeme.</p>
<p>Ak sa chcete najprv zorientovať v pojmoch, začnite s <a href="/sk/co-je-proxy">čo je proxy</a>. Typ adries porovnáte na stránkach <a href="/sk/rezidencny-proxy">rezidenčné proxy</a> a <a href="/sk/mobilny-proxy">mobilné proxy</a>.</p>`,
      },
    ],
    faqs: [
      { q: 'Môžem na Slovensku kúpiť proxy bez dokladov?', a: 'Áno. Registrácia potrebuje len e-mail a heslo. Nepýta sa doklad, selfie ani telefónne číslo, pri žiadnej sume.' },
      { q: 'Je v poolu aj mobilná slovenská IP?', a: `Áno, mobilné adresy operátorov pre Slovensko sú k dispozícii. Mobilný riadok sa otvára od približne 1 GB kreditu, od ${M} za GB.` },
      { q: 'Môžem si vybrať konkrétne mesto, napríklad Žilinu?', a: 'Áno, v rezidenčnom poolu je Žilina v selektore spolu s ďalšími mestami. V malých mestách môže byť adries v danú chvíľu málo.' },
      { q: 'Je to rotujúca alebo stála IP?', a: `Obe možnosti. Pri rotácii sa adresa mení pri každom novom spojení. Pri relácii sa jedna adresa drží od 1 do ${S} minút. Stálu adresu na mesiace nepredávame.` },
      { q: 'Aká je cena za slovenskú IP?', a: `Platíte za gigabajt, nie za adresu. Najnižšia sadzba je ${R} za GB v rezidenčnom poolu a ${M} za GB v mobilnom. Pri menšom dobití je sadzba vyššia.` },
      { q: 'Dá sa režim zmeniť aj neskôr?', a: 'Režim sa nastavuje pri zozname. Ak chcete iný režim, vytvorte nový zoznam s požadovanou dĺžkou relácie.' },
    ],
  },
]
