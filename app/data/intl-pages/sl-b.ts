/**
 * Slovenian pages, part B for BurnerProxy (market `sl`, 2026-12-06): the
 * SOCKS5 page (with the Telegram section) and the Slovenia country page.
 * Prices, limits and the 3-D Secure note come from sl-util.ts constants; no
 * IP count is given for Slovenia, because the pool size is not published.
 */
import type { IntlPage } from '../intl-markets'
import { B, C, D, K, M, R, S, facts } from './sl-util'

// 10 GB at the lowest residential rate, worked out from the util constant
const TEN_GB = (Number(R.slice(1)) * 10).toFixed(2)

export const SL_B: IntlPage[] = [
  {
    market: 'sl',
    slug: 'socks5-proxy',
    group: 'socks5',
    nav: 'SOCKS5 proxy',
    pool: 'datacenter',
    keywords: [
      'socks5 proxy',
      'socks5 proksi',
      'kupiti socks5 proxy',
      'telegram proxy',
      'proxy za telegram',
      'proksi za telegram',
    ],
    title: 'SOCKS5 proxy s geslom: nastavitev in Telegram | BurnerProxy',
    description: `SOCKS5 proxy z uporabniškim imenom in geslom za vsak program, tudi za Telegram. Rotacija ali lepljiva seja, plačilo samo za porabljene GB, prijava z e-pošto.`,
    h1: 'SOCKS5 proxy z uporabniškim imenom in geslom',
    lead: `SOCKS5 proxy pošlje povezave vašega programa prek IP-ja, ki ga izberete po državi. Vsaka linija ima svoje uporabniško ime in geslo, naslov strežnika in vrata pa najdete v nadzorni plošči. Na tej strani je razloženo, kako SOCKS5 deluje, kako ga nastavite v programu in v Telegramu ter kaj storiti, ko brskalnik zavrne geslo.`,
    sections: [
      {
        h2: 'Kaj pomeni SOCKS5 proxy',
        html: `<p>SOCKS5 je protokol za posredovanje omrežnega prometa. Program pošlje povezavo proxyju, ta jo odpre proti cilju in vrne odgovor. Zato protokol ni vezan na eno vrsto programa: deluje z brskalnikom, skripto, orodjem za zbiranje podatkov, odjemalcem za e-pošto ali aplikacijo za sporočila.</p>
<p>Vsaka naša linija deluje prek HTTP, HTTPS in SOCKS5, vsaka z uporabniškim imenom in geslom. Če program SOCKS5 podpira, ga nastavite na ta protokol. Če ga ne, izberite HTTP ali HTTPS na istem naslovu.</p>
<p>Proxy ne šifrira prometa in ne spreminja prstnega odtisa brskalnika. Deluje samo v programu, v katerem ga nastavite. Šifriranje do cilja zagotovi naslov, ki se začne s https. Uporabniško ime in geslo vidite samo vi, za povezavo pa ni treba dodajati vašega IP-ja v seznam dovoljenih.</p>`,
      },
      {
        h2: 'Brez seznama IP-jev in brez omejitve povezav',
        html: `<p>Pri nas seznama dovoljenih IP-jev ni. Program se prijavi z uporabniškim imenom in geslom iz linije, zato prijava deluje od koder koli, kjer je program nastavljen.</p>
<p>Omejitve števila sočasnih povezav tudi ni. Več programov lahko uporablja isto linijo hkrati, na primer orodje za zbiranje podatkov in brskalnik za pregled rezultatov. Cena se pri tem ne spreminja, računa se samo prenesen gigabajt.</p>`,
      },
      {
        h2: 'Nastavitev SOCKS5 proxyja v programu',
        html: `<p>Iz nadzorne plošče potrebujete pet podatkov: vrsto (SOCKS5), naslov strežnika, vrata, uporabniško ime in geslo. Naslov strežnika in vrata sta zapisana ob vsaki liniji. Vnesite jih v ustrezna polja programa.</p>
<p>V ukazni vrstici lahko isto povezavo zapišete takole:</p>
<pre>curl -x socks5h://UPORABNIK:GESLO@NASLOV_STREZNIKA:VRATA https://example.com</pre>
<p>Oznaka socks5h pomeni, da ime gostitelja razreši strežnik proxyja, ne vaš računalnik. Zamenjajte štiri označena mesta z vrednostmi s svoje linije.</p>`,
      },
      {
        h2: 'Telegram proxy: SOCKS5 v aplikaciji',
        html: `<p>Veliko ljudi išče »proxy za telegram« ali »proksi za telegram«. Nastavitve proxyja v Telegramu sprejmejo SOCKS5 z uporabniškim imenom in geslom. Izberete SOCKS5 in vnesete naslov strežnika, vrata, uporabniško ime in geslo iz nadzorne plošče.</p>
<p>Proxy pomeni, da aplikacija povezave odpira prek IP-ja v državi, ki ste jo izbrali. Ne pomeni, da je račun zavarovan ali da ga ne bodo omejili. Pravila in odločitve o računih so v rokah Telegrama, ne proxyja.</p>
<p>Nastavitev velja za namizno aplikacijo in za telefon. Če povezava ne deluje, preverite, ali je izbran SOCKS5 in ali sta uporabniško ime in geslo prepisana brez presledkov.</p>`,
      },
      {
        h2: 'Brskalnik: Chrome in Firefox ne sprejmeta gesla na SOCKS5',
        html: `<p>Chrome in Firefox se z geslom ne moreta prijaviti na SOCKS5 proxy. Če ju nastavite na SOCKS5, bo povezava zavrnjena. Za brskalnik izberite HTTP proxy in uporabite HTTP vrata iste linije. Najdete jih na nadzorni plošči ob isti liniji.</p>
<p>Uporabniško ime, geslo in izbira države ostanejo enaki kot pri SOCKS5. Za programe, ki SOCKS5 podpirajo, ostanite pri SOCKS5, za brskalnik pa uporabite HTTP.</p>`,
      },
      {
        h2: 'Kupiti socks5 proxy: plačilo po GB',
        html: `<p>Ljudje iščejo »socks5 proksi« in »kupiti socks5 proxy«. Pri nas je postopek preprost: dodate sredstva na račun, odprete linijo in plačate samo prenesene gigabajte. Naročnine ni.</p>
<p>Najnižje cene na GB so: rezidenčni ${R}, mobilni ${M} in serverski ${D}. Vrsto IP-ja izberete za vsak seznam posebej, SOCKS5 pa je le protokol, ki ga vsi trije bazeni uporabljajo. Za domače priključke glejte <a href="/sl/rezidencni-proxy">rezidenčni proxy</a>, za operaterske naslove <a href="/sl/mobilni-proxy-4g">mobilni proxy 4G</a> in za strežniške naslove <a href="/sl/datacenter-proxy">datacenter proxy</a>.</p>
<p>Cena na GB pada z večjimi polnitvami in je odvisna od največje posamezne polnitve. Nižja cena, ko jo dosežete, ostane. Kriptovalute so na voljo od ${C}, plačilo s kartico od ${K} (s 3-D Secure). Prva polnitev dobi ${B} dodatnega kredita. Kredit ne poteče.</p>`,
      },
    ],
    faqs: [
      {
        q: 'Ali SOCKS5 proxy šifrira promet?',
        a: 'Ne. Proxy ne šifrira prometa in ne spreminja prstnega odtisa brskalnika. Za šifrirano povezavo do strani uporabljajte naslove, ki se začnejo s https.',
      },
      {
        q: 'Zakaj brskalnik zavrne SOCKS5 z geslom?',
        a: 'Chrome in Firefox se z geslom na SOCKS5 proxy ne moreta prijaviti. V brskalniku uporabite HTTP vrata iste linije z nadzorne plošče.',
      },
      {
        q: 'Ali moram svoj IP dodati v seznam dovoljenih?',
        a: 'Ne. Pri nas seznama dovoljenih IP-jev ni. Povezavo varujeta uporabniško ime in geslo.',
      },
      {
        q: 'Ali lahko isto linijo uporabljam v več programih hkrati?',
        a: 'Da. Omejitve števila sočasnih povezav ni. Vsak program nastavite z istim naslovom, vrati, uporabniškim imenom in geslom.',
      },
      {
        q: 'Ali kupim stalen IP za SOCKS5?',
        a: `Ne. Statičnih ali namenskih IP-jev ne prodajamo. Lepljiva seja drži isti naslov največ ${S} minut.`,
      },
      {
        q: 'Katere podatke hranite?',
        a: 'Hranimo e-poštni naslov, porabljene GB po liniji in zneske polnitev. Obiskanih strani in vsebine ne hranimo. Za registracijo ne potrebujete dokumenta, selfija ali telefonske številke, ne glede na znesek.',
      },
      {
        q: 'V katerem jeziku je podpora?',
        a: 'Zahtevke pošljete prek nadzorne plošče. Odgovarjajo ljudje, v angleščini.',
      },
    ],
  },
  {
    market: 'sl',
    slug: 'proxy-slovenija',
    group: 'geo-si',
    nav: 'Proxy Slovenija',
    keywords: [
      'proxy slovenija',
      'slovenski proxy',
      'proksi slovenija',
      'proxy za slovenijo',
      'proxy ip slovenija',
      'proksi ip slovenija',
    ],
    title: 'Proxy Slovenija: slovenski IP-ji za vaš program | BurnerProxy',
    description: `Proxy Slovenija z rezidenčnimi in mobilnimi IP-ji v Ljubljani, Mariboru, Celju, Ptuju in Slovenj Gradcu. Plačilo po GB, rotacija ali lepljiva seja.`,
    h1: 'Proxy Slovenija: slovenski IP-ji po GB',
    lead: `Proxy Slovenija pomeni, da se vaša povezava v spletu pokaže z IP-jem iz Slovenije. Za Slovenijo so na voljo rezidenčni in mobilni bazen, izbirate lahko rotacijo ali lepljivo sejo, plačilo pa je po GB. Števila slovenskih IP-jev ne objavljamo, zato ga tukaj ne navajamo.`,
    sections: [
      {
        h2: 'Zakaj slovenski IP-ji',
        html: `<p>Nekatere strani pokažejo drugačno vsebino glede na državo obiska. Oglasi na Bolha.com, ponudba v spletni trgovini Mimovrste ali rezultati na Google.si se lahko razlikujejo od tistih, ki jih vidi uporabnik iz tujine. Slovenski IP vam pomaga ta pogled preveriti, brez potovanja v državo.</p>
<p>Ljudje pri iskanju pišejo »proxy ip slovenija«, »proksi ip slovenija«, »proxy za slovenijo« in »proksi slovenija«, ki pomenijo isto. Pri nas je to ena ponudba, ne štiri različne.</p>
<p>Pregled ali testiranje je namen. Ne obljubljamo, da bo vsaka stran pokazala enako kot pri domačem uporabniku.</p>`,
      },
      {
        h2: 'Slovenski proxy: rezidenčni in mobilni',
        html: `<p>Državo izberete pri ustvarjanju linije, enako kot pri drugih državah. Rezidenčni bazen dobi IP-je domačih priključkov; podrobnosti so na strani <a href="/sl/rezidencni-proxy">rezidenčni proxy</a>. Mobilni bazen dobi naslove operaterjev 4G in 5G, več je na strani <a href="/sl/mobilni-proxy-4g">mobilni proxy 4G</a>.</p>
<p>Rotacija da nov IP ob vsaki zahtevi. Lepljiva seja drži isti naslov od 1 minute do ${S} minut. Obe možnosti stanejo enako, izbirate ju za vsak seznam posebej.</p>`,
      },
      {
        h2: 'Proxy Slovenija po mestih',
        html: `<p>V izbiri so Ljubljana, Maribor, Celje, Ptuj in Slovenj Gradec. Mesto se izbere v rezidenčnem bazenu, kjer je mesto pokrito. V manjših mestih je v danem trenutku lahko na voljo manj IP-jev. Če mesto ni nujno, izberite samo državo.</p>
${facts([
  ['Država', 'Slovenija'],
  ['Mesta v izboru', 'Ljubljana, Maribor, Celje, Ptuj, Slovenj Gradec'],
  ['Mobilni bazen', 'da'],
  ['Najdaljša lepljiva seja', `${S} minut`],
  ['Najnižja cena, rezidenčni IP', `${R} za GB`],
])}`,
      },
      {
        h2: 'Plačilo po GB za Slovenijo',
        html: `<p>Plačate samo prenesene gigabajte. Pri najnižji ceni rezidenčnega IP-ja ${R} za GB stane 10 GB $${TEN_GB}. Mobilni IP se začne pri ${M} za GB. Ob manjši začetni polnitvi bo cena na GB višja.</p>
<p>Kriptovalute so na voljo od ${C}. S kartico lahko polnite od ${K} naprej, s 3-D Secure. Prva polnitev dobi ${B} dodatnega kredita. Kredit ne poteče in naročnine ni. Če za Slovenijo iščete SOCKS5, si oglejte <a href="/sl/socks5-proxy">socks5 proxy</a>, za splošne cene pa <a href="/sl/kupi-proxy">kupi proxy</a>.</p>`,
      },
      {
        h2: 'Prijava in podatki',
        html: `<p>Za prijavo potrebujete e-poštni naslov in geslo. Dokumenta, selfija in telefonske številke ne zahtevamo, ne glede na znesek. Hranimo e-pošto, porabo GB po liniji in polnitve. Obiskanih strani in vsebine ne hranimo.</p>`,
      },
    ],
    faqs: [
      {
        q: 'Koliko slovenskih IP-jev imate?',
        a: 'Števila slovenskih IP-jev ne objavljamo, zato ga na tej strani ne navajamo.',
      },
      {
        q: 'Ali imate mobilni proxy v Sloveniji?',
        a: `Da, za Slovenijo obstaja mobilni bazen z naslovi 4G in 5G. Novo mobilno linijo odprete, ko je na računu približno 1 GB mobilnega kredita.`,
      },
      {
        q: 'Ali lahko izberem točno mesto?',
        a: 'Mesto izberete v rezidenčnem bazenu, kjer je pokrito. Izbira je Ljubljana, Maribor, Celje, Ptuj in Slovenj Gradec. V manjših mestih je v danem trenutku lahko na voljo manj IP-jev.',
      },
      {
        q: 'Ali za Slovenijo dobim serverske IP-je?',
        a: 'Serverske pokritosti za Slovenijo ne obljubljamo. Pokritost po državah se pokaže, ko ustvarite seznam.',
      },
      {
        q: 'Ali dobim stalen slovenski IP?',
        a: `Ne. Statičnih ali namenskih IP-jev ne prodajamo. Lepljiva seja drži isti naslov največ ${S} minut.`,
      },
      {
        q: 'Kako plačam iz Slovenije?',
        a: 'S kartico ali s kriptovalutami. Drugih načinov plačila ne ponujamo.',
      },
    ],
  },
]
