/**
 * Malay pages of BurnerProxy, part A (market `ms`): buying, the three pools,
 * anonymity, a plain-words guide, scraping and Malaysia. Figures come from ms-util.ts.
 */
import type { IntlPage } from '../intl-markets'
import { R, M, D, C, K, S, over, facts } from './ms-util'

const num = (s: string) => Number(s.replace('$', ''))
const cost = (gb: number, rate: string) => `$${(gb * num(rate)).toFixed(2)}`

export const MS_A: IntlPage[] = [
  {
    market: 'ms',
    slug: 'beli-proxy',
    group: 'home',
    nav: 'Beli proxy',
    pool: 'datacenter',
    keywords: ['beli proxy', 'jual proxy', 'pelayan proksi', 'cara beli proxy', 'beli proksi', 'beli proxy Malaysia', 'beli proxy dengan kripto', 'proxy kripto'],
    title: 'Beli proxy: bayar ikut GB, daftar dengan e-mel | BurnerProxy',
    description: `Beli proxy kediaman, mudah alih atau datacenter dengan satu baki. Daftar guna e-mel sahaja, isi baki dengan kad atau kripto dan bayar ikut GB.`,
    h1: 'Beli proxy: satu baki, tiga jenis, bayar ikut GB',
    lead: `Anda mengisi baki dalam dolar AS, kemudian membuka talian proksi daripada mana-mana satu daripada tiga kolam: kediaman, mudah alih atau datacenter. Pendaftaran hanya memerlukan e-mel dan kata laluan. Tiada langganan, dan baki anda tidak luput.`,
    sections: [
      {
        h2: 'Apa yang anda dapat apabila anda beli proxy',
        html: `<p>Ramai yang menaip "jual proxy" kerana mahukan satu alamat IP untuk dipegang sendiri. Perkhidmatan ini tidak berjalan begitu. Anda tidak menyewa satu mesin. Anda mendapat log masuk ke sebuah pelayan proksi yang menghantar trafik anda keluar melalui alamat dari kolam yang anda pilih.</p>
<p>Alamat itu datang daripada kolam yang dikongsi. Dalam mod berputar, alamat bertukar pada setiap permintaan. Dalam sesi lekat, satu alamat dipegang antara seminit hingga ${S} minit. Nama pengguna dan kata laluan talian adalah milik anda seorang.</p>
<p>Ini bukan senarai alamat yang dimuat turun dan bukan aplikasi untuk telefon. Ia sesuai untuk alat, skrip dan automasi yang anda jalankan sendiri. Tapak ini tersedia dalam bahasa Inggeris juga, jika anda lebih selesa begitu.</p>`,
      },
      {
        h2: 'Cara beli proxy dalam empat langkah',
        html: `<ol>
<li>Buat akaun dengan e-mel dan kata laluan. Tiada kad pengenalan, swafoto atau nombor telefon.</li>
<li>Isi baki dengan kripto mulai ${C}, atau dengan kad mulai ${K}.</li>
<li>Buka talian di papan pemuka dan pilih negara, putaran atau sesi lekat, serta protokol.</li>
<li>Salin hos, port, nama pengguna dan kata laluan ke alat anda.</li>
</ol>
<p>Setiap talian boleh digunakan melalui HTTP, HTTPS dan SOCKS5. Tiada senarai IP yang dibenarkan dan tiada had sambungan serentak. Terdapat juga API untuk apa sahaja yang boleh dibuat di papan pemuka.</p>`,
      },
      {
        h2: 'Beli proksi kediaman, mudah alih atau datacenter',
        html: `<p>Pilih ikut apa yang tapak sasaran jangka akan datang:</p>
<ul>
<li><a href="/ms/proksi-kediaman">Proksi kediaman</a>: alamat sambungan rumah, dari ${R} setiap GB.</li>
<li><a href="/ms/proksi-mudah-alih">Proksi mudah alih</a>: alamat operator 4G dan 5G, dari ${M} setiap GB.</li>
<li><a href="/ms/proksi-datacenter">Proksi datacenter</a>: alamat pelayan, dari ${D} setiap GB.</li>
</ul>
<p>Harga di atas ialah kadar terendah. Kadar bagi setiap GB turun apabila isi baki tunggal anda terbesar menjadi lebih besar, dan kadar yang sudah dicapai tidak naik semula. Jadual penuh ada di papan pemuka selepas anda mendaftar.</p>`,
      },
      {
        h2: 'Beli proxy Malaysia dan negara lain',
        html: `<p>Negara boleh dipilih dalam setiap kolam, dan bandar boleh dipilih dalam kolam kediaman di tempat yang dilindungi. Jika anda mahu beli proxy Malaysia untuk melihat harga di kedai atas talian tempatan, baca halaman <a href="/ms/proksi-malaysia">proksi Malaysia</a>. Secara keseluruhan terdapat lebih daripada 26 juta IP di lebih daripada 180 negara.</p>
<p>Anda baru dengan topik ini? Mulakan dengan <a href="/ms/apa-itu-proxy">apa itu proxy</a> dalam bahasa mudah.</p>`,
      },
      {
        h2: 'Beli proxy dengan kripto atau kad',
        html: `<p>Jika anda mahu beli proxy dengan kripto, syiling yang diterima ialah Bitcoin, Monero, USDT (TRC20 atau ERC20), Ethereum, Litecoin, USDC dan Solana. Isi baki kripto bermula ${C} pada setiap kali. Kad bermula ${K} dengan pengesahan 3-D Secure. Dompet disimpan dalam dolar AS.</p>
<p>Orang yang mencari proxy kripto biasanya mahukan pendaftaran yang ringkas. Kami hanya menyimpan e-mel, jumlah GB bagi setiap talian dan rekod isi baki. Laman yang anda lawati dan kandungannya tidak disimpan. Lihat juga <a href="/ms/proksi-anonim">proksi anonim</a>.</p>`,
      },
      {
        h2: 'Cara pengebilan',
        html: `<p>Anda membayar bagi setiap GB yang digunakan, tidak lebih. Setiap GB dibayar, jadi tiada pelan tanpa had dan tiada sewa bulanan. Tiada apa yang diperbaharui sendiri. Baki anda kekal sehingga anda menggunakannya, dan ia tidak luput.</p>`,
      },
    ],
    faqs: [
      { q: 'Di mana boleh beli proxy tanpa dokumen pengenalan?', a: `Di sini. Akaun dibuka dengan e-mel sahaja, dan baki boleh diisi dengan kripto mulai ${C}. Tiada kad pengenalan, swafoto atau nombor telefon diminta pada mana-mana jumlah.` },
      { q: 'Bagaimana cara beli proxy jika saya pengguna baru?', a: 'Daftar, isi baki, buka talian di papan pemuka dan salin log masuk ke alat anda. Keseluruhan proses mengambil masa beberapa minit, kecuali menunggu pengesahan bayaran kripto di rangkaian.' },
      { q: 'Adakah ada langganan bulanan?', a: 'Tidak. Tiada langganan dan tiada tempoh sewa. Anda membayar bagi setiap GB yang digunakan dan baki tidak luput.' },
      { q: 'Boleh saya beli proksi dengan alamat tetap milik saya sahaja?', a: `Tidak. Alamat diambil daripada kolam yang dikongsi. Sesi lekat memegang satu alamat sehingga ${S} minit, tetapi ia bukan alamat eksklusif.` },
      { q: 'Berapa harga bagi setiap GB?', a: `Dari ${R} untuk kediaman, dari ${M} untuk mudah alih dan dari ${D} untuk datacenter. Kadar turun apabila isi baki tunggal terbesar anda bertambah.` },
      { q: 'Adakah sokongan dalam bahasa Melayu?', a: 'Tiket dihantar melalui papan pemuka dan dijawab oleh manusia dalam bahasa Inggeris.' },
    ],
  },
  {
    market: 'ms',
    slug: 'proksi-kediaman',
    group: 'residential',
    nav: 'Proksi kediaman',
    pool: 'residential',
    keywords: ['residential proxy', 'rotating residential proxy', 'proksi kediaman', 'proxy kediaman Malaysia', 'beli residential proxy', 'ip kediaman'],
    title: 'Residential proxy: IP kediaman bayar ikut GB | BurnerProxy',
    description: `Residential proxy dengan alamat sambungan rumah di lebih 180 negara. Putaran pada setiap permintaan atau sesi lekat, bayar ikut GB dari ${R}.`,
    h1: 'Residential proxy: alamat rumah, bayar ikut GB',
    lead: `Proksi kediaman menghantar trafik anda keluar melalui alamat sambungan internet rumah. Bagi tapak, permintaan anda kelihatan seperti datang daripada pengguna biasa di negara yang anda pilih. Harga bermula ${R} setiap GB dan setiap GB dibayar.`,
    sections: [
      {
        h2: 'Apa itu residential proxy',
        html: `<p>Istilah residential proxy merujuk kepada alamat IP yang diberikan oleh penyedia internet kepada rumah. Ia berbeza daripada alamat pelayan di pusat data, kerana julat alamat rumah dikaitkan dengan pelanggan biasa.</p>
<p>Orang menaip "proksi kediaman" atau "ip kediaman" untuk perkara yang sama. Di sini, anda tidak membeli satu alamat. Anda mendapat log masuk ke kolam, dan alamat diambil daripadanya mengikut tetapan talian anda.</p>`,
      },
      {
        h2: 'Rotating residential proxy atau sesi lekat',
        html: `<p>Rotating residential proxy memberi alamat baharu pada setiap permintaan. Cara ini sesuai untuk menyemak banyak halaman, harga atau hasil carian tanpa mengulang alamat yang sama.</p>
<p>Sesi lekat pula memegang satu alamat dari seminit hingga ${S} minit. Gunakannya apabila tugas anda perlu kekal pada satu alamat, seperti log masuk yang diikuti beberapa langkah. Kedua-dua mod berharga sama dan dipilih semasa anda membuat talian.</p>
<p>Untuk kerja pengikisan data yang lebih panjang, lihat <a href="/ms/proksi-scraping">proksi untuk scraping</a>.</p>`,
      },
      {
        h2: 'Proxy kediaman Malaysia dan negara lain',
        html: `<p>Pilihan negara ada dalam setiap kolam. Bandar boleh dipilih dalam kolam kediaman di tempat yang dilindungi kolam. Di bandar kecil, bilangan alamat yang tersedia pada satu-satu masa mungkin sedikit, jadi pilih negara atau bandar besar untuk jumlah besar.</p>
<p>Jika anda mencari proxy kediaman Malaysia, halaman <a href="/ms/proksi-malaysia">proksi Malaysia</a> menerangkan bandar yang ada dan satu contoh pengiraan.</p>`,
      },
      {
        h2: 'Beli residential proxy: caranya',
        html: `<p>Untuk beli residential proxy, daftar dengan e-mel, isi baki dengan kripto mulai ${C} atau kad mulai ${K}, kemudian buka talian. Anda boleh menyambung melalui HTTP, HTTPS atau SOCKS5 tanpa had sambungan serentak. Langkah penuh ada di halaman <a href="/ms/beli-proxy">beli proxy</a>.</p>`,
      },
      {
        h2: 'Apa yang proksi ini tidak lakukan',
        html: `<ul>
<li>Ia tidak menyulitkan trafik. Ia hanya menukar alamat yang dilihat tapak.</li>
<li>Ia tidak mengubah cap jari pelayar anda.</li>
<li>Ia hanya meliputi program tempat anda menetapkannya.</li>
<li>Ia bukan pelan tanpa had. Setiap GB diukur dan dibayar.</li>
</ul>
<p>Jika kerja anda lebih banyak data dan kurang sensitif kepada jenis alamat, <a href="/ms/proksi-datacenter">proksi datacenter</a> berharga lebih rendah setiap GB.</p>`,
      },
    ],
    faqs: [
      { q: 'Apakah beza residential proxy dengan proksi datacenter?', a: 'Residential proxy memakai alamat sambungan rumah, manakala datacenter memakai alamat pelayan. Jenis alamat itulah yang dilihat tapak sasaran.' },
      { q: 'Adakah alamat kediaman saya milik saya seorang?', a: 'Tidak. Alamat datang daripada kolam yang dikongsi. Hanya nama pengguna dan kata laluan talian yang peribadi kepada anda.' },
      { q: 'Berapa lama sesi lekat boleh bertahan?', a: `Dari seminit sehingga ${S} minit, pada harga yang sama dengan mod berputar.` },
      { q: 'Boleh saya pilih bandar?', a: 'Boleh, dalam kolam kediaman di tempat yang dilindungi kolam. Di bandar kecil, alamat yang tersedia pada satu-satu masa mungkin sedikit.' },
      { q: 'Berapa kos setiap GB?', a: `Dari ${R}. Kadar turun apabila isi baki tunggal anda yang terbesar bertambah, dan kadar yang telah dicapai tidak naik semula.` },
      { q: 'Adakah ada pakej bulanan?', a: 'Tidak. Tiada langganan. Anda membayar bagi setiap GB yang digunakan dan baki tidak luput.' },
    ],
  },
  {
    market: 'ms',
    slug: 'proksi-mudah-alih',
    group: 'mobile',
    nav: 'Proksi mudah alih',
    pool: 'mobile',
    keywords: ['mobile proxy', '4g proxy', 'proxy 5g', '5g proxy', 'cgnat', 'proksi mudah alih', 'proxy mudah alih', 'beli mobile proxy'],
    title: 'Mobile proxy 4G dan 5G, bayar ikut GB | BurnerProxy',
    description: `Mobile proxy dengan alamat operator 4G dan 5G, bayar ikut GB dari ${M}. Faham dahulu apa itu CGNAT dan apa maksudnya bagi proksi mudah alih.`,
    h1: 'Mobile proxy: alamat operator 4G dan 5G',
    lead: `Proksi mudah alih menghantar trafik anda melalui alamat rangkaian operator telefon. Harganya bermula ${M} setiap GB, dibayar bagi setiap GB yang digunakan. Halaman ini juga menerangkan CGNAT dengan bahasa biasa.`,
    sections: [
      {
        h2: 'Apa itu mobile proxy',
        html: `<p>Mobile proxy ialah proksi yang alamat keluarnya milik rangkaian operator telefon, bukan rumah atau pusat data. Orang juga mencarinya sebagai 4g proxy, 5g proxy atau proxy 5g, bergantung pada generasi rangkaian.</p>
<p>Gunakannya apabila tapak yang anda semak atau uji menjangka pelawat dari telefon. Ia lebih mahal daripada <a href="/ms/proksi-kediaman">proksi kediaman</a> setiap GB, jadi pilih hanya apabila tugas memang perlukannya.</p>`,
      },
      {
        h2: 'CGNAT dengan bahasa biasa',
        html: `<p>CGNAT ialah kaedah operator rangkaian mudah alih untuk menggunakan satu alamat awam bagi ramai telefon pada satu masa. Alamat IPv4 tidak cukup untuk semua peranti, jadi operator memberi telefon alamat dalaman dan menukarnya kepada alamat awam yang dikongsi ketika trafik keluar ke internet.</p>
<p>Bagi proksi mudah alih, maknanya begini:</p>
<ul>
<li>Alamat yang dilihat tapak ialah alamat awam operator, bukan alamat telefon tertentu.</li>
<li>Alamat awam itu boleh dikongsi dengan pelanggan lain operator yang sama.</li>
<li>Alamat boleh bertukar semasa sesi apabila operator menukar pemetaannya.</li>
</ul>
<p>Kami tidak memberi angka berapa orang berkongsi satu alamat, dan kami tidak menjanjikan apa-apa tentang sekatan atau keselamatan akaun.</p>`,
      },
      {
        h2: 'Putaran, sesi lekat dan protokol',
        html: `<p>Dalam mod berputar, alamat baharu diberi pada setiap permintaan. Dalam sesi lekat, satu alamat dipegang dari seminit hingga ${S} minit. Anda memilih mod semasa membuat talian, tanpa beza harga.</p>
<p>Talian berfungsi melalui HTTP, HTTPS dan SOCKS5 dengan nama pengguna dan kata laluan. Chrome dan Firefox tidak boleh log masuk ke proksi SOCKS5 yang berkata laluan, jadi gunakan port HTTP bagi talian yang sama dalam pelayar. Port dipaparkan di sebelah setiap talian.</p>`,
      },
      {
        h2: 'Beli mobile proxy: baki dan negara',
        html: `<p>Untuk beli mobile proxy, isi baki dengan kripto mulai ${C} atau kad mulai ${K}. Talian mudah alih baharu boleh dibuka apabila baki anda bernilai kira-kira 1 GB kredit mudah alih. Tidak setiap negara mempunyai kolam mudah alih, tetapi Malaysia mempunyainya. Lihat <a href="/ms/proksi-malaysia">proksi Malaysia</a>.</p>`,
      },
      {
        h2: 'Pilihan lain jika bajet lebih ketat',
        html: `<p>Sesetengah kerja tidak memerlukan alamat telefon. Dalam kes itu, <a href="/ms/proksi-datacenter">proksi datacenter</a> dari ${D} setiap GB mungkin memadai. Anda boleh memiliki ketiga-tiga jenis dalam satu baki.</p>`,
      },
    ],
    faqs: [
      { q: 'Apakah CGNAT?', a: 'CGNAT ialah cara operator mudah alih membenarkan ramai telefon berkongsi satu alamat awam. Alamat dalaman telefon ditukar kepada alamat awam apabila trafik keluar ke internet.' },
      { q: 'Adakah proksi mudah alih bermaksud alamat saya dikongsi?', a: 'Alamat awam operator boleh dikongsi dengan pelanggan lain operator. Kami tidak memberi angka berapa ramai.' },
      { q: 'Boleh saya guna proxy mudah alih di pelayar?', a: 'Boleh, melalui port HTTP talian anda. Chrome dan Firefox tidak boleh log masuk ke SOCKS5 yang berkata laluan.' },
      { q: 'Berapa harga proksi mudah alih?', a: `Dari ${M} setiap GB. Kadar turun apabila isi baki tunggal anda yang terbesar bertambah.` },
      { q: 'Adakah semua negara ada kolam mudah alih?', a: 'Tidak. Kolam mudah alih tidak ada di setiap negara. Malaysia mempunyainya.' },
      { q: 'Adakah ada had GB atau langganan?', a: 'Tiada langganan dan tiada pelan tanpa had. Setiap GB dibayar dan baki tidak luput.' },
    ],
  },
  {
    market: 'ms',
    slug: 'proksi-datacenter',
    group: 'datacenter',
    nav: 'Proksi datacenter',
    pool: 'datacenter',
    keywords: ['datacenter proxy', 'proxy datacenter', 'proxy laju', 'proxy ipv4', 'proksi pusat data', 'proxy pusat data', 'beli datacenter proxy'],
    title: 'Datacenter proxy: alamat pelayan, dari harga rendah | BurnerProxy',
    description: `Datacenter proxy untuk kerja berjumlah besar: alamat pelayan IPv4, putaran atau sesi lekat, bayar ikut GB dari ${D}. Daftar guna e-mel sahaja.`,
    h1: 'Datacenter proxy: alamat pelayan, bayar ikut GB',
    lead: `Proksi datacenter menggunakan alamat daripada pelayan di pusat data. Ia kolam termurah, bermula ${D} setiap GB, dan sesuai apabila anda memindahkan banyak data. Setiap GB dibayar dan baki tidak luput.`,
    sections: [
      {
        h2: 'Proksi pusat data: bila ia sesuai',
        html: `<p>Proksi pusat data, atau proxy pusat data, juga dipanggil proxy datacenter, memakai alamat yang dimiliki oleh syarikat hos. Tapak boleh mengenalinya sebagai alamat pelayan, bukan alamat rumah. Untuk banyak tugas teknikal perkara itu tidak penting, dan harga setiap GB yang lebih rendah menjadi kelebihan.</p>
<ul>
<li>Memuat turun halaman awam dalam jumlah besar.</li>
<li>Menguji alat atau skrip sebelum beralih kepada kolam lain.</li>
<li>Menyemak API dan titik akhir sendiri dari lokasi berbeza.</li>
</ul>
<p>Jika tapak sasaran cenderung menjangka pengguna rumah, pertimbangkan <a href="/ms/proksi-kediaman">proksi kediaman</a> atau <a href="/ms/proksi-mudah-alih">proksi mudah alih</a>.</p>`,
      },
      {
        h2: 'Proxy ipv4 dan protokol',
        html: `<p>Semua alamat keluar ialah IPv4, jadi pencarian proxy ipv4 dijawab terus. Talian datacenter berfungsi melalui HTTP, HTTPS dan SOCKS5 dengan nama pengguna dan kata laluan. Tiada senarai IP dibenarkan dan tiada had sambungan serentak.</p>
<p>Alamat bertukar pada setiap permintaan dalam mod berputar. Dalam sesi lekat, satu alamat dipegang antara seminit hingga ${S} minit, pada harga yang sama.</p>`,
      },
      {
        h2: 'Proxy laju: apa yang kami boleh dan tidak boleh kata',
        html: `<p>Orang yang mencari proxy laju mahukan sambungan pantas. Kami tidak memberi angka kelajuan, kerana ia bergantung pada laluan, tapak sasaran dan masa. Cara paling jujur ialah mengisi baki kecil, membuka satu talian dan menguji dengan alat anda sendiri.</p>`,
      },
      {
        h2: 'Beli datacenter proxy: liputan negara',
        html: `<p>Sebelum anda beli datacenter proxy, ketahui bahawa liputan setiap negara berubah-ubah. Ia dipaparkan secara langsung semasa anda membuat senarai di papan pemuka, jadi kami tidak menjanjikan kolam datacenter di negara tertentu.</p>
<p>Daftar dengan e-mel, isi baki dengan kripto mulai ${C} atau kad mulai ${K}, dan buka talian. Langkah penuh ada di halaman <a href="/ms/beli-proxy">beli proxy</a>.</p>`,
      },
    ],
    faqs: [
      { q: 'Apakah datacenter proxy?', a: 'Ia proksi yang menggunakan alamat IP daripada pelayan di pusat data, bukan alamat rumah atau operator telefon.' },
      { q: 'Berapa harga proksi datacenter?', a: `Dari ${D} setiap GB. Kadar turun apabila isi baki tunggal anda yang terbesar bertambah.` },
      { q: 'Adakah semua alamat IPv4?', a: 'Ya, semua alamat keluar ialah IPv4.' },
      { q: 'Adakah ada kolam datacenter di Malaysia?', a: 'Liputan setiap negara berubah dan dipaparkan secara langsung semasa anda membuat senarai. Kami tidak menjanjikan negara tertentu.' },
      { q: 'Berapa laju proksi ini?', a: 'Kami tidak memberi angka kelajuan. Ujilah dengan baki kecil menggunakan alat anda sendiri.' },
      { q: 'Adakah ada pelan tanpa had?', a: 'Tidak ada. Setiap GB diukur dan dibayar, dan baki tidak luput.' },
    ],
  },
  {
    market: 'ms',
    slug: 'proksi-anonim',
    group: 'anonymous',
    nav: 'Proksi anonim',
    keywords: ['anonymous proxy', 'proxy anonim', 'proksi anonim', 'proxy tanpa kyc'],
    title: 'Anonymous proxy: daftar guna e-mel sahaja | BurnerProxy',
    description: `Anonymous proxy tanpa kad pengenalan: daftar guna e-mel, bayar dengan kad atau kripto, tiada log aktiviti. Ketahui apa yang proksi sembunyikan dan tidak.`,
    h1: 'Anonymous proxy: e-mel sahaja, tiada log aktiviti',
    lead: `Proksi menyembunyikan alamat anda daripada tapak yang anda hubungi. Ia tidak menjadikan anda tidak dapat dikesan. Halaman ini menerangkan dengan jujur apa yang disembunyikan, apa yang tidak, dan apa yang kami simpan tentang anda.`,
    sections: [
      {
        h2: 'Proxy anonim: apa yang sebenarnya disembunyikan',
        html: `<p>Orang juga menulis proksi anonim untuk perkara yang sama. Apabila anda menggunakan proxy anonim, tapak melihat alamat proksi dan bukan alamat sambungan anda. Itu sahaja. Ia berguna apabila anda tidak mahu tapak mengaitkan permintaan dengan rumah atau pejabat anda.</p>
<p>Perkara yang tidak disembunyikan juga penting:</p>
<ul>
<li>Akaun yang anda log masuk tetap mengenali anda, kerana ia mengenali nama pengguna anda.</li>
<li>Proksi tidak menyulitkan trafik dan tidak menukar cap jari pelayar.</li>
<li>Ia hanya meliputi program tempat anda menetapkannya.</li>
</ul>
<p>Sebab itu kami tidak menggunakan perkataan "tidak dapat dikesan".</p>
<p>Jika tujuan anda ialah menjaga privasi daripada tapak tertentu, proksi membantu pada satu lapisan itu sahaja. Selebihnya bergantung pada cara anda bekerja dan akaun yang anda gunakan.</p>`,
      },
      {
        h2: 'Daftar tanpa KYC',
        html: `<p>Mereka yang mencari proxy tanpa kyc mahukan pendaftaran ringkas. Di sini, akaun memerlukan e-mel dan kata laluan sahaja. Tiada kad pengenalan, swafoto atau nombor telefon diminta, pada mana-mana jumlah isi baki.</p>
<p>Anda boleh membayar dengan kad mulai ${K} atau dengan kripto mulai ${C}. Syiling yang diterima: Bitcoin, Monero, USDT, Ethereum, Litecoin, USDC dan Solana.</p>`,
      },
      {
        h2: 'Apa yang kami simpan dan tidak simpan',
        html: `<ul>
<li><strong>Disimpan</strong>: e-mel, jumlah GB bagi setiap talian dan rekod isi baki.</li>
<li><strong>Tidak disimpan</strong>: tapak yang anda lawati dan kandungan trafik anda.</li>
</ul>
<p>Tiada log aktiviti bermakna kami tidak merekodkan apa yang anda lakukan melalui proksi. Bayaran kad tetap diproses oleh penyedia bayaran, dan bayaran kripto tercatat di rantaian blok.</p>`,
      },
      {
        h2: 'Memilih jenis proksi',
        html: `<p>Alamat boleh berputar pada setiap permintaan atau kekal dalam sesi lekat sehingga ${S} minit. Pilih antara <a href="/ms/proksi-kediaman">proksi kediaman</a>, <a href="/ms/proksi-mudah-alih">proksi mudah alih</a> dan <a href="/ms/proksi-datacenter">proksi datacenter</a>. Semuanya dibayar ikut GB dalam satu baki. Untuk mula, lihat <a href="/ms/beli-proxy">beli proxy</a>.</p>`,
      },
    ],
    faqs: [
      { q: 'Adakah anonymous proxy menjadikan saya tidak dapat dikesan?', a: 'Tidak. Ia menyembunyikan alamat anda daripada tapak yang dihubungi, tetapi tidak menyembunyikan akaun yang anda log masuk atau perkara yang anda hantar.' },
      { q: 'Apa yang diminta semasa mendaftar?', a: 'E-mel dan kata laluan. Tiada kad pengenalan, swafoto atau nombor telefon.' },
      { q: 'Adakah log aktiviti disimpan?', a: 'Tidak. Kami menyimpan e-mel, jumlah GB bagi setiap talian dan isi baki, bukan tapak yang dilawati atau kandungannya.' },
      { q: 'Boleh bayar dengan apa?', a: `Kad mulai ${K} atau kripto mulai ${C}.` },
      { q: 'Adakah proksi menyulitkan trafik saya?', a: 'Tidak. Proksi menukar alamat yang dilihat tapak, bukan menyulitkan trafik.' },
    ],
  },
  {
    market: 'ms',
    slug: 'apa-itu-proxy',
    group: 'guide-proxy',
    nav: 'Apa itu proxy',
    keywords: ['apa itu proxy', 'apa itu proxy server', 'proxy server', 'jenis proxy', 'cara guna proxy', 'cara setting proxy', 'proxy terbaik'],
    title: 'Apa itu proxy? Panduan jenis dan cara guna | BurnerProxy',
    description: `Apa itu proxy dan bagaimana ia berfungsi? Kenali jenis proxy, cara guna proxy dan cara setting proxy di pelayar atau alat anda, dalam bahasa mudah.`,
    h1: 'Apa itu proxy: panduan ringkas dalam bahasa mudah',
    lead: `Proksi ialah perantara. Permintaan anda singgah di sebuah pelayan dahulu, kemudian dihantar ke tapak dengan alamat IP pelayan itu. Panduan ini menerangkan jenis-jenisnya, cara setting dan cara memilih.`,
    sections: [
      {
        h2: 'Apa itu proxy server',
        html: `<p>Apabila orang bertanya apa itu proxy server, jawapan pendeknya: sebuah komputer yang berada di antara anda dan tapak. Tapak melihat alamat IP komputer itu, bukan alamat anda.</p>
<p>Proxy server tidak sama dengan aplikasi telefon, dan ia bukan senarai alamat. Anda menyambung kepadanya dengan hos, port, nama pengguna dan kata laluan.</p>`,
      },
      {
        h2: 'Jenis proxy',
        html: `<p>Jenis proxy boleh dibahagi dua cara. Pertama, mengikut asal alamat:</p>
<ul>
<li><a href="/ms/proksi-kediaman">Kediaman</a>: alamat sambungan rumah.</li>
<li><a href="/ms/proksi-mudah-alih">Mudah alih</a>: alamat operator 4G dan 5G.</li>
<li><a href="/ms/proksi-datacenter">Datacenter</a>: alamat pelayan di pusat data.</li>
</ul>
<p>Kedua, mengikut cara alamat berubah. Mod berputar memberi alamat baharu pada setiap permintaan. Sesi lekat memegang satu alamat sehingga ${S} minit. Protokolnya HTTP, HTTPS atau SOCKS5.</p>`,
      },
      {
        h2: 'Cara guna proxy',
        html: `<p>Cara guna proxy bergantung pada alat. Dalam pelayar, anda memasukkan hos dan port dalam tetapan. Dalam skrip atau alat automasi, anda menetapkan alamat proksi bagi permintaan. Selepas itu, tapak yang anda hubungi melihat alamat proksi.</p>
<p>Perkara penting: proksi tidak menyulitkan trafik dan tidak menukar cap jari pelayar. Ia juga hanya meliputi program tempat anda menetapkannya.</p>`,
      },
      {
        h2: 'Cara setting proxy langkah demi langkah',
        html: `<ol>
<li>Buat akaun dan isi baki. Lihat <a href="/ms/beli-proxy">beli proxy</a>.</li>
<li>Buka talian di papan pemuka dan pilih negara serta mod putaran atau sesi lekat.</li>
<li>Salin hos, port, nama pengguna dan kata laluan.</li>
<li>Masukkannya dalam tetapan proksi program anda.</li>
</ol>
<p>Satu perkara tentang pelayar: Chrome dan Firefox tidak boleh log masuk ke proksi SOCKS5 yang berkata laluan. Gunakan port HTTP bagi talian yang sama. Port dipaparkan di sebelah setiap talian.</p>`,
      },
      {
        h2: 'Proxy terbaik: bagaimana memilih',
        html: `<p>Tiada satu proxy terbaik untuk semua kerja. Tanya diri anda tiga soalan. Tapak menjangka pelawat jenis apa? Berapa banyak data yang akan dipindahkan? Adakah alamat perlu bertukar atau kekal?</p>
<p>Anda membayar bagi setiap GB, bukan bagi bulan, jadi mencuba jenis lain tidak memerlukan langganan baharu. Untuk kerja pengikisan data, baca <a href="/ms/proksi-scraping">proksi scraping</a>.</p>`,
      },
    ],
    faqs: [
      { q: 'Apa itu proxy dalam satu ayat?', a: 'Perantara yang menghantar permintaan anda ke tapak dengan alamat IP miliknya sendiri, bukan alamat anda.' },
      { q: 'Adakah proxy sama dengan VPN?', a: 'Tidak. Proksi hanya meliputi program tempat ia ditetapkan dan tidak menyulitkan trafik.' },
      { q: 'Apakah jenis proxy yang ada?', a: 'Kediaman, mudah alih dan datacenter mengikut asal alamat. Mengikut perilaku pula, ada berputar dan sesi lekat.' },
      { q: 'Bagaimana cara guna proxy di pelayar?', a: 'Masukkan hos dan port di tetapan proksi, kemudian nama pengguna dan kata laluan. Dalam Chrome dan Firefox, gunakan port HTTP.' },
      { q: 'Berapa kos untuk mula?', a: `Isi baki dengan kripto mulai ${C} atau kad mulai ${K}. Harga dari ${R} setiap GB untuk kediaman.` },
      { q: 'Proksi mana yang terbaik untuk saya?', a: 'Bergantung pada tapak sasaran, jumlah data dan sama ada alamat perlu bertukar. Panduan di atas membantu anda memilih.' },
    ],
  },
  {
    market: 'ms',
    slug: 'proksi-scraping',
    group: 'scraping',
    nav: 'Proksi scraping',
    keywords: ['proxy scraping', 'proxy for scraping', 'web scraping proxy', 'proxy shopee', 'proxy lazada', 'proxy sneaker'],
    title: 'Proxy scraping: putaran per permintaan | BurnerProxy',
    description: `Proxy scraping untuk skrip anda sendiri: putaran pada setiap permintaan, sesi lekat, sambungan serentak dan pengiraan bayar ikut GB dari ${R}.`,
    h1: 'Proxy scraping: putaran, sesi lekat dan kos setiap GB',
    lead: `Halaman ini untuk anda yang menjalankan scraper sendiri dan mahu proksi berputar berbayar. Anda mendapat satu log masuk pintu masuk yang menukar alamat bagi anda, bukan senarai alamat. Kos dikira setiap GB.`,
    sections: [
      {
        h2: 'Bagaimana proxy for scraping berfungsi di sini',
        html: `<p>Satu talian ialah satu log masuk: hos, port, nama pengguna dan kata laluan. Skrip anda menghantar semua permintaan ke situ, dan alamat keluar dipilih daripada kolam. Anda tidak memuat turun, menyimpan atau menguruskan senarai alamat. Tidak ada senarai.</p>
<p>Dalam mod berputar, setiap permintaan keluar melalui alamat baharu. Dalam sesi lekat, alamat yang sama dikekalkan selama seminit hingga ${S} minit. Anda memilih mod apabila membuat talian, dan harganya sama. Orang yang mencari web scraping proxy biasanya mahukan susunan ini.</p>`,
      },
      {
        h2: 'Putaran per permintaan atau sesi lekat',
        html: `<p>Gunakan putaran per permintaan apabila setiap halaman berdiri sendiri, contohnya senarai produk atau hasil carian. Gunakan sesi lekat apabila beberapa langkah perlu datang daripada satu alamat, seperti halaman bernombor yang bergantung pada kuki.</p>
<p>Sambungan serentak tidak dihadkan. Anda boleh menjalankan banyak pekerja serentak dengan satu log masuk. Rancang kadar permintaan anda dengan wajar, kerana tapak sasaran juga ada had mereka.</p>`,
      },
      {
        h2: 'Contoh baris curl',
        html: `<p>Ujian ringkas sebelum anda menyambungkan scraper. Gantikan USER, PASS, HOST dan PORT dengan nilai talian anda:</p>
<pre><code>curl -x http://USER:PASS@HOST:PORT https://example.com</code></pre>
<p>Ulang beberapa kali dalam mod berputar. Setiap permintaan patut keluar melalui alamat yang berbeza. Halaman <a href="/ms/apa-itu-proxy">apa itu proxy</a> menerangkan asas jika anda baru.</p>`,
      },
      {
        h2: 'Kira kos: bayar ikut GB',
        html: `<p>Andaikan satu halaman bersaiz kira-kira 0.5 MB, termasuk gambar yang dimuat. Maka 1 GB memuatkan lebih kurang 2 000 halaman, dan 100 000 halaman memakai kira-kira 50 GB. Pada kadar terendah kediaman, 50 GB berharga ${cost(50, R)}. Pada kadar datacenter terendah, ia ${cost(50, D)}.</p>
<p>Ini hanya anggaran. Saiz halaman sebenar berbeza, dan kadar anda bergantung pada isi baki tunggal terbesar. Setiap GB dibayar, tiada pelan tanpa had, dan baki tidak luput. Untuk jenis alamat, lihat <a href="/ms/proksi-kediaman">proksi kediaman</a> dan <a href="/ms/proksi-datacenter">proksi datacenter</a>.</p>`,
      },
      {
        h2: 'Proxy Shopee, Lazada dan sneaker',
        html: `<p>Pembaca yang mencari proxy shopee atau proxy lazada biasanya memantau harga dan stok halaman produk awam. Yang mencari proxy sneaker pula sering memantau halaman pelancaran. Untuk kerja begini, kolam kediaman biasanya sesuai. Kami tidak menjanjikan apa-apa tentang sekatan atau hasil di mana-mana tapak, dan anda bertanggungjawab mematuhi syarat tapak yang anda akses.</p>
<p>Untuk harga kedai tempatan Malaysia, lihat <a href="/ms/proksi-malaysia">proksi Malaysia</a>.</p>`,
      },
    ],
    faqs: [
      { q: 'Adakah anda memberi senarai alamat?', a: 'Tidak. Anda mendapat satu log masuk yang menukar alamat bagi anda.' },
      { q: 'Berapa banyak sambungan serentak dibenarkan?', a: 'Tiada had sambungan serentak pada talian anda.' },
      { q: 'Apa bezanya putaran dengan sesi lekat?', a: `Putaran memberi alamat baharu pada setiap permintaan. Sesi lekat memegang satu alamat dari seminit hingga ${S} minit.` },
      { q: 'Bagaimana kos dikira?', a: `Mengikut GB yang digunakan, dari ${R} untuk kediaman dan dari ${D} untuk datacenter. Kadar turun apabila isi baki tunggal terbesar bertambah.` },
      { q: 'Boleh saya guna SOCKS5 atau HTTP?', a: 'Kedua-duanya, dan juga HTTPS, dengan nama pengguna dan kata laluan.' },
      { q: 'Adakah anda ada API?', a: 'Ada. Apa yang papan pemuka boleh buat, API juga boleh.' },
    ],
  },
  {
    market: 'ms',
    slug: 'proksi-malaysia',
    group: 'geo-my',
    nav: 'Proksi Malaysia',
    pool: 'residential',
    keywords: ['ip malaysia', 'proxy server malaysia', 'proxy malaysia', 'malaysia proxy', 'malaysia proxy server', 'ip proxy malaysia', 'proxy ip malaysia', 'proxy Kuala Lumpur'],
    title: 'IP Malaysia: proxy kediaman dan mudah alih | BurnerProxy',
    description: `IP Malaysia untuk menyemak kedai atas talian dan carian tempatan. Proksi kediaman dan mudah alih di bandar Malaysia, bayar ikut GB dari ${R}.`,
    h1: 'IP Malaysia: proksi kediaman dan mudah alih',
    lead: `Dengan proxy Malaysia, permintaan anda keluar melalui alamat di Malaysia, jadi tapak tempatan menunjukkan paparan yang dilihat pengguna di sana. Anda memilih negara atau bandar dan membayar bagi setiap GB.`,
    sections: [
      {
        h2: 'Kenapa orang mahu IP Malaysia',
        html: `<p>Banyak tapak menyesuaikan harga, stok dan hasil carian mengikut lokasi. Contoh yang biasa disemak ialah kedai atas talian seperti Shopee dan Lazada, iklan baris seperti Mudah.my dan Carousell, serta hasil carian di google.com.my. Dengan IP Malaysia, anda melihat paparan itu dari negara berkenaan.</p>
<p>Ada yang menaip "ip malaysia" kerana mahu tahu alamat sendiri. Itu soalan lain: proksi tidak mendedahkan alamat anda, ia menggantikan alamat yang tapak lihat. Untuk menyemak alamat yang dilihat tapak, gunakan alat semak IP melalui talian proksi anda.</p>`,
        },
      {
        h2: 'Proxy server Malaysia: kediaman, berputar dan mudah alih',
        html: `<p>Pilihan malaysia proxy server ada dua. <a href="/ms/proksi-kediaman">Proksi kediaman</a> memakai alamat sambungan rumah, dari ${R} setiap GB. <a href="/ms/proksi-mudah-alih">Proksi mudah alih</a> memakai alamat operator, dari ${M} setiap GB. Kolam mudah alih tersedia untuk Malaysia.</p>
<p>Anda boleh memilih mod berputar, dengan alamat baharu pada setiap permintaan, atau sesi lekat sehingga ${S} minit. Dalam kedua-dua mod, talian berfungsi melalui HTTP, HTTPS dan SOCKS5.</p>`,
      },
      {
        h2: 'Proxy Kuala Lumpur dan bandar lain',
        html: `<p>Dalam kolam kediaman, bandar boleh dipilih. Antara bandar dalam pilihan: Kuala Lumpur, Johor Bahru, Georgetown, Ipoh, Shah Alam, Petaling Jaya, Melaka, Kota Kinabalu dan Kuching. Carian proxy ip malaysia biasanya berakhir di bandar tertentu. Jika anda mahu proxy Kuala Lumpur, pilihlah Kuala Lumpur semasa membuat talian.</p>
<p>Di bandar kecil, bilangan alamat yang tersedia pada satu-satu masa mungkin sedikit. Untuk jumlah besar, pilih negara atau bandar besar.</p>`,
      },
      {
        h2: 'Contoh pengiraan',
        html: `<p>Anda menyemak harga 2 000 produk di kedai tempatan setiap hari, dan setiap halaman kira-kira 0.5 MB. Itu lebih kurang 1 GB sehari, atau 10 GB dalam sepuluh hari. Pada kadar terendah kediaman, 10 GB berharga ${cost(10, R)}. Jika anda memilih mudah alih untuk 5 GB, harganya ${cost(5, M)} pada kadar terendah.</p>
<p>Angka ini anggaran, dan kadar sebenar turun apabila isi baki tunggal terbesar anda bertambah. Isi baki dengan kripto mulai ${C} atau kad mulai ${K}. Lihat <a href="/ms/beli-proxy">beli proxy</a> untuk langkah mendaftar.</p>`,
      },
      {
        h2: 'Fakta ringkas',
        html: facts([
          ['Kolam Malaysia', over('MY') ? `${over('MY')} IP` : 'kolam kediaman dan mudah alih'],
          ['Kediaman', `dari ${R} setiap GB`],
          ['Mudah alih', `dari ${M} setiap GB`],
          ['Sesi lekat', `sehingga ${S} minit`],
          ['Protokol', 'HTTP, HTTPS, SOCKS5'],
        ]),
      },
    ],
    faqs: [
      { q: 'Apakah ip proxy Malaysia?', a: 'Ia alamat IP di Malaysia yang digunakan untuk menghantar permintaan anda, supaya tapak melihat anda dari negara itu.' },
      { q: 'Adakah ada proksi mudah alih Malaysia?', a: 'Ada. Kolam mudah alih tersedia untuk Malaysia, dari harga rendah setiap GB.' },
      { q: 'Boleh saya pilih bandar?', a: 'Boleh, dalam kolam kediaman, misalnya Kuala Lumpur atau Johor Bahru. Di bandar kecil alamat yang tersedia mungkin sedikit.' },
      { q: 'Adakah ini sama dengan VPN?', a: 'Tidak. Proksi hanya meliputi program tempat ia ditetapkan dan tidak menyulitkan trafik.' },
      { q: 'Boleh saya bayar dengan kad?', a: `Boleh, kad mulai ${K}. Kripto mulai ${C}.` },
    ],
  },
]
