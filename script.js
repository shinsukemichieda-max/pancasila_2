// =========================================================================================
// 1. DATA SOAL (DISIMPAN SEBAGAI VARIABEL JAVASCRIPT)
// Tambahkan field 'rationale' (Pembahasan) untuk umpan balik instan.
// =========================================================================================

const dataSoal = [
 

{
  id: 51,
  soal: "Perhatikan sumber dokumen sejarah berikut!<br>1) Naskah Dekrit Presiden 5 Juli 1959<br>2) Risalah Sidang MPRS 1966<br>3) Dokumentasi Sidang MPRS<br>4) Kesaksian Tokoh tentang G30S/PKI<br>5) Kajian Akademik Analisis Peran MPRS dalam Transisi Orde Lama dan Orde Baru<br>6) Teks Proklamasi 1945<br><br>Untuk memahami peran Pancasila pada masa MPRS, dokumen sejarah yang termasuk sumber primer adalah ....",
  opsi_a: "1, 2, dan 3",
  opsi_b: "1, 2, dan 6",
  opsi_c: "2, 4, dan 5",
  opsi_d: "3, 4, dan 5",
  jawaban: "A",
  rationale: "Naskah Dekrit Presiden, Risalah Sidang MPRS, dan Dokumentasi Sidang MPRS merupakan sumber primer karena berasal langsung dari peristiwa yang dikaji."
},
{
  id: 52,
  soal: "Perbedaan fungsi Pancasila pada masa Demokrasi Parlementer dibanding masa RIS adalah ....",
  opsi_a: "pada masa Parlementer, Pancasila dijadikan dasar penataran P4 yang bersifat wajib",
  opsi_b: "pada masa Parlementer, Pancasila dipakai untuk melegitimasi sistem multipartai yang liberal",
  opsi_c: "pada masa Parlementer, Pancasila menjadi dasar dorongan kembali ke UUD 1945 melalui Dekrit Presiden 5 Juli 1959",
  opsi_d: "pada masa Parlementer, Pancasila diganti sementara dengan ideologi Marxisme-Leninisme",
  jawaban: "B",
  rationale: "Sesuai kunci pada gambar, jawaban yang digunakan adalah B."
},
{
  id: 53,
  soal: "Di sebuah daerah, aktivitas pertambangan nikel menimbulkan kerusakan lingkungan yang berdampak pada sumber air masyarakat sekitar. Pemerintah daerah menghadapi dilema: di satu sisi, investasi tambang memberikan pemasukan besar bagi daerah dan membuka lapangan kerja; di sisi lain, masyarakat setempat mengalami penurunan kualitas hidup akibat pencemaran. Sejumlah organisasi lingkungan menuntut penghentian operasi tambang, sementara pemerintah pusat menekankan pentingnya mineral nikel untuk mendukung transisi energi nasional. Dalam kerangka Pancasila sebagai ideologi negara, kebijakan pertambangan seharusnya menyeimbangkan kepentingan ekonomi, keberlanjutan lingkungan, hak asasi manusia, serta keadilan sosial. Ditinjau dari peran Pancasila sebagai ideologi yang menjadi pedoman dasar kehidupan berbangsa, pendekatan kebijakan yang paling tepat dalam kasus pertambangan tersebut adalah ....",
  opsi_a: "mengutamakan keadilan sosial dengan menjamin kompensasi, pemulihan lingkungan, dan distribusi manfaat yang adil bagi masyarakat lokal",
  opsi_b: "menegakkan prinsip demokrasi permusyawaratan dengan melibatkan masyarakat lokal, perusahaan, dan pemerintah dalam pengambilan keputusan",
  opsi_c: "mengedepankan penghormatan martabat manusia dengan memastikan hak masyarakat atas lingkungan sehat dan air bersih tetap terlindungi",
  opsi_d: "mengarahkan kebijakan pertambangan agar selaras dengan tujuan pembangunan nasional, yaitu meningkatkan kesejahteraan umum tanpa merusak persatuan bangsa",
  jawaban: "B",
  rationale: "Sesuai kunci pada gambar, jawaban yang digunakan adalah B karena menekankan prinsip demokrasi permusyawaratan dalam pengambilan keputusan."
},
{
  id: 54,
  soal: "Bandingkan perbedaan konteks antara sidang BPUPK I (29 Mei – 1 Juni 1945) dan sidang PPKI (18 Agustus 1945). Pernyataan yang paling tepat adalah ....",
  opsi_a: "sidang BPUPK I fokus pada penyusunan UUD, sedangkan sidang PPKI fokus pada gagasan dasar negara",
  opsi_b: "sidang BPUPK I menghasilkan Pancasila final, sedangkan sidang PPKI hanya mengesahkan proklamasi",
  opsi_c: "sidang BPUPK I masih berupa gagasan awal dasar negara, sedangkan sidang PPKI mengesahkan Pancasila final dalam UUD 1945",
  opsi_d: "sidang BPUPK I dan sidang PPKI sama-sama menetapkan Pancasila sebagai dasar negara tanpa perubahan apapun",
  jawaban: "C",
  rationale: "Sidang BPUPK I membahas dan merumuskan gagasan dasar negara, sedangkan PPKI pada 18 Agustus 1945 mengesahkan UUD 1945 yang memuat Pancasila sebagai dasar negara."
},
{
  id: 55,
  soal: "Rancangan undang-undang tentang ketenagakerjaan mengatur bahwa pekerja berhak atas upah layak, jaminan sosial, perlindungan keselamatan kerja, serta hak untuk berserikat demi memperjuangkan kesejahteraan. Berdasarkan pernyataan tersebut, bagaimana penerapan Pancasila sebagai paradigma pembangunan hukum tercermin dalam undang-undang tersebut?",
  opsi_a: "Undang-undang hanya memihak pada kepentingan pengusaha.",
  opsi_b: "Undang-undang menjamin hak-hak pekerja sesuai prinsip Kemanusiaan dan Keadilan Sosial.",
  opsi_c: "Undang-undang membatasi kebebasan pekerja untuk berserikat.",
  opsi_d: "Undang-undang hanya berfokus pada peningkatan produksi tanpa memperhatikan kesejahteraan pekerja.",
  jawaban: "B",
  rationale: "Perlindungan hak pekerja, jaminan sosial, keselamatan kerja, dan hak berserikat mencerminkan nilai Kemanusiaan yang Adil dan Beradab serta Keadilan Sosial."
},
{
  id: 56,
  soal: "Pemerintah memberikan dukungan modal dan pelatihan kepada koperasi nelayan agar mampu meningkatkan produksi dan kesejahteraan anggotanya. Dalam pelaksanaannya, koperasi dikelola secara gotong royong, tidak ada pihak yang mendominasi, dan keuntungan dibagikan untuk kepentingan bersama seluruh anggota. Dari kasus tersebut, ciri sistem ekonomi Pancasila yang tampak adalah ....",
  opsi_a: "kegiatan ekonomi dilakukan oleh masyarakat melalui koperasi dengan asas kekeluargaan untuk kepentingan bersama",
  opsi_b: "kegiatan ekonomi sepenuhnya dijalankan oleh individu dengan tujuan memperoleh keuntungan pribadi tanpa memperhatikan kepentingan umum",
  opsi_c: "seluruh kegiatan ekonomi diatur secara penuh oleh negara tanpa memberikan ruang bagi peran masyarakat dan swasta",
  opsi_d: "perekonomian dijalankan oleh pihak swasta yang memegang dominasi penuh dalam kegiatan produksi dan distribusi",
  jawaban: "A",
  rationale: "Koperasi merupakan wujud sistem ekonomi Pancasila yang berasaskan kekeluargaan dan gotong royong untuk kesejahteraan bersama."
},
{
  id: 57,
  soal: "Rumusan sila pertama dalam Piagam Jakarta berbunyi 'Ketuhanan dengan kewajiban menjalankan syariat Islam bagi pemeluk-pemeluknya'. Namun, pada 18 Agustus 1945 diubah menjadi 'Ketuhanan Yang Maha Esa.' Makna perubahan rumusan ini adalah bahwa Pancasila ....",
  opsi_a: "menempatkan semangat persatuan dan penghormatan terhadap keberagaman di atas kepentingan golongan tertentu",
  opsi_b: "berusaha membatasi ruang kebebasan beragama agar sesuai dengan tafsir mayoritas",
  opsi_c: "menegaskan pengaruh nilai-nilai sekuler dalam dasar negara Indonesia",
  opsi_d: "membuktikan bahwa kompromi yang dihasilkan hanya bersifat sementara dan mudah berubah",
  jawaban: "A",
  rationale: "Perubahan rumusan sila pertama menunjukkan semangat persatuan nasional, toleransi, dan penghormatan terhadap keberagaman masyarakat Indonesia."
},
{
  id: 58,
  soal: "Perbedaan peran historis Pancasila pada masa Orde Baru dan Reformasi adalah pada Orde Baru, Pancasila ....",
  opsi_a: "dijadikan asas tunggal dan pedoman kehidupan berbangsa melalui penataran P4; sedangkan pada masa Reformasi dilakukan penafsiran yang lebih terbuka dan demokratis",
  opsi_b: "tidak digunakan sama sekali; sedangkan Reformasi menghidupkan kembali nilai-nilainya",
  opsi_c: "berfungsi sebatas semboyan negara; sedangkan Reformasi menghapus Pancasila dari pendidikan",
  opsi_d: "diubah menjadi ideologi liberal; sedangkan Reformasi menggantinya dengan ideologi sosialis",
  jawaban: "A",
  rationale: "Pada masa Orde Baru Pancasila dijadikan asas tunggal dan diwujudkan melalui program P4, sedangkan pada masa Reformasi terjadi penafsiran yang lebih terbuka dan demokratis."
},
{
  id: 59,
  soal: "Pada sidang BPUPK tanggal 1 Juni 1945, Sukarno menyampaikan pidato tentang dasar negara yang ia sebut Panca Sila. Gagasan ini kemudian menjadi titik temu berbagai usulan anggota sidang mengenai dasar negara Indonesia merdeka. Pernyataan yang paling tepat untuk menggambarkan makna peristiwa tersebut adalah ....",
  opsi_a: "Pancasila lahir secara resmi pada 1 Juni 1945 dan langsung sah menjadi dasar negara",
  opsi_b: "Pancasila hasil rumusan pribadi Sukarno tanpa melibatkan pandangan tokoh bangsa lain",
  opsi_c: "Pidato Sukarno menjadi salah satu landasan penting dalam proses perumusan Pancasila yang kemudian disempurnakan melalui musyawarah para pendiri bangsa",
  opsi_d: "Pancasila pada awalnya hanya menjadi simbol politik tanpa dasar filosofis yang jelas",
  jawaban: "C",
  rationale: "Pidato 1 Juni 1945 merupakan salah satu tahapan penting dalam proses perumusan Pancasila yang kemudian disempurnakan melalui Piagam Jakarta dan disahkan oleh PPKI."
},
{
  id: 60,
  soal: "Jika muncul fenomena menurunnya moralitas bangsa akibat pengaruh teknologi dan media sosial, maka Pancasila harus ....",
  opsi_a: "diposisikan hanya sebagai aturan tertulis yang bersifat administratif",
  opsi_b: "berfungsi sebagai sumber inspirasi dan kekuatan moral dalam bertindak",
  opsi_c: "hanya digunakan untuk mengatur hubungan antar lembaga negara",
  opsi_d: "difungsikan sebatas alat politik dalam persaingan antar partai politik",
  jawaban: "B",
  rationale: "Pancasila berfungsi sebagai sumber nilai, etika, dan moral yang menjadi pedoman dalam menghadapi berbagai tantangan kehidupan modern."
},
{
  id: 61,
  soal: "Seorang ilmuwan sedang mengembangkan vaksin baru untuk penyakit menular. Dalam uji klinik, ada tekanan dari perusahaan farmasi untuk mempercepat distribusi tanpa melakukan uji keamanan penuh, meski berpotensi membahayakan masyarakat. Pernyataan yang paling tepat menggambarkan Pancasila sebagai paradigma keilmuan adalah ....",
  opsi_a: "ilmuwan dapat mempercepat distribusi vaksin demi keuntungan ekonomi dan prestise global",
  opsi_b: "pengembangan ilmu harus tetap memperhatikan nilai kemanusiaan, etika, dan keselamatan masyarakat",
  opsi_c: "Pancasila hanya relevan sebagai latar sejarah pengembangan ilmu di Indonesia, tidak terkait praktik medis",
  opsi_d: "ilmuwan dapat mengabaikan etika lokal selama memenuhi standar internasional",
  jawaban: "B",
  rationale: "Paradigma keilmuan Pancasila menempatkan nilai kemanusiaan, etika, dan keselamatan masyarakat sebagai pertimbangan utama dalam pengembangan ilmu pengetahuan."
},
{
  id: 62,
  soal: "Sistem pendidikan nasional sering dikritik karena lebih menekankan aspek kognitif dan pencapaian akademik, sementara nilai moral, karakter, dan gotong royong terabaikan. Akibatnya, banyak lulusan berprestasi secara intelektual tetapi lemah dalam empati dan kepedulian sosial. Dari perspektif filsafat Pancasila, implementasi sila-sila dalam kasus ini paling tepat dianalisis sebagai ....",
  opsi_a: "substansi, karena pendidikan adalah sarana fundamental dalam mewujudkan cita-cita bangsa",
  opsi_b: "nilai, karena pendidikan seharusnya menanamkan kemanusiaan dan keadilan sebagai prinsip hidup",
  opsi_c: "realitas, karena praktik pendidikan masih jauh dari tujuan Pancasila",
  opsi_d: "nilai dan realitas sekaligus, sebab kedua aspek tersebut tercermin",
  jawaban: "D",
  rationale: "Kasus ini mencerminkan aspek nilai (ideal Pancasila tentang kemanusiaan dan gotong royong) sekaligus aspek realitas (kondisi pendidikan yang belum sepenuhnya mewujudkan nilai tersebut)."
},
{
  id: 63,
  soal: "Pemerintah Indonesia menolak penerapan liberalisme ekonomi yang menekankan kebebasan mutlak individu tanpa memperhatikan kepentingan kolektif. Sebagai gantinya, Indonesia menegakkan prinsip keadilan sosial dengan memastikan pemerataan pembangunan, perlindungan terhadap kelompok lemah, dan pengawasan negara atas cabang-cabang produksi yang menyangkut hajat hidup orang banyak. Studi kasus tersebut mencerminkan makna Pancasila sebagai dasar falsafah negara dalam konteks ....",
  opsi_a: "menolak dominasi individualisme dengan menegaskan kolektivisme demi kesejahteraan bersama",
  opsi_b: "mendukung liberalisme ekonomi untuk mendorong pertumbuhan ekonomi nasional terhadap internasional",
  opsi_c: "menghendaki supremasi individu sebagai landasan dalam kehidupan bernegara",
  opsi_d: "hanya menekankan aspek politik tanpa mengaitkan nilai sosial dalam masyarakat",
  jawaban: "A",
  rationale: "Pancasila menolak individualisme ekstrem dan menekankan kesejahteraan bersama melalui prinsip keadilan sosial."
},
{
  id: 64,
  soal: "Pembukaan UUD NKRI 1945 menegaskan pokok pikiran kemanusiaan yang adil dan beradab. Dalam batang tubuh UUD NKRI 1945, hal ini tercermin pada Pasal 27 dan Pasal 28 yang menjamin kesamaan kedudukan serta hak berserikat dan berpendapat. Namun, dalam praktik politik, masih banyak pelanggaran hak asasi, diskriminasi, dan ketidakadilan sosial. Hal ini menimbulkan pertanyaan tentang bagaimana Pancasila seharusnya dipahami untuk memperkuat HAM di Indonesia. Jika dianalisis dengan pokok-pokok pikiran filsafat Pancasila, langkah paling tepat dalam memperkuat HAM di Indonesia adalah ....",
  opsi_a: "menegakkan keadilan sosial dengan memastikan distribusi sumber daya secara adil di semua lapisan masyarakat",
  opsi_b: "menjamin kesetaraan warga negara tanpa diskriminasi berdasarkan agama, suku, atau gender",
  opsi_c: "menguatkan nilai martabat manusia melalui perlindungan hak-hak dasar sesuai sila kedua",
  opsi_d: "menetapkan musyawarah demokratis sebagai sarana menyalurkan aspirasi rakyat agar hak-haknya terpenuhi",
  jawaban: "C",
  rationale: "Sila kedua, Kemanusiaan yang Adil dan Beradab, merupakan landasan utama perlindungan martabat manusia dan hak asasi manusia dalam Pancasila."
},
{
  id: 65,
  soal: "Pada saat rapat desa, masyarakat duduk bersama membahas rencana pembangunan jembatan. Semua warga diberi kesempatan untuk menyampaikan pendapat sebelum keputusan diambil secara mufakat. Dari perspektif sosiologis, Pancasila dipahami sebagai dasar negara karena ....",
  opsi_a: "nilai-nilainya lahir dari tradisi musyawarah dan budaya kolektif masyarakat Indonesia",
  opsi_b: "hanya merupakan gagasan pribadi tokoh bangsa tanpa pengalaman sosial masyarakat",
  opsi_c: "sepenuhnya menyalin pemikiran filsuf dari luar negeri",
  opsi_d: "tidak berkaitan dengan tradisi yang hidup di masyarakat",
  jawaban: "A",
  rationale: "Secara sosiologis, Pancasila berasal dari nilai-nilai yang hidup dan berkembang dalam masyarakat Indonesia seperti musyawarah dan gotong royong."
},
{
  id: 66,
  soal: "Era Reformasi menghadirkan desentralisasi politik dengan otonomi daerah. Dalam perspektif Pancasila, kebijakan ini bermakna bahwa ....",
  opsi_a: "Pancasila tidak lagi relevan sebagai acuan dalam kehidupan politik daerah",
  opsi_b: "kekuasaan daerah dijalankan sepenuhnya tanpa keterkaitan dengan negara pusat",
  opsi_c: "sistem politik nasional tidak memerlukan prinsip musyawarah dan mufakat",
  opsi_d: "Pancasila menjadi landasan moral dan politik untuk mewujudkan keadilan sosial melalui otonomi daerah yang tetap menjaga persatuan nasional",
  jawaban: "D",
  rationale: "Otonomi daerah harus tetap berlandaskan nilai Pancasila, yaitu demokrasi, keadilan sosial, dan persatuan Indonesia."
},
{
  id: 67,
  soal: "Seorang pejabat publik terbukti melakukan korupsi miliaran rupiah dari dana pembangunan infrastruktur desa. Akibatnya, jalan dan jembatan yang seharusnya bermanfaat bagi rakyat tidak pernah dibangun. Masyarakat kecil menderita karena akses ekonomi terhambat, sementara pejabat tersebut memperkaya diri dan kelompoknya. Analisis sila-sila Pancasila terhadap fenomena ini adalah ....",
  opsi_a: "melanggar sila Kemanusiaan yang Adil dan Beradab karena hak rakyat kecil untuk hidup layak dirampas",
  opsi_b: "melanggar sila Keadilan Sosial bagi Seluruh Rakyat Indonesia karena kesejahteraan dan hak masyarakat dirugikan demi kepentingan pribadi",
  opsi_c: "melanggar sila Persatuan Indonesia karena korupsi melemahkan kepercayaan rakyat terhadap negara",
  opsi_d: "melanggar sila Ketuhanan Yang Maha Esa karena tindakan tersebut tidak sesuai dengan nilai moral dan kejujuran",
  jawaban: "B",
  rationale: "Korupsi dana pembangunan secara langsung merugikan masyarakat dan menghambat terwujudnya keadilan sosial, sehingga paling tepat dikaitkan dengan sila kelima."
},
{
  id: 68,
  soal: "Dalam merancang kebijakan publik, seorang tokoh menilai bahwa teori atau gagasan yang dianggap benar hanyalah yang dapat dipraktikkan dan membawa manfaat nyata bagi masyarakat. Pemikiran ini mencerminkan ....",
  opsi_a: "Aristotelianisme, karena menekankan realisasi potensi dan tujuan akhir",
  opsi_b: "Pragmatisme, karena kebenaran ditentukan oleh manfaat praktis",
  opsi_c: "Positivisme, karena kebenaran hanya ditentukan melalui fakta empiris",
  opsi_d: "Postmodernisme, karena menolak standar tunggal dalam menentukan kebenaran",
  jawaban: "B",
  rationale: "Pragmatisme memandang bahwa suatu gagasan dianggap benar apabila memberikan manfaat praktis dan dapat diterapkan."
},
{
  id: 69,
  soal: "Seorang mahasiswa sering mendiskusikan isu politik di kampus. Ia berpendapat bahwa ideologi adalah 'ilmu tentang ide-ide' yang membentuk pola pikir manusia. Pendapat mahasiswa tersebut paling sesuai dengan pandangan ....",
  opsi_a: "Machiavelli",
  opsi_b: "Sastrapratedja",
  opsi_c: "Destutt de Tracy",
  opsi_d: "Mubyarto",
  jawaban: "C",
  rationale: "Destutt de Tracy memperkenalkan istilah ideologi sebagai science of ideas atau ilmu tentang ide-ide."
},
{
  id: 70,
  soal: "Pancasila merupakan hasil kolaborasi berbagai arus politik di BPUPK yang kemudian diperbaiki dan disetujui oleh PPKI dengan pembentukan negara. Pernyataan ini bermakna bahwa Pancasila ....",
  opsi_a: "hanya hasil gagasan Sukarno",
  opsi_b: "disahkan pertama kali oleh Mohammad Yamin",
  opsi_c: "muncul tiba-tiba tanpa perdebatan politik",
  opsi_d: "adalah karya bersama, bukan ciptaan pribadi tokoh tertentu",
  jawaban: "D",
  rationale: "Pancasila merupakan hasil musyawarah dan kontribusi banyak tokoh bangsa, bukan hasil pemikiran satu orang saja."
},
{
  id: 71,
  soal: "Pembukaan UUD 1945 alinea keempat menyatakan bahwa '... maka disusunlah Kemerdekaan Kebangsaan Indonesia itu dalam suatu Undang-Undang Dasar Negara Indonesia, yang terbentuk dalam suatu susunan Negara Republik Indonesia yang berkedaulatan rakyat dengan berdasarkan kepada Ketuhanan Yang Maha Esa, Kemanusiaan yang adil dan beradab, Persatuan Indonesia, dan Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan, serta dengan mewujudkan suatu Keadilan sosial bagi seluruh rakyat Indonesia.' Pernyataan ini menunjukkan bahwa secara yuridis Pancasila ....",
  opsi_a: "memiliki kedudukan konstitusional sebagai dasar negara",
  opsi_b: "hanya bersifat ideologi politik, tidak mengikat secara hukum",
  opsi_c: "tidak berkaitan dengan UUD 1945",
  opsi_d: "bersifat moral semata, tanpa kekuatan mengikat",
  jawaban: "A",
  rationale: "Pancasila tercantum dalam Pembukaan UUD 1945 sehingga memiliki kedudukan konstitusional sebagai dasar negara dan sumber dari segala sumber hukum."
},
{
  id: 72,
  soal: "Saat menghadapi tantangan era reformasi, implementasi Pancasila sering mengalami pasang surut karena banyak penyelenggara negara enggan membicarakannya. Analisis yang tepat mengenai hal ini yaitu Pancasila ....",
  opsi_a: "hanya digunakan sebagai simbol seremonial tanpa peran substantif dalam kebijakan",
  opsi_b: "cukup dijadikan sebagai mata pelajaran di sekolah tanpa penguatan pada praktik sosial",
  opsi_c: "harus diinternalisasi konsisten pada nilai dasar, instrumental, dan praksis dalam kehidupan",
  opsi_d: "dipahami hanya dalam lingkup konstitusional tanpa keterkaitan dengan masyarakat",
  jawaban: "C",
  rationale: "Pancasila harus diimplementasikan secara konsisten pada tingkat nilai dasar, instrumental, dan praksis agar tetap relevan dalam kehidupan berbangsa dan bernegara."
},
{
  id: 73,
  soal: "Filsafat dipandang sebagai suatu sistem pemikiran karena ....",
  opsi_a: "pemikiran filsafat selalu logis, teratur, dan saling berhubungan",
  opsi_b: "filsafat menekankan tradisi yang diwariskan tanpa kritik",
  opsi_c: "filsafat mengandung berbagai pandangan berbeda yang tidak saling terkait",
  opsi_d: "filsafat berfokus pada eksperimen empiris saja",
  jawaban: "A",
  rationale: "Filsafat merupakan sistem pemikiran yang logis, runtut, sistematis, dan saling berkaitan."
},
{
  id: 74,
  soal: "Seorang tokoh ekonomi bernama Adam Smith dikenal sebagai bapak ilmu ekonomi modern. Ia berpendapat bahwa pasar akan mengatur dirinya sendiri melalui mekanisme 'tangan tak terlihat' (invisible hand). Pemikiran Adam Smith ini erat kaitannya dengan ideologi ....",
  opsi_a: "kapitalisme",
  opsi_b: "komunisme",
  opsi_c: "liberalisme",
  opsi_d: "sosialisme",
  jawaban: "A",
  rationale: "Konsep invisible hand dari Adam Smith menjadi dasar utama sistem ekonomi kapitalisme yang menekankan mekanisme pasar bebas."
},
{
  id: 75,
  soal: "Seorang ilmuwan menemukan teknologi Artificial Intelligence (AI) yang dapat membuat keputusan medis. Ilmu pengetahuan menekankan efektivitas teknologi, sedangkan sebagian kalangan agama mengkritik potensi dehumanisasi. Dalam hal ini, filsafat berfungsi ....",
  opsi_a: "menyampingkan agama demi efektivitas ilmu pengetahuan",
  opsi_b: "menentukan norma moral baru yang bisa menggantikan agama",
  opsi_c: "menjadi refleksi kritis agar ilmu dan agama dapat dipahami secara rasional dan seimbang",
  opsi_d: "menggunakan metode eksperimen untuk membuktikan kebenaran agama",
  jawaban: "C",
  rationale: "Filsafat berfungsi menjembatani dan merefleksikan secara kritis hubungan ilmu pengetahuan dan agama."
},
{
  id: 76,
  soal: "Dalam biologi modern, penelitian tentang rekayasa DNA menimbulkan perdebatan metodologis: apakah hasil laboratorium sudah cukup untuk disebut kebenaran ilmiah. Fungsi filsafat sebagai sistem pengetahuan adalah ....",
  opsi_a: "menentukan cara eksperimen di laboratorium",
  opsi_b: "menolak semua hasil eksperimen yang tidak sesuai agama",
  opsi_c: "memberikan dasar kritis-rasional untuk menilai validitas dan makna pengetahuan ilmiah",
  opsi_d: "menggantikan seluruh metode ilmiah dengan dogma filsafat",
  jawaban: "C",
  rationale: "Filsafat ilmu mengkaji validitas, dasar, metode, dan makna dari pengetahuan ilmiah."
},
{
  id: 77,
  soal: "Ketika pandemi COVID-19 melanda dunia, pemerintah Indonesia menggabungkan ilmu pengetahuan modern dengan nilai gotong royong untuk mengatasi krisis. Respons ini mencerminkan Pancasila sebagai ideologi terbuka karena Pancasila ....",
  opsi_a: "mampu menutup diri dari nilai-nilai global",
  opsi_b: "hanya bersumber dari budaya lokal tanpa penyesuaian",
  opsi_c: "dapat menyesuaikan diri dengan perkembangan zaman tanpa meninggalkan jati diri",
  opsi_d: "bergantung penuh pada budaya asing untuk bertahan",
  jawaban: "C",
  rationale: "Ideologi terbuka mampu beradaptasi dengan perkembangan zaman tanpa kehilangan nilai dasarnya."
},
{
  id: 78,
  soal: "Di sebuah daerah, muncul gerakan masyarakat yang menolak ideologi Pancasila dan melakukan provokasi melalui media daring dengan menyebarkan ujaran kebencian terhadap kelompok berbeda agama. Tindakan tersebut memicu potensi konflik sosial antarwarga. Bagaimana Pancasila difungsikan sebagai paradigma pembangunan ketahanan nasional dalam menghadapi kasus tersebut?",
  opsi_a: "Pancasila menjadi pedoman dalam menjaga persatuan bangsa dengan meneguhkan nilai toleransi dan gotong royong, sehingga masyarakat tidak mudah terpecah oleh provokasi yang memicu konflik",
  opsi_b: "Pancasila difungsikan hanya sebagai pedoman administratif dalam menjalankan pemerintahan, sehingga kasus provokasi kebencian dapat diselesaikan sebatas urusan birokrasi negara",
  opsi_c: "Pancasila digunakan sebagai dasar pembenaran untuk membatasi kebebasan beragama kelompok tertentu, demi menciptakan stabilitas ketahanan nasional secara sepihak",
  opsi_d: "Pancasila dijadikan landasan untuk mendukung berdirinya negara baru dengan sistem pemerintahan yang sesuai aspirasi sebagian kelompok masyarakat, agar tercapai keadilan menurut mereka",
  jawaban: "A",
  rationale: "Pancasila berfungsi sebagai landasan persatuan, toleransi, dan ketahanan nasional dalam menghadapi ancaman disintegrasi bangsa."
},
{
  id: 79,
  soal: "Nilai-nilai Pancasila menjadi pedoman hidup bangsa Indonesia, misalnya nilai keadilan diwujudkan. Pancasila menempatkan manusia sebagai makhluk monopluralis, yaitu memiliki dimensi jasmani–rohani, individu–sosial, dan pribadi–Tuhan. Pandangan ini menunjukkan bahwa dasar keberadaan manusia dijadikan pijakan dalam Pancasila. Contoh tersebut merupakan landasan... Pancasila.",
  opsi_a: "ontologis",
  opsi_b: "epistemologis",
  opsi_c: "aksiologis",
  opsi_d: "yuridis",
  jawaban: "A",
  rationale: "Landasan ontologis membahas hakikat keberadaan manusia sebagai dasar nilai-nilai Pancasila."
},
{
  id: 80,
  soal: "Di beberapa daerah, konflik muncul karena perebutan hak atas warisan budaya, misalnya klaim tari tradisional atau kuliner khas yang diperdebatkan antarwilayah. Persoalan ini menunjukkan bahwa tantangan implementasi Pancasila di bidang budaya adalah ....",
  opsi_a: "lemahnya kesadaran menjaga warisan budaya bersama sehingga menimbulkan persaingan dan mengikis persatuan",
  opsi_b: "mahalnya biaya promosi kebudayaan sehingga seni tradisional sulit dikenal hingga tingkat internasional",
  opsi_c: "kurangnya ruang kreatif bagi seniman lokal untuk mengekspresikan kebudayaan dalam bentuk modern",
  opsi_d: "minimnya dukungan pemerintah daerah dalam menyediakan fasilitas pementasan seni di tingkat lokal",
  jawaban: "A",
  rationale: "Konflik klaim budaya menunjukkan perlunya kesadaran bersama untuk menjaga warisan budaya sebagai identitas dan pemersatu bangsa."
},
{
  id: 81,
  soal: "Pemerintah daerah membangun rumah sakit modern dengan fasilitas lengkap untuk meningkatkan kualitas layanan kesehatan masyarakat. Namun, dalam proses pembangunan terjadi protes dari sebagian masyarakat karena lahan yang digunakan merupakan bekas tanah wakaf masjid. Pemerintah kemudian melakukan musyawarah dengan tokoh agama dan masyarakat untuk mencari solusi, hingga akhirnya diputuskan pembangunan tetap dilakukan dengan mengganti tanah wakaf tersebut dengan lahan baru yang lebih layak untuk pembangunan masjid. Berdasarkan kasus tersebut, analisis yang tepat tentang implementasi nilai ketuhanan dalam paradigma pembangunan adalah ....",
  opsi_a: "pembangunan rumah sakit dapat dilakukan tanpa memperhatikan keberatan masyarakat, karena tujuan utamanya adalah meningkatkan kesejahteraan rakyat",
  opsi_b: "protes masyarakat tidak perlu dihiraukan karena pembangunan fasilitas kesehatan merupakan kepentingan bersama yang lebih penting daripada kepentingan kelompok tertentu",
  opsi_c: "musyawarah antara pemerintah, tokoh agama, dan masyarakat menunjukkan bahwa nilai ketuhanan diwujudkan melalui penghormatan terhadap fungsi tanah wakaf dan kebutuhan umat",
  opsi_d: "penggantian tanah wakaf dengan lahan lain merupakan bentuk kompromi politik semata, bukan implementasi nilai ketuhanan dalam pembangunan",
  jawaban: "C",
  rationale: "Nilai Ketuhanan diwujudkan melalui penghormatan terhadap fungsi keagamaan, musyawarah, dan penghargaan terhadap kepentingan umat."
},
{
  id: 82,
  soal: "Pembukaan UUD 1945 alinea keempat memuat rumusan dasar negara Indonesia yang kemudian dikenal sebagai Pancasila. Teks ini menjadi landasan hukum dan politik bangsa Indonesia. Berdasarkan uraian tersebut, Pembukaan UUD 1945 termasuk kategori .... Pancasila.",
  opsi_a: "objek formal",
  opsi_b: "objek material",
  opsi_c: "nilai instrumental",
  opsi_d: "nilai fundamental",
  jawaban: "D",
  rationale: "Pembukaan UUD 1945 memuat nilai dasar atau nilai fundamental Pancasila sebagai landasan negara."
},
{
  id: 83,
  soal: "Pemerintah menyelenggarakan Festival Budaya Nasional di Yogyakarta dengan melibatkan seniman dari Aceh, Kalimantan, Jawa, Bali, dan Papua. Kegiatan ini bertujuan memperkenalkan keragaman budaya Indonesia sekaligus memperkuat rasa persaudaraan antar daerah. Jika dianalisis berdasarkan implementasi sila ketiga Pancasila: Persatuan Indonesia, maka kegiatan tersebut mencerminkan ....",
  opsi_a: "penghargaan terhadap keragaman budaya yang memperkokoh persatuan bangsa",
  opsi_b: "dominasi budaya Jawa sebagai tuan rumah sehingga mengurangi peran budaya lain",
  opsi_c: "upaya pemerintah pusat untuk menunjukkan kekuasaan politik terhadap daerah",
  opsi_d: "perayaan seremonial semata yang tidak berpengaruh pada persatuan bangsa",
  jawaban: "A",
  rationale: "Persatuan Indonesia diwujudkan melalui penghargaan terhadap keberagaman budaya dalam bingkai persatuan nasional."
},
{
  id: 84,
  soal: "Pemerintah melaksanakan program pembangunan bendungan untuk mengatasi krisis air dan meningkatkan produksi pertanian. Namun, pembangunan ini menimbulkan dampak sosial berupa relokasi masyarakat desa sekitar bendungan. Sebagian warga menilai proses relokasi dilakukan terburu-buru dan kompensasi yang diberikan tidak sesuai kebutuhan hidup layak. Jika dianalisis dari perspektif implementasi nilai Kemanusiaan yang Adil dan Beradab sila ke-2 Pancasila, maka kebijakan pembangunan tersebut seharusnya ....",
  opsi_a: "memastikan kebutuhan dasar masyarakat terdampak terpenuhi dengan pemberian kompensasi yang adil",
  opsi_b: "mengutamakan kepentingan nasional meskipun sebagian hak masyarakat harus dikorbankan",
  opsi_c: "melaksanakan pembangunan sesuai target waktu tanpa terlalu lama menunggu persetujuan warga",
  opsi_d: "memberikan prioritas pada keberhasilan teknis proyek karena manfaat jangka panjang lebih penting",
  jawaban: "A",
  rationale: "Sila kedua menuntut penghormatan terhadap martabat manusia dan pemenuhan hak-hak masyarakat yang terdampak pembangunan."
},
{
  id: 85,
  soal: "Mahasiswa perlu memahami sejarah perumusan Pancasila agar tidak hanya menghafal tanggal dan tokoh, tetapi juga mampu melihat dinamika, nilai, dan konteks kebangsaan yang melatarbelakanginya. Situasi tersebut menunjukkan bahwa ruang lingkup Pendidikan Pancasila pada aspek sejarah dapat dijelaskan sebagai ....",
  opsi_a: "hasil keputusan sidang tahun 1945 yang disepakati oleh para tokoh bangsa, tanpa menyoroti dinamika perdebatan yang terjadi",
  opsi_b: "proses historis lahirnya Pancasila yang perlu dipahami secara kritis beserta konteks, dinamika, dan nilai yang melatarbelakanginya",
  opsi_c: "gambaran Pancasila terutama sebagai simbol persatuan historis bangsa, namun kurang menekankan relevansinya bagi kehidupan kebangsaan masa kini",
  opsi_d: "gambaran sejarah Pancasila terutama dari sisi dokumen formal kenegaraan, dengan perhatian terbatas pada aspek etika maupun refleksi kritis generasi sekarang",
  jawaban: "B",
  rationale: "Aspek sejarah Pendidikan Pancasila tidak hanya mempelajari fakta, tetapi juga dinamika, nilai, dan konteks kebangsaan secara kritis."
},
{
  id: 86,
  soal: "Sila pertama Pancasila memiliki kedudukan yang fundamental karena menegaskan pentingnya nilai religius sebagai landasan moral bangsa Indonesia. Berdasarkan hal tersebut, pengertian sila Ketuhanan Yang Maha Esa yang tepat adalah ....",
  opsi_a: "setiap warga negara wajib memeluk agama tertentu dan tidak boleh ada kebebasan dalam berkeyakinan",
  opsi_b: "negara menjamin kebebasan setiap warga negara untuk memeluk agama dan beribadah menurut agama serta kepercayaannya masing-masing",
  opsi_c: "agama dijadikan hukum tertinggi negara sehingga seluruh aturan negara harus sama dengan aturan agama mayoritas",
  opsi_d: "negara hanya mengakui satu agama resmi dan tidak memberi ruang bagi agama serta kepercayaan lain yang dianut rakyatnya",
  jawaban: "B",
  rationale: "Sila pertama menjamin kebebasan beragama dan beribadah sesuai agama serta kepercayaan masing-masing."
},
{
  id: 87,
  soal: "Pemerintah desa menyalurkan bantuan sosial (bansos) bagi warga kurang mampu. Namun, beberapa keluarga mampu tetap menerima bantuan karena memiliki kedekatan dengan panitia penyalur. Apa akibat dari praktik penyaluran bansos yang tidak tepat sasaran terhadap penerapan prinsip sila ke-5 Pancasila?",
  opsi_a: "Semua warga merasakan manfaat secara merata dan bangga dengan pemerintah desa",
  opsi_b: "Terjadi ketidakadilan sosial karena bantuan tidak diterima oleh pihak yang benar-benar membutuhkan",
  opsi_c: "Program tetap berhasil karena sebagian warga terbantu",
  opsi_d: "Penyaluran bansos menjadi lebih cepat dan efisien karena asal semua tersalurkan",
  jawaban: "B",
  rationale: "Sila kelima menuntut keadilan sosial. Bansos yang tidak tepat sasaran menimbulkan ketidakadilan bagi masyarakat yang berhak menerima bantuan."
},
{
  id: 88,
  soal: "Perkembangan teknologi dan informasi yang begitu cepat membuat masyarakat mudah terpapar berita hoaks, ujaran kebencian, dan provokasi di media sosial. Kondisi ini kerap menimbulkan perselisihan, bahkan konflik berbasis suku, agama, ras, dan golongan (SARA). Fakta tersebut memperlihatkan bahwa Pancasila masih sering dipandang hanya sebagai simbol, bukan dijalankan dalam kehidupan sehari-hari. Berdasarkan kasus tersebut, Pendidikan Pancasila memiliki urgensi bagi masyarakat Indonesia saat ini, yaitu untuk ....",
  jawaban: "C",
  rationale: "Pendidikan Pancasila menjadi landasan moral dan etika untuk memilah informasi agar masyarakat tidak mudah terpecah oleh hoaks, ujaran kebencian, dan provokasi."
},
{
  id: 89,
  soal: "Di sebuah desa di Malang, warga yang terdiri dari suku Jawa, Madura, dan Arab merencanakan pembangunan balai desa. Awalnya terjadi perbedaan pendapat terkait desain bangunan yang sesuai dengan budaya masing-masing. Namun setelah diadakan musyawarah dengan menjunjung nilai Pancasila, akhirnya disepakati desain yang memadukan unsur budaya ketiga kelompok. Proses ini membuat warga semakin kompak dan rukun. Berdasarkan kasus tersebut, tujuan Pendidikan Pancasila yang paling tepat adalah ....",
  jawaban: "D",
  rationale: "Pendidikan Pancasila berperan penting dalam mewujudkan persatuan, keadilan, dan keberagaman dalam masyarakat Indonesia."
},
{
  id: 90,
  soal: "Pemerintah daerah menyelenggarakan musyawarah pembangunan desa yang melibatkan perangkat desa, tokoh masyarakat, pemuda, dan perwakilan perempuan. Dalam musyawarah tersebut dibahas prioritas penggunaan dana desa. Pada akhirnya keputusan diambil melalui musyawarah dengan mempertimbangkan suara mayoritas tetapi tetap menghargai pendapat kelompok minoritas. Berdasarkan kasus tersebut, bagaimana implementasi sila ke-4 Pancasila dalam proses musyawarah tersebut dapat dianalisis?",
  jawaban: "B",
  rationale: "Musyawarah tersebut menunjukkan pelaksanaan prinsip kerakyatan yang mengutamakan keputusan bersama dengan menghargai perbedaan pendapat."
},
{
  id: 91,
  soal: "Dalam sidang BPUPK tanggal 1 Juni 1945, Soekarno menyatakan bahwa dasar bagi Indonesia merdeka adalah dasar dari suatu negara yang akan didirikan, yang disebut philosophische grondslag. Apa arti dari philosophische grondslag menurut Soekarno?",
  jawaban: "A",
  rationale: "Philosophische grondslag berarti falsafah dasar atau fundamen filsafat yang menjadi dasar berdirinya negara."
},
{
  id: 92,
  soal: "Pada masa Orde Baru, Pancasila diajarkan dengan pola indoktrinasi, bahkan diwajibkan melalui program seperti P4. Namun, pasca reformasi, pola tersebut hilang karena dianggap membatasi kebebasan berpikir. Berdasarkan uraian tersebut, pernyataan yang paling tepat untuk menggambarkan perbedaan pemahaman Pancasila dulu dan kini adalah ....",
  jawaban: "A",
  rationale: "Pada masa lalu Pancasila lebih dipahami secara seragam dan indoktrinatif, sedangkan kini pemahamannya lebih terbuka namun menghadapi tantangan kurangnya pemahaman sejarah."
},
{
  id: 93,
  soal: "Melalui kurikulum PPKn, peserta didik diperkenalkan dengan perjalanan sejarah Pancasila dari masa perumusan hingga penerapannya dalam berbagai periode. Mengapa penting mengajarkan perjalanan sejarah Pancasila dari masa perumusan hingga Reformasi dalam kurikulum PPKn?",
  jawaban: "C",
  rationale: "Agar peserta didik memahami Pancasila secara utuh, kontekstual, dan historis."
},
{
  id: 94,
  soal: "Dalam kuliah hukum tata negara, dosen menjelaskan: 'Dasar negara adalah norma dasar yang menjadi cita-cita hukum tertinggi dan berfungsi mengarahkan seluruh peraturan hukum.' Pandangan tersebut sesuai dengan pemikiran ....",
  jawaban: "B",
  rationale: "Notonagoro menempatkan Pancasila sebagai grand norm atau norma dasar negara."
},
{
  id: 95,
  soal: "Ciri filsafat sebagai ilmu berbeda dari ilmu lainnya. Ciri filsafat yang paling mencerminkan keunikannya adalah ....",
  jawaban: "B",
  rationale: "Filsafat bersifat menyeluruh, mendasar, kritis, dan sistematis dalam memandang realitas."
},
{
  id: 96,
  soal: "Dokumen sejarah memiliki peran penting untuk menganalisis peran dan kedudukan Pancasila pada tiap-tiap masa. Contoh dokumen yang muncul adalah:<br>1. UUD Sementara 1950,<br>2. Risalah Sidang Konstituante 1956–1959, dan<br>3. Dokumen jatuh bangunnya kabinet parlementer.<br><br>Contoh-contoh tersebut, merupakan dokumen yang dapat digunakan untuk menganalisis kedudukan dan peran Pancasila pada masa ....",
  opsi_a: "Revolusi Fisik (1945–1950)",
  opsi_b: "Republik Indonesia Serikat (1949–1950)",
  opsi_c: "Republik Parlementer (1950–1959)",
  opsi_d: "Orde Baru (1966–1998)",
  jawaban: "C",
  rationale: "UUD Sementara 1950, Sidang Konstituante 1956–1959, dan jatuh bangunnya kabinet parlementer merupakan ciri masa Republik Parlementer."
},
{
  id: 97,
  soal: "Kedudukan Pancasila pada masa Revolusi Fisik berbeda dengan masa-masa setelahnya karena Pancasila ....",
  opsi_a: "dijadikan asas tunggal dalam organisasi sosial politik",
  opsi_b: "berfungsi sebagai dasar ideologis perjuangan mempertahankan kemerdekaan",
  opsi_c: "dijadikan dasar pembentukan Badan Pembinaan Ideologi Pancasila (BPIP)",
  opsi_d: "dijadikan pedoman pengamalan dalam bentuk P4",
  jawaban: "B",
  rationale: "Pada masa Revolusi Fisik, Pancasila berperan sebagai dasar ideologis perjuangan bangsa dalam mempertahankan kemerdekaan."
},
{
  id: 98,
  soal: "Makna dan peran Pancasila sebagai ideologi bangsa dan negara adalah sebagai dasar dalam merumuskan kebijakan yang berpihak pada rakyat, menjaga HAM, dan menjamin persatuan. Dalam kasus relokasi komunitas pesisir terdampak abrasi, kebijakan yang paling sesuai dengan peran tersebut adalah ....",
  opsi_a: "segera mempercepat relokasi demi mengutamakan tujuan pertumbuhan ekonomi nasional",
  opsi_b: "relokasi berbasis kajian ilmiah, musyawarah dengan warga, kompensasi adil, jaminan HAM, dan payung hukum yang jelas",
  opsi_c: "menunda relokasi agar “persatuan” tidak terganggu, sekalipun risiko keselamatan meningkat",
  opsi_d: "menyerahkan keputusan sepenuhnya kepada tokoh agama setempat demi ketenteraman sosial",
  jawaban: "B",
  rationale: "Kebijakan sesuai Pancasila harus berbasis kajian, musyawarah, keadilan, perlindungan HAM, dan kepastian hukum."
},
{
  id: 99,
  soal: "Sidang pertama BPUPK tahun 1945 menghasilkan gagasan-gagasan dasar negara dari beberapa tokoh. Urutan penyampaian gagasan yang benar adalah ....",
  opsi_a: "Soepomo–Yamin–Soekarno",
  opsi_b: "Yamin–Soepomo–Soekarno",
  opsi_c: "Soekarno–Yamin–Soepomo",
  opsi_d: "Yamin–Soekarno–Soepomo",
  jawaban: "B",
  rationale: "Urutan penyampaian gagasan dasar negara dalam sidang BPUPK adalah Yamin, Soepomo, kemudian Soekarno."
},
{
  id: 100,
  soal: "Pemerintah menyusun peraturan tentang lingkungan hidup yang melarang penebangan hutan secara liar, mewajibkan reboisasi, serta memberikan sanksi bagi perusahaan yang merusak alam. Peraturan ini ditujukan untuk menjaga kelestarian alam demi generasi sekarang dan masa depan. Berdasarkan kasus tersebut, bagaimana penerapan Pancasila sebagai paradigma pembangunan hukum tercermin dalam peraturan tersebut?",
  opsi_a: "Peraturan hanya menguntungkan perusahaan besar agar dapat terus mengeksploitasi sumber daya alam.",
  opsi_b: "Peraturan dibuat untuk menjaga kelestarian lingkungan sebagai wujud tanggung jawab terhadap Tuhan, manusia, dan generasi mendatang sesuai nilai Pancasila.",
  opsi_c: "Peraturan lebih menekankan pada keuntungan ekonomi tanpa mempertimbangkan kelestarian lingkungan.",
  opsi_d: "Peraturan dibuat hanya untuk kepentingan politik sesaat pemerintah yang berkuasa.",
  jawaban: "B",
  rationale: "Pancasila sebagai paradigma pembangunan hukum menuntut hukum yang menjaga lingkungan, manusia, dan keberlanjutan generasi."
},



];

let currentQuestionIndex = 0;
let correctCount = 0;
let userAnswers = {};
let answeredQuestions = {};

const totalQuestions = dataSoal.length;
const quizContainer = document.getElementById("quiz-container");
const questionNumber = document.getElementById("question-number");
const questionText = document.getElementById("question-text");
const questionImage = document.getElementById("question-image");
const optionsArea = document.getElementById("options-area");
const nextBtn = document.getElementById("next-btn");
const feedbackArea = document.getElementById("feedback-area");
const scoreDisplay = document.getElementById("correct-count");

document.getElementById("jumlah-soal").textContent = totalQuestions;

function loadQuestion(index) {
    if (index >= totalQuestions) {
        showFinalResult();
        return;
    }

    currentQuestionIndex = index;
    feedbackArea.style.display = "none";
    feedbackArea.innerHTML = "";

    const question = dataSoal[index];

    questionNumber.textContent = `Soal ${index + 1} dari ${totalQuestions}`;
    questionText.innerHTML = question.soal;

    if (question.gambar) {
        questionImage.src = question.gambar;
        questionImage.style.display = "block";
    } else {
        questionImage.style.display = "none";
    }

    const options = [
        { label: "A", data: question.opsi_a },
        { label: "B", data: question.opsi_b },
        { label: "C", data: question.opsi_c },
        { label: "D", data: question.opsi_d }
    ];

    let optionsHtml = "";

    options.forEach(opt => {
        const isChecked = userAnswers[question.id] === opt.label ? "checked" : "";
        const isDisabled = answeredQuestions[question.id] ? "disabled" : "";

        let optionContent = "";

        if (typeof opt.data === "object") {
            optionContent = `
                <strong>${opt.label}.</strong> ${opt.data.teks}<br>
                <img src="${opt.data.gambar}" class="option-image">
            `;
        } else {
            optionContent = `<strong>${opt.label}.</strong> ${opt.data}`;
        }

        optionsHtml += `
            <input type="radio" 
                id="q${question.id}_${opt.label}" 
                name="q${question.id}" 
                value="${opt.label}" 
                ${isChecked} 
                ${isDisabled}
                onclick="handleAnswer(${question.id}, '${opt.label}')">

            <label for="q${question.id}_${opt.label}" 
                class="option-label" 
                id="label_q${question.id}_${opt.label}">
                ${optionContent}
            </label>
        `;
    });

    optionsArea.innerHTML = optionsHtml;
    nextBtn.disabled = !answeredQuestions[question.id];

    if (answeredQuestions[question.id]) {
        showFeedbackAndHighlight(question, userAnswers[question.id]);
    }
}

function handleAnswer(questionId, selectedOption) {
    if (answeredQuestions[questionId]) return;

    userAnswers[questionId] = selectedOption;
    answeredQuestions[questionId] = true;

    const question = dataSoal.find(q => q.id === questionId);

    if (selectedOption === question.jawaban) {
        correctCount++;
    }

    scoreDisplay.textContent = correctCount;

    showFeedbackAndHighlight(question, selectedOption);

    document.getElementsByName(`q${questionId}`).forEach(radio => {
        radio.disabled = true;
    });

    nextBtn.disabled = false;
}

function showFeedbackAndHighlight(question, selectedOption) {
    const isCorrect = selectedOption === question.jawaban;

    feedbackArea.style.display = "block";
    feedbackArea.className = isCorrect 
        ? "feedback-correct" 
        : "feedback-incorrect";

    feedbackArea.innerHTML = `
        <h3>${isCorrect ? "Selamat, Jawaban Anda Benar!" : "Maaf, Jawaban Anda Salah."}</h3>
        <p>Jawaban yang benar adalah <strong>${question.jawaban}</strong>.</p>
        <h4>Pembahasan:</h4>
        <p>${question.rationale}</p>
    `;

    document.getElementsByName(`q${question.id}`).forEach(radio => {
        const label = document.getElementById(`label_q${question.id}_${radio.value}`);
        label.classList.add("option-answered");
    });

    const correctLabel = document.getElementById(`label_q${question.id}_${question.jawaban}`);
    correctLabel.classList.add("correct-option");

    if (!isCorrect) {
        const wrongLabel = document.getElementById(`label_q${question.id}_${selectedOption}`);
        wrongLabel.classList.add("incorrect-option");
    }
}

function nextQuestion() {
    loadQuestion(currentQuestionIndex + 1);
}

function showFinalResult() {
    quizContainer.style.display = "none";

    const resultArea = document.getElementById("final-result-area");
    resultArea.style.display = "block";

    document.getElementById("total-questions").textContent = totalQuestions;
    document.getElementById("final-correct-answers").textContent = correctCount;
    document.getElementById("final-score").textContent = correctCount;
}

window.onload = function() {
    if (totalQuestions > 0) {
        loadQuestion(currentQuestionIndex);
    }
};