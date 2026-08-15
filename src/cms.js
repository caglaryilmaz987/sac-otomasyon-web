// ===================================================
// SAC OTOMASYON – CMS Data Store (localStorage based)
// ===================================================

export const DEFAULT_CMS = {
  // Page Hero Titles
  pageTitles: {
    home: { tag: "Otomasyon & Mühendislik", title: "Geleceğin Fabrikalarını Bugünden İnşa Ediyoruz", desc: "Endüstri 4.0 standartlarında tam kapsamlı otomasyon çözümleri." },
    about: { tag: "Kurumsal Kimlik & Vizyon", title: "Sağlam Adımlar, Çözüm Odaklı Hizmet", desc: "Elektrik ve otomasyon sistemlerinde yenilikçi çözümler sunuyoruz. Geleceğin teknolojisini bugünden keşfedin!" },
    services: { tag: "Mühendislik & Saha Hizmetleri", title: "Uçtan Uca Otomasyon Çözümleri", desc: "Tasarımdan devreye almaya, PLC yazılımından saha kablajına kadar tüm adımlar tek çatı altında." },
    projects: { tag: "Referans Projeler", title: "Tamamlanan Saha Projelerimiz", desc: "Türkiye genelinde 450+ başarılı saha projesi. Sektöre göre filtreleyin." },
    gallery: { tag: "Proje Görselleri", title: "Sahadan Görseller", desc: "Fabrika kabul testleri, pano montaj atölyemiz ve saha devreye alma çalışmalarımızdan kareler." },
    contact: { tag: "İletişime Geçin", title: "Bize Ulaşın", desc: "Projeleriniz için uzman mühendis kadromuzdan ücretsiz keşif ve teklif alın." }
  },

  // Inner Section Titles
  sectionTitles: {
    stats: { tag: "Gücümüz", title: "Rakamlarla Biz" },
    brands: { tag: "Ortak Altyapı Standartları", title: "Entegre Çalıştığımız Markalar & Ortaklar" },
    sectors: { tag: "Endüstriyel Kapsam", title: "Hizmet Verdiğimiz Başlıca Sektörler" },
    services: { tag: "Mühendislik Yetkinlikleri", title: "Uzmanlık Alanlarımız" },
    aboutFeatures: { tag: "Neden SAC Otomasyon?", desc: "Sanayi tesislerinin elektrik ve otomasyon altyapısında yenilikçi ve güvenilir çözümler sunuyoruz." }
  },

  // Company Info
  company: {
    name: "SAC Endüstriyel Otomasyon Sanayi ve Ticaret Ltd. Şti.",
    shortName: "Sac Otomasyon",
    tagline: "Endüstriyel Süreçleriniz İçin Mühendislik ve Otomasyon Çözümleri",
    phone: "+90 (216) 755 34 81",
    email: "info@sacotomasyon.com",
    address: "Abdurrahmangazi Mah. Güzelbahçe Sk. No:3/B, 34785 Sancaktepe / İstanbul",
    linkedin: "https://www.linkedin.com/company/sac-end%C3%BCstriyel-otomasyon-sanayi-ve-ticaret-ltd-%C5%9Fti/",
    instagram: "https://instagram.com/sacotomasyon",
    whatsapp: "https://wa.me/905439403512",
    mapsUrl: "https://maps.google.com/?q=Sancaktepe+Istanbul",
    workingHours: "Pzt–Cmt 08:30–18:30 | Saha: 7/24",
    logo: "/logos/sac-logo-official-badge.svg", 
  },

  // Navigation Links (Header / Navbar Menu)
  navLinks: [
    { id: '1', label: 'Anasayfa', to: '/' },
    { id: '2', label: 'Hizmetler', to: '/hizmetler', hasDropdown: true },
    { id: '3', label: 'Projeler', to: '/projeler' },
    { id: '4', label: 'Galeri', to: '/galeri' },
    { id: '5', label: 'Hakkımızda', to: '/hakkimizda' },
    { id: '6', label: 'İletişim', to: '/iletisim' },
  ],

  // CTA Proposal Banner (Global / Home bottom)
  ctaBanner: {
    tag: "Hemen İletişime Geçin",
    title: "Projenizi Birlikte Hayata Geçirelim",
    desc: "Teknik ekibimiz projenizi incelemek ve en uygun mühendislik çözümünü sunmak için hazır. 24 saat içinde detaylı teklif alın.",
    primaryBtn: "Hemen Teklif Al",
    secondaryBtn: "0216 755 34 81",
  },

  // Footer Details
  footer: {
    aboutText: "Makine, proses ve robotik otomasyon sistemlerinde ileri mühendislik, EPLAN projelendirme ve 7/24 saha devreye alma hizmetleri sunan endüstriyel çözüm ortağınız.",
    workingHours: "Pzt - Cmt: 08:30 - 18:30",
    emergencySupport: "7/24 Saha & Acil Mühendislik Desteği",
    copyright: "© 2026 SAC Endüstriyel Otomasyon San. ve Tic. Ltd. Şti. Tüm hakları saklıdır.",
    badges: ["Safety SIL3", "Siemens TIA", "KUKA Robotics", "EPLAN P8"]
  },

  // Hero Section
  hero: {
    headline: "Üretiminiz İçin Akıllı & Güvenilir Otomasyon",
    subheadline: "Makine, proses ve robotik otomasyon sistemlerinde 15+ yıl saha deneyimi. Siemens, Omron, KUKA ve Schneider entegrasyonuyla üretiminizi bir üst seviyeye taşıyoruz.",
    ctaLabel: "Ücretsiz Teklif Al",
    highlights: ["Safety SIL3 Sertifikalı", "7/24 Saha Desteği", "Siemens TIA Partner"],
    heroImage: "/assets/leonardo_diffusion_xl_automation_systems_031012024-163444.jpg",
  },

  // Stats
  stats: [
    { id: 1, label: "Memnun Müşteri", value: "50", suffix: "+", icon: "Users", color: "emerald" },
    { id: 2, label: "Senelik Tecrübe", value: "12", suffix: "", icon: "Award", color: "sky" },
    { id: 3, label: "Tamamlanan Proje", value: "500", suffix: "+", icon: "CheckCircle2", color: "cyan" },
  ],

  // Services
  services: [
    {
      id: "makine-otomasyon",
      title: "Makine Otomasyonu",
      icon: "Cpu",
      badge: "Popüler",
      color: "cyan",
      shortDesc: "Makine otomasyonu çözümlerimizle üretim kapasitenizi artırırken maliyetleri düşürün, güvenli ve hızlı süreçlere geçiş yapın.",
      fullDesc: "Makine otomasyonu çözümlerimizle üretim kapasitenizi maksimuma çıkarırken arıza oranlarını düşürüyoruz. Siemens, Omron, Schneider ve Delta PLC sistemleri ile donatılmış yüksek hızlı paketleme, kesim, montaj ve dolum makineleri geliştiriyoruz.",
      features: [
        "Siemens S7-1200 / S7-1500 & TIA Portal Programlama",
        "Servo Motor ve Multi-Eksen Hareket Kontrolü",
        "HMI Dokunmatik Panel Arayüz Tasarımları",
        "Safety PLC & İş Güvenliği Standartları (SIL3/PLe)",
        "Makine Verimlilik & OEE Takip Sistemleri"
      ],
      image: "/assets/leonardo_diffusion_xl_automation_systems_031012024-163444.jpg"
    },
    {
      id: "proses-otomasyonu",
      title: "Proses Otomasyonu",
      icon: "Activity",
      badge: "Endüstri 4.0",
      color: "sky",
      shortDesc: "Endüstriyel süreçlerinizi optimize ederek verimliliği artırıyor, enerji tasarrufu sağlıyor ve hata oranlarını en aza indiriyoruz.",
      fullDesc: "Sürekli ve kesikli proses süreçlerinde hassas debi, basınç, sıcaklık ve seviye kontrolü sağlıyoruz. SCADA (WinCC, Ignition) mimarimiz ile tüm tesisi merkezi kontrol odasından izlenebilir hale getiriyoruz.",
      features: [
        "DCS ve Merkezi SCADA Yazılımları (WinCC, Ignition)",
        "PID Sıcaklık, Akış ve Basınç Döngü Kontrolü",
        "Endüstriyel Veri Kaydı ve SQL Veritabanı Entegrasyonu",
        "Pnömatik ve Hidrolik Valf Adaları Yönetimi",
        "Reçete Yönetimi ve Otomatik Dojlama Tesisleri"
      ],
      image: "/assets/proses-otomasyonu.png"
    },
    {
      id: "robotik-otomasyon",
      title: "Robotik Sistemler",
      icon: "Bot",
      badge: "Yüksek Hassasiyet",
      color: "sky",
      shortDesc: "Robotik çözümlerimizle hassasiyet ve hız kazanarak iş güvenliğini artırın, üretim süreçlerinizi optimize edin.",
      fullDesc: "KUKA, ABB, Fanuc and Yaskawa robotik kollarını üretim hatlarınıza entegre ediyoruz. Kamera / Vision sistemleri ile hatalı ürün eleme ve yüksek hızlı robotik paletleme çözümleri sunuyoruz.",
      features: [
        "6-Eksenli Endüstriyel Robot Programlama (KUKA, ABB)",
        "Robotik Paletleme ve Kolileme Hücreleri",
        "Machine Vision Görüntü İşleme Kalite Kontrol",
        "Gripper & Tutucu Özel Mekanik Tasarımları",
        "Hızlı Çevrim Süresi (Cycle Time) Optimizasyonu"
      ],
      image: "/assets/Resim2.png"
    },
    {
      id: "enerji-otomasyonu",
      title: "Enerji Otomasyonu",
      icon: "Zap",
      badge: "Tasarruf",
      color: "emerald",
      shortDesc: "Enerji tüketiminizi kontrol altına alarak maliyetlerinizi düşürün ve sürdürülebilir bir geleceğe adım atın.",
      fullDesc: "Tesisinizin elektrik enerjisini anlık analizörlerle izliyor, reaktif ceza riskini ortadan kaldırıyor ve enerji tüketim raporları ile %25'e varan enerji tasarrufu sağlıyoruz.",
      features: [
        "Enerji Analizörleri ve Modbus/Profinet Haberleşme",
        "Otomatik Kompanzasyon Pano Tasarım ve İmalatı",
        "Trafo ve OG/AG Şalter İzleme Sistemleri",
        "ISO 5001 Enerji Yönetim Yazılım Destekleri",
        "Anlık Güç Tüketim Raporlama ve Alarm Servisleri"
      ],
      image: "/assets/proses-otomasyonu.png"
    },
    {
      id: "s5-s7-plc-donusum",
      title: "S5-S7 / PLC Modernizasyonu",
      icon: "RefreshCw",
      badge: "Uzmanlık",
      color: "teal",
      shortDesc: "Eski Siemens SIMATIC S5 veya miadını doldurmuş PLC'lerin S7-1200 / S7-1500'e dönüşümü.",
      fullDesc: "Yedek parçası bulunmayan eski Siemens SIMATIC S5 ve S7-300/400 sistemlerini, duruş süresi yaşatmadan güncel S7-1500 ve TIA Portal mimarisine dönüştürüyoruz.",
      features: [
        "S5 STEP5 Kodlarının TIA Portal S7-1500'e Dönüştürülmesi",
        "Eski Pano Klemens ve Saha Kablajı Etiketleme",
        "Sıfır Duruş (Zero Downtime) Odaklı Saha Revizyonu",
        "Yedek Parça Tedarik Garantisi ve Eğitim Hizmetleri",
        "Mevcut SCADA ve HMI Sistemlerinin Güncellenmesi"
      ],
      image: "/assets/1.webp"
    },
    {
      id: "pano-tasarim-ve-imalati",
      title: "Pano Tasarımı ve İmalatı",
      icon: "Box",
      badge: "EPLAN Onaylı",
      color: "cyan",
      shortDesc: "IP65 standartlarında dikili tip ve duvar tipi otomasyon / dağıtım panoları.",
      fullDesc: "EPLAN Pro Panel yazılımı ile projelenen otomasyon ve dağıtım panolarımızı Rittal, Schneider veya yerli karkaslar üzerine titizlikle imal ediyoruz.",
      features: [
        "EPLAN P8 ve 3D Pano Yerleşim Projelendirmesi",
        "Rittal IP65 Standartlarında Karkas Montajı",
        "Şalt Malzeme ve Klemens Numaralandırma Standartları",
        "Fabrika Kabul Testi (FAT) ve Saha Kabul Testi (SAT)",
        "CE ve UL Standartlarına Uygunluk"
      ],
      image: "/assets/3.webp"
    },
    {
      id: "elektriksel-saha-isleri",
      title: "Elektriksel & Pnömatik Saha",
      icon: "Wrench",
      badge: "7/24 Saha",
      color: "slate",
      shortDesc: "Kablo tavası montajı, saha sensör kablajı, pneumatic hortumlama ve devreye alma.",
      fullDesc: "Uzman saha teknisyenlerimizle fabrikanızdaki kablo tavası çekimi, sensör/aktüatör kablajı, pnömatik hortumlama ve saha devreye alma işlerini eksiksiz gerçekleştiriyoruz.",
      features: [
        "Endüstriyel Kablo Tavası ve Tava Montaj Hizmetleri",
        "Profibus/Profinet ve Ethernet Saha Kablolaması",
        "Pnömatik Valf ve Silindir Bağlantıları",
        "Saha İletişim ve Enstrümantasyon Testleri",
        "Sürekli Saha Süpervizörlük Hizmeti"
      ],
      image: "/assets/2.webp"
    }
  ],

  // Projects
  projects: [
    {
      id: 1,
      title: "Otomotiv Pres Hattı PLC & Robot Entegrasyonu",
      sector: "Otomotiv",
      location: "Kocaeli / Türkiye",
      year: "2025",
      image: "/assets/otomotiv.png",
      desc: "4 adet KUKA robotlu otomatik pres besleme hattı, Siemens S7-1500F Safety PLC ile 0.3 sn cevapsız güvenlik ve kesintisiz üretim sağlandı.",
      tags: ["Siemens S7-1500", "KUKA Robotik", "Safety", "PROFINET"]
    },
    {
      id: 2,
      title: "Medikal Şişeleme & Sterilizasyon Otomasyonu",
      sector: "Medikal",
      location: "İstanbul / Türkiye",
      year: "2024",
      image: "/assets/medikal.png",
      desc: "Steril oda koşullarında çalışan 12.000 şişe/saat kapasiteli dozajlama ve kapatma makinesi otomasyon projesi.",
      tags: ["Omron NJ/NX", "Görüntü İşleme", "Servomotor", "GMP Uyumlu"]
    },
    {
      id: 3,
      title: "Konteyner Liman Vinçleri SCADA Takibi",
      sector: "Liman",
      location: "İzmir / Türkiye",
      year: "2024",
      image: "/assets/liman.png",
      desc: "Liman vinçlerinin anlık güç tüketimi, kompanzasyon ve arıza geçmişinin izlendiği merkezi SCADA kontrol merkezi.",
      tags: ["WinCC SCADA", "Enerji İzleme", "Modbus TCP", "Rittal Pano"]
    },
    {
      id: 4,
      title: "Reaktör & Kimyasal Dojlama Tesis Otomasyonu",
      sector: "Kimya",
      location: "Tekirdağ / Türkiye",
      year: "2025",
      image: "/assets/kimya.png",
      desc: "Ex-Proof korumalı sahada 8 reaktörün reçete bazlı otomatik dojlanması ve Ex-Proof valf adası kontrolü.",
      tags: ["Ex-Proof", "PID Kontrol", "Reçete Yönetimi", "Siemens"]
    },
    {
      id: 5,
      title: "25 MW GES Sahası SCADA & Trafo İzleme",
      sector: "GES",
      location: "Konya / Türkiye",
      year: "2024",
      image: "/assets/ges.png",
      desc: "Güneş Enerjisi Santralindeki 40 inverter ve 5 kesici trafo hücresinin IEC 60870-5-104 protokolü ile haberleşmesi.",
      tags: ["GES SCADA", "IEC 104", "Trafo İzleme", "Optik Fiber"]
    },
    {
      id: 6,
      title: "Çimento Döner Fırın PLC Modernizasyonu",
      sector: "Çimento",
      location: "Bursa / Türkiye",
      year: "2023",
      image: "/assets/cimento.png",
      desc: "Eski Siemens S5-135U sisteminin duruşsuz olarak S7-1500 H Redundant PLC sistemine dönüştürülmesi.",
      tags: ["S5-S7 Dönüşüm", "Redundant PLC", "Değirmen Kontrolü", "Saha Revizyonu"]
    }
  ],

  // Sectors
  sectors: [
    { id: 1, name: "Otomotiv", icon: "Car", count: "85+ Proje", desc: "Montaj hatları, pres otomasyonu ve robotik tutucu çözümleri.", image: "/assets/otomotiv.png" },
    { id: 2, name: "Medikal", icon: "Syringe", count: "40+ Proje", desc: "GMP uyumlu temiz oda otomasyonları ve dozajlama tesisleri.", image: "/assets/medikal.png" },
    { id: 3, name: "Liman", icon: "Anchor", count: "30+ Proje", desc: "Konteyner vinç otomasyonları ve ağır yük taşıma sistemleri.", image: "/assets/liman.png" },
    { id: 4, name: "Kimya", icon: "FlaskConical", count: "55+ Proje", desc: "Ex-Proof sahalar, reaktör otomasyonu ve reçete yönetimi.", image: "/assets/kimya.png" },
    { id: 5, name: "GES", icon: "Sun", count: "65+ Proje", desc: "Güneş santrali SCADA, trafo izleme ve şebeke entegrasyonu.", image: "/assets/ges.png" },
    { id: 6, name: "Çimento", icon: "Building2", count: "45+ Proje", desc: "Döner fırın, kırıcı tesisleri ve S5-S7 PLC modernizasyonları.", image: "/assets/cimento.png" },
    { id: 7, name: "Atık Su", icon: "Droplets", count: "50+ Proje", desc: "Arıtma tesisleri, terfi merkezleri ve uzaktan SCADA kontrolü.", image: "https://sacotomasyon.com/wp-content/uploads/2025/01/g66f392f1b9fa9dfb9f7338f75f10e4ec5a4003d4c46167f87f301225d80b55f20cea2351b9f6fda9d47bd0ea17c03b4342e0637f3ec8f1d453a97c657ff321ae_1280-7382931.jpg" }
  ],

  // About Features
  about: {
    features: [
      {
        title: "Ekip",
        desc: "Alanında uzman, deneyimli mühendis ve teknisyen kadrosu ile kaliteli hizmet.",
        image: "/assets/4.webp"
      },
      {
        title: "Tecrübe",
        desc: "Sektörde yılların birikimi ve tamamlanmış yüzlerce başarılı proje.",
        image: "/assets/2.webp"
      },
      {
        title: "İnovasyon",
        desc: "Son teknolojiye dayalı, verimliliği artıran ve ihtiyaçlara uygun çözümler.",
        image: "/assets/1.webp"
      },
      {
        title: "Güvenilirlik",
        desc: "Proje süreçlerinde şeffaflık ve zamanında teslim garantisi.",
        image: "/assets/3.webp"
      }
    ]
  },

  // Brands / Partners
  brands: [
    { id: 1, name: "Siemens", image: "/assets/siemens.webp", tag: "TIA Partner", imgClass: "h-12" },
    { id: 2, name: "ABB", image: "/assets/abb-1.webp", tag: "Robotics", imgClass: "h-12" },
    { id: 3, name: "Fanuc", image: "/assets/fanuc.webp", tag: "CNC Systems", imgClass: "h-12" },
    { id: 4, name: "Festo", image: "/assets/festo.webp", tag: "Pneumatics", imgClass: "h-12" },
    { id: 5, name: "SMC", image: "/assets/smc.webp", tag: "Control Valve", imgClass: "h-12" },
    { id: 6, name: "Staubli", image: "/assets/Staubli.webp", tag: "Robotics", imgClass: "h-9" },
    { id: 7, name: "Vega", image: "/assets/vega.webp", tag: "Instrumentation", imgClass: "h-10" }
  ],

  // Gallery
  gallery: [
    {
      id: 1,
      title: 'Pano Tasarım ve İmalatı',
      description: 'Endüstriyel otomasyon panoları, üretim süreçlerinin daha verimli, güvenli ve düzenli bir şekilde yönetilmesini sağlar. Firmamız, müşteri ihtiyaçlarına özel pano tasarımı ve imalatı yaparak, yüksek kaliteli ve güvenilir çözümler sunmaktadır.',
      images: [
        "https://sacotomasyon.com/wp-content/uploads/2025/02/a46d0ffd-8a53-46b9-b09e-023d5ee152dc.jpg",
        "https://sacotomasyon.com/wp-content/uploads/2025/02/IMG_9475-scaled.jpg",
        "https://sacotomasyon.com/wp-content/uploads/2025/02/IMG-20241004-WA0020.jpg",
        "https://sacotomasyon.com/wp-content/uploads/2025/02/IMG-20241108-WA0062.jpg",
        "https://sacotomasyon.com/wp-content/uploads/2025/02/1731066198258.jpg",
        "https://sacotomasyon.com/wp-content/uploads/2025/02/1732715090175.jpg",
        "https://sacotomasyon.com/wp-content/uploads/2025/02/1732715089631.jpg",
        "https://sacotomasyon.com/wp-content/uploads/2025/02/1733119497659.jpg",
        "https://sacotomasyon.com/wp-content/uploads/2025/02/1733119497562.jpg"
      ]
    },
    {
      id: 2,
      title: 'Proses Otomasyonu',
      description: 'Proses otomasyonu, üretim süreçlerini daha verimli, güvenli ve kontrol edilebilir hale getirir. Firmamız, modern otomasyon sistemleriyle enerji verimliliğini artırarak operasyonel maliyetleri düşürür. Sektörel ihtiyaçlarınıza özel çözümler sunuyoruz.',
      images: [
        "https://sacotomasyon.com/wp-content/uploads/2025/02/1733119497465.jpg",
        "https://sacotomasyon.com/wp-content/uploads/2025/02/1732715091013.jpg",
        "https://sacotomasyon.com/wp-content/uploads/2025/02/1732715090597.jpg",
        "https://sacotomasyon.com/wp-content/uploads/2025/02/1733826161286.jpg",
        "https://sacotomasyon.com/wp-content/uploads/2025/02/1733826161843.jpg",
        "https://sacotomasyon.com/wp-content/uploads/2025/02/1733826161930.jpg",
        "https://sacotomasyon.com/wp-content/uploads/2025/02/1738130289879.jpg",
        "https://sacotomasyon.com/wp-content/uploads/2025/02/1738130289417.jpg",
        "https://sacotomasyon.com/wp-content/uploads/2025/02/1731572589028.jpg"
      ]
    }
  ],

  // Quote / Teklif Al Options
  quoteOptions: {
    scales: [
      { id: 'small', label: 'Tek Makine / Küçük', desc: '1-2 PLC/HMI, Standart Montaj', factor: 1, duration: '2-3 Hafta' },
      { id: 'medium', label: 'Orta Boy Üretim Hattı', desc: 'Çoklu Servo, Merkezi HMI', factor: 2.2, duration: '4-6 Hafta' },
      { id: 'large', label: 'Tüm Tesis Entegrasyonu', desc: 'SCADA, DCS, Robotik & Tam Kablaj', factor: 4.5, duration: '8-12 Hafta' },
    ],
    extras: [
      { id: 'scada', label: 'SCADA & Web Uzaktan İzleme', cost: 15000 },
      { id: 'eplan', label: 'EPLAN Pro Panel 3D Çizim', cost: 10000 },
      { id: 'safety', label: 'Safety SIL3 İş Güvenliği', cost: 20000 },
      { id: 'support', label: '1 Yıllık 7/24 Destek Anlaşması', cost: 25000 },
    ]
  }
};


