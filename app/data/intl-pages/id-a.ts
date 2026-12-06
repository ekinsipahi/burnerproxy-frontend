/**
 * Indonesian pages of BurnerProxy, part A: buying, the three pools, rotation,
 * SOCKS5, price per GB, anonymity, how to choose, and two guides (what a proxy is,
 * how to set one up). Figures come from id-util.ts.
 */
import type { IntlPage } from '../intl-markets'
import { R, M, D, C, K, S, B } from './id-util'

const num = (s: string) => parseFloat(s.replace('$', ''))
const ten = `$${(num(R) * 10).toFixed(2)}`

export const ID_A: IntlPage[] = [
  {
    market: 'id',
    slug: 'beli-proxy',
    group: 'home',
    nav: 'Beli proxy',
    pool: 'datacenter',
    keywords: ['beli proxy', 'jual proxy', 'toko proxy', 'jual ip', 'ip proxy', 'proxy ip', 'beli ip', 'cara beli proxy', 'beli proxy server', 'proxy crypto'],
    title: 'Beli Proxy: Rotasi, Negara, Bayar per GB | BurnerProxy',
    description: `Beli proxy residential, mobile atau datacenter dengan satu saldo. Daftar cukup dengan email, top-up crypto mulai ${C}, bayar hanya GB yang terpakai.`,
    h1: 'Beli proxy: satu saldo, tiga jenis, daftar cukup dengan email',
    lead: `Anda mengisi saldo dalam dolar, lalu membuka jalur proxy dari salah satu dari tiga kumpulan IP: residential, mobile atau datacenter. Pendaftaran hanya meminta email dan kata sandi. Tidak ada langganan, dan saldo tidak hangus.`,
    sections: [
      {
        h2: 'Tiga jenis proxy, satu saldo',
        html: `<p>Pilih jenis berdasarkan siapa yang diharapkan situs tujuan Anda:</p>
<ul>
<li><strong><a href="/id/proxy-residential">Proxy residential</a></strong>: IP dari koneksi rumahan. Cocok untuk pengecekan harga, hasil pencarian dan iklan. Mulai ${R} per GB.</li>
<li><strong><a href="/id/proxy-mobile">Proxy mobile</a></strong>: IP operator seluler 4G dan 5G, untuk situs yang mengira pengunjungnya memakai ponsel. Mulai ${M} per GB.</li>
<li><strong><a href="/id/proxy-datacenter">Proxy datacenter</a></strong>: IP dari server, tarif per GB paling rendah di antara ketiganya, mulai ${D}. Cocok untuk pekerjaan besar yang tidak peduli asal IP.</li>
</ul>
<p>Ketiganya memakai saldo yang sama. Anda bisa mulai dari satu jenis lalu menambah jenis lain kapan saja, tanpa daftar ulang. Jika istilahnya masih baru, baca dulu <a href="/id/apa-itu-proxy">apa itu proxy</a> dengan bahasa sederhana.</p>`,
      },
      {
        h2: 'Cara beli proxy dalam empat langkah',
        html: `<p>Berikut cara beli proxy di sini, dari nol sampai bisa dipakai:</p>
<ol>
<li>Buat akun dengan email dan kata sandi.</li>
<li>Isi saldo lewat crypto mulai ${C} atau kartu mulai ${K}. Top-up pertama mendapat tambahan kredit ${B}.</li>
<li>Buka jalur baru di dasbor. Jalur langsung aktif.</li>
<li>Pilih negara, mode rotasi atau sesi, dan protokol, lalu salin username, kata sandi dan port ke program Anda.</li>
</ol>
<p>Setiap jalur bisa dipakai lewat HTTP, HTTPS dan SOCKS5. Tidak ada daftar IP yang harus didaftarkan lebih dulu dan tidak ada batas koneksi bersamaan. Panduan pemasangan ada di <a href="/id/cara-setting-proxy">cara setting proxy</a>.</p>`,
      },
      {
        h2: 'Jual proxy, toko proxy, jual ip: apa yang sebenarnya Anda beli',
        html: `<p>Orang yang mencari jual proxy atau toko proxy sering membayangkan daftar alamat yang dikirim lewat email. Di sini bentuknya lain. Anda tidak menerima satu server sewaan, tetapi akses ke kumpulan IP yang besar: lebih dari 26 juta alamat di lebih dari 180 negara.</p>
<p>Begitu pula untuk yang mengetik jual ip atau beli ip. Alamat berasal dari kumpulan bersama. Saat rotasi aktif, alamat berganti pada setiap permintaan. Saat sesi lengket aktif, satu alamat bertahan dari 1 menit sampai ${S} menit. Yang bersifat pribadi hanyalah username dan kata sandi Anda.</p>
<p>Jadi ip proxy yang Anda pakai bukan milik Anda sendiri, dan kami tidak menjual IP tetap atau sewa bulanan. Anda juga akan menemukan istilah proxy ip di panel pencarian, artinya sama saja: satu baris berisi host, port, username dan kata sandi.</p>`,
      },
      {
        h2: 'Proxy crypto atau kartu',
        html: `<p>Untuk proxy crypto, kami menerima Bitcoin, Monero, USDT (TRC20 atau ERC20), Ethereum, Litecoin, USDC dan Solana, mulai ${C} pada setiap top-up. Pembayaran kartu dimulai dari ${K} dan memakai verifikasi 3-D Secure. Saldo disimpan dalam dolar AS. Tidak ada metode pembayaran lain.</p>
<p>Harga per GB turun ketika top-up Anda makin besar, dan tingkat yang sudah tercapai tidak naik lagi. Rinciannya di <a href="/id/harga-proxy">harga proxy</a>.</p>`,
      },
      {
        h2: 'Data yang kami simpan',
        html: `<ul>
<li><strong>Disimpan</strong>: email, jumlah GB per jalur, dan riwayat top-up.</li>
<li><strong>Tidak disimpan</strong>: situs yang Anda buka dan isi yang Anda kirim.</li>
<li><strong>Tidak pernah diminta</strong>: KTP, swafoto atau nomor telepon, berapa pun jumlahnya.</li>
</ul>
<p>Bila Anda memang mengutamakan kerahasiaan, lihat juga <a href="/id/proxy-anonim">proxy anonim</a>.</p>`,
      },
    ],
    faqs: [
      { q: 'Apakah beli proxy di sini perlu KTP?', a: `Tidak. Akun dibuat dengan email dan kata sandi, dan itu berlaku untuk jumlah top-up berapa pun. Tidak ada swafoto atau nomor telepon.` },
      { q: 'Berapa top-up minimum?', a: `Crypto mulai ${C} pada setiap top-up, kartu mulai ${K}. Top-up pertama mendapat tambahan kredit ${B}.` },
      { q: 'Apakah saya bisa beli proxy server dengan masa sewa bulanan?', a: `Tidak ada masa sewa. Anda hanya membayar GB yang terpakai, tidak ada yang diperpanjang otomatis, dan saldo tidak hangus.` },
      { q: 'Apakah IP-nya khusus untuk saya?', a: `Tidak. IP berasal dari kumpulan bersama. Sesi lengket mempertahankan satu IP sampai ${S} menit, sedangkan username dan kata sandi hanya milik Anda.` },
      { q: 'Metode pembayaran apa saja yang tersedia?', a: `Crypto (Bitcoin, Monero, USDT, Ethereum, Litecoin, USDC, Solana) dan kartu. Hanya itu.` },
      { q: 'Bagaimana jika saya butuh bantuan?', a: `Kirim tiket dari dasbor. Tiket dijawab oleh orang, dalam bahasa Inggris.` },
    ],
  },
  {
    market: 'id',
    slug: 'proxy-residential',
    group: 'residential',
    nav: 'Proxy residential',
    pool: 'residential',
    keywords: ['proxy residential', 'proxy residensial', 'beli proxy residential', 'jual proxy residential', 'proxy ip residential', 'proxy residensial per gb'],
    title: 'Proxy Residential (Residensial) per GB | BurnerProxy',
    description: `Proxy residential dari koneksi rumahan, rotasi atau sesi lengket, pilih negara dan kota. Mulai ${R} per GB, bayar hanya data yang Anda pakai.`,
    h1: 'Proxy residential: IP rumahan, rotasi atau sesi, bayar per GB',
    lead: `Proxy residential memakai alamat IP dari koneksi internet rumah biasa, bukan dari server. Bagi situs tujuan, permintaan Anda terlihat seperti pengunjung rumahan. Tarifnya per GB, mulai ${R}, dan Anda hanya membayar data yang benar-benar lewat.`,
    sections: [
      {
        h2: 'Proxy residential dan proxy residensial: sama saja',
        html: `<p>Dua ejaan ini dipakai bergantian di Indonesia. Proxy residential adalah ejaan yang dibawa dari bahasa Inggris, sedangkan proxy residensial adalah bentuk yang diserap ke bahasa Indonesia. Produknya sama: IP yang dipinjam dari koneksi rumah, lalu diteruskan ke Anda lewat satu jalur dengan username dan kata sandi.</p>
<p>Bedanya dengan <a href="/id/proxy-datacenter">proxy datacenter</a> ada pada asal alamat. Alamat server mudah dikenali sebagai server. Alamat rumahan lebih menyerupai pengunjung biasa, sehingga cocok untuk pekerjaan yang memeriksa tampilan situs seperti yang dilihat orang di rumah.</p>`,
      },
      {
        h2: 'Untuk apa orang memakainya',
        html: `<ul>
<li>Membandingkan harga dan stok toko online di beberapa negara.</li>
<li>Memeriksa hasil pencarian dan iklan dari sudut pandang negara atau kota tertentu.</li>
<li>Menjalankan skrip pengumpul data dalam jumlah besar dengan alamat yang berganti.</li>
<li>Menguji situs atau aplikasi milik sendiri dari lokasi yang berbeda.</li>
</ul>
<p>Kami tidak menjanjikan hasil tertentu di situs mana pun. Kami menyediakan alamat, pengaturan dan penagihan yang jelas. Soal pengumpulan data, lihat juga <a href="/id/proxy-scraping">proxy scraping</a>.</p>`,
      },
      {
        h2: 'Rotasi, sesi lengket, negara dan kota',
        html: `<p>Pada mode rotasi, setiap permintaan keluar lewat IP baru. Pada sesi lengket, satu IP dipertahankan dari 1 menit sampai ${S} menit. Keduanya dipilih per daftar, dengan tarif sama. Penjelasan lengkap ada di <a href="/id/proxy-rotasi">proxy rotasi</a>.</p>
<p>Negara bisa dipilih untuk semua jenis jalur. Kota tersedia di pool residential sejauh pool mencakupnya. Di kota kecil, jumlah IP yang tersedia pada satu saat bisa sedikit, jadi untuk volume besar pilih negara atau kota besar.</p>`,
      },
      {
        h2: 'Beli proxy residential dan tarif per GB',
        html: `<p>Untuk beli proxy residential, isi saldo dengan crypto mulai ${C} atau kartu mulai ${K}, lalu buka jalur dari dasbor. Tidak ada paket bulanan. Tarif per GB turun ketika top-up tunggal terbesar Anda naik, dan tarif yang sudah tercapai tidak naik lagi. Tarif terendah untuk pool ini adalah ${R}. Tabel lengkap tersedia di dasbor setelah daftar.</p>
<p>Siapa pun yang mencari jual proxy residential biasanya ingin tahu apakah ada kuota bulanan. Tidak ada. Setiap GB dihitung dan dibayar sesuai pemakaian, dan saldo yang belum terpakai tetap ada.</p>
<p>Orang sering mengetik proxy residensial per gb saat membandingkan penawaran. Itulah bentuk penagihan di sini, dan harga lengkapnya dibahas di <a href="/id/harga-proxy">harga proxy</a>.</p>`,
      },
      {
        h2: 'Cara memakainya',
        html: `<p>Setiap jalur memberi host, port, username dan kata sandi. Anda memasukkannya ke browser, skrip atau program yang mendukung proxy. Untuk pencarian proxy ip residential yang bisa langsung dicoba, contoh berikut memanggil sebuah alamat lewat jalur Anda:</p>
<pre><code>curl -x http://USERNAME:PASSWORD@HOST:PORT https://example.com</code></pre>
<p>Langkah di ponsel dan browser ada di <a href="/id/cara-setting-proxy">cara setting proxy</a>.</p>`,
      },
    ],
    faqs: [
      { q: 'Apa beda proxy residential dan residensial?', a: `Tidak ada. Keduanya merujuk pada produk yang sama, yaitu IP dari koneksi rumahan. Perbedaannya hanya pada ejaan.` },
      { q: 'Apakah ada kuota bulanan?', a: `Tidak. Anda membayar per GB yang terpakai. Saldo tidak hangus dan tidak ada yang diperpanjang otomatis.` },
      { q: 'Bisakah memilih kota?', a: `Bisa di pool residential selama pool mencakup kota itu. Di kota kecil jumlah IP pada satu saat bisa sedikit.` },
      { q: 'Berapa lama satu IP bertahan?', a: `Pada mode rotasi, IP berganti di setiap permintaan. Pada sesi lengket, IP yang sama bertahan dari 1 menit sampai ${S} menit.` },
      { q: 'Protokol apa yang didukung?', a: `HTTP, HTTPS dan SOCKS5, dengan username dan kata sandi. Tidak ada daftar IP yang harus didaftarkan.` },
    ],
  },
  {
    market: 'id',
    slug: 'proxy-mobile',
    group: 'mobile',
    nav: 'Proxy mobile',
    pool: 'mobile',
    keywords: ['proxy mobile', 'proxy 4g', 'proxy 5g'],
    title: 'Proxy Mobile 4G dan 5G, Bayar per GB | BurnerProxy',
    description: `Proxy mobile dengan IP operator seluler 4G dan 5G, rotasi atau sesi lengket. Mulai ${M} per GB, daftar dengan email, bayar crypto atau kartu.`,
    h1: 'Proxy mobile: IP operator 4G dan 5G, tagihan per GB',
    lead: `Proxy mobile keluar lewat alamat IP jaringan seluler, bukan lewat rumah atau server. Cocok bila situs tujuan mengharapkan pengunjung dari ponsel. Tarif mulai ${M} per GB, tanpa langganan.`,
    sections: [
      {
        h2: 'Apa itu proxy mobile',
        html: `<p>Operator seluler membagikan satu alamat IP kepada banyak ponsel sekaligus. Karena itu, alamat seluler terlihat wajar bagi situs yang menerima banyak pengunjung dari ponsel. Pool ini berisi alamat jaringan 4G dan 5G, dan Anda memakainya lewat satu jalur dengan username dan kata sandi.</p>
<p>Jangan samakan dengan aplikasi di ponsel Anda. Ini bukan aplikasi, melainkan jalur yang Anda masukkan ke browser, skrip atau program lain di komputer maupun ponsel. Cara memasangnya ada di <a href="/id/cara-setting-proxy">cara setting proxy</a>.</p>`,
      },
      {
        h2: 'Proxy 4G, proxy 5G: apa bedanya bagi Anda',
        html: `<p>Pencarian proxy 4g dan proxy 5g merujuk pada jaringan tempat alamat itu berasal. Anda memilih negara, bukan generasi jaringan. Tidak ada janji tentang kecepatan tertentu, karena kecepatan mengikuti kondisi jaringan seluler di negara dan saat itu.</p>
<p>Perhatikan juga satu hal: tidak setiap negara punya pool mobile. Daftar negara yang tersedia ditampilkan ketika Anda membuat daftar baru di dasbor. Bila negara yang Anda cari tidak ada di sana, <a href="/id/proxy-residential">proxy residential</a> biasanya pilihan terdekat.</p>`,
      },
      {
        h2: 'Kapan proxy mobile masuk akal',
        html: `<ul>
<li>Memeriksa tampilan situs atau iklan seperti yang dilihat pengguna ponsel.</li>
<li>Pekerjaan yang diatur ke tampilan seluler dan perlu alamat operator.</li>
<li>Pengujian aplikasi dan situs milik sendiri dari jaringan seluler negara lain.</li>
</ul>
<p>Untuk pekerjaan besar yang tidak peduli asal alamat, <a href="/id/proxy-datacenter">proxy datacenter</a> jauh lebih hemat per GB. Pool mobile lebih mahal karena sumbernya terbatas.</p>`,
      },
      {
        h2: 'Tarif dan cara memulai',
        html: `<p>Tarif terendah untuk pool mobile adalah ${M} per GB. Angka itu turun bila top-up tunggal terbesar Anda naik, dan tidak kembali naik setelah tercapai. Jalur mobile baru bisa dibuka setelah saldo setara sekitar 1 GB kredit mobile.</p>
<p>Isi saldo dengan crypto mulai ${C} atau kartu mulai ${K}. Top-up pertama memperoleh tambahan ${B}. Anda bisa memilih rotasi, yaitu IP baru di setiap permintaan, atau sesi lengket dari 1 menit sampai ${S} menit. Perinciannya ada di <a href="/id/proxy-rotasi">proxy rotasi</a>.</p>`,
      },
    ],
    faqs: [
      { q: 'Apakah ada kuota bulanan untuk proxy mobile?', a: `Tidak. Anda hanya membayar GB yang terpakai, dan saldo tidak hangus.` },
      { q: 'Berapa saldo minimum untuk membuka jalur mobile?', a: `Sekitar setara 1 GB kredit mobile. Top-up minimum crypto ${C}, kartu ${K}.` },
      { q: 'Semua negara punya pool mobile?', a: `Tidak. Negara yang tersedia terlihat saat Anda membuat daftar di dasbor.` },
      { q: 'Apakah proxy 4g dan proxy 5g dijual terpisah?', a: `Tidak. Anda memilih negara dan mode rotasi atau sesi. Kecepatan mengikuti kondisi jaringan.` },
      { q: 'Apakah IP mobile hanya untuk saya?', a: `Tidak. IP berasal dari kumpulan bersama. Sesi lengket mempertahankan satu IP sampai ${S} menit.` },
    ],
  },
  {
    market: 'id',
    slug: 'proxy-datacenter',
    group: 'datacenter',
    nav: 'Proxy datacenter',
    pool: 'datacenter',
    keywords: ['proxy datacenter', 'proxy ipv4', 'beli proxy datacenter'],
    title: 'Proxy Datacenter IPv4, Bayar per GB | BurnerProxy',
    description: `Proxy datacenter dengan IP server, semua alamat keluar IPv4. Mulai ${D} per GB, rotasi atau sesi lengket, daftar cukup dengan email.`,
    h1: 'Proxy datacenter: IP server IPv4, tarif per GB paling rendah',
    lead: `Proxy datacenter keluar lewat alamat dari server, bukan dari rumah atau ponsel. Pool ini punya tarif per GB terendah, mulai ${D}, dan cocok untuk pekerjaan besar yang mengutamakan kecepatan dan volume.`,
    sections: [
      {
        h2: 'Proxy datacenter: IP dari server',
        html: `<p>Alamat datacenter dipasang di pusat data. Situs bisa mengenalinya sebagai alamat server, jadi pool ini kurang pas untuk pekerjaan yang harus terlihat seperti pengunjung rumahan atau ponsel. Untuk itu pakai <a href="/id/proxy-residential">proxy residential</a> atau <a href="/id/proxy-mobile">proxy mobile</a>.</p>
<p>Sebagai gantinya, datacenter murah per GB. Cocok untuk mengunduh data publik dalam jumlah besar, menguji skrip, memeriksa halaman yang tidak membedakan pengunjung, dan pekerjaan lain di mana yang penting adalah volume.</p>`,
      },
      {
        h2: 'Proxy IPv4: semua alamat keluar IPv4',
        html: `<p>Banyak orang mencari proxy ipv4 untuk memastikan situs atau program lamanya tidak bermasalah. Di sini jawabannya sederhana: setiap alamat keluar di setiap pool adalah IPv4. Kami tidak menjual alamat jenis lain.</p>
<p>Kami juga tidak menjual IP tetap atau IP yang hanya milik Anda. Alamat datacenter berasal dari kumpulan bersama. Dalam mode rotasi, alamat berganti di setiap permintaan. Dalam sesi lengket, satu alamat dipertahankan dari 1 menit sampai ${S} menit. Daftar negara dan ketersediaan datacenter per negara berubah-ubah dan ditampilkan langsung saat Anda membuat daftar.</p>`,
      },
      {
        h2: 'Beli proxy datacenter: langkahnya',
        html: `<ol>
<li>Daftar dengan email dan kata sandi.</li>
<li>Isi saldo: crypto mulai ${C} atau kartu mulai ${K}.</li>
<li>Buat daftar datacenter di dasbor dan pilih negara yang tersedia.</li>
<li>Salin host, port, username dan kata sandi ke program Anda.</li>
</ol>
<p>Jika ingin beli proxy datacenter, tarif per GB di sini mulai ${D}. Tarif itu turun saat top-up tunggal terbesar naik, dan tidak naik lagi setelah tercapai. Total biaya ada di <a href="/id/harga-proxy">harga proxy</a>. Jenis proxy lain dibahas di <a href="/id/apa-itu-proxy">apa itu proxy</a>.</p>`,
      },
      {
        h2: 'Protokol dan batas pemakaian',
        html: `<p>Setiap jalur bisa dipakai lewat HTTP, HTTPS dan SOCKS5 dengan username dan kata sandi. Tidak ada daftar IP yang harus didaftarkan, dan tidak ada batas koneksi bersamaan. Untuk browser, pakai port HTTP dari jalur yang sama karena Chrome dan Firefox tidak bisa login ke SOCKS5 berkata sandi. Lihat <a href="/id/proxy-socks5">proxy socks5</a> untuk penjelasannya.</p>`,
      },
    ],
    faqs: [
      { q: 'Apakah proxy datacenter memakai IPv4?', a: `Ya. Semua alamat keluar di semua pool adalah IPv4.` },
      { q: 'Apakah ada IP tetap?', a: `Tidak. Alamat berasal dari kumpulan bersama. Sesi lengket mempertahankan satu alamat sampai ${S} menit.` },
      { q: 'Apakah semua negara punya datacenter?', a: `Ketersediaan per negara berubah dan ditampilkan langsung saat Anda membuat daftar, jadi tidak ada janji untuk negara tertentu.` },
      { q: 'Berapa tarifnya?', a: `Mulai ${D} per GB, turun saat top-up tunggal terbesar naik. Bayar crypto mulai ${C} atau kartu mulai ${K}.` },
      { q: 'Apakah bisa dipakai di browser?', a: `Bisa, lewat port HTTP dari jalur yang sama. Browser tidak bisa login ke SOCKS5 dengan kata sandi.` },
    ],
  },
  {
    market: 'id',
    slug: 'proxy-rotasi',
    group: 'rotating',
    nav: 'Proxy rotasi',
    keywords: ['proxy rotasi', 'ip changer', 'ganti ip', 'ip rotator', 'proxy sticky session', 'sticky proxy'],
    title: 'Proxy Rotasi dan Sesi Lengket per GB | BurnerProxy',
    description: `Proxy rotasi: IP baru di setiap permintaan, atau sesi lengket dari 1 menit sampai ${S} menit. Tarif sama, bayar per GB, daftar cukup dengan email.`,
    h1: 'Proxy rotasi: IP baru di setiap permintaan, atau sesi lengket',
    lead: `Setiap jalur bisa berputar atau bertahan. Dalam mode rotasi, setiap permintaan keluar lewat IP baru. Dalam sesi lengket, satu IP dipertahankan dari 1 menit sampai ${S} menit. Anda memilih per daftar, tarifnya sama.`,
    sections: [
      {
        h2: 'Proxy rotasi: cara kerjanya',
        html: `<p>Pada proxy rotasi, Anda memakai satu alamat masuk yang tetap, tetapi alamat keluarnya berubah di setiap permintaan. Program Anda tidak perlu mengganti pengaturan. Cocok untuk pekerjaan yang mengirim banyak permintaan ke banyak halaman, misalnya <a href="/id/proxy-scraping">proxy scraping</a>, pengecekan harga dan pemantauan hasil pencarian.</p>
<p>Rotasi tersedia di semua pool: <a href="/id/proxy-residential">residential</a>, <a href="/id/proxy-mobile">mobile</a> dan <a href="/id/proxy-datacenter">datacenter</a>.</p>`,
      },
      {
        h2: 'Proxy sticky session: satu IP lebih lama',
        html: `<p>Ada pekerjaan yang butuh alamat yang sama selama beberapa menit, misalnya login ke sebuah situs lalu membuka beberapa halaman berurutan. Untuk itu ada proxy sticky session. Anda menentukan lamanya dari 1 menit sampai ${S} menit, dan selama itu semua permintaan keluar lewat alamat yang sama.</p>
<p>Sebagian orang menyebutnya sticky proxy. Maksudnya sama. Satu catatan jujur: alamat itu tetap berasal dari kumpulan bersama, jadi kami tidak menyebutnya milik Anda sendiri. Setelah sesi berakhir, alamat kembali ke kumpulan.</p>`,
      },
      {
        h2: 'Ganti IP, IP changer, IP rotator: bukan aplikasi',
        html: `<p>Kata ganti ip biasanya dicari orang yang ingin mengubah alamat di ponsel atau komputer dengan satu aplikasi. Layanan ini bukan aplikasi seperti itu. Ini adalah proxy berbayar untuk alat, skrip dan otomatisasi: Anda memasukkan satu jalur ke program, dan program itulah yang keluar lewat alamat lain.</p>
<p>Hal yang sama berlaku untuk ip changer dan ip rotator. Jika yang Anda butuhkan adalah ip rotator untuk skrip sendiri, jalur rotasi di sini memang untuk itu. Perlu diingat bahwa proxy hanya berlaku untuk program tempat ia dipasang, tidak untuk seluruh perangkat, dan tidak mengenkripsi lalu lintas.</p>`,
      },
      {
        h2: 'Memilih antara rotasi dan sesi',
        html: `<ul>
<li><strong>Rotasi</strong>: banyak permintaan kecil yang tidak saling bergantung.</li>
<li><strong>Sesi lengket</strong>: langkah berurutan yang harus datang dari alamat yang sama.</li>
</ul>
<p>Tarif keduanya sama, jadi Anda cukup membuat dua daftar dan memakai yang sesuai. Harga per GB dijelaskan di <a href="/id/harga-proxy">harga proxy</a>. Untuk pemasangan, lihat <a href="/id/cara-setting-proxy">cara setting proxy</a>.</p>`,
      },
    ],
    faqs: [
      { q: 'Apa beda rotasi dan sesi lengket?', a: `Rotasi memberi IP baru di setiap permintaan. Sesi lengket mempertahankan satu IP dari 1 menit sampai ${S} menit.` },
      { q: 'Apakah tarif sesi lengket lebih mahal?', a: `Tidak. Tarif per GB sama untuk keduanya, dan Anda memilih per daftar.` },
      { q: 'Apakah ini aplikasi untuk ganti IP di HP?', a: `Bukan. Ini proxy berbayar untuk alat dan skrip. Proxy berlaku untuk program tempat ia dipasang, bukan seluruh perangkat.` },
      { q: 'Apakah IP sticky hanya milik saya?', a: `Tidak. Alamat berasal dari kumpulan bersama dan kembali ke kumpulan setelah sesi berakhir.` },
      { q: 'Pool mana yang mendukung rotasi?', a: `Semua: residential, mobile dan datacenter.` },
    ],
  },
  {
    market: 'id',
    slug: 'proxy-socks5',
    group: 'socks5',
    nav: 'Proxy SOCKS5',
    pool: 'datacenter',
    keywords: ['proxy socks5', 'beli proxy socks5', 'beli socks5', 'socks5 vs http', 'socks5 username password', 'socks5 chrome', 'proxy socks5 telegram'],
    title: 'Proxy SOCKS5 dengan Username dan Password | BurnerProxy',
    description: `Proxy SOCKS5 di semua pool: residential, mobile dan datacenter. Login dengan username dan kata sandi, mulai ${D} per GB, bayar crypto atau kartu.`,
    h1: 'Proxy SOCKS5: login dengan username dan kata sandi, per GB',
    lead: `Setiap jalur di layanan ini bekerja lewat HTTP, HTTPS dan SOCKS5 sekaligus. Anda tidak perlu membeli SOCKS5 secara terpisah. Cukup pilih protokol di program Anda dan masukkan username serta kata sandi dari dasbor.`,
    sections: [
      {
        h2: 'Beli proxy SOCKS5: satu jalur, tiga protokol',
        html: `<p>Bagi yang ingin beli proxy socks5 atau sekadar beli socks5, ada kabar sederhana: tidak ada produk terpisah. Jalur yang sama menerima HTTP, HTTPS dan SOCKS5. Anda memilih di sisi program, bukan di sisi pembelian.</p>
<p>Ketiga pool mendukungnya: <a href="/id/proxy-residential">residential</a>, <a href="/id/proxy-mobile">mobile</a> dan <a href="/id/proxy-datacenter">datacenter</a>. Tarif terendah mulai ${D} per GB untuk datacenter. Isi saldo dengan crypto mulai ${C} atau kartu mulai ${K}.</p>`,
      },
      {
        h2: 'SOCKS5 vs HTTP: mana yang dipilih',
        html: `<p>Soal socks5 vs http, perbedaannya ada pada jenis lalu lintas. HTTP dan HTTPS paham permintaan web, sehingga paling cocok untuk browser dan skrip yang memanggil halaman. SOCKS5 meneruskan koneksi apa saja tanpa memahami isinya, jadi dipakai oleh program yang bukan browser, misalnya aplikasi pesan atau alat jaringan.</p>
<p>Keduanya tidak mengenkripsi. Proxy hanya mengalihkan jalan keluar, dan hanya untuk program tempat ia diatur.</p>`,
      },
      {
        h2: 'SOCKS5 username password dan SOCKS5 Chrome',
        html: `<p>Untuk socks5 username password, Anda memasukkan dua isian itu di pengaturan program yang mendukung. Tidak ada daftar IP yang harus Anda daftarkan, jadi proxy bisa dipakai dari jaringan mana pun asalkan login benar.</p>
<p>Soal socks5 chrome ada batasan yang perlu diketahui: Chrome dan Firefox tidak bisa login ke proxy SOCKS5 yang memakai kata sandi. Di browser, pakai port HTTP dari jalur yang sama. Port-nya tertera di samping setiap jalur di dasbor. Langkah lengkap ada di <a href="/id/cara-setting-proxy">cara setting proxy</a>.</p>
<pre><code>curl --socks5-hostname USERNAME:PASSWORD@HOST:PORT https://example.com</code></pre>`,
      },
      {
        h2: 'Proxy SOCKS5 Telegram',
        html: `<p>Pengaturan proxy di aplikasi Telegram menerima SOCKS5 dengan username dan kata sandi. Karena itu proxy socks5 telegram bisa memakai jalur berbayar dari layanan ini. Isi host, port, username dan kata sandi, lalu simpan. Panduan khusus ada di <a href="/id/proxy-telegram">proxy Telegram</a>.</p>
<p>Untuk memilih antara rotasi dan sesi, baca <a href="/id/proxy-rotasi">proxy rotasi</a>. Sesi lengket sampai ${S} menit lebih cocok untuk aplikasi yang membuka koneksi lama.</p>`,
      },
    ],
    faqs: [
      { q: 'Apakah SOCKS5 dijual terpisah?', a: `Tidak. Setiap jalur bekerja lewat HTTP, HTTPS dan SOCKS5 dengan username dan kata sandi yang sama.` },
      { q: 'Kenapa Chrome tidak bisa login ke SOCKS5?', a: `Chrome dan Firefox tidak mendukung login SOCKS5 dengan kata sandi. Pakai port HTTP dari jalur yang sama di browser.` },
      { q: 'Apa perlu mendaftarkan IP saya?', a: `Tidak. Login memakai username dan kata sandi, tanpa daftar IP.` },
      { q: 'Apakah SOCKS5 mengenkripsi lalu lintas?', a: `Tidak. Proxy hanya mengalihkan jalan keluar, dan hanya untuk program tempat ia diatur.` },
      { q: 'Berapa tarif SOCKS5?', a: `Sama dengan pool yang dipilih: mulai ${R} residential, ${M} mobile, ${D} datacenter per GB.` },
      { q: 'Bisakah dipakai untuk Telegram?', a: `Bisa. Telegram menerima SOCKS5 dengan username dan kata sandi di pengaturan proxy-nya.` },
    ],
  },
  {
    market: 'id',
    slug: 'harga-proxy',
    group: 'per-gb',
    nav: 'Harga proxy',
    pool: 'datacenter',
    keywords: ['harga proxy', 'proxy murah', 'proxy residential murah', 'beli proxy murah', 'proxy indonesia murah', 'proxy price', 'proxy bayar per gb'],
    title: 'Harga Proxy: Bayar per GB, Tanpa Langganan | BurnerProxy',
    description: `Harga proxy dihitung per GB: residential mulai ${R}, mobile ${M}, datacenter ${D}. Anda hanya membayar GB yang terpakai, tarif turun saat top-up naik.`,
    h1: 'Harga proxy: bayar per GB yang terpakai, tanpa langganan',
    lead: `Tidak ada paket bulanan dan tidak ada sewa per IP. Setiap GB yang lewat dihitung dan dipotong dari saldo. Tarif terendah: ${R} residential, ${M} mobile, ${D} datacenter, dan tarif itu turun ketika top-up Anda makin besar.`,
    sections: [
      {
        h2: 'Cara menghitung harga proxy',
        html: `<p>Harga proxy di sini punya dua komponen saja: jenis pool dan jumlah GB. Anda mengisi saldo dalam dolar, lalu setiap GB yang lewat dikurangkan dari saldo sesuai tarif pool itu. Tidak ada biaya per IP, per koneksi atau per bulan.</p>
<ul>
<li><strong><a href="/id/proxy-residential">Residential</a></strong>: mulai ${R} per GB.</li>
<li><strong><a href="/id/proxy-mobile">Mobile</a></strong>: mulai ${M} per GB.</li>
<li><strong><a href="/id/proxy-datacenter">Datacenter</a></strong>: mulai ${D} per GB.</li>
</ul>
<p>Angka di atas adalah tarif terendah. Tabel lengkap tersedia di dasbor setelah Anda daftar.</p>`,
      },
      {
        h2: 'Proxy murah? Yang berlaku di sini: bayar per GB',
        html: `<p>Pencarian proxy murah, beli proxy murah dan proxy residential murah biasanya berarti satu hal: orang tidak ingin membayar untuk sesuatu yang tidak dipakai. Jawaban kami adalah penagihan per GB. Anda membayar data yang benar-benar lewat, bukan masa langganan yang mungkin terlewat.</p>
<p>Kami tidak memakai klaim paling murah dan tidak menawarkan paket tanpa penagihan. Setiap GB dibayar. Yang kami tawarkan adalah tarif yang turun seiring top-up: semakin besar top-up tunggal terbesar Anda, semakin rendah tarif per GB, dan tarif yang sudah tercapai tidak naik lagi.</p>
<p>Bagi yang mengetik proxy indonesia murah, logikanya sama. Pilihan negara tidak mengubah cara penagihan: yang dihitung tetap GB, dan tarifnya mengikuti pool yang Anda pilih.</p>`,
      },
      {
        h2: 'Proxy price dan proxy bayar per GB: contoh hitungan',
        html: `<p>Pembaca yang membandingkan proxy price dari berbagai tempat biasanya ingin contoh angka. Misalkan tarif residential Anda sudah di tingkat terendah, ${R} per GB. Pemakaian 10 GB berarti ${ten}. Jika bulan ini Anda hanya memakai 2 GB, yang berkurang hanya 2 GB dari saldo, dan sisanya tetap ada untuk bulan depan.</p>
<p>Itulah arti proxy bayar per gb di sini: tidak ada kuota yang harus dihabiskan. Saldo tidak pernah hangus.</p>`,
      },
      {
        h2: 'Top-up dan metode bayar',
        html: `<p>Crypto mulai ${C} pada setiap top-up: Bitcoin, Monero, USDT (TRC20 atau ERC20), Ethereum, Litecoin, USDC dan Solana. Kartu mulai ${K} dengan verifikasi 3-D Secure. Top-up pertama mendapat tambahan kredit ${B}. Tidak ada metode pembayaran lain.</p>
<p>Setelah saldo masuk, Anda bisa membuka jalur kapan saja. Untuk langkah lengkapnya, lihat <a href="/id/beli-proxy">beli proxy</a>.</p>`,
      },
    ],
    faqs: [
      { q: 'Berapa harga proxy per GB?', a: `Tarif terendah: ${R} residential, ${M} mobile, ${D} datacenter. Tarif turun saat top-up tunggal terbesar naik.` },
      { q: 'Apakah ada langganan bulanan?', a: `Tidak. Tidak ada yang diperpanjang otomatis. Anda membayar per GB yang terpakai.` },
      { q: 'Apakah saldo bisa hangus?', a: `Tidak. Saldo tetap ada sampai Anda memakainya.` },
      { q: 'Apakah tarif yang sudah turun bisa naik lagi?', a: `Tidak. Tarif ditentukan oleh top-up tunggal terbesar Anda dan tidak kembali naik.` },
      { q: 'Bagaimana cara membayar?', a: `Crypto mulai ${C} atau kartu mulai ${K}. Tidak ada metode lain.` },
      { q: 'Di mana tabel harga lengkapnya?', a: `Di dasbor setelah daftar. Pendaftaran cukup dengan email dan kata sandi.` },
    ],
  },
  {
    market: 'id',
    slug: 'proxy-anonim',
    group: 'anonymous',
    nav: 'Proxy anonim',
    keywords: ['proxy anonim', 'proxy anonymous', 'sembunyikan ip', 'proxy hide ip'],
    title: 'Proxy Anonim: Daftar dengan Email Saja | BurnerProxy',
    description: `Proxy anonim berbayar: daftar cukup dengan email, tanpa KTP berapa pun jumlahnya, bayar crypto atau kartu, situs yang Anda kunjungi tidak dicatat.`,
    h1: 'Proxy anonim: daftar dengan email, tanpa KTP, tanpa catatan situs',
    lead: `Kata anonim di sini punya arti yang terukur. Pendaftaran hanya memakai email, tidak ada KTP pada jumlah berapa pun, crypto diterima, dan kami tidak mencatat situs yang Anda kunjungi. Ini layanan berbayar, bukan daftar alamat terbuka.`,
    sections: [
      {
        h2: 'Proxy anonim yang berbayar: apa artinya',
        html: `<p>Pencarian proxy anonim sering berujung ke daftar alamat terbuka yang dipakai banyak orang. Di sini lain: jalur Anda berisi username dan kata sandi pribadi, tarifnya per GB, dan setiap GB dibayar. Anonim di sini bukan tentang daftar umum, tetapi tentang seberapa sedikit yang perlu Anda serahkan.</p>
<ul>
<li>Pendaftaran: email dan kata sandi.</li>
<li>Tidak ada KTP, swafoto atau nomor telepon, di jumlah top-up berapa pun.</li>
<li>Pembayaran crypto diterima mulai ${C}, selain kartu mulai ${K}.</li>
</ul>`,
      },
      {
        h2: 'Yang disimpan dan yang tidak',
        html: `<p>Kami menyimpan tiga hal: email, jumlah GB per jalur, dan riwayat top-up. Kami tidak menyimpan situs yang Anda buka dan tidak menyimpan isinya. Karena itu tidak ada catatan situs yang bisa diserahkan atau dibaca ulang.</p>
<p>Perlu diingat bahwa catatan di sisi layanan kami hanyalah satu bagian. Situs tujuan tetap melihat alamat IP yang keluar dari proxy, dan program Anda tetap mengirim apa yang Anda perintahkan.</p>`,
      },
      {
        h2: 'Sembunyikan IP: apa yang berubah dan apa yang tidak',
        html: `<p>Jika Anda ingin sembunyikan ip dari situs tujuan, proxy mengganti alamat yang terlihat oleh situs itu dengan alamat dari kumpulan kami. Itu saja. Proxy tidak mengenkripsi lalu lintas, tidak mengubah sidik jari browser, dan hanya berlaku untuk program tempat ia diatur. Ia bukan pengganti perlindungan lain.</p>
<p>Mereka yang mencari proxy hide ip atau proxy anonymous biasanya ingin tahu hal yang sama: apa yang berubah dan siapa yang melihat apa. Ringkasnya, situs tujuan melihat alamat proxy, bukan alamat Anda. Layanan kami melihat berapa GB yang lewat, bukan situs apa yang dibuka.</p>`,
      },
      {
        h2: 'Memilih jenis alamat',
        html: `<p>Anonimitas tidak bergantung pada jenis pool. Pilih berdasarkan kebutuhan: <a href="/id/proxy-residential">proxy residential</a> untuk alamat rumahan, <a href="/id/proxy-mobile">proxy mobile</a> untuk alamat operator seluler, dan <a href="/id/proxy-datacenter">proxy datacenter</a> untuk volume. Cara mendaftar dan membayar ada di <a href="/id/beli-proxy">beli proxy</a>.</p>`,
      },
    ],
    faqs: [
      { q: 'Apakah daftar butuh KTP?', a: `Tidak, di jumlah berapa pun. Cukup email dan kata sandi.` },
      { q: 'Apakah situs yang saya buka dicatat?', a: `Tidak. Yang disimpan hanya email, jumlah GB per jalur dan riwayat top-up.` },
      { q: 'Apakah proxy mengenkripsi lalu lintas?', a: `Tidak. Proxy hanya mengalihkan jalan keluar program tempat ia diatur.` },
      { q: 'Apakah proxy mengubah sidik jari browser?', a: `Tidak. Yang berubah hanya alamat IP yang dilihat situs tujuan.` },
      { q: 'Bisa bayar dengan crypto?', a: `Bisa: Bitcoin, Monero, USDT, Ethereum, Litecoin, USDC dan Solana, mulai ${C}. Kartu mulai ${K}.` },
    ],
  },
  {
    market: 'id',
    slug: 'proxy-terbaik',
    group: 'best',
    nav: 'Proxy terbaik',
    keywords: ['proxy terbaik'],
    title: 'Proxy Terbaik: Cara Memilih yang Cocok | BurnerProxy',
    description: `Proxy terbaik bergantung pada kebutuhan. Panduan memilih: jenis pool, rotasi, penagihan, protokol dan syarat daftar, dengan layanan ini sebagai contoh.`,
    h1: 'Proxy terbaik: cara memilih yang cocok untuk pekerjaan Anda',
    lead: `Tidak ada satu proxy terbaik untuk semua orang. Yang ada adalah proxy yang cocok untuk pekerjaan tertentu. Berikut lima pertanyaan yang membantu Anda memilih, dengan layanan ini sebagai contoh jawabannya.`,
    sections: [
      {
        h2: 'Pertama: jenis pool',
        html: `<p>Pilih berdasarkan siapa yang diharapkan situs tujuan. Alamat rumahan cocok bila situs memperlakukan pengunjung rumahan dengan baik. Alamat seluler cocok untuk tampilan ponsel. Alamat server cocok untuk volume besar. Di layanan ini ketiganya ada dalam satu saldo: <a href="/id/proxy-residential">residential</a> mulai ${R}, <a href="/id/proxy-mobile">mobile</a> mulai ${M} dan <a href="/id/proxy-datacenter">datacenter</a> mulai ${D} per GB.</p>`,
      },
      {
        h2: 'Kedua: rotasi atau sesi',
        html: `<p>Tanyakan apakah penyedia memberi pilihan IP baru di setiap permintaan dan sesi yang bertahan. Di sini keduanya ada dan tarifnya sama. Sesi lengket bertahan dari 1 menit sampai ${S} menit. Penjelasannya ada di <a href="/id/proxy-rotasi">proxy rotasi</a>.</p>`,
      },
      {
        h2: 'Ketiga: cara penagihan',
        html: `<p>Pilihlah penagihan yang sesuai pola pakai Anda. Bila pemakaian naik turun, tagihan per GB lebih masuk akal daripada paket bulanan yang sisa datanya hangus. Di sini saldo tidak hangus dan tarif turun mengikuti top-up tunggal terbesar. Hitungannya ada di <a href="/id/harga-proxy">harga proxy</a>.</p>`,
      },
      {
        h2: 'Keempat dan kelima: protokol dan syarat daftar',
        html: `<p>Pastikan jalur mendukung protokol yang dipakai program Anda: HTTP, HTTPS dan SOCKS5. Periksa juga apakah ada daftar IP yang wajib didaftarkan dan apakah koneksi bersamaan dibatasi. Di sini tidak ada daftar IP dan tidak ada batas koneksi. Untuk SOCKS5 di browser, lihat <a href="/id/proxy-socks5">proxy socks5</a>.</p>
<p>Terakhir, lihat apa yang diminta saat mendaftar. Di sini hanya email dan kata sandi, tanpa KTP. Pembayaran lewat crypto mulai ${C} atau kartu mulai ${K}. Rinciannya ada di <a href="/id/proxy-anonim">proxy anonim</a>.</p>`,
      },
      {
        h2: 'Cara menguji sebelum berkomitmen',
        html: `<p>Isi saldo kecil dan jalankan pekerjaan nyata Anda dalam skala kecil. Perhatikan apakah alamat berasal dari negara yang Anda pilih dan apakah situs tujuan Anda berjalan seperti yang diharapkan. Karena penagihan per GB, uji coba kecil hanya memakai sedikit saldo. Alat <a href="/id/cek-proxy">cek proxy</a> membantu memeriksa jalur Anda.</p>`,
      },
    ],
    faqs: [
      { q: 'Mana proxy terbaik untuk pemula?', a: `Mulailah dari kebutuhan: tampilan rumahan, ponsel, atau volume. Lalu pilih pool yang sesuai dan uji dengan saldo kecil.` },
      { q: 'Apakah ada satu jenis proxy yang selalu terbaik?', a: `Tidak. Setiap jenis punya fungsi: rumahan, seluler, atau server. Pilih sesuai pekerjaan.` },
      { q: 'Apa yang perlu diperiksa dari sisi penagihan?', a: `Apakah per GB atau paket, apakah saldo hangus, dan bagaimana tarif berubah saat top-up naik.` },
      { q: 'Apakah perlu mendaftarkan IP?', a: `Di layanan ini tidak. Login memakai username dan kata sandi.` },
      { q: 'Berapa saldo untuk uji coba?', a: `Mulai ${C} dengan crypto atau ${K} dengan kartu.` },
    ],
  },
  {
    market: 'id',
    slug: 'apa-itu-proxy',
    group: 'guide-proxy',
    nav: 'Apa itu proxy',
    keywords: ['apa itu proxy', 'fungsi proxy', 'apa itu proxy server', 'jenis proxy', 'apa itu proxy residential', 'apa itu residential proxy', 'backconnect proxy'],
    title: 'Apa Itu Proxy? Fungsi dan Jenisnya | BurnerProxy',
    description: `Apa itu proxy? Penjelasan sederhana: cara kerja, fungsi, jenis residential, mobile dan datacenter, serta apa yang tidak dilakukan sebuah proxy.`,
    h1: 'Apa itu proxy: cara kerja, fungsi dan jenisnya',
    lead: `Proxy adalah perantara antara program Anda dan situs tujuan. Permintaan Anda lewat proxy lebih dulu, lalu situs melihat alamat IP milik proxy, bukan alamat Anda. Halaman ini menjelaskan cara kerja, fungsi dan jenisnya.`,
    sections: [
      {
        h2: 'Apa itu proxy server',
        html: `<p>Kalau Anda bertanya apa itu proxy server, bayangkan sebuah kurir. Anda menyerahkan permintaan ke kurir, kurir mengantarkannya ke situs, lalu membawa balasannya kembali. Situs hanya mengenal kurir. Kurir ini adalah server dengan alamat IP sendiri, dan program Anda terhubung ke sana memakai host, port, username dan kata sandi.</p>
<p>Perlu diingat batasannya: proxy tidak mengenkripsi lalu lintas, tidak mengubah sidik jari browser, dan hanya berlaku untuk program tempat ia diatur. Ia bukan pengganti aplikasi lain.</p>`,
      },
      {
        h2: 'Fungsi proxy',
        html: `<p>Fungsi proxy yang paling umum:</p>
<ul>
<li>Melihat situs dari negara atau kota lain, misalnya untuk membandingkan harga dan iklan.</li>
<li>Membagi banyak permintaan ke banyak alamat dalam pengumpulan data, lihat <a href="/id/proxy-scraping">proxy scraping</a>.</li>
<li>Memisahkan alamat tempat beberapa akun atau alat bekerja.</li>
<li>Menguji situs dan aplikasi sendiri dari lokasi yang berbeda.</li>
</ul>`,
      },
      {
        h2: 'Jenis proxy',
        html: `<p>Jenis proxy yang paling sering dibicarakan dibedakan menurut asal alamat:</p>
<ul>
<li><strong>Residential</strong>: alamat dari koneksi rumah. Lihat <a href="/id/proxy-residential">proxy residential</a>.</li>
<li><strong>Mobile</strong>: alamat dari jaringan seluler 4G dan 5G. Lihat <a href="/id/proxy-mobile">proxy mobile</a>.</li>
<li><strong>Datacenter</strong>: alamat dari server. Lihat <a href="/id/proxy-datacenter">proxy datacenter</a>.</li>
</ul>
<p>Selain itu ada pembeda lain: protokol (HTTP, HTTPS, SOCKS5) dan cara alamat dipakai (berganti atau bertahan). Soal protokol, baca <a href="/id/proxy-socks5">proxy socks5</a>.</p>`,
      },
      {
        h2: 'Apa itu proxy residential dan backconnect proxy',
        html: `<p>Pertanyaan apa itu proxy residential dijawab singkat: proxy yang keluar lewat alamat koneksi rumahan. Dalam bahasa Inggris orang menulis apa itu residential proxy, artinya sama.</p>
<p>Istilah backconnect proxy menggambarkan bentuk yang dipakai di sini: Anda tidak terhubung ke satu alamat tertentu, melainkan ke satu pintu masuk yang meneruskan permintaan ke alamat lain dari kumpulan. Hasilnya, alamat keluar bisa berganti di setiap permintaan tanpa Anda mengubah pengaturan. Cara memilih mode ada di <a href="/id/proxy-rotasi">proxy rotasi</a>.</p>`,
      },
      {
        h2: 'Dari mana memulai',
        html: `<p>Bila sudah paham dasarnya, langkah berikutnya adalah memasang satu jalur di program Anda. Panduannya ada di <a href="/id/cara-setting-proxy">cara setting proxy</a>. Untuk membuka jalur, lihat <a href="/id/beli-proxy">beli proxy</a>.</p>`,
      },
    ],
    faqs: [
      { q: 'Apa itu proxy dalam satu kalimat?', a: `Perantara yang meneruskan permintaan Anda ke situs tujuan, sehingga situs melihat alamat IP proxy, bukan alamat Anda.` },
      { q: 'Apakah proxy sama dengan VPN?', a: `Tidak. Proxy hanya berlaku untuk program tempat ia diatur dan tidak mengenkripsi lalu lintas.` },
      { q: 'Apa saja jenis proxy?', a: `Menurut asal alamat: residential, mobile dan datacenter. Menurut protokol: HTTP, HTTPS dan SOCKS5.` },
      { q: 'Apa itu backconnect proxy?', a: `Satu pintu masuk yang meneruskan permintaan Anda ke alamat lain dari kumpulan, sehingga alamat keluar bisa berganti tanpa mengubah pengaturan.` },
      { q: 'Apakah proxy mengubah sidik jari browser?', a: `Tidak. Yang berubah hanya alamat IP yang dilihat situs tujuan.` },
    ],
  },
  {
    market: 'id',
    slug: 'cara-setting-proxy',
    group: 'setup',
    nav: 'Cara setting proxy',
    keywords: ['cara menggunakan proxy', 'cara setting proxy di android', 'cara pasang proxy', 'cara setting proxy', 'cara setting proxy di chrome', 'cara menggunakan proxy di hp'],
    title: 'Cara Menggunakan Proxy: Setting di HP dan Browser | BurnerProxy',
    description: `Cara menggunakan proxy langkah demi langkah: setting proxy di Android, di browser Chrome dan lewat skrip. Siapkan host, port, username dan kata sandi.`,
    h1: 'Cara menggunakan proxy: setting di Android, browser dan skrip',
    lead: `Setiap jalur memberi empat isian: host, port, username dan kata sandi. Panduan ini menunjukkan ke mana isian itu dimasukkan di Android, di browser dan di skrip. Proxy hanya berlaku untuk program tempat Anda memasangnya.`,
    sections: [
      {
        h2: 'Yang perlu disiapkan',
        html: `<p>Sebelum mulai, buka dasbor dan salin empat hal dari jalur Anda: host, port, username dan kata sandi. Jalur bisa dibuat setelah saldo terisi, lihat <a href="/id/beli-proxy">beli proxy</a>. Port HTTP dan port SOCKS5 tertera di samping jalur. Untuk browser, pakai port HTTP.</p>`,
      },
      {
        h2: 'Cara menggunakan proxy di HP',
        html: `<p>Cara menggunakan proxy di hp berbeda menurut program. Pengaturan proxy Wi-Fi bawaan Android hanya meminta host dan port, tanpa username dan kata sandi, jadi kurang pas untuk jalur ini. Pilihan yang lebih mudah adalah aplikasi yang punya isian proxy sendiri, seperti Telegram. Lihat <a href="/id/proxy-telegram">proxy Telegram</a>.</p>
<p>Untuk cara setting proxy di android lewat Wi-Fi: buka Pengaturan, pilih Wi-Fi, tekan lama jaringan yang tersambung, ubah jaringan, lalu pada Proxy pilih Manual dan isi host serta port. Karena bagian ini tidak punya isian login, cara ini hanya cocok bila jalur Anda tidak meminta kata sandi pada bagian itu. Selebihnya, pakai aplikasi yang mendukung login.</p>`,
      },
      {
        h2: 'Cara setting proxy di Chrome',
        html: `<p>Bila Anda mencari cara setting proxy di chrome: Chrome memakai pengaturan proxy sistem. Di Windows, buka Pengaturan, Jaringan, Proxy, lalu isi host dan port HTTP. Saat halaman pertama dibuka, Chrome meminta username dan kata sandi. Isi sesuai dasbor.</p>
<p>Perlu diingat, Chrome dan Firefox tidak bisa login ke SOCKS5 dengan kata sandi, jadi pakai port HTTP. Lihat <a href="/id/proxy-socks5">proxy socks5</a>. Firefox punya isian proxy sendiri di pengaturan jaringan.</p>`,
      },
      {
        h2: 'Cara setting proxy di skrip',
        html: `<p>Cara pasang proxy di skrip paling sederhana lewat satu baris. Contoh dengan curl:</p>
<pre><code>curl -x http://USERNAME:PASSWORD@HOST:PORT https://example.com</code></pre>
<p>Hampir setiap bahasa pemrograman punya opsi serupa. Isi nilai dari dasbor, lalu jalankan. Untuk pekerjaan yang butuh alamat berganti, pilih mode rotasi; untuk langkah berurutan, pilih sesi lengket sampai ${S} menit. Penjelasannya di <a href="/id/proxy-rotasi">proxy rotasi</a>.</p>`,
      },
      {
        h2: 'Memeriksa hasilnya',
        html: `<p>Setelah cara setting proxy selesai, periksa alamat yang dilihat situs. Buka halaman yang menampilkan IP Anda lewat program yang sudah diatur. Alamatnya harus berbeda dari alamat biasa. Bila tidak, lihat kembali host, port dan login. Alat <a href="/id/cek-proxy">cek proxy</a> juga membantu. Dasar-dasarnya ada di <a href="/id/apa-itu-proxy">apa itu proxy</a>.</p>`,
      },
    ],
    faqs: [
      { q: 'Apa yang saya butuhkan untuk memakai proxy?', a: `Host, port, username dan kata sandi dari dasbor, dan program yang mendukung proxy.` },
      { q: 'Port mana yang dipakai di browser?', a: `Port HTTP dari jalur yang sama. Browser tidak bisa login ke SOCKS5 dengan kata sandi.` },
      { q: 'Apakah proxy berlaku untuk seluruh ponsel?', a: `Tidak. Proxy hanya berlaku untuk program tempat ia diatur.` },
      { q: 'Kenapa Chrome meminta login berulang?', a: `Karena jalur memakai username dan kata sandi. Masukkan sesuai dasbor, dan pakai port HTTP.` },
      { q: 'Apakah perlu mendaftarkan IP saya?', a: `Tidak. Login memakai username dan kata sandi saja.` },
    ],
  },
]
