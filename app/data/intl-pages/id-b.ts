/**
 * Indonesian pages, part B (2026-12-06): proxy check, Facebook, Instagram and
 * TikTok, Telegram, scraping, and the country pages (Indonesia, Japan, USA,
 * Korea, India, Singapore). Prices, minimums, the sticky limit and pool sizes
 * come from id-util.ts; cities come from the city catalogue.
 */
import type { IntlPage } from '../intl-markets'
import { B, C, D, K, M, R, S, facts, over } from './id-util'

const n = (x: string) => Number(x.replace('$', ''))
const usdc = (x: number) => `$${x.toFixed(2)}`

export const ID_B: IntlPage[] = [
  {
    market: 'id',
    slug: 'cek-proxy',
    group: 'proxy-check',
    nav: 'Cek proxy',
    keywords: ['proxy checker', 'cek proxy', 'cek proxy online', 'tes proxy'],
    tool: 'my-ip',
    title: 'Proxy checker: cara cek proxy sendiri | BurnerProxy',
    description: 'Proxy checker dan cek proxy online dalam satu halaman: pasang proxy di browser, buka halaman ini, lalu lihat IP dan negara keluarnya.',
    h1: 'Proxy checker: cara cek proxy sendiri dalam beberapa menit',
    lead: 'Situs ini tidak punya proxy checker terpisah, dan Anda tidak membutuhkannya. Kotak di bagian atas halaman ini menampilkan alamat IP yang dilihat situs web saat ini, beserta negaranya. Pasang proxy di browser, muat ulang halaman, dan bandingkan.',
    sections: [
      {
        h2: 'Yang ditampilkan kotak di atas',
        html: `<p>Kotak itu hanya menunjukkan dua hal: alamat IP dan negaranya. Tidak ada skor, tidak ada angka kecepatan, dan tidak ada pemeriksaan daftar hitam. Untuk cek proxy yang paling dasar, dua hal itu sudah menjawab pertanyaan terpenting: apakah lalu lintas Anda benar-benar keluar lewat proxy, dan dari negara mana.</p>
<p>Catat dulu IP Anda sebelum memakai proxy. Setelah proxy dipasang, buka halaman ini lagi. Kalau IP dan negaranya berubah, proxy bekerja. Kalau tidak berubah, browser belum memakai proxy itu.</p>`,
      },
      {
        h2: 'Cek proxy online lewat browser',
        html: `<ol>
<li>Buka satu line di dasbor dan salin host, port, username dan password.</li>
<li>Masukkan data itu ke pengaturan proxy browser atau ke ekstensi pengatur proxy.</li>
<li>Buka halaman ini dan baca kotak di bagian atas.</li>
</ol>
<p>Chrome dan Firefox tidak bisa login ke proxy SOCKS5 dengan password, jadi di browser pakai port HTTP dari line yang sama. Port-nya tertera di samping setiap line di dasbor. Penjelasan langkah demi langkah ada di <a href="/id/cara-setting-proxy">cara setting proxy</a>.</p>`,
      },
      {
        h2: 'Tes proxy dengan satu baris curl',
        html: `<p>Kalau Anda bekerja di terminal atau menjalankan skrip, tes proxy bisa dilakukan tanpa browser. Kirim satu permintaan lewat proxy ke layanan yang membalas dengan alamat IP pengirimnya:</p>
<pre><code>curl -x http://USERNAME:PASSWORD@HOST:PORT https://api.ipify.org</code></pre>
<p>Balasannya satu alamat IP. Jalankan perintah yang sama tanpa <code>-x</code> untuk melihat IP asli Anda, lalu bandingkan keduanya. Untuk SOCKS5, ganti awalan menjadi <code>socks5h://</code>. Soal protokol ini ada di <a href="/id/proxy-socks5">proxy SOCKS5</a>.</p>`,
      },
      {
        h2: 'Apa yang perlu diperhatikan',
        html: `<ul>
<li><strong>IP berbeda dari IP Anda.</strong> Itu tanda pertama bahwa proxy dipakai.</li>
<li><strong>Negara sesuai pilihan.</strong> Kalau line diatur ke satu negara, kotak harus menunjukkan negara itu.</li>
<li><strong>Rotasi.</strong> Pada line rotasi, IP berganti di setiap permintaan. Muat ulang halaman beberapa kali dan lihat apakah alamatnya berganti. Pengaturannya dijelaskan di <a href="/id/proxy-rotasi">proxy rotasi</a>.</li>
<li><strong>Sticky session.</strong> Pada sesi tetap, IP bertahan dari 1 menit sampai ${S} menit, sesuai yang Anda pilih.</li>
</ul>`,
      },
      {
        h2: 'Kalau hasilnya tidak sesuai',
        html: `<p>Halaman tidak mau terbuka? Periksa host, port, username dan password satu per satu, dan pastikan Anda memakai port HTTP di browser. IP masih sama dengan IP asli? Biasanya ekstensi proxy belum aktif, atau browser memakai pengaturan sistem yang lain. Negara tidak sesuai? Cek apakah negara dipilih saat line dibuat.</p>
<p>Perlu diingat, proxy tidak mengenkripsi lalu lintas dan hanya berlaku untuk program tempat ia dipasang. Saldo bisa dimulai dari ${C} dengan kripto, atau ${K} dengan kartu. Harga per GB dan jenis kolam IP ada di <a href="/id/harga-proxy">harga proxy</a>.</p>`,
      },
    ],
    faqs: [
      { q: 'Apakah ada proxy checker online terpisah di sini?', a: 'Tidak. Cara cek yang kami sarankan adalah memasang proxy di browser lalu membuka halaman ini, atau menjalankan satu baris curl. Kotak di atas halaman menampilkan IP dan negara.' },
      { q: 'Apa saja yang ditampilkan kotak di atas halaman?', a: 'Hanya alamat IP yang dilihat situs web dan negaranya. Kotak itu tidak mengukur kecepatan, tidak memberi skor, dan tidak memeriksa daftar hitam.' },
      { q: 'Bagaimana cara cek proxy dari terminal?', a: 'Pakai curl dengan opsi -x, isi username, password, host dan port, lalu minta alamat IP dari layanan yang membalas dengan IP pengirim. Balasannya harus berbeda dari IP asli Anda.' },
      { q: 'Kenapa SOCKS5 tidak bisa dipakai di Chrome?', a: 'Chrome dan Firefox tidak mendukung login SOCKS5 dengan username dan password. Di browser, pakai port HTTP dari line yang sama.' },
      { q: 'Apakah proxy ini mengenkripsi koneksi saya?', a: 'Tidak. Proxy mengganti alamat yang terlihat oleh situs tujuan, tetapi tidak mengenkripsi lalu lintas dan tidak mengubah sidik jari browser.' },
    ],
  },
  {
    market: 'id',
    slug: 'proxy-facebook',
    group: 'social',
    nav: 'Proxy Facebook',
    keywords: ['proxy facebook'],
    title: 'Proxy Facebook per GB, IP rumahan dan seluler | BurnerProxy',
    description: `Proxy Facebook dengan IP residential dan mobile, rotasi atau sticky session, bayar per GB mulai ${R}. Daftar hanya dengan email, bayar kartu atau kripto.`,
    h1: 'Proxy Facebook: IP per akun, bayar sesuai GB',
    lead: `Proxy Facebook dipakai oleh orang yang mengelola beberapa halaman, akun iklan atau akun klien dari satu perangkat. Tiap akun mendapat alamat IP sendiri dari negara yang dipilih, dan tagihan hanya mengikuti GB yang terpakai. Harga residential mulai ${R} per GB.`,
    sections: [
      {
        h2: 'Siapa yang memakai proxy Facebook',
        html: `<p>Agensi kecil dan pekerja lepas sering memegang puluhan halaman milik klien. Kalau semua dibuka dari satu alamat IP, riwayat masuknya terlihat seperti satu perangkat yang berpindah-pindah. Banyak orang lebih suka memisahkan alamat untuk setiap klien, supaya pekerjaan tiap akun tercatat rapi.</p>
<p>Kelompok lain adalah tim iklan. Mereka ingin melihat bagaimana sebuah iklan atau halaman tampil dari negara target, misalnya apakah teks lokal dan penawaran muncul sebagaimana mestinya. Untuk itu IP dari negara yang sama dengan audiens lebih berguna daripada IP kantor.</p>`,
      },
      {
        h2: 'Residential atau mobile untuk Facebook',
        html: `<p>Facebook dibuka sebagian besar lewat ponsel, jadi alamat dari jaringan seluler terlihat wajar. <a href="/id/proxy-mobile">Proxy mobile</a> memakai IP operator 4G dan 5G, dan harganya mulai ${M} per GB. <a href="/id/proxy-residential">Proxy residential</a> memakai IP sambungan rumah, mulai ${R} per GB, dan cocok untuk pekerjaan dari komputer.</p>
<p>Kami tidak menjanjikan apa pun soal keamanan atau status akun. Tidak ada proxy yang bisa menjamin itu. Yang kami sediakan adalah alamat IP dari negara pilihan Anda dan penagihan per GB.</p>`,
      },
      {
        h2: 'Sticky session untuk satu akun',
        html: `<p>Pindah IP di tengah sesi login jarang berguna. Untuk satu akun yang sedang dikerjakan, pilih sticky session: alamat yang sama bertahan dari 1 menit sampai ${S} menit. Setelah sesi selesai, ganti ke alamat lain untuk akun berikutnya.</p>
<p>Rotasi di setiap permintaan lebih cocok untuk pekerjaan yang tidak memakai login, misalnya melihat halaman publik dari banyak lokasi. Keduanya dipilih per line dan harganya sama. Rinciannya ada di <a href="/id/proxy-rotasi">proxy rotasi</a>.</p>`,
      },
      {
        h2: 'Contoh hitungan biaya',
        html: `<p>Anggaplah satu sesi kerja di Facebook membuka feed, pengelola iklan dan beberapa halaman, dan menghabiskan sekitar 250 MB. Sepuluh sesi dalam sehari berarti sekitar 2,5 GB. Dengan line residential, itu ${usdc(n(R) * 2.5)} pada harga terendah ${R} per GB.</p>
<p>Harga per GB turun seiring nilai isi ulang terbesar Anda, dan harga yang sudah tercapai tidak naik lagi. Tabel lengkapnya terlihat di dasbor setelah Anda membuat akun. Tidak ada langganan, dan kredit tidak kedaluwarsa.</p>`,
      },
      {
        h2: 'Cara mulai',
        html: `<p>Buat akun dengan email dan password. Tidak ada KTP, selfie atau nomor telepon. Isi saldo mulai ${C} dengan kripto atau ${K} dengan kartu, dan isi ulang pertama mendapat bonus ${B}. Setelah itu buat line, pilih negara, dan masukkan data login ke browser atau aplikasi Anda. Baca juga <a href="/id/proxy-anonim">proxy anonim</a> untuk data apa saja yang kami simpan.</p>`,
      },
    ],
    faqs: [
      { q: 'Apakah proxy Facebook ini menjamin akun saya aman?', a: 'Tidak ada jaminan seperti itu, dari kami maupun dari penyedia mana pun. Kami hanya menyediakan alamat IP dari negara pilihan Anda, dengan tagihan per GB.' },
      { q: 'Lebih baik residential atau mobile untuk Facebook?', a: `Keduanya tersedia di satu saldo. Residential mulai ${R} per GB dan mobile mulai ${M} per GB. Pilih sesuai cara Anda biasa membuka Facebook: dari komputer atau dari ponsel.` },
      { q: 'Bisakah satu akun memakai IP yang sama terus?', a: `Pilih sticky session. Alamat bertahan dari 1 menit sampai ${S} menit. Alamat berasal dari kolam bersama, jadi tidak ada IP yang eksklusif untuk Anda.` },
      { q: 'Berapa GB yang dipakai untuk Facebook?', a: 'Itu tergantung kegiatan Anda. Feed dengan banyak video memakai jauh lebih banyak daripada pengelola iklan. Pemakaian per line terlihat di dasbor.' },
      { q: 'Apakah ada batas jumlah akun?', a: 'Tidak ada batas koneksi bersamaan di line. Anda membayar GB yang terpakai, bukan jumlah akun.' },
    ],
  },
  {
    market: 'id',
    slug: 'proxy-instagram-tiktok',
    group: 'social-2',
    nav: 'Proxy Instagram TikTok',
    keywords: ['proxy instagram', 'proxy tiktok'],
    title: 'Proxy Instagram dan proxy TikTok per GB | BurnerProxy',
    description: `Proxy Instagram dan proxy TikTok dengan IP residential atau mobile dari negara pilihan Anda. Bayar per GB mulai ${R}, daftar hanya dengan email.`,
    h1: 'Proxy Instagram dan proxy TikTok dengan tagihan per GB',
    lead: 'Instagram dan TikTok sama-sama dibuka dari ponsel, dan keduanya menampilkan konten berbeda menurut negara. Dengan proxy Instagram atau proxy TikTok, Anda memilih negara tempat sesi terlihat berasal. Tagihan dihitung dari GB yang terpakai.',
    sections: [
      {
        h2: 'Kenapa orang memakai proxy Instagram',
        html: `<p>Pembuat konten dan pengelola media sosial ingin tahu bagaimana profil, tagar dan Explore terlihat dari negara lain. Hasilnya sering berbeda dari yang tampil di kota Anda sendiri. Pengelola beberapa merek juga sering memisahkan alamat per merek agar pekerjaannya tidak tercampur.</p>
<p>Instagram banyak memuat gambar dan video pendek, jadi pemakaian data lebih besar dari halaman teks. Karena itu penagihan per GB terasa adil: sesi singkat membayar sedikit, sesi panjang membayar sesuai pemakaian.</p>`,
      },
      {
        h2: 'Kenapa orang memakai proxy TikTok',
        html: `<p>Feed TikTok sangat bergantung pada lokasi. Tren, suara dan iklan di halaman For You berubah menurut negara. Tim pemasaran memakai proxy TikTok untuk memeriksa tampilan kampanye di pasar target, dan peneliti tren memakainya untuk membandingkan feed antarnegara.</p>
<p>Video menghabiskan data lebih cepat daripada kebanyakan situs. Satu jam menggulir feed bisa memakai beberapa ratus MB sampai lebih dari 1 GB, tergantung kualitas video. Pantau pemakaian per line di dasbor supaya tidak ada kejutan.</p>`,
      },
      {
        h2: 'Mobile atau residential',
        html: `<p>Aplikasi ini dirancang untuk jaringan seluler. <a href="/id/proxy-mobile">Proxy mobile</a> memakai IP operator 4G dan 5G dan mulai ${M} per GB. Kalau Anda bekerja dari komputer lewat browser, <a href="/id/proxy-residential">proxy residential</a> mulai ${R} per GB dan sering sudah cukup.</p>
<p>Tidak semua negara punya kolam mobile. Daftar negara dan kota yang tersedia terlihat saat Anda membuat line. Kami tidak menjanjikan hasil tertentu pada akun Anda, hanya alamat IP dan penagihan per GB.</p>`,
      },
      {
        h2: 'Contoh hitungan',
        html: `<p>Misalnya Anda memeriksa tampilan satu kampanye di tiga negara. Tiap negara memakai sesi sekitar 400 MB untuk menggulir feed dan membuka beberapa profil. Totalnya sekitar 1,2 GB. Pada line mobile dengan harga terendah ${M} per GB, biayanya ${usdc(n(M) * 1.2)}.</p>
<p>Jumlah itu naik atau turun menurut pemakaian nyata Anda. Line mobile baru bisa dibuka kalau saldo cukup untuk sekitar 1 GB kredit mobile.</p>`,
      },
      {
        h2: 'Mulai dari email',
        html: `<p>Pembuatan akun hanya memakai email dan password. Isi saldo mulai ${C} dengan kripto atau ${K} dengan kartu, dan kredit tidak kedaluwarsa. Untuk pilihan jenis IP lain, lihat <a href="/id/beli-proxy">beli proxy</a>, dan untuk cara memasang data login ada <a href="/id/cara-setting-proxy">cara setting proxy</a>.</p>`,
      },
    ],
    faqs: [
      { q: 'Apakah proxy Instagram ini bisa dipakai di aplikasi ponsel?', a: 'Bisa, selama aplikasi atau sistem ponsel Anda mengizinkan pengaturan proxy dengan username dan password. Setiap line memakai HTTP, HTTPS dan SOCKS5.' },
      { q: 'Apakah ada jaminan akun tidak terkena pembatasan?', a: 'Tidak ada jaminan dan kami tidak menjanjikannya. Anda mendapat alamat IP dari negara pilihan dan membayar per GB.' },
      { q: 'Berapa harga proxy TikTok?', a: `Residential mulai ${R} per GB dan mobile mulai ${M} per GB. Harga turun seiring isi ulang terbesar Anda, dan tabelnya ada di dasbor.` },
      { q: 'Apakah negara mobile tersedia di mana saja?', a: 'Tidak. Beberapa negara hanya punya kolam residential. Ketersediaan terlihat saat Anda membuat line.' },
      { q: 'Apakah proxy ini mengubah sidik jari perangkat?', a: 'Tidak. Proxy hanya mengganti alamat IP yang terlihat. Ia tidak mengenkripsi lalu lintas dan tidak mengubah sidik jari perangkat atau browser.' },
    ],
  },
  {
    market: 'id',
    slug: 'proxy-telegram',
    group: 'telegram',
    nav: 'Proxy Telegram',
    pool: 'datacenter',
    keywords: ['proxy telegram', 'proxy untuk telegram'],
    title: 'Proxy Telegram SOCKS5 dengan login | BurnerProxy',
    description: `Proxy Telegram lewat SOCKS5 dengan username dan password, diatur di menu proxy Telegram sendiri. Bayar per GB mulai ${D}, daftar hanya dengan email.`,
    h1: 'Proxy Telegram: SOCKS5 dengan username dan password',
    lead: 'Telegram punya pengaturan proxy bawaan yang menerima SOCKS5 lengkap dengan login. Artinya Anda bisa memakai proxy berbayar tanpa aplikasi tambahan. Halaman ini menjelaskan pengisian formulirnya dan hitungan biayanya.',
    sections: [
      {
        h2: 'Proxy untuk Telegram: cara kerjanya',
        html: `<p>Di Telegram, proxy diatur di dalam aplikasi, bukan di sistem. Hanya lalu lintas Telegram yang lewat proxy, dan aplikasi lain di perangkat tetap memakai jaringan biasa. Itu berguna kalau Anda ingin memisahkan satu akun dari alamat IP utama.</p>
<p>Cari menu proxy di pengaturan data dan penyimpanan (nama persisnya sedikit berbeda antarversi dan antarplatform), pilih tambah proxy, lalu pilih jenis SOCKS5.</p>`,
      },
      {
        h2: 'Isi formulir SOCKS5',
        html: `<ol>
<li><strong>Server:</strong> host dari line Anda di dasbor.</li>
<li><strong>Port:</strong> port SOCKS5 yang tertera di samping line.</li>
<li><strong>Username dan password:</strong> data login yang sama dengan line itu.</li>
</ol>
<p>Simpan, lalu aktifkan. Telegram akan menampilkan status sambungan. Untuk mengecek alamat yang keluar, pakai langkah di <a href="/id/cek-proxy">cek proxy</a>. Latar belakang protokolnya ada di <a href="/id/proxy-socks5">proxy SOCKS5</a>.</p>`,
      },
      {
        h2: 'Jenis IP yang cocok',
        html: `<p>Untuk Telegram yang kebutuhan datanya kecil, harga dasar datacenter dari ${D} per GB biasanya paling hemat. Kalau Anda ingin alamat dari sambungan rumah atau seluler, tersedia <a href="/id/proxy-residential">proxy residential</a> mulai ${R} per GB dan <a href="/id/proxy-mobile">proxy mobile</a> mulai ${M} per GB. Ketersediaan datacenter per negara berubah dan terlihat saat line dibuat.</p>`,
      },
      {
        h2: 'Berapa GB yang terpakai',
        html: `<p>Pesan teks hampir tidak memakai data. Yang menghabiskan GB adalah foto, video dan file besar. Contohnya, mengunduh 40 video pendek dengan rata-rata 25 MB menghabiskan sekitar 1 GB. Dengan harga terendah datacenter ${D} per GB, biayanya sekitar ${usdc(n(D))}.</p>
<p>Pemakaian tiap line terlihat di dasbor. Tidak ada langganan dan kredit tidak kedaluwarsa, jadi sisa saldo tetap ada untuk lain kali.</p>`,
      },
      {
        h2: 'Akun dan pembayaran',
        html: `<p>Membuat akun cukup dengan email dan password. Isi ulang dengan kripto mulai ${C} atau dengan kartu mulai ${K}, dan isi ulang pertama mendapat bonus ${B}. Seluruh paket dan harga per GB dijelaskan di <a href="/id/harga-proxy">harga proxy</a>.</p>`,
      },
    ],
    faqs: [
      { q: 'Apakah proxy Telegram ini memakai SOCKS5?', a: 'Ya. Setiap line bekerja lewat HTTP, HTTPS dan SOCKS5 dengan username dan password. Di Telegram, pilih SOCKS5 dan isi login line Anda.' },
      { q: 'Apakah proxy untuk Telegram memengaruhi aplikasi lain?', a: 'Tidak. Pengaturan proxy ada di dalam Telegram, jadi hanya lalu lintas Telegram yang lewat proxy.' },
      { q: 'Di mana saya menemukan host dan port?', a: 'Di dasbor, di samping setiap line. Port SOCKS5 dan port HTTP ditampilkan di sana.' },
      { q: 'Berapa biaya memakai Telegram lewat proxy?', a: `Tagihan hanya mengikuti GB yang terpakai, mulai ${D} per GB untuk datacenter. Pesan teks nyaris tidak memakai data.` },
      { q: 'Apakah ada dukungan dalam bahasa Indonesia?', a: 'Tiket di dasbor dijawab oleh orang, dalam bahasa Inggris.' },
    ],
  },
  {
    market: 'id',
    slug: 'proxy-scraping',
    group: 'scraping',
    nav: 'Proxy scraping',
    keywords: ['proxy scraping', 'proxy untuk scraping'],
    title: 'Proxy scraping rotasi per permintaan | BurnerProxy',
    description: `Proxy scraping berbayar untuk scraper Anda sendiri: rotasi per permintaan, sticky session sampai ${S} menit, bayar per GB mulai ${R}.`,
    h1: 'Proxy scraping: rotasi per permintaan, tagihan per GB',
    lead: 'Halaman ini untuk Anda yang sudah punya scraper dan butuh proxy berbayar yang stabil. Setiap line mendukung rotasi per permintaan dan sticky session, tanpa batas koneksi bersamaan. Biayanya dihitung dari GB yang benar-benar lewat.',
    sections: [
      {
        h2: 'Proxy untuk scraping: dua mode',
        html: `<p><strong>Rotasi:</strong> alamat IP baru di setiap permintaan. Cocok untuk mengambil banyak halaman publik yang tidak memerlukan login, karena permintaan tersebar ke banyak alamat. Panduannya ada di <a href="/id/proxy-rotasi">proxy rotasi</a>.</p>
<p><strong>Sticky session:</strong> alamat yang sama bertahan dari 1 menit sampai ${S} menit. Pakai ini kalau satu alur butuh IP konsisten, misalnya login lalu membuka beberapa halaman berurutan, atau keranjang yang tidak boleh berpindah alamat di tengah jalan. Kedua mode dipilih per line dengan harga yang sama.</p>`,
      },
      {
        h2: 'Konkurensi dan protokol',
        html: `<p>Tidak ada batas koneksi bersamaan, dan tidak ada daftar IP yang harus diizinkan lebih dulu. Scraper Anda cukup mengirim username dan password. Atur laju permintaan sesuai kemampuan situs tujuan dan aturan yang berlaku untuk Anda, karena proxy tidak mengubah hal itu.</p>
<p>Semua line berjalan lewat HTTP, HTTPS dan SOCKS5. Contoh satu permintaan lewat proxy:</p>
<pre><code>curl -x http://USERNAME:PASSWORD@HOST:PORT https://contoh.com/halaman</code></pre>
<p>Pustaka seperti requests, httpx atau Playwright menerima format alamat yang sama. Cek dulu alamat keluarnya dengan <a href="/id/cek-proxy">cek proxy</a>.</p>`,
      },
      {
        h2: 'Hitungan bayar per GB',
        html: `<p>Biaya scraping ditentukan oleh ukuran halaman, bukan jumlah permintaan. Misalnya 100.000 halaman HTML rata-rata 150 KB menghasilkan sekitar 15 GB. Pada harga terendah residential ${R} per GB, itu ${usdc(n(R) * 15)}.</p>
<p>Halaman yang memuat banyak skrip dan gambar bisa 2 MB atau lebih. Untuk jumlah halaman yang sama, pemakaian bisa melonjak jadi sekitar 200 GB. Karena itu blokir gambar, font dan iklan di scraper Anda kalau yang dibutuhkan hanya teksnya. Untuk pekerjaan yang ringan dan tidak sensitif, harga dasar datacenter ${D} per GB bisa menjadi pilihan.</p>`,
      },
      {
        h2: 'Memilih jenis IP',
        html: `<p><a href="/id/proxy-residential">Proxy residential</a> memakai IP sambungan rumah dan lebih sering diterima situs yang memeriksa asal pengunjung. <a href="/id/proxy-mobile">Proxy mobile</a> memakai IP operator seluler. <a href="/id/proxy-datacenter">Proxy datacenter</a> berasal dari server dan paling murah per GB. Semuanya berbagi satu saldo, jadi Anda bisa menguji ketiganya pada target yang sama dan melihat mana yang cocok.</p>
<p>Negara dipilih di setiap pool, dan kota tersedia di pool residential yang mencakupnya. Di kota kecil, jumlah alamat pada satu saat bisa sedikit.</p>`,
      },
      {
        h2: 'Mulai dan isi saldo',
        html: `<p>Buat akun dengan email dan password saja. Isi saldo mulai ${C} dengan kripto atau ${K} dengan kartu. Isi ulang pertama mendapat bonus ${B}. Semua yang bisa dilakukan di dasbor juga bisa lewat API, jadi pembuatan line dapat diotomatisasi. Detail biaya ada di <a href="/id/harga-proxy">harga proxy</a>.</p>`,
      },
    ],
    faqs: [
      { q: 'Apa itu proxy scraping di sini?', a: 'Proxy berbayar yang dipakai scraper buatan Anda sendiri, dengan rotasi per permintaan atau sticky session, dan penagihan per GB.' },
      { q: 'Apakah ada batas permintaan atau koneksi bersamaan?', a: 'Tidak ada batas koneksi bersamaan. Yang dihitung hanya GB yang lewat.' },
      { q: 'Bagaimana cara mengurangi pemakaian GB?', a: 'Blokir gambar, font, video dan iklan di scraper, minta hanya data yang dibutuhkan, dan hindari mengunduh ulang halaman yang sama.' },
      { q: 'Apakah ada API untuk mengotomatisasi line?', a: 'Ada. Apa pun yang bisa dilakukan di dasbor juga bisa dilakukan lewat API.' },
      { q: 'Apakah ada jaminan scraper tidak diblokir?', a: 'Tidak ada jaminan. Situs tujuan memutuskan sendiri. Kami menyediakan alamat IP yang berganti dan tagihan yang jelas.' },
    ],
  },
  {
    market: 'id',
    slug: 'proxy-indonesia',
    group: 'geo-id',
    nav: 'Proxy Indonesia',
    keywords: ['proxy indonesia', 'proxy server indonesia', 'ip indonesia', 'proxy residential indonesia', 'mobile proxy indonesia', 'proxy ip indonesia', 'ip proxy indonesia', 'beli proxy indonesia', 'jual proxy indonesia', 'proxy jakarta', 'ip rumahan', 'pakai ip indonesia'],
    title: 'Proxy Indonesia berbayar: IP rumahan & seluler | BurnerProxy',
    description: `Proxy Indonesia berbayar: IP residential dan mobile dari Jakarta sampai Makassar, rotasi atau sticky, tagihan per GB mulai ${R}. Daftar dengan email.`,
    h1: 'Proxy Indonesia: IP rumahan dan seluler, bayar per GB',
    lead: `Ini bukan aplikasi VPN. Ini proxy Indonesia berbayar: IP residential dan IP mobile dari dalam negeri, dengan rotasi atau sticky session, dan tagihan per GB. Pool residential di Indonesia ${over('ID')} IP, harga mulai ${R} per GB.`,
    sections: [
      {
        h2: 'Proxy server Indonesia, tetapi berbayar dan jelas',
        html: `<p>Orang yang mencari proxy server Indonesia sering ingin sesuatu yang stabil dan jelas biayanya. Caranya di sini: Anda membuat akun, mengisi saldo, lalu menerima host, port, username dan password yang dipakai di program Anda sendiri. Setiap GB dibayar, dan tidak ada langganan.</p>
<p>Proxy ip Indonesia seperti ini, atau ip proxy Indonesia dalam urutan kata lain, berguna untuk melihat situs lokal sebagaimana pengunjung di dalam negeri melihatnya. Contohnya harga dan stok di Tokopedia, Shopee dan Bukalapak, iklan baris di OLX, atau hasil pencarian di google.co.id. Halaman-halaman itu sering berbeda menurut lokasi pengunjung.</p>`,
      },
      {
        h2: 'IP rumahan, seluler, dan cara memakainya',
        html: `<p>Proxy residential Indonesia memakai IP rumahan: alamat dari sambungan internet rumah, bukan dari server. Pakai ip rumahan kalau Anda perlu hasil yang mirip dengan yang dilihat pelanggan biasa. Penjelasan jenisnya ada di <a href="/id/proxy-residential">proxy residential</a>.</p>
<p>Mobile proxy Indonesia memakai IP dari jaringan operator 4G dan 5G, dan harganya mulai ${M} per GB. Untuk membuka line mobile, saldo harus cukup untuk kira-kira 1 GB kredit mobile. Rinciannya di <a href="/id/proxy-mobile">proxy mobile</a>.</p>
<p>Rotasi mengganti IP di setiap permintaan, sedangkan sticky session mempertahankan satu alamat dari 1 menit sampai ${S} menit. Lihat <a href="/id/proxy-rotasi">proxy rotasi</a> untuk memilih mode.</p>`,
      },
      {
        h2: 'Proxy Jakarta dan kota lain',
        html: `<p>Di pool residential, kota bisa dipilih. Pilihan yang ada antara lain Jakarta, Surabaya, Bandung, Medan, Makassar, Semarang, Yogyakarta dan Denpasar. Proxy Jakarta paling sering diminta, tetapi di kota besar mana pun jumlah alamat berubah dari waktu ke waktu. Di kota kecil, alamat yang tersedia pada satu saat bisa sedikit, jadi untuk pekerjaan besar lebih aman memilih negara saja.</p>`,
      },
      {
        h2: 'Contoh hitungan: membandingkan harga di marketplace',
        html: `<p>Anggaplah Anda membandingkan harga 300 produk di tiga kota, dengan rata-rata 3 MB per halaman produk dan satu kali pengambilan per kota. Totalnya sekitar 2,7 GB. Pada harga terendah residential ${R} per GB, biayanya ${usdc(n(R) * 2.7)}.</p>
<p>Sebelum pakai ip Indonesia untuk skrip yang lebih besar, perkirakan dulu ukuran halaman rata-ratanya. Pemakaian aktual terlihat di dasbor untuk setiap line. Cara memasang login ada di <a href="/id/cara-setting-proxy">cara setting proxy</a>.</p>`,
      },
      {
        h2: 'Beli proxy Indonesia: data singkat',
        html: facts([
          ['Residential Indonesia', over('ID')],
          ['Contoh kota', 'Jakarta, Surabaya, Bandung, Medan, Makassar'],
          ['Mobile 4G dan 5G', 'tersedia'],
          ['Harga mulai', `${R} per GB residential, ${M} per GB mobile`],
          ['Mata uang saldo', 'dolar AS'],
        ]) + `
<p>Untuk beli proxy Indonesia, buat akun dengan email dan password. Setoran pertama bisa ${C} lewat kripto atau ${K} lewat kartu, dan setoran itu menambah bonus ${B}. Kami tidak menjual proxy dalam bentuk sewa bulanan. Bagi yang mencari jual proxy Indonesia dengan model per GB, inilah modelnya. Lihat juga <a href="/id/beli-proxy">beli proxy</a> dan <a href="/id/harga-proxy">harga proxy</a>.</p>`,
      },
    ],
    faqs: [
      { q: 'Apakah ada paket tanpa biaya atau tanpa batas?', a: 'Tidak ada. Setiap GB dibayar dan semua trafik diukur, jadi yang ada hanya tagihan per GB.' },
      { q: 'Apa bedanya dengan aplikasi VPN Indonesia?', a: 'Proxy ini dipasang di program atau browser tertentu dan hanya mengatur lalu lintas program itu. Ia tidak mengenkripsi lalu lintas seperti VPN.' },
      { q: 'Bisakah memilih kota?', a: 'Bisa di pool residential, misalnya Jakarta, Surabaya atau Bandung. Di kota kecil alamat yang tersedia bisa sedikit.' },
      { q: 'Apakah ada proxy server Indonesia dari datacenter?', a: 'Ketersediaan datacenter per negara berubah, jadi kami tidak menjanjikannya di muka. Yang tersedia terlihat saat line dibuat.' },
      { q: 'Bagaimana cara membayar?', a: `Dengan kripto mulai ${C} atau kartu mulai ${K}. Tidak ada metode lain.` },
      { q: 'Apakah IP-nya milik saya saja?', a: 'Tidak. Alamat berasal dari pool bersama. Sticky session menahan satu alamat sampai ' + S + ' menit, sedangkan username dan password bersifat pribadi.' },
    ],
  },
  {
    market: 'id',
    slug: 'proxy-jepang',
    group: 'geo-jp',
    nav: 'Proxy Jepang',
    keywords: ['proxy jepang', 'ip jepang'],
    title: 'Proxy Jepang: IP residential dan mobile | BurnerProxy',
    description: `Proxy Jepang berbayar dengan IP residential dan mobile dari Tokyo, Osaka dan kota lain. Rotasi atau sticky, tagihan per GB mulai ${R}.`,
    h1: 'Proxy Jepang: IP rumahan dan seluler dari Tokyo sampai Osaka',
    lead: `Proxy Jepang di sini berbayar dan ditagih per GB, bukan daftar alamat yang berumur pendek. Pool residential Jepang ${over('JP')} IP, ditambah pool mobile. Harga residential mulai ${R} per GB.`,
    sections: [
      {
        h2: 'Untuk apa IP Jepang dipakai',
        html: `<p>Pasar Jepang punya situs sendiri yang jarang terlihat dari luar negeri. Rakuten, Mercari, Yahoo! Japan dan Amazon.co.jp menampilkan harga, stok dan hasil pencarian yang bergantung pada lokasi. Hasil Google di google.co.jp pun berbeda dari hasil yang Anda lihat di Indonesia.</p>
<p>Kebanyakan pengguna proxy Jepang adalah pembeli barang yang membandingkan harga, penjual lintas negara yang memantau pesaing, dan tim pemasaran yang memeriksa iklan lokal. IP Jepang membuat halaman terbuka seperti dilihat orang yang berada di sana.</p>`,
      },
      {
        h2: 'Residential, rotasi, dan mobile',
        html: `<p>IP Jepang residential berasal dari sambungan rumah. Pakai rotasi untuk mengambil banyak halaman publik, dan sticky session bila satu alur butuh alamat yang sama sampai ${S} menit. Penjelasan lengkapnya ada di <a href="/id/proxy-residential">proxy residential</a> dan <a href="/id/proxy-rotasi">proxy rotasi</a>.</p>
<p>Jepang juga punya pool mobile dengan IP operator 4G dan 5G, mulai ${M} per GB. Line mobile baru dibuka kalau saldo cukup untuk sekitar 1 GB kredit mobile.</p>`,
      },
      {
        h2: 'Pilihan kota',
        html: `<p>Di pool residential, kota yang bisa dipilih antara lain Tokyo, Osaka, Yokohama, Nagoya, Kyoto, Sapporo dan Hiroshima. Untuk sebagian besar pekerjaan pilih negara saja, lalu persempit ke kota bila hasilnya memang berbeda per wilayah. Di kota kecil alamat yang tersedia bisa sedikit pada satu saat.</p>`,
      },
      {
        h2: 'Contoh hitungan: memantau harga di Mercari',
        html: `<p>Anggap Anda memeriksa 2.000 halaman iklan barang, rata-rata 2,5 MB, dengan IP Jepang. Totalnya sekitar 5 GB. Pada harga terendah residential ${R} per GB, biayanya ${usdc(n(R) * 5)}. Kalau Anda memeriksa halaman yang sama setiap hari, kalikan dengan jumlah harinya.</p>
<p>Mengurangi ukuran halaman, misalnya tanpa gambar, langsung memangkas tagihan.</p>`,
      },
      {
        h2: 'Data singkat Jepang',
        html: facts([
          ['IP residential', over('JP')],
          ['Contoh kota', 'Tokyo, Osaka, Yokohama, Nagoya, Kyoto'],
          ['Mobile 4G dan 5G', 'tersedia'],
          ['Domain lokal', '.jp'],
        ]) + `
<p>Isi saldo dengan kripto mulai ${C} atau kartu mulai ${K}. Buat akun cukup dengan email. Lihat <a href="/id/harga-proxy">harga proxy</a> untuk gambaran biaya dan <a href="/id/proxy-anonim">proxy anonim</a> untuk data apa yang kami simpan.</p>`,
      },
    ],
    faqs: [
      { q: 'Apakah ini proxy Jepang untuk streaming?', a: 'Kami tidak membuat halaman untuk itu. Proxy ini untuk pekerjaan seperti memantau harga, memeriksa hasil pencarian lokal dan menguji iklan.' },
      { q: 'Bagaimana cara mendapat ip Jepang?', a: 'Buat akun, isi saldo, lalu buat line dan pilih negara Jepang. Host, port dan login langsung tersedia di dasbor.' },
      { q: 'Apakah kota bisa dipilih?', a: 'Bisa di pool residential, misalnya Tokyo atau Osaka. Alamat di kota kecil pada satu saat bisa sedikit.' },
      { q: 'Apakah ada pool mobile untuk Jepang?', a: `Ada. IP mobile mulai ${M} per GB, dan line baru bisa dibuka kalau saldo cukup untuk sekitar 1 GB kredit mobile.` },
      { q: 'Berapa lama sticky session bertahan?', a: `Dari 1 menit sampai ${S} menit, sesuai pilihan Anda. Harganya sama dengan rotasi.` },
    ],
  },
  {
    market: 'id',
    slug: 'proxy-amerika',
    group: 'geo-us',
    nav: 'Proxy Amerika',
    keywords: ['proxy us', 'proxy amerika', 'ip amerika', 'proxy as', 'proxy los angeles', 'proxy new york', 'proxy residential usa'],
    title: 'Proxy US dan proxy Amerika: IP residential | BurnerProxy',
    description: `Proxy US dan proxy Amerika berbayar: IP residential dan mobile, kota seperti Los Angeles dan New York, tagihan per GB mulai ${R}. Daftar dengan email.`,
    h1: 'Proxy US dan proxy Amerika: pilih negara bagian dan kota',
    lead: `Proxy US punya pilihan terbanyak di antara semua negara: pool residential Amerika Serikat ${over('US')} IP, ratusan kota, dan pool mobile. Semuanya ditagih per GB, mulai ${R} untuk residential.`,
    sections: [
      {
        h2: 'Kenapa orang memakai IP Amerika',
        html: `<p>Amerika adalah pasar terbesar untuk belanja, iklan dan perangkat lunak. Amazon, eBay, Walmart dan Craigslist menampilkan harga, stok dan iklan baris yang bergantung pada lokasi pengunjung. Hasil google.com juga berubah menurut kota.</p>
<p>Pengguna proxy Amerika biasanya penjual yang memantau harga pesaing, pengembang yang menguji layanan dari luar negeri, dan tim iklan yang memeriksa tampilan kampanye. Ip Amerika membuat halaman terbuka seperti dilihat orang di sana.</p>`,
      },
      {
        h2: 'Proxy residential USA, rotasi, dan mobile',
        html: `<p>Proxy residential USA memakai IP sambungan rumah. Di pool ini rotasi mengganti alamat di setiap permintaan, sedangkan sticky session menahan satu alamat sampai ${S} menit. Perbandingannya ada di <a href="/id/proxy-rotasi">proxy rotasi</a> dan <a href="/id/proxy-residential">proxy residential</a>.</p>
<p>Pool mobile Amerika memakai IP operator 4G dan 5G, mulai ${M} per GB. Untuk pekerjaan ringan, tarif datacenter mulai ${D} per GB, tetapi ketersediaan datacenter per negara berubah dan terlihat saat line dibuat.</p>`,
      },
      {
        h2: 'Proxy Los Angeles, proxy New York, dan kota lain',
        html: `<p>Pilihan kota di pool residential sangat banyak. Beberapa yang sering dicari: Los Angeles, New York City, Chicago, Houston, Miami, Dallas, Seattle, Atlanta dan Ashburn. Proxy Los Angeles dan proxy New York dipakai untuk melihat hasil lokal di dua pantai yang berbeda zona waktunya. Di kota kecil, jumlah alamat pada satu saat bisa sedikit.</p>
<p>Istilah proxy AS sama saja dengan proxy Amerika Serikat. Di dasbor, Anda cukup memilih negara United States lalu kota bila perlu.</p>`,
      },
      {
        h2: 'Contoh hitungan: pemeriksaan harga di Walmart dan Amazon',
        html: `<p>Anggaplah Anda memeriksa 4.000 halaman produk dengan rata-rata 3 MB. Totalnya sekitar 12 GB. Pada harga terendah residential ${R} per GB, biayanya ${usdc(n(R) * 12)}. Lakukan hal yang sama dari New York dan Los Angeles, dan angka itu dikalikan dua.</p>
<p>Pemakaian aktual setiap line terlihat di dasbor. Tidak ada langganan, dan kredit tidak kedaluwarsa.</p>`,
      },
      {
        h2: 'Data singkat Amerika Serikat',
        html: facts([
          ['IP residential', over('US')],
          ['Contoh kota', 'Los Angeles, New York City, Chicago, Houston, Miami'],
          ['Mobile 4G dan 5G', 'tersedia'],
          ['Domain lokal', '.com, google.com'],
        ]) + `
<p>Buat akun dengan email dan password. Isi saldo dengan kripto mulai ${C} atau kartu mulai ${K}, dan bonus ${B} untuk isi ulang pertama. Pilihan lain ada di <a href="/id/beli-proxy">beli proxy</a>.</p>`,
      },
    ],
    faqs: [
      { q: 'Apa beda proxy US dan proxy Amerika?', a: 'Tidak ada. Keduanya merujuk pada IP dari Amerika Serikat. Di dasbor Anda memilih satu negara itu.' },
      { q: 'Apakah bisa memilih Los Angeles atau New York?', a: 'Bisa di pool residential. Kota-kota itu ada di pilihan, tetapi jumlah alamat pada satu saat berubah.' },
      { q: 'Apakah tersedia proxy residential USA berbasis rotasi?', a: 'Ya. Pilih rotasi untuk IP baru di setiap permintaan, atau sticky session untuk satu alamat yang bertahan sampai ' + S + ' menit.' },
      { q: 'Apakah ada pool mobile di Amerika?', a: `Ada. IP mobile mulai ${M} per GB, dan line baru bisa dibuka bila saldo cukup untuk sekitar 1 GB kredit mobile.` },
      { q: 'Apakah ada proxy datacenter Amerika?', a: 'Ketersediaan datacenter per negara berubah, jadi kami tidak menjanjikannya di muka. Lihat pilihan yang ada saat Anda membuat line.' },
    ],
  },
  {
    market: 'id',
    slug: 'proxy-korea',
    group: 'geo-kr',
    nav: 'Proxy Korea',
    keywords: ['proxy korea', 'ip korea'],
    title: 'Proxy Korea: IP residential dan mobile | BurnerProxy',
    description: `Proxy Korea berbayar dengan IP residential dan mobile dari Seoul, Busan dan kota lain. Rotasi atau sticky session, tagihan per GB mulai ${R}.`,
    h1: 'Proxy Korea: IP rumahan dan seluler dari Seoul sampai Busan',
    lead: `Proxy Korea di sini dipakai untuk melihat internet Korea seperti dilihat orang di sana. Pool residential ${over('KR')} IP, ada juga pool mobile, dan tagihannya per GB mulai ${R}.`,
    sections: [
      {
        h2: 'Kenapa IP Korea berguna',
        html: `<p>Internet Korea berjalan di layanan lokal. Naver mendominasi pencarian, Coupang dan Gmarket menjadi toko daring besar, dan hasilnya sangat bergantung pada lokasi pengunjung. Kalau Anda membukanya dari luar negeri, tampilannya sering berbeda atau lebih terbatas.</p>
<p>Pengguna ip Korea biasanya pedagang yang memantau harga produk, pemasar yang memeriksa hasil pencarian Naver, dan pengembang yang menguji layanan dari Seoul. Proxy Korea membuat sesi terlihat berasal dari dalam negeri itu.</p>`,
      },
      {
        h2: 'Residential, mobile, dan mode IP',
        html: `<p>IP residential Korea berasal dari sambungan rumah, dengan harga mulai ${R} per GB. Pool mobile memakai IP operator 4G dan 5G, mulai ${M} per GB. Penjelasannya ada di <a href="/id/proxy-residential">proxy residential</a> dan <a href="/id/proxy-mobile">proxy mobile</a>.</p>
<p>Pilih rotasi bila Anda mengambil banyak halaman publik, atau sticky session (1 sampai ${S} menit) bila satu alur butuh alamat yang sama. Selengkapnya di <a href="/id/proxy-rotasi">proxy rotasi</a>.</p>`,
      },
      {
        h2: 'Kota yang bisa dipilih',
        html: `<p>Di pool residential tersedia Seoul, Busan, Incheon, Daegu, Daejeon, Gwangju dan Suwon, di antara kota lainnya. Seoul dan sekitarnya paling sering diminta. Pada kota yang lebih kecil, jumlah alamat pada satu saat bisa sedikit, jadi untuk pekerjaan besar pilih negara saja.</p>`,
      },
      {
        h2: 'Contoh hitungan: harga di Coupang',
        html: `<p>Anggap Anda memeriksa 1.500 halaman produk dengan rata-rata 4 MB. Totalnya sekitar 6 GB. Pada harga terendah residential ${R} per GB, biayanya ${usdc(n(R) * 6)}.</p>
<p>Kalau halaman dimuat tanpa gambar, pemakaian turun jauh. Pemakaian tiap line terlihat di dasbor, dan kredit yang tersisa tidak kedaluwarsa.</p>`,
      },
      {
        h2: 'Data singkat Korea',
        html: facts([
          ['IP residential', over('KR')],
          ['Contoh kota', 'Seoul, Busan, Incheon, Daegu, Daejeon'],
          ['Mobile 4G dan 5G', 'tersedia'],
          ['Domain lokal', '.kr, naver.com'],
        ]) + `
<p>Buat akun dengan email saja. Saldo diisi dengan kripto mulai ${C} atau kartu mulai ${K}. Bonus ${B} untuk isi ulang pertama. Daftar harga ada di <a href="/id/harga-proxy">harga proxy</a>.</p>`,
      },
    ],
    faqs: [
      { q: 'Apakah bisa mendapat ip Korea untuk Naver?', a: 'Pilih Korea sebagai negara saat membuat line, lalu pasang host dan login di browser Anda. Situs akan melihat alamat dari Korea.' },
      { q: 'Apakah kota bisa dipilih?', a: 'Bisa di pool residential, misalnya Seoul atau Busan. Alamat di kota kecil pada satu saat bisa sedikit.' },
      { q: 'Apakah Korea punya pool mobile?', a: `Ada. IP mobile mulai ${M} per GB, dan line baru dibuka bila saldo cukup untuk sekitar 1 GB kredit mobile.` },
      { q: 'Apakah ada jaminan situs Korea terbuka?', a: 'Tidak ada jaminan. Kami menyediakan alamat IP dari negara pilihan, dan situs tujuan menentukan sendiri tampilannya.' },
      { q: 'Bagaimana cara membayar?', a: `Dengan kripto mulai ${C} atau kartu mulai ${K}. Saldo disimpan dalam dolar AS.` },
    ],
  },
  {
    market: 'id',
    slug: 'proxy-india',
    group: 'geo-in',
    nav: 'Proxy India',
    keywords: ['proxy india', 'ip india'],
    title: 'Proxy India: IP residential dan mobile | BurnerProxy',
    description: `Proxy India berbayar dengan IP residential dan mobile dari Mumbai, Delhi, Bengaluru dan kota lain. Rotasi atau sticky, tagihan per GB mulai ${R}.`,
    h1: 'Proxy India: IP rumahan dan seluler dari Mumbai sampai Chennai',
    lead: `Proxy India dipakai untuk melihat toko, hasil pencarian dan iklan India dari lokasi di sana. Pool residential ${over('IN')} IP, ditambah pool mobile. Tagihan per GB, harga residential mulai ${R}.`,
    sections: [
      {
        h2: 'Kenapa orang memakai IP India',
        html: `<p>India punya pasar daring yang besar, dengan toko seperti Flipkart, Myntra dan Amazon.in. Harga, diskon dan ketersediaan di sana berbeda menurut lokasi pengunjung, dan hasil di google.co.in pun lain dari yang tampil di Indonesia.</p>
<p>Pengguna ip India biasanya pedagang yang memantau harga, tim pemasaran yang menguji iklan lokal, dan pengembang yang menguji layanan dari dalam negeri itu. Dengan proxy India, sesi Anda terlihat berasal dari sana.</p>`,
      },
      {
        h2: 'Residential, mobile, dan rotasi',
        html: `<p>IP residential India berasal dari sambungan rumah. Untuk IP dari jaringan operator, ada pool mobile mulai ${M} per GB. Perbedaan kedua jenis ada di <a href="/id/proxy-residential">proxy residential</a> dan <a href="/id/proxy-mobile">proxy mobile</a>.</p>
<p>Rotasi memberi IP baru di setiap permintaan. Sticky session menahan satu alamat dari 1 sampai ${S} menit. Kedua mode dipilih per line dan harganya sama. Rinciannya di <a href="/id/proxy-rotasi">proxy rotasi</a>.</p>`,
      },
      {
        h2: 'Kota di India',
        html: `<p>Di pool residential, kota yang tersedia antara lain Mumbai, Delhi, Bengaluru, Chennai, Kolkata, Hyderabad, Pune dan Ahmedabad. Kota besar punya pilihan lebih luas. Di kota kecil, jumlah alamat pada satu saat bisa sedikit, jadi untuk pekerjaan besar pilih negara saja.</p>`,
      },
      {
        h2: 'Contoh hitungan: memantau katalog Flipkart',
        html: `<p>Anggap Anda memeriksa 5.000 halaman katalog dengan rata-rata 3 MB. Totalnya sekitar 15 GB. Pada harga terendah residential ${R} per GB, biayanya ${usdc(n(R) * 15)}.</p>
<p>Kalau scraper Anda mengabaikan gambar, angkanya bisa turun banyak. Pemakaian tiap line dapat dilihat di dasbor, dan sisa kredit tidak kedaluwarsa. Contoh lain bisa dibaca di <a href="/id/proxy-scraping">proxy scraping</a>.</p>`,
      },
      {
        h2: 'Data singkat India',
        html: facts([
          ['IP residential', over('IN')],
          ['Contoh kota', 'Mumbai, Delhi, Bengaluru, Chennai, Kolkata'],
          ['Mobile 4G dan 5G', 'tersedia'],
          ['Domain lokal', '.in, google.co.in'],
        ]) + `
<p>Buat akun hanya dengan email dan password. Isi saldo dengan kripto mulai ${C} atau kartu mulai ${K}, dengan bonus ${B} untuk isi ulang pertama.</p>`,
      },
    ],
    faqs: [
      { q: 'Bagaimana cara mendapat ip India?', a: 'Buat akun, isi saldo, buat line dan pilih negara India. Host, port dan login langsung muncul di dasbor.' },
      { q: 'Apakah bisa memilih Mumbai atau Delhi?', a: 'Bisa di pool residential. Jumlah alamat di satu kota pada satu saat berubah-ubah.' },
      { q: 'Apakah India punya pool mobile?', a: `Ada. IP mobile mulai ${M} per GB, dan line baru bisa dibuka bila saldo cukup untuk sekitar 1 GB kredit mobile.` },
      { q: 'Apakah ada paket bulanan?', a: 'Tidak. Tidak ada sewa dan tidak ada langganan. Anda membayar per GB dan kredit tidak kedaluwarsa.' },
      { q: 'Apakah proxy ini mengenkripsi lalu lintas saya?', a: 'Tidak. Proxy mengganti alamat IP yang terlihat, tetapi tidak mengenkripsi lalu lintas dan hanya berlaku untuk program tempat ia dipasang.' },
    ],
  },
  {
    market: 'id',
    slug: 'proxy-singapura',
    group: 'geo-sg',
    nav: 'Proxy Singapura',
    keywords: ['proxy singapura', 'ip singapura'],
    title: 'Proxy Singapura: IP residential per GB | BurnerProxy',
    description: `Proxy Singapura berbayar dengan IP residential, rotasi atau sticky session, tagihan per GB mulai ${R}. Daftar hanya dengan email, bayar kartu atau kripto.`,
    h1: 'Proxy Singapura: IP residential untuk pasar Asia Tenggara',
    lead: `Proxy Singapura di sini berupa IP residential dengan tagihan per GB mulai ${R}. Pool residential Singapura ${over('SG')} IP. Singapura belum punya pool mobile, jadi halaman ini hanya untuk residential.`,
    sections: [
      {
        h2: 'Kenapa orang memakai IP Singapura',
        html: `<p>Singapura adalah pusat perdagangan dan teknologi di Asia Tenggara. Banyak layanan regional menaruh versi lokalnya di sana. Shopee, Lazada dan Carousell menampilkan harga dan stok yang disesuaikan dengan pengunjung di Singapura, dan google.com.sg memberi hasil pencarian yang berbeda dari Indonesia.</p>
<p>Pengguna ip Singapura biasanya pedagang lintas negara yang membandingkan harga, pengembang yang menguji layanan dari pasar regional, dan pemasar yang memeriksa iklan. Proxy ini membuat sesi terlihat berasal dari Singapura.</p>`,
      },
      {
        h2: 'Hanya residential, tanpa mobile',
        html: `<p>Pool mobile tidak tersedia untuk Singapura. Yang ada adalah IP residential dari sambungan rumah, mulai ${R} per GB. Penjelasan jenisnya di <a href="/id/proxy-residential">proxy residential</a>. Kalau Anda butuh IP seluler dari negara lain, lihat <a href="/id/proxy-mobile">proxy mobile</a> untuk daftar negara yang tersedia.</p>
<p>Rotasi mengganti IP di setiap permintaan, dan sticky session menahan satu alamat dari 1 sampai ${S} menit. Lihat <a href="/id/proxy-rotasi">proxy rotasi</a> untuk memilih mode.</p>`,
      },
      {
        h2: 'Pilihan kota',
        html: `<p>Singapura adalah negara kota, jadi pilihannya sedikit: Singapore, Woodlands, Punggol, Jurong Town dan Marine Parade. Untuk hampir semua pekerjaan, cukup pilih negara. Pada wilayah yang lebih kecil, jumlah alamat pada satu saat bisa sedikit.</p>`,
      },
      {
        h2: 'Contoh hitungan: memantau harga di Carousell',
        html: `<p>Anggap Anda memeriksa 1.000 halaman iklan dengan rata-rata 4 MB. Totalnya sekitar 4 GB. Pada harga terendah residential ${R} per GB, biayanya ${usdc(n(R) * 4)}.</p>
<p>Pemakaian tiap line terlihat di dasbor. Kalau Anda mengunduh teks saja, tagihannya lebih kecil lagi.</p>`,
      },
      {
        h2: 'Data singkat Singapura',
        html: facts([
          ['IP residential', over('SG')],
          ['Pilihan kota', 'Singapore, Woodlands, Punggol, Jurong Town, Marine Parade'],
          ['Mobile 4G dan 5G', 'belum tersedia'],
          ['Domain lokal', '.sg, google.com.sg'],
        ]) + `
<p>Buat akun dengan email dan password. Isi saldo dengan kripto mulai ${C} atau kartu mulai ${K}, dan isi ulang pertama mendapat bonus ${B}. Lihat <a href="/id/harga-proxy">harga proxy</a> untuk gambaran biaya.</p>`,
      },
    ],
    faqs: [
      { q: 'Apakah ada proxy mobile untuk Singapura?', a: 'Belum. Untuk Singapura hanya tersedia IP residential.' },
      { q: 'Bagaimana cara mendapat ip Singapura?', a: 'Buat akun, isi saldo, buat line residential dan pilih negara Singapura. Host, port dan login muncul di dasbor.' },
      { q: 'Apakah kota bisa dipilih?', a: 'Pilihannya sedikit karena Singapura adalah negara kota. Biasanya cukup memilih negara.' },
      { q: 'Berapa harga per GB?', a: `Residential mulai ${R} per GB. Harga turun seiring isi ulang terbesar Anda, dan tabelnya ada di dasbor.` },
      { q: 'Apakah ada jaminan situs tertentu terbuka?', a: 'Tidak ada. Situs tujuan menentukan sendiri apa yang ditampilkan. Kami menyediakan alamat IP dari Singapura dan tagihan per GB.' },
    ],
  },
]
