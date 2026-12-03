// Haber sayfalarının ve ana sayfadaki son haberler bölümünün Türkçe metinleri. İstek üzerine yüklenir
// (bkz. ../lazyContent.js). Haberler BizPath’in altı ülkesindeki gelişmeleri aktarır ve kaynaklarını
// belirtir: her rakam, haberin altında listelenen bir kaynağa dayanmalıdır; kaynak başlıkları özgün
// dillerinde bırakılmıştır. Haber sırası ve slug’lar NEWS_SLUGS’ta (../slugs.js) tutulur.

import additionalArticles from './news-more.tr.js';
import { NEWS_PUBLICATION_DATES, withPublicationDates } from './publication-dates.js';

const content = {
    page: {
        meta: {
            title: 'Haberler',
            description:
                'Suudi Arabistan, Amerika Birleşik Devletleri, Birleşik Krallık, Türkiye, Pakistan ve Britanya Virjin Adaları’ndaki şirketler için mevzuat ve piyasa haberleri — ne değişti, ne zaman ve işiniz için ne anlama geliyor.'
        },
        hero: {
            eyebrow: 'Haberler',
            title: '*İş yaptığınız* yerlerde neler değişiyor.',
            lead: 'Altı ülkemizdeki yeni kurallar, son tarihler ve piyasa sinyalleri — sade bir dille, kaynak bağlantılarıyla açıklanıyor.'
        },
        home: {
            eyebrow: 'Haberler',
            title: 'Son *haberler*.',
            all: 'Tüm haberler'
        },
        all: 'Tüm ülkeler',
        filterLabel: 'Ülkeye göre filtrele',
        topic: 'Konu',
        clearTopic: 'Konu filtresini temizle',
        search: 'Haberlerde ara',
        sort: 'Sırala',
        sortLabel: 'Haberleri sırala',
        newest: 'En yeni',
        oldest: 'En eski',
        media: 'Kapaklar',
        mediaLabel: 'Kapak görsellerini göster',
        readMore: 'Devamını okuyun',
        empty: { title: 'Haber bulunamadı.', text: 'Başka bir ülke veya arama terimi deneyin.' },
        clear: 'Filtreleri temizle',
        loadMore: 'Daha fazla yükle',
        minRead: 'dk okuma',
        back: 'Haberler',
        contents: 'Bu sayfada',
        source: 'Kaynak',
        sources: 'Kaynaklar',
        sourcesTitle: 'Birincil kaynaklar',
        related: 'Bu konuyla ilgili hizmetler',
        keepReading: 'Okumaya devam edin',
        allNews: 'Tüm haberler'
    },

    topics: {
        investment: 'Yatırım',
        tax: 'Vergi ve e-fatura',
        compliance: 'Uyum',
        property: 'Gayrimenkul',
        registration: 'Şirket tescili'
    },

    articles: {
        ...additionalArticles,
        'zatca-e-invoicing-wave-25': {
            jurisdiction: 'saudi-arabia',
            topic: 'tax',
            date: '2026-11-24',
            title: 'Suudi e-fatura 25. dalga: küçük işletmeler 1 Şubat 2027’ye kadar FATOORA’ya bağlanmalı',
            description:
                'ZATCA’nın 25. entegrasyon dalgası, 2022–2025 arasındaki herhangi bir yılda vergiye tabi geliri 187.500 SAR’ı aşan KDV mükellefi işletmeleri kapsıyor. Kimlerin kapsamda olduğu ve kalan iki ayda yapılması gerekenler.',
            cover: { figure: '1 Şub 2027', label: '25. dalga için entegrasyon son tarihi' },
            services: ['zakat-tax', 'accounting', 'gro-pro-services'],
            sections: [
                {
                    eyebrow: 'Ne değişti',
                    h: '2. Aşamanın 25. dalgası açıklandı',
                    p: [
                        'Zekât, Vergi ve Gümrük Kurumu (ZATCA), bir işletmenin faturalama sisteminin doğrudan ZATCA’nın FATOORA platformuna bağlanması gereken e-faturanın 2. Aşamasının 25. dalgasını duyurdu. KDV’ye tabi geliri 2022, 2023, 2024 veya 2025’te 187.500 SAR’ı aşan yerleşik mükellefler 1 Şubat 2027’ye kadar entegre olmalıdır.',
                        'Bu, 2025 gelirini ölçüt olarak kullanan ilk dalgadır; bu nedenle eşiği yalnızca geçen yıl aşan işletmeler de artık kapsama giriyor.'
                    ],
                    cite: [1, 2]
                },
                {
                    eyebrow: 'Neden önemli',
                    h: 'Uygulama artık küçük işletmelere ulaşıyor',
                    p: [
                        'Elektronik faturaların belirli bir formatta düzenlenmesini zorunlu kılan 1. Aşama Aralık 2021’den beri uygulanıyor. 2. Aşama Ocak 2023’te en büyük mükelleflerle başladı ve o zamandan beri her dalga gelir eşiğini düşürdü. 187.500 SAR, gönüllü KDV kayıt eşiğiyle aynı rakamdır; bu nedenle bu dalga öncekilerden çok daha küçük işletmelere ulaşıyor.',
                        'ZATCA her dalgayı son tarihinden en az altı ay önce bildirir. Danışmanların bu duyuruya ilişkin özetleri eşiği her zaman aynı şekilde aktarmıyor; bu nedenle işletmenizin ZATCA’dan aldığı bildirime güvenin.'
                    ],
                    cite: [1, 2, 3]
                },
                {
                    eyebrow: 'Şimdi ne yapmalı',
                    h: 'Bu hafta başlarsanız iki ay yeterli',
                    p: ['Entegrasyon büyük ölçüde bir sistem projesidir ve teslimatı geciken bir tedarikçi için son tarih değişmez.'],
                    list: [
                        '25. dalga bildirimi alıp almadığınızı teyit edin ve 2022’den 2025’e kadar her yıl için gelirinizi kontrol edin.',
                        'Muhasebe veya satış noktası yazılım sağlayıcınıza yazılımının FATOORA’ya bağlanabilir durumda olup olmadığını ve sizi ne zaman entegre edebileceğini sorun.',
                        'Faturalama birimlerinizi FATOORA portalına kaydedin ve son tarihten önce test faturaları kesin.',
                        'Basitleştirilmiş (B2C) ve standart (B2B) faturaların her ikisinin de gerekli alanları ve QR kodu taşıdığını kontrol edin.'
                    ],
                    cite: [3]
                },
                {
                    eyebrow: 'Nasıl yardımcı oluyoruz',
                    h: 'BizPath’in rolü',
                    p: [
                        'Şirketinizin kapsamda olup olmadığını kontrol eder, entegrasyon için yazılım sağlayıcınızla çalışır ve KDV ile e-fatura kayıtlarınızı defterlerinizle uyumlu tutarız. Şu anda Krallık’ta kuruluyorsanız e-faturayı en baştan ilk yıl uyum takviminize dahil ederiz.'
                    ]
                }
            ],
            sources: [
                { label: 'KPMG — Saudi Arabia: E-invoicing mandatory for taxpayers with revenue above SAR 187,500', url: 'https://kpmg.com/us/en/taxnewsflash/news/2026/07/saudi-arabia-e-invoicing-mandatory-for-taxpayers-with-revenue-above-sar-187500.html' },
                { label: 'EY — Saudi Arabia announces 25th wave of Phase 2 e-invoicing integration', url: 'https://www.ey.com/en_gl/technical/tax-alerts/saudi-arabia-announces-25th-wave-of-phase-2-e-invoicing-integration' },
                { label: 'ZATCA — E-invoicing', url: 'https://zatca.gov.sa/en/E-Invoicing/Pages/default.aspx' }
            ]
        },

        'us-beneficial-ownership-reporting-foreign-companies': {
            jurisdiction: 'united-states',
            topic: 'compliance',
            date: '2026-11-20',
            title: 'ABD’de gerçek faydalanıcı bildirimi artık yalnızca yabancı şirketlere uygulanıyor',
            description:
                'FinCEN’in nihai kuralı, Amerika Birleşik Devletleri’nde kurulan şirketler için gerçek faydalanıcı bildirimini kalıcı olarak kaldırıyor. Yurt dışında kurulup bir ABD eyaletinde faaliyet kaydı yaptıran şirketler ise 30 gün içinde bildirim yapmaya devam etmeli.',
            cover: { figure: '30 gün', label: 'Yabancı şirketlerin ABD kaydından sonra bildirim süresi' },
            services: ['company-formation', 'corporate-structuring', 'legal-support'],
            sections: [
                {
                    eyebrow: 'Ne değişti',
                    h: 'ABD’de kurulan şirketler için kalıcı muafiyet',
                    p: [
                        'Ağustos 2026’da Financial Crimes Enforcement Network (FinCEN), Amerika Birleşik Devletleri’nde kurulan şirketleri ve ABD kişilerini Corporate Transparency Act kapsamındaki gerçek faydalanıcı bilgisi (BOI) bildiriminden kalıcı olarak muaf tutan bir kuralı kesinleştirdi. Kural, yerli şirketler için bildirimi zaten durdurmuş olan Mart 2025 tarihli geçici kuralı kalıcı hâle getiriyor.',
                        'Daha önce yerli bildirim yükümlüsü şirket sayılanların sunması, güncellemesi veya düzeltmesi gereken hiçbir şey yok.'
                    ],
                    cite: [1, 2]
                },
                {
                    eyebrow: 'Kimler hâlâ bildirim yapıyor',
                    h: 'Bir ABD eyaletinde kayıtlı yabancı şirketler',
                    p: [
                        'Başka bir ülkenin hukukuna göre kurulup bir ABD eyaletinde faaliyet kaydı yaptıran şirket “yabancı bildirim yükümlüsü şirket”tir. ABD kaydının yürürlüğe girdiğinin bildirilmesinden itibaren 30 takvim günü içinde BOI bildirimi sunmalıdır. Bildirimde şirkete sahip olan veya onu kontrol eden yabancı bireyler listelenir, ABD kişileri listelenmez. Yabancı bildirim yükümlüsü şirketler için hukuki ve cezai yaptırımlar geçerliliğini koruyor.'
                    ],
                    cite: [1, 2, 3]
                },
                {
                    eyebrow: 'Kurucular için anlamı',
                    h: 'Bildirim yapıp yapmayacağınızı artık yapı belirliyor',
                    p: [
                        'Yurt dışındaki bir kurucu için fark net. Riyad’dan veya Karaçi’den sahibi olduğunuz bir Delaware veya Wyoming LLC’si ABD’de kurulmuş bir şirkettir; bu nedenle sunması gereken bir BOI bildirimi yoktur. Bir ABD eyaletinde şube kaydettiren Suudi veya Pakistanlı bir şirketin ise vardır.',
                        'Bildirim, bir yapı seçmenin tek nedeni değildir — vergi, sorumluluk, bankacılık ve nasıl finansman sağlamayı planladığınız daha önemlidir — ancak artık karşılaştırmanın bir parçasıdır.'
                    ],
                    list: [
                        'Bankalar kurumsal hesap açarken hesap sahibine kimin sahip olduğunu ve onu kimin kontrol ettiğini hâlâ doğrular.',
                        'Eyalet bildirimleri, kayıtlı temsilci yükümlülükleri ve yıllık raporlar değişmedi.',
                        'Bir ABD eyaletinde yabancı bir şirket kaydettirdiyseniz BOI bildiriminin 30 gün içinde yapıldığını kontrol edin.'
                    ]
                },
                {
                    eyebrow: 'Nasıl yardımcı oluyoruz',
                    h: 'BizPath’in rolü',
                    p: [
                        'Planlarınız için bir ABD bağlı şirketini mevcut şirketinizin şubesiyle karşılaştırır, seçtiğiniz şirketi kurar ve eyalet bildirimlerini zamanında yaparız. Bir ABD eyaletinde kayıt yaptıran yabancı şirketler için BOI bildirimini kaydın bir parçası olarak hazırlarız.'
                    ]
                }
            ],
            sources: [
                { label: 'Federal Register — FinCEN final rule on beneficial ownership information reporting (document 2026-16576)', url: 'https://public-inspection.federalregister.gov/2026-16576.pdf' },
                { label: 'KPMG — CTA beneficial ownership information reporting: FinCEN final rule', url: 'https://kpmg.com/us/en/articles/2026/cta-beneficial-ownership-info-boi-reporting-fincen-final-rule.html' },
                { label: 'FinCEN — Beneficial ownership information', url: 'https://www.fincen.gov/boi' }
            ]
        },

        'uk-companies-house-identity-verification': {
            jurisdiction: 'united-kingdom',
            topic: 'compliance',
            date: '2026-11-18',
            title: 'Companies House kimlik kontrolleri: mevcut yöneticiler için geçiş yılı sona erdi',
            description:
                'Bir Birleşik Krallık şirketinin her yöneticisi artık kimliğini Companies House’a doğrulatmış olmalı. Tüm yöneticileri bunu yapana kadar bir şirket teyit beyanını sunamaz.',
            cover: { figure: '17 Kas 2026', label: 'Mevcut yöneticiler için geçiş yılının sonu' },
            services: ['company-formation', 'legal-support', 'corporate-structuring'],
            sections: [
                {
                    eyebrow: 'Ne değişti',
                    h: 'Kimlik doğrulama artık herkes için geçerli',
                    p: [
                        'Kimlik doğrulama, 18 Kasım 2025’te yeni atanan yöneticiler ve önemli kontrole sahip kişi (PSC) olarak kaydedilen herkes için zorunlu hâle geldi. Mevcut yöneticilere bir yıl tanındı: her biri, şirketinin 18 Kasım 2025 ile 17 Kasım 2026 arasında vadesi gelen teyit beyanını sunduğu tarihe kadar doğrulama yapmak zorundaydı. Bu süre artık doldu.',
                        'Bundan sonra kimliği doğrulanmadan yöneticilik yapmak bir suçtur ve bir şirket, tüm yöneticileri doğrulama yapana kadar teyit beyanını sunamaz.'
                    ],
                    cite: [1, 2]
                },
                {
                    eyebrow: 'Nasıl işler',
                    h: 'Doğrulamanın iki yolu',
                    list: [
                        'Pasaport gibi fotoğraflı bir kimlikle doğrudan GOV.UK One Login üzerinden.',
                        'Kişinin kimliğini kontrol edip Companies House’a teyit eden bir Yetkili Kurumsal Hizmet Sağlayıcı (ACSP) aracılığıyla.',
                        'Kimliği doğrulanan her kişi, doğrulanmış kimliğini ilgili olduğu her şirkete bağlamak için kullanılan kişisel bir kod alır.'
                    ],
                    note: 'Önemli kontrole sahip kişilerin kendi takvimi vardır ve Companies House her biriyle iletişime geçer. Şirket adına belge sunan kişiler için ayrı kontroller daha sonra gelecek.',
                    cite: [1, 3]
                },
                {
                    eyebrow: 'Yurt dışındaki kurucular için anlamı',
                    h: 'Kuruluştan veya atamadan önce doğrulayın',
                    p: [
                        'Birleşik Krallık dışında yaşayan yöneticiler ve PSC’ler de doğrulama yapmalıdır. Yurt dışından bir Birleşik Krallık şirketi kuruyorsanız doğrulamayı takvime dahil edin: yöneticileri doğrulanana kadar yeni bir şirket kurulamaz ve mevcut bir şirkete yapılan yeni atamalar da bunu gerektirir.',
                        'Companies House yaptırımlarda orantılı bir yaklaşım izleyeceğini söyledi; ancak engellenen bir teyit beyanı anında ortaya çıkan pratik bir sorundur.'
                    ],
                    cite: [2, 3]
                },
                {
                    eyebrow: 'Nasıl yardımcı oluyoruz',
                    h: 'BizPath’in rolü',
                    p: [
                        'Yöneticilerinizden ve PSC’lerinizden hangilerinin hâlâ doğrulama yapması gerektiğini kontrol eder, her kişiye hangi yolun uyduğunu açıklar ve kodları bildirimlerinizle koordine ederiz. Yeni Birleşik Krallık şirketleri için doğrulama, kuruluş takvimimizin ilk adımıdır.'
                    ]
                }
            ],
            sources: [
                { label: 'GOV.UK — Companies House confirms identity verification rollout from 18 November 2025', url: 'https://www.gov.uk/government/news/companies-house-confirms-identity-verification-rollout-from-18-november-2025' },
                { label: 'GOV.UK — Identity verification is making the UK’s company register more trustworthy', url: 'https://www.gov.uk/government/news/identity-verification-is-making-the-uks-company-register-more-trustworthy' },
                { label: 'ICAEW — Companies House ID changes: what directors need to know', url: 'https://www.icaew.com/insights/viewpoints-on-the-news/2025/oct-2025/co-house-id-changes-what-directors-need-to-know' }
            ]
        },

        'saudi-foreign-investor-licences-regional-hq': {
            jurisdiction: 'saudi-arabia',
            topic: 'investment',
            date: '2026-11-13',
            title: 'Yabancı yatırımcılara verilen Suudi lisansları %110 arttı, Krallık’ta 780 bölgesel genel merkez',
            description:
                'Yatırım Bakanı Fahad Al-Saif, yabancı yatırımcılara verilen lisansların bir önceki yıla göre iki katından fazla arttığını ve 780 uluslararası şirketin artık Suudi Arabistan’da bölgesel genel merkez işlettiğini söyledi.',
            cover: { figure: '%110', label: 'Yabancı yatırımcı lisanslarında yıllık artış' },
            services: ['company-formation', 'licences-registrations', 'market-entry-consulting'],
            sections: [
                {
                    eyebrow: 'Rakamlar',
                    h: 'Daha fazla yabancı yatırımcı, daha fazla bölgesel genel merkez',
                    p: [
                        '12 Kasım 2026’da konuşan Yatırım Bakanı Fahad Al-Saif, yabancı yatırımcılara verilen lisansların bir önceki yıla göre %110 arttığını ve 780 uluslararası şirketin artık Krallık’ta bölgesel genel merkez kurduğunu söyledi. Ayrıca doğrudan yabancı yatırım girişlerinin 2025’te %33 büyüdüğünü belirtti.'
                    ],
                    list: [
                        'Yabancı yatırımcılara verilen lisanslar: yıllık bazda %110 artış.',
                        'Suudi Arabistan’daki uluslararası şirketlerin bölgesel genel merkezleri: 780.',
                        '2025’te doğrudan yabancı yatırım girişleri: %33 artış.'
                    ],
                    cite: [1]
                },
                {
                    eyebrow: 'Arka plan',
                    h: 'Eşit muamele üzerine kurulu bir kanun',
                    p: [
                        'Şubat 2025’te yürürlüğe giren Yatırım Kanunu, yabancı yatırımcılara Suudi yatırımcılarla aynı muameleyi garanti eder ve yatırımları tazminatsız kamulaştırmaya karşı korur. Yatırım Bakanlığı (MISA) her yabancı yatırımcı için başlangıç noktası olmaya devam ediyor ve yatırımcı rehberi güncel adımları ortaya koyuyor.',
                        'Bölgesel genel merkez programı, uluslararası gruplara Orta Doğu operasyonlarını Suudi Arabistan’dan yürütmeleri için teşvikler sunuyor ve giderek kamu ihalelerini kazanmakla ilişkilendiriliyor.'
                    ],
                    cite: [2, 3]
                },
                {
                    eyebrow: 'Ne anlama geliyor',
                    h: 'Daha hareketli bir pazara göre plan yapın',
                    p: [
                        'Daha fazla yeni giren; iyi ofis alanı, personel ve bankaların ve ortakların ilgisi için daha fazla rekabet demektir. Belgelerini, faaliyet seçimini ve Suudileştirme planını başvurudan önce hazırlayan şirketler, bunları yol boyunca çözenlerden daha hızlı tescil edilir.'
                    ]
                },
                {
                    eyebrow: 'Nasıl yardımcı oluyoruz',
                    h: 'BizPath’in rolü',
                    p: [
                        'Faaliyetinizin tamamen yabancı sahipliğe açık olup olmadığını teyit eder, sizi MISA’ya kaydettirir, şirketi kurar ve banka hesabını açarız — grubunuz bir bölgesel genel merkezi değerlendiriyorsa programın gerekliliklerini standart bir bağlı şirketle karşılaştırırız.'
                    ]
                }
            ],
            sources: [
                { label: 'Saudi Gazette — Al-Saif: 780 global firms establish regional headquarters as foreign investor licences surge 110%', url: 'https://saudigazette.com.sa/article/666206/saudi-arabia/al-saif-780-global-firms-establish-regional-headquarters-in-saudi-arabia-as-foreign-investor-licenses-surge-110' },
                { label: 'US Department of State — 2026 Investment Climate Statement: Saudi Arabia', url: 'https://www.state.gov/wp-content/uploads/2026/09/701264_2026-Saudi-Arabia-Investment-Climate-Statement.pdf' },
                { label: 'Ministry of Investment — Investor guide', url: 'https://misa.gov.sa/app/uploads/2026/09/Investor-Guide_13-03-en.pdf' }
            ]
        },

        'bvi-beneficial-ownership-filings': {
            jurisdiction: 'british-virgin-islands',
            topic: 'compliance',
            date: '2026-11-10',
            title: 'BVI gerçek faydalanıcı bildirimleri: 2026 son tarihleri geçti — şirketlerin güncel tutması gerekenler',
            description:
                'BVI şirketleri sicillerini ve gerçek faydalanıcı bilgilerini Sicil Müdürlüğü’ne sunmak zorunda kaldı; meşru menfaati olan kişilerin erişimi Nisan 2026’da açıldı. Bilgiler herhangi bir kamuya açık sicilde yer almıyor.',
            cover: { figure: '1 Oca 2026', label: 'Mevcut BVI şirketleri için bildirim son tarihi' },
            services: ['company-formation', 'corporate-structuring', 'legal-support'],
            sections: [
                {
                    eyebrow: 'Ne değişti',
                    h: 'Gerçek faydalanıcı bilgileri artık Sicil Müdürlüğü’nde',
                    p: [
                        'BVI Business Companies Act’te yapılan değişiklikler ve ardından 1 Temmuz 2025’te yürürlüğe giren gerçek faydalanıcı düzenlemeleri, BVI şirketlerinin sicillerini ve gerçek faydalanıcı bilgilerini Registrar of Corporate Affairs’e sunmasını zorunlu kılıyor. Mevcut şirketlerin bildirim için 1 Ocak 2026’ya kadar süresi vardı.',
                        'Finansal Hizmetler Komisyonu, revize edilmiş gerçek faydalanıcı yönergelerini 2 Ocak 2026’da yayımladı.'
                    ],
                    cite: [1, 2, 3]
                },
                {
                    eyebrow: 'Kimler görebilir',
                    h: 'Kamuya açık sicil değil, meşru menfaat erişimi',
                    p: [
                        'Gerçek faydalanıcı bilgilerini inceleme veya bir kaydın suretini alma başvuruları 1 Nisan 2026’dan önce yapılamıyordu ve erişim meşru menfaatini gösterebilen kişilerle sınırlı. BVI, bu küresel bir norm hâline gelene kadar kamuya açık bir gerçek faydalanıcı sicili getirmeyeceğini açıkladı. 2 Ocak 2026’dan bu yana bireyler sınırlı durumlarda açıklama muafiyeti için de başvurabiliyor.'
                    ],
                    cite: [2, 3, 4]
                },
                {
                    eyebrow: 'Neler güncel tutulmalı',
                    h: 'Değişiklikler yalnızca kaydedilmemeli, bildirilmeli',
                    list: [
                        'Sunulan bilgilerin güncel kalması için pay sahiplerinde, yöneticilerde veya gerçek faydalanıcılarda olan her değişikliği kayıtlı temsilcinize derhal bildirin.',
                        'Gerçek faydalanıcıların kimlik belgelerini hazır tutun; kayıtlı temsilciler bunları doğrulamak zorundadır.',
                        'Şirketiniz Ocak 2026 bildirimini kaçırdıysa şimdi kayıtlı temsilcinizle görüşün — geç bildirim için cezalar uygulanır.'
                    ],
                    cite: [2, 4]
                },
                {
                    eyebrow: 'Nasıl yardımcı oluyoruz',
                    h: 'BizPath’in rolü',
                    p: [
                        'BVI şirketlerini sicilleri ve gerçek faydalanıcı bildirimleri ilk günden eksiksiz olacak şekilde kurar, pay sahipleriniz, yöneticileriniz veya sahipleriniz değiştiğinde kayıtlı temsilciyle koordinasyon sağlarız.'
                    ]
                }
            ],
            sources: [
                { label: 'Mourant — Amendments to the BVI beneficial ownership regime in force', url: 'https://www.mourant.com/news-and-views/updates/updates-2025/amendments-to-the-bvi-beneficial-ownership-regime-in-force.aspx' },
                { label: 'Appleby — Key developments in the BVI beneficial ownership regime', url: 'https://www.applebyglobal.com/publications/key-developments-in-the-bvi-beneficial-ownership-regime/' },
                { label: 'BVI Financial Services Commission — Revised beneficial ownership guidelines (2 January 2026)', url: 'https://www.bvifsc.vg/sites/default/files/revised_bo_guidelines_final_version_for_publication_02.01.26_0.pdf' },
                { label: 'Collas Crill — Changes to the BVI beneficial ownership rules: what you really need to know', url: 'https://www.collascrill.com/articles/changes-to-the-bvi-beneficial-ownership-rules-what-you-really-need-to-know/' }
            ]
        },

        'pakistan-secp-company-registrations': {
            jurisdiction: 'pakistan',
            topic: 'registration',
            date: '2026-11-06',
            title: 'SECP kuruluşu otomatikleştirirken Pakistan’da şirket tescilleri %21 arttı',
            description:
                'Pakistan Sermaye Piyasası Kurulu, Şubat–Nisan 2026’da bir yıl öncesine göre %21 daha fazla şirket tescil etti ve otomatik unvan rezervasyonu ile tescil altyapısı kuruyor.',
            cover: { figure: '+%21', label: 'Yeni şirket tescilleri, Şub–Nis 2026' },
            services: ['company-formation', 'licences-registrations', 'accounting'],
            sections: [
                {
                    eyebrow: 'Rakamlar',
                    h: 'Daha fazla şirket, neredeyse tamamen çevrim içi tescil',
                    p: [
                        'Pakistan Sermaye Piyasası Kurulu (SECP), Şubat ile Nisan 2026 arasında 10.511 şirket tescil etti; bu, 2025’in aynı aylarında tescil edilen 8.693 şirketten %21 fazla. Temmuz başına kadar 2026’da 18.000’den fazla şirket tescil edilmişti.',
                        'Tescillerin neredeyse tamamı artık çevrim içi tamamlanıyor ve SECP nihai gerçek faydalanıcıların bildirimi için merkezi bir portal başlattı.'
                    ],
                    cite: [1, 2, 3]
                },
                {
                    eyebrow: 'Sırada ne var',
                    h: 'Otomasyon ve iş kolaylaştırma merkezleri',
                    list: [
                        'Yapay zekâ destekli şirket unvanı rezervasyonu.',
                        'Kuruluş formlarının otomatik işlenmesi.',
                        'Şirketlerin düzenli bildirimlerinin dijital takibi.',
                        'İslamabad, Lahor ve Karaçi dahil büyük şehirlerde iş kolaylaştırma merkezleri.'
                    ],
                    note: 'Bunlar açıklanmış planlardır; SECP her kalem için tarih vermedi.',
                    cite: [2, 3]
                },
                {
                    eyebrow: 'Ne anlama geliyor',
                    h: 'Daha hızlı tescil, odağı sonrasına kaydırıyor',
                    p: [
                        'Kuruluş hızlandıkça etrafındaki adımlar — sektör lisansları, vergi kaydı, banka hesabı açılışı ve yabancı pay sahipleri için güvenlik soruşturması — takvimin daha büyük bir kısmını kaplıyor. Tescil sırasında beyan edilen ortaklık bilgilerinin de gerçek faydalanıcı portalında güncel kalması gerekiyor.'
                    ]
                },
                {
                    eyebrow: 'Nasıl yardımcı oluyoruz',
                    h: 'BizPath’in rolü',
                    p: [
                        'Şirketleri SECP’ye tescil eder, ardından gelen vergi ve sektör kayıtlarını yürütür ve yıllık beyanları ve ortaklık bildirimlerini zamanında yaparız — yerel kurucular ve yabancı yatırımcılar için aynı şekilde.'
                    ]
                }
            ],
            sources: [
                { label: 'Associated Press of Pakistan — SECP reports 21% growth in new company registrations', url: 'https://www.app.com.pk/business/secp-reports-21-growth-in-new-company-registrations-surge-in-foreign-investment/' },
                { label: 'Profit — SECP outlines broad reform agenda (8 July 2026)', url: 'https://profit.pakistantoday.com.pk/2026/07/08/secp-outlines-broad-reform-agenda-as-aurangzeb-reviews-investment-capital-market-initiatives' },
                { label: 'SECP — Press release, 17 May 2026', url: 'https://www.secp.gov.pk/wp-content/uploads/2026/05/Press-Release-17-May-.pdf' }
            ]
        },

        'saudi-property-ownership-non-saudis': {
            jurisdiction: 'saudi-arabia',
            topic: 'property',
            date: '2026-11-04',
            title: 'Yabancı şirketler artık Suudi Arabistan’da gayrimenkul sahibi olabiliyor: yeni kurallar nasıl işliyor',
            description:
                'Suudi olmayanların gayrimenkul edinmesine izin veren kanun Ocak 2026’da yürürlüğe girdi, uygulama yönetmeliği ise Haziran’da onaylandı. Yabancı sermayeli şirketlerin neyi, nerede satın alabileceği ve nasıl kayıt yaptıracağı.',
            cover: { figure: 'Oca 2026', label: 'Suudi olmayanların mülkiyet kanunu yürürlükte' },
            services: ['real-estate', 'company-formation', 'licences-registrations'],
            sections: [
                {
                    eyebrow: 'Ne değişti',
                    h: 'Yeni bir kanun, artık yönetmeliğiyle',
                    p: [
                        'Temmuz 2025’te kraliyet kararnamesiyle çıkarılan Suudi Olmayanların Gayrimenkul Edinimi Kanunu Ocak 2026’da yürürlüğe girdi. 23 Haziran 2026’da Bakanlar Kurulu uygulama yönetmeliğini onayladı ve Suudi olmayanların mülk edinebileceği bölgeleri belirledi.',
                        'Gayrimenkul Genel Kurumu (REGA), Suudi olmayan malikler ile yabancı pay sahipleri olan Suudi şirketlerinin kayıt yaptırdığı elektronik platformu yönetiyor.'
                    ],
                    cite: [1, 2]
                },
                {
                    eyebrow: 'Kim neye sahip olabilir',
                    h: 'Kurallar bireyler ve şirketler için farklı',
                    list: [
                        'Suudi olmayan bireyler ve yabancı kuruluşlar, Bakanlar Kurulu’nun belirlediği bölgelerde mülk edinebilir.',
                        'Borsada işlem görmeyen ve yabancı pay sahipleri olan Suudi şirketleri, koşullara bağlı olarak belirlenen bölgelerin dışı dahil faaliyetleri için gereken mülkleri edinebilir.',
                        'Mekke ve Medine, yalnızca dar istisnalarla kısıtlı olmaya devam ediyor.',
                        'Krallık’ta varlığı olmayan yabancı bir şirketin önce Invest Saudi platformu üzerinden Yatırım Bakanlığı’na kaydolarak birleşik bir numara alması gerekir.'
                    ],
                    cite: [1, 3, 4]
                },
                {
                    eyebrow: 'Maliyetler',
                    h: 'Bütçe yapmadan önce harçları kontrol edin',
                    p: [
                        'Satın alımlar gayrimenkul işlem vergisine tabidir ve yönetmelik Suudi olmayanların taraf olduğu işlemlere bir harç ekliyor. Yayımlanan özetler bu harçları farklı şekillerde tanımlıyor ve şehre göre değişebiliyor; bu nedenle taahhüt vermeden önce mülkünüz için güncel oranları teyit edin.'
                    ],
                    cite: [1, 2]
                },
                {
                    eyebrow: 'Nasıl yardımcı oluyoruz',
                    h: 'BizPath’in rolü',
                    p: [
                        'Şirketinizin ve mülkün kuralların kapsamına girip girmediğini kontrol eder, MISA ve REGA kayıtlarını tamamlar ve satın alımda avukatlarınız ve emlakçılarınızla koordinasyon sağlarız — ya da mülkü tutacak Suudi şirketini kurarız.'
                    ]
                }
            ],
            sources: [
                { label: 'National Law Review — Saudi Arabia publishes implementing regulations to the Foreign Ownership of Real Estate Law', url: 'https://natlawreview.com/article/kingdom-saudi-arabia-publishes-implementing-regulations-foreign-ownership-real' },
                { label: 'Al Tamimi & Company — Saudi Arabia opens its real estate market to foreign ownership', url: 'https://www.tamimi.com/news/saudi-arabia-opens-its-real-estate-market-to-foreign-ownership/' },
                { label: 'Gulf News — Saudi Arabia sets new rules for foreign companies seeking property ownership', url: 'https://gulfnews.com/world/gulf/saudi/saudi-arabia-sets-new-rules-for-foreign-companies-seeking-property-ownership-1.500565382' },
                { label: 'JLL — Saudi Arabia: foreign ownership legislation goes live', url: 'https://www.jll.com/en-sa/insights/saudi-arabia-foreign-ownership-legislation-goes-live' }
            ]
        }
    }
};

export default withPublicationDates(content, 'date', NEWS_PUBLICATION_DATES);
