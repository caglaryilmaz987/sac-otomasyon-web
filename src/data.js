// Sac Endüstriyel Otomasyon - Dynamic Data Store

export const COMPANY_INFO = {
  name: "SAC Endüstriyel Otomasyon Sanayi ve Ticaret Ltd. Şti.",
  shortName: "Sac Otomasyon",
  tagline: "Endüstriyel Süreçleriniz İçin Mühendislik ve Otomasyon Çözümleri",
  phone: "+90 (216) 755 34 81",
  whatsapp: "+902167553481",
  email: "info@sacotomasyon.com",
  address: "Abdurrahmangazi Mah. Güzelbahçe Sk. No:3/B, 34785 Sancaktepe / İstanbul",
  linkedin: "https://www.linkedin.com/company/sac-end%C3%BCstriyel-otomasyon-sanayi-ve-ticaret-ltd-%C5%9Fti/",
  mapsUrl: "https://maps.google.com/?q=Sancaktepe+Istanbul"
};

export const STATS = [
  { id: 1, label: "Memnun Müşteri", value: "50", suffix: "+", icon: "Users", color: "emerald" },
  { id: 2, label: "Senelik Tecrübe", value: "12", suffix: "", icon: "Award", color: "amber" },
  { id: 3, label: "Tamamlanan Proje", value: "500", suffix: "+", icon: "CheckCircle2", color: "indigo" },
];

export const SERVICES = [
  {
    id: "makine-otomasyon",
    title: "Makine Otomasyonu",
    icon: "Cpu",
    category: "Makine",
    badge: "Popüler",
    shortDesc: "Makine otomasyonu çözümlerimizle üretim kapasitenizi artırırken maliyetleri düşürün, güvenli ve hızlı süreçlere geçiş yapın.",
    fullDesc: "Makine otomasyonu çözümlerimizle üretim kapasitenizi maksimuma çıkarırken arıza oranlarını düşürüyoruz. Siemens, Omron, Schneider ve Delta PLC sistemleri ile donatılmış yüksek hızlı paketleme, kesim, montaj ve dolum makineleri geliştiriyoruz.",
    features: [
      "Siemens S7-1200 / S7-1500 & TIA Portal Programlama",
      "Servo Motor ve Multi-Eksen Hareket Kontrolü (Motion Control)",
      "HMI Dokunmatik Panel Arayüz Tasarımları",
      "Safety PLC & İş Güvenliği Standartları (SIL3 / PLe)",
      "Makine Verimlilik & OEE Takip Sistemleri"
    ],
    bgGradient: "from-cyan-500/20 to-blue-600/20",
    iconColor: "#06b6d4"
  },
  {
    id: "proses-otomasyonu",
    title: "Proses Otomasyonu",
    icon: "Activity",
    category: "Proses",
    badge: "Endüstri 4.0",
    shortDesc: "Endüstriyel süreçlerinizi optimize ederek verimliliği artırıyor, enerji tasarrufu sağlıyor ve hata oranlarını en aza indiriyoruz.",
    fullDesc: "Sürekli ve kesikli proses süreçlerinde hassas debi, basınç, sıcaklık ve seviye kontrolü sağlıyoruz. SCADA (WinCC, Ignition) mimarimiz ile tüm tesisi merkezi kontrol odasından izlenebilir ve raporlanabilir hale getiriyoruz.",
    features: [
      "DCS ve Merkezi SCADA Yazılımları",
      "PID Sıcaklık, Akış ve Basınç Döngü Kontrolü",
      "Endüstriyel Veri Kaydı ve SQL Veritabanı Entegrasyonu",
      "Pnömatik ve Hidrolik Valf Adaları Yönetimi",
      "Reçete Yönetimi ve Otomatik Dojlama Tesisleri"
    ],
    bgGradient: "from-blue-500/20 to-indigo-600/20",
    iconColor: "#3b82f6"
  },
  {
    id: "robotik-otomasyon",
    title: "Robotik Sistemler",
    icon: "Bot",
    category: "Robotik",
    badge: "Yüksek Hassasiyet",
    shortDesc: "Robotik çözümlerimizle hassasiyet ve hız kazanarak iş güvenliğini artırın, üretim süreçlerinizi optimize edin.",
    fullDesc: "KUKA, ABB, Fanuc ve Yaskawa robotik kollarını üretim hatlarınıza entegre ediyoruz. Kamera / Vision sistemleri ile hatalı ürün eleme ve yüksek hızlı robotik paletleme çözümleri sunuyoruz.",
    features: [
      "6-Eksenli Endüstriyel Robot Programlama",
      "Robotik Paletleme ve Kolileme Hücreleri",
      "Camera & Machine Vision (Görüntü İşleme) Kalite Kontrol",
      "Gripper & Tutucu Özel Mekanik Tasarımları",
      "Hızlı Çevrim Süresi (Cycle Time) Optimizasyonu"
    ],
    bgGradient: "from-amber-500/20 to-orange-600/20",
    iconColor: "#f59e0b"
  },
  {
    id: "enerji-otomasyonu",
    title: "Enerji Otomasyonu",
    icon: "Zap",
    category: "Enerji",
    badge: "Tasarruf",
    shortDesc: "Enerji tüketiminizi kontrol altına alarak maliyetlerinizi düşürün ve sürdürülebilir bir geleceğe adım atın.",
    fullDesc: "Tesisinizin elektrik enerjisini anlık analizörlerle izliyor, reaktif ceza riskini ortadan kaldırıyor ve enerji tüketim raporları ile %25'e varan enerji tasarrufu sağlıyoruz.",
    features: [
      "Enerji Analizörleri ve Modbus / Profinet Haberleşme",
      "Otomatik Kompanzasyon Pano Tasarım ve İmalatı",
      "Trafo ve OG/AG Şalter İzleme Sistemleri",
      "ISO 5001 Enerji Yönetim Yazılım Destekleri",
      "Anlık Güç Tüketim Raporlama ve Alarm Servisleri"
    ],
    bgGradient: "from-emerald-500/20 to-teal-600/20",
    iconColor: "#10b981"
  },
  {
    id: "s5-s7-plc-donusum",
    title: "S5-S7 / PLC Modernizasyonu",
    icon: "RefreshCw",
    category: "Modernizasyon",
    badge: "Uzmanlık",
    shortDesc: "Eski Siemens SIMATIC S5 veya miadını doldurmuş PLC'lerin S7-1200 / S7-1500'e dönüşümü.",
    fullDesc: "Yedek parçası bulunmayan veya sık arıza yapan eski Siemens SIMATIC S5 ve S7-300/400 sistemlerini, duruş süresi yaşatmadan güncel S7-1200 / S7-1500 ve TIA Portal mimarisine dönüştürüyoruz.",
    features: [
      "S5 STEP5 Kodlarının TIA Portal S7-1500'e Dönüştürülmesi",
      "Eski Pano Klemens ve Saha Kablajı Etiketleme",
      "Sıfır Duruş (Zero Downtime) Odaklı Saha Revizyonu",
      "Yedek Parça Tedarik Garantisi ve Eğitim",
      "Mevcut SCADA ve HMI Sistemlerinin Güncellenmesi"
    ],
    bgGradient: "from-purple-500/20 to-pink-600/20",
    iconColor: "#a855f7"
  },
  {
    id: "pano-tasarim-ve-imalati",
    title: "Pano Tasarımı ve İmalatı",
    icon: "Box",
    category: "İmalat",
    badge: "EPLAN Onaylı",
    shortDesc: "IP65 standartlarında dikili tip ve duvar tipi otomasyon / dağıtım panoları.",
    fullDesc: "EPLAN Pro Panel yazılımı ile projelenen otomasyon, MCC (Motor Control Center) ve dağıtım panolarımızı Rittal, Schneider veya yerli tip kaliteli karkaslar üzerine titizlikle imal ediyoruz.",
    features: [
      "EPLAN P8 ve 3D Pano Yerleşim Projelendirmesi",
      "Rittal ve IP65 Standartlarında Karkas Montajı",
      "Şalt Malzeme ve Klemens Numaralandırma Standartları",
      "Fabrika Kabul Testi (FAT) ve Saha Kabul Testi (SAT)",
      "CE ve UL Standartlarına Uygunluk"
    ],
    bgGradient: "from-sky-500/20 to-cyan-600/20",
    iconColor: "#0284c7"
  },
  {
    id: "elektriksel-ve-pnomatik-saha-isleri",
    title: "Elektriksel & Pnömatik Saha İşleri",
    icon: "Wrench",
    category: "Saha Servis",
    badge: "7/24 Saha",
    shortDesc: "Kablo tavası montajı, saha sensör kablajı, pneumatic hortumlama ve devreye alma.",
    fullDesc: "Uzman saha teknisyenlerimizle fabrikanızdaki kablo tavası çekimi, sensör/aktüatör kablajı, pnömatik hortumlama ve sahada test/devreye alma işlerini eksiksiz gerçekleştiriyoruz.",
    features: [
      "Endüstriyel Kablo Tavası ve Tava Montaj Hizmetleri",
      "Profibus / Profinet ve Ethernet Saha Kablolaması",
      "Pnömatik Valf ve Silindir Bağlantıları",
      "Saha İletişim ve Enstrümantasyon Testleri",
      "Sürekli Saha Süpervizörlük Hizmeti"
    ],
    bgGradient: "from-slate-500/20 to-gray-600/20",
    iconColor: "#64748b"
  }
];

export const PROJECTS = [
  {
    id: 1,
    title: "Otomotiv Pres Hattı PLC & Robot Entegrasyonu",
    sector: "Otomotiv",
    location: "Kocaeli / Türkiye",
    year: "2025",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80",
    desc: "4 adet KUKA robotlu otomatik pres besleme hattı, Siemens S7-1500F Safety PLC ile 0.3 sn cevapsız güvenlik ve kesintisiz üretim sağlandı.",
    tags: ["Siemens S7-1500", "KUKA Robotik", "Safety", "PROFINET"]
  },
  {
    id: 2,
    title: "Medikal Şişeleme & Sterilizasyon Otomasyonu",
    sector: "Medikal",
    location: "İstanbul / Türkiye",
    year: "2024",
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80",
    desc: "Steril oda koşullarında çalışan 12.000 şişe/saat kapasiteli dozajlama ve kapatma makinesi otomasyon projesi.",
    tags: ["Omron NJ/NX", "Görüntü İşleme", "Servomotor", "GMP Uyumlu"]
  },
  {
    id: 3,
    title: "Konteyner Liman Vinçleri Enerji & SCADA Takibi",
    sector: "Liman",
    location: "İzmir / Türkiye",
    year: "2024",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80",
    desc: "Liman vinçlerinin anlık güç tüketimi, kompanzasyon ve arıza geçmişinin izlendiği merkezi SCADA kontrol merkezi projesi.",
    tags: ["WinCC SCADA", "Enerji İzleme", "Modbus TCP", "Rittal Pano"]
  },
  {
    id: 4,
    title: "Reaktör & Kimyasal Dojlama Tesis Otomasyonu",
    sector: "Kimya",
    location: "Tekirdağ / Türkiye",
    year: "2025",
    image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=800&q=80",
    desc: "Ex-Proof korumalı tehlikeli saha şartlarında 8 reaktörün reçete bazlı otomatik dojlanması ve Ex-Proof valf adası kontrolü.",
    tags: ["Ex-Proof", "PID Kontrol", "Reçete Yönetimi", "Siemens"]
  },
  {
    id: 5,
    title: "25 MW GES Sahası SCADA & Trafo İzleme",
    sector: "GES",
    location: "Konya / Türkiye",
    year: "2024",
    image: "https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=800&q=80",
    desc: "Güneş Enerjisi Santralindeki 40 inverter ve 5 kesici trafo hücresinin IEC 60870-5-104 protokolü ile haberleşmesi.",
    tags: ["GES SCADA", "IEC 104", "Trafo İzleme", "Optik Fiber"]
  },
  {
    id: 6,
    title: "Çimento Döner Fırın & Bilyalı Değirmen Modernizasyonu",
    sector: "Çimento",
    location: "Bursa / Türkiye",
    year: "2023",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80",
    desc: "Eski Siemens S5-135U sisteminin duruşsuz olarak Siemens S7-1500 H (Redundant) yedekli PLC sistemine dönüştürülmesi.",
    tags: ["S5-S7 Dönüşüm", "Redundant PLC", "Değirmen Kontrolü", "Saha Revizyonu"]
  },
  {
    id: 7,
    title: "Biyolojik Atık Su Arıtma Tesis Otomasyonu",
    sector: "Atık Su",
    location: "Sakarya / Türkiye",
    year: "2024",
    image: "https://images.unsplash.com/photo-1541888946425-d0fbb186a5b3?auto=format&fit=crop&w=800&q=80",
    desc: "Oksijen transferi, çamur yakalama ve blower frekans sürücülü enerji tasarruf otomasyonu.",
    tags: ["Blower Kontrolü", "pH & O2 Sensörü", "Telemetri", "Schneider PLC"]
  }
];

export const SECTORS = [
  { name: "Otomotiv", icon: "Car", count: "85+ Proje", desc: "Montaj hatları, pres otomasyonu ve robotik tutucu çözümleri." },
  { name: "Medikal", icon: "Syringe", count: "40+ Proje", desc: "GMP uyumlu temiz oda otomasyonları ve dozajlama tesisleri." },
  { name: "Liman", icon: "Anchor", count: "30+ Proje", desc: "Konteyner vinç otomasyonları ve ağır yük taşıma sistemleri." },
  { name: "Kimya", icon: "FlaskConical", count: "55+ Proje", desc: "Ex-Proof sahalar, reaktör otomasyonu ve reçete yönetimi." },
  { name: "GES", icon: "Sun", count: "65+ Proje", desc: "Güneş santrali SCADA, trafo izleme ve şebeke entegrasyonu." },
  { name: "Çimento", icon: "Building2", count: "45+ Proje", desc: "Döner fırın, kırıcı tesisleri ve S5-S7 PLC modernizasyonları." },
  { name: "Atık Su", icon: "Droplets", count: "50+ Proje", desc: "Arıtma tesisleri, terfi merkezleri ve uzaktan SCADA kontrolü." }
];
