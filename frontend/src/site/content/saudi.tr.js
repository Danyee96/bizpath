// Suudi kuruluş rehberlerinin ve MISA uygunluk kontrolünün Türkçe metinleri. İstek üzerine yüklenir
// (bkz. ../lazyContent.js). Mevzuat atıfları geneldir: kurallar, harçlar ve programlar değişir.

export default {
    ui: {
        eyebrow: 'Suudi kuruluş rehberi',
        atAGlance: 'Bir bakışta',
        contents: 'Bu sayfada',
        commonQuestions: 'Sık sorulan sorular',
        services: 'Nasıl yardımcı olabiliriz',
        otherGuides: 'Diğer Suudi kuruluş rehberleri',
        overview: 'Suudi Arabistan’a genel bakış',
        read: 'Rehberi okuyun',
        licenceEyebrow: 'Suudi lisans rehberi'
    },

    guides: {
        'misa-licence': {
            title: 'MISA yatırım lisansı',
            short: 'Yabancı bir yatırımcının Krallık’ta kurulmasını ve faaliyet göstermesini sağlayan Yatırım Bakanlığı lisansı.',
            meta: {
                title: 'MISA yatırım lisansı: yabancı yatırımcılar için rehber',
                description: 'MISA yatırım lisansının ne olduğu, kimin ihtiyaç duyduğu, ilgili belgeler ve sonrasında neler geldiği — BizPath’ten sade dilli bir rehber.'
            },
            hero: {
                title: '*MISA* yatırım lisansı.',
                lead: 'Çoğu yabancı yatırımcı için Yatırım Bakanlığı’ndan alınan yatırım lisansı, Suudi Arabistan’a atılan ilk resmi adımdır. İşte ne olduğu ve daha geniş kuruluş sürecine nasıl oturduğu.'
            },
            facts: [
                { label: 'Veren kurum', value: 'Yatırım Bakanlığı (MISA)' },
                { label: 'Kimin için', value: 'Bir Suudi şirketindeki veya şubesindeki yabancı yatırımcılar' },
                { label: 'Önce gelir', value: 'Ticaret sicil kaydından' },
                { label: 'Belirleyen', value: 'Faaliyetiniz ve hukuki biçiminiz' }
            ],
            sections: [
                {
                    h: 'Lisans nedir',
                    p: [
                        'Yatırım lisansı — genellikle MISA lisansı olarak anılır — Yatırım Bakanlığı’nın yabancı bir yatırımcının Krallık’ta belirli faaliyetleri yürütmesine verdiği onaydır. Yatırımcının kim olduğunu, Suudi şirketinin hangi faaliyetleri yürüteceğini ve hangi hukuki biçimde olacağını kaydeder.',
                        'Bir kapı belgesidir: ticaret sicil kaydı, esas sözleşme ve ardından gelen kayıtların hepsi onun üzerine kurulur. Faaliyetleri ve yapıyı bu aşamada doğru belirlemek sonradan değişiklik yapmayı önler.'
                    ]
                },
                {
                    h: 'Kimin ihtiyacı var',
                    p: [
                        'Yabancı bir şirket veya birey bir Suudi şirketinin tamamına veya bir kısmına sahip olacaksa ya da yabancı bir şirketin şubesini açacaksa genellikle lisans gerekir. Diğer KİK ülkelerinden yatırımcılar pek çok faaliyette farklı değerlendirilebilir.',
                        'Lisanslar faaliyet kategorisine göre verilir — örneğin hizmet, sanayi, ticaret, müteahhitlik veya mesleki faaliyetler — ve bazı kategoriler ek koşullar, onaylar veya sermaye şartları taşır.'
                    ]
                },
                {
                    h: 'Genellikle istenen belgeler',
                    p: ['Gereklilikler yatırımcıya ve faaliyete göre değişir; ancak tüzel kişi bir yatırımcıdan genellikle şunlar beklenir:'],
                    list: [
                        'Kuruluş belgesi veya ticaret sicil kaydı',
                        'Esas sözleşmesi veya ana sözleşmesi',
                        'Son mali yıla ait, çoğu zaman denetlenmiş finansal tablolar',
                        'Yatırımı onaylayan ve Suudi şirketinin müdürünü atayan yönetim kurulu kararı',
                        'Müdürün ve yetkili imzacıların pasaport kopyaları',
                        'Yatırımcı adına işlem yapacak kişiler için vekâletnameler'
                    ],
                    note: 'Yabancı belgelerin normalde onaylanması — düzenleyen ülke Apostil Sözleşmesi’ne tarafsa apostille — ve Arapçaya çevrilmesi gerekir.'
                },
                {
                    h: 'Sonra ne gelir',
                    p: [
                        'Lisans çıktıktan sonra şirket Ticaret Bakanlığı’na tescil edilir, esas sözleşmesi ilan edilir ve Ticaret Odası’na katılır. Ardından Ulusal Adresini kaydettirir ve ZATCA, GOSI, Qiwa ve Muqeem’de hesaplarını açar; sonra banka hesabı açar ve ilk çalışanları için vize başvurusu yapar.',
                        'Her adım bir öncekine bağlıdır; bu yüzden tüm sırayı en baştan planlarız.'
                    ]
                }
            ],
            faqs: [
                { q: 'MISA lisansı ne kadar sürer?', a: 'Belgeler eksiksiz, onaylı ve tercüme edilmiş olduğunda lisansın kendisi nispeten hızlı çıkabilir. Zamanın çoğu yatırımcının belgelerini hazırlamaya gider; bu yüzden işe oradan başlarız.' },
                { q: 'MISA lisansının maliyeti nedir?', a: 'Kamu harçları, bazı harçların kaldırıldığı dönemler dahil zaman içinde değişti ve kuruluş maliyetinin yalnızca bir parçasıdır. Güncel harçları ve diğer maliyetleri teklifinizde belirtiriz.' },
                { q: 'Bireysel bir yatırımcı lisans alabilir mi?', a: 'Faaliyete bağlı olarak çoğu zaman evet. Bazı faaliyetler ve lisans türleri tüzel kişi bir yatırımcı ya da ek deneyim veya fon kanıtı bekler.' }
            ],
            services: ['company-formation', 'licences-registrations', 'document-attestation']
        },

        'services-licence': {
            title: 'Hizmet lisansı',
            short: 'Danışmanlık, teknoloji, mühendislik ve diğer iş hizmetleri sunan yabancı yatırımcılar için.',
            meta: {
                title: 'Suudi Arabistan’da hizmet lisansı: yabancı yatırımcılar için rehber',
                description: 'Suudi Arabistan’da hizmet yatırım lisansının neleri kapsadığı, hangi faaliyetlerin sektör düzenleyicisi onayı gerektirdiği ve sonrasındaki adımlar — BizPath’ten sade dilli bir rehber.'
            },
            hero: {
                title: '*Hizmet* lisansı.',
                lead: 'Mal yerine uzmanlık satan yabancı şirketlerin çoğu Suudi Arabistan’a hizmet lisansıyla girer. İşte neleri kapsadığı ve ek onayların nerede devreye girdiği.'
            },
            facts: [
                { label: 'Veren kurum', value: 'Yatırım Bakanlığı (MISA)' },
                { label: 'Kapsam', value: 'Danışmanlık, teknoloji, mühendislik ve diğer hizmetler' },
                { label: 'Ek onaylar', value: 'Sağlık, eğitim ve finans gibi düzenlemeye tabi hizmetler için' },
                { label: 'Ardından', value: 'Ticaret sicil kaydı' }
            ],
            sections: [
                {
                    h: 'Neleri kapsar',
                    p: ['Hizmet lisansı, Yatırım Bakanlığı’nın mal üretmek veya satmak yerine hizmet sunan şirketler için lisans kategorisidir. En yaygın kullanılan kategoridir ve geniş bir faaliyet yelpazesini kapsar, örneğin:'],
                    list: [
                        'Yönetim, iş ve BT danışmanlığı',
                        'Yazılım, teknoloji ve dijital hizmetler',
                        'Mühendislik, tasarım ve proje yönetimi',
                        'Pazarlama, reklam ve etkinlikler',
                        'Eğitim ve mesleki gelişim',
                        'Lojistik, bakım ve tesis hizmetleri'
                    ]
                },
                {
                    h: 'Sektör düzenleyicisi devreye girdiğinde',
                    p: [
                        'Bazı hizmetler Yatırım Bakanlığı’nın yanı sıra bir sektör kurumu tarafından da düzenlenir. Sağlık, eğitim, finansal hizmetler, telekomünikasyon ve turizmin her birinin kendi düzenleyicisi vardır ve bu faaliyetlerin lisanslanması onun onayına veya kaydına bağlıdır. Mühendislik firmaları ve mühendisleri de genellikle Suudi Mühendisler Konseyi’ne kaydolur.',
                        'Başvurmadan önce planladığınız her faaliyeti ulusal faaliyet sınıflandırmasıyla karşılaştırırız; böylece lisans, şirketin yapacağı işi tam olarak listeler.'
                    ]
                },
                {
                    h: 'Sahiplik ve sermaye',
                    p: ['Hizmet şirketlerinin çoğu, faaliyetin izin verdiği durumlarda tamamı yabancı yatırımcıya ait bir limited şirket olarak kurulur. Bazı faaliyetler asgari sermaye taşır veya hâlâ Suudi ortak gerektirir. Bu kurallar zaman zaman revize edilir; bu yüzden taahhüt vermeden önce faaliyetleriniz için güncel durumu teyit ederiz.']
                },
                {
                    h: 'Lisanstan sonra',
                    p: ['Lisansı; Ticaret Bakanlığı’na ticaret sicil kaydı, esas sözleşme, Ticaret Odası üyeliği, Ulusal Adres ve ZATCA, GOSI, Qiwa ve Muqeem kayıtları izler. Ardından şirket banka hesabını açabilir, personel alabilir ve müşterilerine fatura kesebilir.']
                }
            ],
            faqs: [
                { q: 'Bir hizmet şirketi %100 yabancı sermayeli olabilir mi?', a: 'Hizmet faaliyetlerinin çoğunda evet. Birkaç faaliyet kısıtlı kalır veya Suudi ortak gerektirir; bu yüzden önce faaliyet listenizi kontrol ederiz.' },
                { q: 'Daha sonra faaliyet ekleyebilir miyiz?', a: 'Evet. Faaliyetler daha sonra lisansa ve ticaret sicil kaydına eklenebilir; ancak bazı eklemeler ayrı onay gerektirir. Olası faaliyetlerinizi baştan planlamak değişiklikleri en aza indirir.' },
                { q: 'Hizmetin yanı sıra ürün de satarsak ne olur?', a: 'Mal satışı genellikle kendi koşulları olan ticaret kategorisine girer. Tüm iş modelinize bakar ve nasıl lisanslanacağını öneririz.' }
            ],
            services: ['company-formation', 'licences-registrations', 'gro-pro-services']
        },

        'trading-licence': {
            title: 'Ticaret lisansı',
            short: 'Krallık’ta toptan, perakende veya çevrim içi olarak mal ithal eden, dağıtan veya satan yabancı yatırımcılar için.',
            meta: {
                title: 'Suudi Arabistan’da ticaret lisansı: yabancı yatırımcılar için rehber',
                description: 'Suudi Arabistan’da ticaret yatırım lisansının nasıl işlediği, yabancı sermayeli ticaret şirketlerine bağlı koşullar ve mal satışıyla gelen ithalat ve ürün kayıtları.'
            },
            hero: {
                title: '*Ticaret* lisansı.',
                lead: 'Suudi Arabistan’da yerel bir distribütör yerine kendi şirketiniz üzerinden mal satmak ticaret lisansı gerektirir. Pazara giden değerli bir yoldur ve çoğundan daha fazla koşul taşır.'
            },
            facts: [
                { label: 'Veren kurum', value: 'Yatırım Bakanlığı (MISA)' },
                { label: 'Kapsam', value: 'Toptan, perakende, ithalat, dağıtım ve e-ticaret' },
                { label: 'Koşullar', value: 'Tamamen yabancı sahiplik için çoğu zaman daha sıkı' },
                { label: 'Ayrıca gerekli', value: 'Gümrük ve ürün kayıtları' }
            ],
            sections: [
                {
                    h: 'Neleri kapsar',
                    p: ['Ticaret lisansı, Yatırım Bakanlığı’nın mal alım satımı için kategorisidir. Yabancı sermayeli bir şirketin Krallık’ta kendi hesabına ithalat yapmasını, stok tutmasını ve satış yapmasını sağlar, örneğin:'],
                    list: ['Toptan satış ve dağıtım', 'Perakende mağazalar ve showroomlar', 'E-ticaret', 'İthalat ve ihracat', 'Yatırımcının kendi markalı ürünlerinin satışı']
                },
                {
                    h: 'Yabancı sahiplik koşulları',
                    p: [
                        'Bir ticaret şirketinin tamamen yabancı sahipliği uzun süredir daha yüksek asgari sermaye, Suudi vatandaşlarını istihdam etme ve eğitme taahhütleri ve Krallık’ta yatırım beklentileri gibi ek koşullarla birlikte gelir. Bu koşullar birkaç kez revize edildi ve ticaretin türüne göre farklılık gösterir.',
                        'Başvurmadan önce planlarınıza uygulanan koşulları teyit eder, daha mantıklı olduğu durumlarda yerel distribütör veya ortak girişim gibi alternatifleri karşılaştırmanıza yardımcı oluruz.'
                    ]
                },
                {
                    h: 'Mal satışıyla gelen kayıtlar',
                    p: ['Ticaret, lisansın ötesinde gereklilikler getirir; bunlar şunları içerebilir:'],
                    list: [
                        'Mal ithalatı için gümrük kaydı',
                        'Düzenlemeye tabi ürünler için Suudi Standartlar, Metroloji ve Kalite Kurumu aracılığıyla ürün uygunluk belgelendirmesi',
                        'Gıda, kozmetik, ilaç ve tıbbi cihazların Suudi Gıda ve İlaç Kurumu’na kaydı',
                        'Uygulandığı durumlarda ticari acentelik ve distribütörlük sözleşmelerinin Ticaret Bakanlığı’na tescili',
                        'Perakende ve e-ticaret için Arapça etiketleme ve tüketici koruma kuralları'
                    ]
                },
                {
                    h: 'Bunun yerine yerel bir ortakla başlamak',
                    p: ['Her işletmenin ilk günden kendi ticaret şirketine ihtiyacı yoktur. Suudi bir distribütör veya acente atamak pazarı test etmenin daha hızlı bir yolu olabilir; talep arttıkça bir hizmet şirketi veya bölge ofisi ortaklarınızı destekler. Hacimlerinize ve planlarınıza uyan yolu seçmenize yardımcı oluruz.']
                }
            ],
            faqs: [
                { q: 'Ticaret yapmak için Suudi bir ortağa ihtiyacımız var mı?', a: 'Zorunlu değil. Ticaret türünüz için yürürlükteki koşullara bağlı olarak tamamen yabancı sahiplik mümkündür. Yerel bir ortak yine de ticari açıdan mantıklı olabilir.' },
                { q: 'Suudi şirketi olmadan Suudi müşterilere çevrim içi satış yapabilir miyiz?', a: 'Pek çok durumda yurt dışından gönderim mümkündür; ancak stok tutmak, yerel fatura kesmek veya Suudi satıcı olarak faaliyet göstermek genellikle lisanslı bir yerel şirket gerektirir. Tavsiyede bulunmadan önce nasıl satmayı planladığınıza bakarız.' },
                { q: 'Hangi ürünler ek onay gerektirir?', a: 'Gıda, kozmetik, ilaç, tıbbi cihazlar, elektrikli ürünler, oyuncaklar ve diğer pek çok tüketim malı uygunluk veya kayıt şartları taşır. İlk sevkiyatınızdan önce ürün yelpazeniz için bunları belirleriz.' }
            ],
            services: ['company-formation', 'licences-registrations', 'saudi-partners']
        },

        'manufacturing-licence': {
            title: 'İmalat lisansı',
            short: 'Gerektirdiği sanayi lisansı ve saha onaylarıyla fabrika veya üretim hattı kuran yatırımcılar için.',
            meta: {
                title: 'Suudi Arabistan’da imalat lisansı: yabancı yatırımcılar için rehber',
                description: 'Yabancı yatırımcılar Suudi Arabistan’da bir fabrikayı nasıl lisanslar: yatırım lisansı, Sanayi ve Maden Kaynakları Bakanlığı’ndan sanayi lisansı, sanayi arazisi ve aradaki onaylar.'
            },
            hero: {
                title: '*Üretim* için lisanslı.',
                lead: 'İmalat, özel sanayi şehirleri, finansman ve teşviklerle Krallık’ın öncelikli sektörlerinden biridir. Bir fabrikayı lisanslamak çoğu kuruluştan daha fazla adım gerektirir ve bu adımlar birlikte planlandığında en iyi sonucu verir.'
            },
            facts: [
                { label: 'Yatırım lisansı', value: 'Yatırım Bakanlığı, sanayi kategorisi' },
                { label: 'Sanayi lisansı', value: 'Sanayi ve Maden Kaynakları Bakanlığı' },
                { label: 'Tipik sahalar', value: 'Sanayi şehirleri ve özel ekonomik bölgeler' },
                { label: 'Ayrıca gerekli', value: 'Çevre, sivil savunma ve ürün onayları' }
            ],
            sections: [
                {
                    h: 'Sırayla iki lisans',
                    p: [
                        'Yabancı sermayeli bir üretici genellikle Yatırım Bakanlığı’ndan sanayi kategorisinde bir yatırım lisansına, ardından Sanayi ve Maden Kaynakları Bakanlığı’ndan bir sanayi lisansına ihtiyaç duyar. Yatırım lisansı şirketin var olmasını ve faaliyet göstermesini sağlar; sanayi lisansı ise fabrikanın kendisini — ürünlerini, kapasitesini ve üretimini — kapsar.',
                        'Her lisans bir öncekinin üzerine kurulur ve sanayi lisansı tanımlı bir sahaya ve üretim planına bağlıdır; bu yüzden lisanslamayı ve sahayı birlikte planlarız.'
                    ]
                },
                {
                    h: 'Saha bulmak',
                    p: ['Fabrikalar genellikle Suudi Sanayi Şehirleri ve Teknoloji Bölgeleri Kurumu (MODON) tarafından yönetilen sanayi şehirlerinde, özel ekonomik bölgelerde ya da Kraliyet Komisyonu’na bağlı Cübeyl ve Yanbu’da yer alır. Her biri kendi kira şartları ve başvuru süreciyle arsa veya hazır birimler, altyapı ve hizmetler sunar.']
                },
                {
                    h: 'Yol boyunca diğer onaylar',
                    p: ['Faaliyete bağlı olarak bir imalat projesi ayrıca şunlara ihtiyaç duyabilir:'],
                    list: [
                        'İnşaat ve işletme için çevre izinleri',
                        'Bina için sivil savunma ve belediye onayları',
                        'Ürün uygunluk belgelendirmesi veya düzenlemeye tabi ürünler için gıda ve ilaç kaydı',
                        'Fabrikanın yararlanabileceği muafiyetler dahil ithal makine ve hammaddeler için gümrük düzenlemeleri'
                    ]
                },
                {
                    h: 'Üreticilere destek',
                    p: ['Suudi Arabistan sanayi yatırımını Suudi Sanayi Kalkınma Fonu’nun finansmanı, Made in Saudi gibi programlar ve kamu alımlarında yerli ürünlere öncelik yoluyla destekler. Uygunluk projeye bağlıdır; hangi programların uygulanabileceğini anlamanıza yardımcı oluruz.']
                }
            ],
            faqs: [
                { q: 'Suudi Arabistan’da bir fabrika %100 yabancı sermayeli olabilir mi?', a: 'Sanayi faaliyetlerinin çoğunda, yatırım lisansına bağlı olarak evet. Askeri ve savunma sanayileri gibi bazı sektörlerin kendi lisans rejimleri vardır.' },
                { q: 'Başvurmadan önce araziye ihtiyacımız var mı?', a: 'Yatırım lisansı genellikle önce gelebilir; ancak sanayi lisansı tanımlı bir sahaya ve üretim planına bağlıdır. Lisans ve saha arayışını paralel yürütürüz; böylece hiçbiri diğerini bekletmez.' },
                { q: 'Daha küçük bir operasyonla başlayabilir miyiz?', a: 'Evet. Bazı yatırımcılar montaj, paketleme veya hafif sanayi birimiyle başlar ve sonra genişler. İlk aşamayı büyümeye alan bırakacak şekilde lisanslamanıza yardımcı oluruz.' }
            ],
            services: ['company-formation', 'licences-registrations', 'free-zones']
        },

        'agricultural-licence': {
            title: 'Tarım lisansı',
            short: 'Tarım, seralar, hayvancılık, kanatlı, su ürünleri ve tarım teknolojisine yatırım yapanlar için.',
            meta: {
                title: 'Suudi Arabistan’da tarım lisansı: yabancı yatırımcılar için rehber',
                description: 'Yabancı yatırımcılar Suudi tarımına nasıl girer: yatırım lisansı, Çevre, Su ve Tarım Bakanlığı onayları ve planlanması gereken su, arazi ve gıda güvenliği konuları.'
            },
            hero: {
                title: '*Krallık’ta* büyümek.',
                lead: 'Gıda güvenliği ulusal bir önceliktir ve Krallık modern, su verimli tarıma yatırım yapıyor. Tarım projeleri bir yatırım lisansı ve sektör onayları gerektirir ve en baştan arazi ve su etrafında planlanmalıdır.'
            },
            facts: [
                { label: 'Yatırım lisansı', value: 'Yatırım Bakanlığı, tarım kategorisi' },
                { label: 'Sektör düzenleyicisi', value: 'Çevre, Su ve Tarım Bakanlığı' },
                { label: 'Kapsam', value: 'Tarım, seralar, hayvancılık, kanatlı ve su ürünleri' },
                { label: 'Kilit etkenler', value: 'Su kullanımı, arazi ve gıda güvenliği' }
            ],
            sections: [
                {
                    h: 'Neleri kapsar',
                    p: ['Tarım lisansı, Yatırım Bakanlığı’nın tarım ve ilgili faaliyetlerdeki yabancı yatırım kategorisidir. Tipik projeler şunlardır:'],
                    list: [
                        'Sera ve kontrollü ortam tarımı',
                        'Dikey ve topraksız (hidroponik) tarım',
                        'Kanatlı, süt ve hayvancılık',
                        'Su ürünleri ve balık yetiştiriciliği',
                        'Hurma yetiştiriciliği',
                        'Tarım teknolojisi ve hizmetleri'
                    ]
                },
                {
                    h: 'Sektör onayları',
                    p: ['Yatırım lisansının yanı sıra tarım projeleri, her proje türü için teknik koşulları belirleyen Çevre, Su ve Tarım Bakanlığı tarafından lisanslanır. Gıdayı işleyen veya elleçleyen faaliyetler ayrıca Suudi Gıda ve İlaç Kurumu’nun kapsamına girer ve bazı projeler çevre onayı gerektirir.']
                },
                {
                    h: 'Su ve arazi',
                    p: ['Krallık’taki tarım projelerinin çoğunda belirleyici etken sudur. Kurallar su yoğun ürünleri sınırlar ve seralar, damla sulama ve devridaim sistemleri gibi verimli yöntemleri öne çıkarır; bu nedenle tarım yöntemi bir projenin onaylanıp onaylanmayacağını belirler. Arazi özel sahiplerden kiralanabilir veya kamu programları aracılığıyla tahsis edilebilir ve her yolun kendi süreci vardır.']
                },
                {
                    h: 'Finansman ve teşvikler',
                    p: ['Tarımsal Kalkınma Fonu uygun projeleri finanse eder ve gıda güvenliği programları öncelikli ürünlere yatırımı destekler. Mevcut seçenekler projeye, konumuna ve su kullanımına bağlıdır; sermaye taahhüt etmeden önce seçenekleri anlamanıza yardımcı oluruz.']
                }
            ],
            faqs: [
                { q: 'Yabancı bir yatırımcı Suudi Arabistan’da çiftlik sahibi olabilir mi?', a: 'Yabancı yatırımcılar lisanslı tarım faaliyetlerini bir Suudi şirketi aracılığıyla yürütebilir. Tarım arazisi sahipliği ayrı kurallara tabidir; bu nedenle pek çok proje bunun yerine arazi kiralar. Projeniz için durumu kontrol ederiz.' },
                { q: 'Hangi tarım projeleri mevcut politikaya en iyi uyar?', a: 'Suyu verimli kullanan ve gıda güvenliği önceliklerini destekleyen projeler — sera sebzeciliği, kanatlı ve su ürünleri gibi — en iyi uyum gösterme eğilimindedir. Planlarınızı yürürlükteki koşullara göre inceleriz.' },
                { q: 'Tarım ürünlerini işlemek farklı bir lisans gerektirir mi?', a: 'Ürünleri paketli gıdaya dönüştürmek genellikle kendi lisansı ve gıda güvenliği kaydı olan bir sanayi faaliyetidir. Projeniz işleme içeriyorsa ikisini birlikte planlarız.' }
            ],
            services: ['company-formation', 'licences-registrations', 'real-estate']
        },

        'branch-office': {
            title: 'Yabancı şirket şubesi',
            short: 'Yeni bir tüzel kişilik kurmadan, mevcut şirketinizin bir uzantısı olarak Krallık’ta faaliyet gösterin.',
            meta: {
                title: 'Suudi Arabistan’da yabancı şirket şubesi açmak',
                description: 'Suudi Arabistan’da yabancı bir şirketin şubesinin nasıl işlediği, bağlı şirkete kıyasla ne zaman mantıklı olduğu ve kuruluşun neleri içerdiği.'
            },
            hero: {
                title: 'Krallık’ta bir *şube*.',
                lead: 'Şube, mevcut bir yabancı şirketin Suudi Arabistan’da kendi adıyla faaliyet göstermesini sağlar. Bazı açılardan bağlı şirketten daha basittir — ve önemli açılardan farklıdır.'
            },
            facts: [
                { label: 'Tüzel kişilik', value: 'Yabancı ana şirketin parçası' },
                { label: 'Sahiplik', value: 'Tamamı ana şirkete ait' },
                { label: 'Lisanslar', value: 'Yatırım lisansı ve ticaret sicil kaydı' },
                { label: 'Sorumluluk', value: 'Ana şirkete aittir' }
            ],
            sections: [
                {
                    h: 'Şube nasıl işler',
                    p: [
                        'Şube ayrı bir şirket değildir. Krallık’ta faaliyet göstermek üzere tescil edilmiş yabancı şirketin kendisidir. Ana şirketin faaliyetlerini ana şirketin adıyla yürütür ve yükümlülüklerinden ana şirket sorumludur.',
                        'Bir şirket gibi şube de yatırım lisansına ve ticaret sicil kaydına, Krallık’ta bulunan bir müdüre ve vergi, sosyal sigorta ve çalışma için kendi kayıtlarına ihtiyaç duyar.'
                    ]
                },
                {
                    h: 'Şube ne zaman mantıklı',
                    p: ['Şubeler sıklıkla Krallık’ta belirli bir projeyi veya sözleşmeyi yürüten şirketler, sözleşmelerin doğrudan ana şirket tarafından imzalanmasını isteyen gruplar ve raporlama ve sorumluluk nedenleriyle tek bir tüzel kişiliği tercih eden işletmeler tarafından kullanılır.']
                },
                {
                    h: 'Şube mi bağlı şirket mi?',
                    p: ['Başlıca farklar:'],
                    list: [
                        'Sorumluluk: bağlı şirketin sorumluluğu genellikle kendi varlıklarıyla sınırlıdır; şube ise ana şirketi doğrudan riske atar.',
                        'Vergi: şube Suudi operasyonlarının kârları üzerinden vergilendirilir ve genel merkeze gönderilen kârlar stopaja tabi olabilir.',
                        'Faaliyetler: şube yalnızca ana şirketin kendisinin yürüttüğü faaliyetleri yürütebilir.',
                        'Gelecek planları: yerel bir ortak veya yatırımcı almak genellikle bağlı şirketle daha kolaydır.'
                    ]
                },
                {
                    h: 'Daha hafif alternatifler',
                    p: ['Krallık’ta ticaret yapmadan veya fatura kesmeden yalnızca ürünlerinizi tanıtmanız veya müşterilerinizi desteklemeniz gerekiyorsa, bazen temsilcilik ofisi olarak da anılan teknik ve bilimsel ofis yeterli olabilir. Ticari faaliyet yürütemez; bu nedenle sınırlı ihtiyaçlara uygundur.']
                }
            ],
            faqs: [
                { q: 'Şubeyi işletmek bağlı şirketten daha mı ucuz?', a: 'İşletme maliyetleri çoğu zaman benzerdir; çünkü ikisi de lisanslara, kayıtlara, işyerine ve personele ihtiyaç duyar. Daha büyük farklar sorumluluk, vergilendirme ve esneklik konusundadır; bunları sizinle karşılaştırırız.' },
                { q: 'Şube daha sonra şirkete dönüştürülebilir mi?', a: 'Şube çoğu zaman daha sonra bir bağlı şirketle değiştirilebilir; ancak bu genellikle basit bir dönüşüm değil, yeni bir tescil ve devirdir. Başta doğru yapıyı seçmek emek tasarrufu sağlar.' }
            ],
            services: ['company-formation', 'corporate-structuring', 'zakat-tax']
        },

        'simplified-joint-stock-company': {
            title: 'Basit anonim şirket (SJSC)',
            short: 'Girişimler ve yatırımcı destekli işletmeler için esnek bir şirket türü.',
            meta: {
                title: 'Suudi Arabistan’da basit anonim şirket (SJSC)',
                description: 'Basit anonim şirketin ne olduğu, girişimlerin ve yatırımcı destekli işletmelerin neden onu seçtiği ve Suudi Arabistan’da LLC ile nasıl karşılaştırıldığı.'
            },
            hero: {
                title: '*Basit* anonim şirket.',
                lead: '2023’te yürürlüğe giren Şirketler Kanunu ile getirilen SJSC, kuruculara ve yatırımcılara geleneksel şirket türlerinden daha fazla esneklik sunar.'
            },
            facts: [
                { label: 'Getiren', value: 'Şirketler Kanunu (2023’ten beri yürürlükte)' },
                { label: 'Pay sahipleri', value: 'Bir veya daha fazla' },
                { label: 'Yönetişim', value: 'Büyük ölçüde esas sözleşmeyle belirlenir' },
                { label: 'Sık kullananlar', value: 'Girişimler ve girişim sermayesi destekli şirketler' }
            ],
            sections: [
                {
                    h: 'Nedir',
                    p: ['Basit anonim şirket, geleneksel bir anonim şirketten daha kolay kurulup yönetilecek şekilde tasarlanmış paylı bir şirkettir. Tek bir pay sahibi tarafından kurulabilir ve nasıl yönetileceğinin büyük kısmı esas sözleşmesine bırakılmıştır.']
                },
                {
                    h: 'Kurucular neden seçiyor',
                    p: ['Çekiciliği esnekliğinden gelir:'],
                    list: [
                        'Yatırım turlarına uygun, farklı haklara sahip pay grupları',
                        'Esas sözleşmenin belirlediği şekilde bir veya daha fazla müdür ya da yönetim kurulu tarafından yönetim',
                        'Yatırımcılar ve çalışan payları için tanıdık, pay esaslı bir yapı',
                        'Şirket büyüdükçe başka bir türe dönüşme imkânı'
                    ]
                },
                {
                    h: 'Dikkate alınacak noktalar',
                    p: ['Bir SJSC paylarını halka arz edemez. Yabancı sahiplik yine de faaliyet için bir yatırım lisansı gerektirir ve esas sözleşme dikkatli hazırlanmayı hak eder; çünkü kanunun diğer şirket türleri için belirlediği hususların büyük kısmını o taşır.']
                },
                {
                    h: 'SJSC mi LLC mi?',
                    p: ['Limited şirket, sahibi tarafından yönetilen pek çok işletme ve bağlı şirket için sağlam bir seçim olmaya devam ediyor. Yatırımcılara veya çalışanlara pay vermeyi bekliyorsanız ya da farklı haklara sahip pay grupları istiyorsanız SJSC çoğu zaman daha uygundur. İkisini planlarınıza göre karşılaştırırız.']
                }
            ],
            faqs: [
                { q: 'Yabancı bir yatırımcı SJSC sahibi olabilir mi?', a: 'Evet, faaliyet için bir yatırım lisansıyla. Diğer şirket türlerindeki faaliyet kuralları aynen uygulanır.' },
                { q: 'Bir SJSC daha sonra borsaya kote olabilir mi?', a: 'Bir SJSC paylarını halka arz edemez; ancak halka arz planlıyorsa anonim şirkete dönüşebilir.' }
            ],
            services: ['company-formation', 'corporate-structuring', 'business-incubators']
        },

        'joint-stock-company': {
            title: 'Anonim şirket (JSC)',
            short: 'Büyük girişimler ve halka arz planlayan şirketler için şirket türü.',
            meta: {
                title: 'Suudi Arabistan’da anonim şirket (JSC)',
                description: 'Bir Suudi anonim şirketinin nasıl işlediği, ne zaman doğru tür olduğu, gerektirdiği yönetişim ve gelecekteki bir halka arzla ilişkisi.'
            },
            hero: {
                title: '*Ölçek* için tasarlandı: anonim şirket.',
                lead: 'Anonim şirket büyük girişimlere, çok sayıda pay sahibi olan şirketlere ve borsaya yönelen işletmelere uygundur — buna uygun bir yönetişimle.'
            },
            facts: [
                { label: 'Sermaye', value: 'Devredilebilir paylara bölünmüş' },
                { label: 'Yönetişim', value: 'Yönetim kurulu ve genel kurul' },
                { label: 'Halka arz', value: 'Sermaye Piyasası Kurumu kurallarına göre mümkün' },
                { label: 'Uygun olduğu', value: 'Büyük girişimler ve gelecekteki halka arzlar' }
            ],
            sections: [
                {
                    h: 'Nedir',
                    p: ['Anonim şirketin sermayesi devredilebilir paylara bölünmüştür; yönetimi bir yönetim kurulu denetler ve pay sahipleri önemli konulara genel kurulda karar verir. Borsada işlem gören şirketlerin ve pek çok büyük özel girişimin kullandığı türdür.']
                },
                {
                    h: 'Ne zaman doğru seçim',
                    p: ['Genellikle bir şirket önemli miktarda sermayeye ihtiyaç duyduğunda, çok sayıda pay sahibi beklediğinde, paylarını Suudi Borsası’nda halka arz etmeyi planladığında veya bunu gerektiren bir sektörde çalıştığında seçilir.']
                },
                {
                    h: 'Yönetişim ve yükümlülükler',
                    p: ['Anonim şirket, LLC veya SJSC’den daha ağır bir yönetişim taşır: tanımlı sorumlulukları olan bir yönetim kurulu, düzenli genel kurullar, denetlenmiş finansal tablolar ve daha kapsamlı kamuyu aydınlatma. Asgari sermaye şartları uygulanır.']
                },
                {
                    h: 'Halka arz yolunda',
                    p: ['Payların halka arzı, ana pazar ve paralel pazar için ayrı yollarla Sermaye Piyasası Kurumu tarafından düzenlenir. Pek çok şirket LLC olarak başlar ve halka arzdan önce dönüşür; bu süreçte halka arzın gerektirdiği yönetişimi ve raporlamayı kurar.']
                }
            ],
            faqs: [
                { q: 'Halka arz için anonim şirkete ihtiyacımız var mı?', a: 'Genel olarak evet — bir şirketin paylarını halka arz edebilmesi için anonim şirket olması gerekir. Pek çoğu halka arzdan önce başka bir türden dönüşür.' },
                { q: 'Bir JSC’yi işletmek daha mı pahalı?', a: 'Genellikle evet; çünkü yönetişim, denetim ve kamuyu aydınlatma gereklilikleri daha ağırdır. Özelliklerine ihtiyaç duyan şirketler için bu maliyet, yatırımcılara ve piyasalara hazır olmanın bir parçasıdır.' }
            ],
            services: ['corporate-structuring', 'process-ipo-readiness', 'company-formation']
        },

        'professional-company': {
            title: 'Mesleki şirket',
            short: 'Mühendislik, muhasebe veya hukuk gibi lisanslı meslekleri icra etmek için.',
            meta: {
                title: 'Suudi Arabistan’da mesleki şirketler',
                description: 'Suudi Arabistan’da mesleki şirketin ne olduğu, hangi mesleklerin kullandığı, gerektirdiği lisanslama ve yabancı profesyonellerin ve firmaların nasıl yer alabileceği.'
            },
            hero: {
                title: '*Mesleğinizi* Krallık’ta icra edin.',
                lead: 'Mühendislikten muhasebe ve hukuka kadar düzenlemeye tabi meslekler, olağan kayıtların yanı sıra mesleki lisanslamayla birlikte mesleki şirketler aracılığıyla icra edilir.'
            },
            facts: [
                { label: 'Kimin için', value: 'Lisanslı meslekler' },
                { label: 'Ortaklar', value: 'Genellikle lisanslı profesyoneller' },
                { label: 'Ayrıca denetleyen', value: 'İlgili meslek kuruluşu' },
                { label: 'Yabancı katılımı', value: 'Koşullara bağlı olarak mümkün' }
            ],
            sections: [
                {
                    h: 'Nedir',
                    p: ['Mesleki şirket, düzenlemeye tabi bir mesleği icra etmek için lisanslı profesyoneller tarafından kurulur. Mühendislik, muhasebe ve denetim ile hukuk hizmetleri gibi meslekler bu şekilde icra edilir; her biri olağan ticari kurumların yanı sıra kendi meslek kuruluşu tarafından denetlenir.']
                },
                {
                    h: 'Lisans gereklilikleri',
                    p: ['Ortakların ve işi yürüten profesyonellerin genellikle ilgili kuruluştan mesleki lisans veya kayda ihtiyacı vardır. Yurt dışında alınan diplomaların tanınması gerekebilir ve bazı meslekler şirketin kimin tarafından sahiplenilip yönetilebileceğine dair kurallar koyar.']
                },
                {
                    h: 'Yabancı profesyoneller ve firmalar',
                    p: ['Yabancı firmalar ve profesyoneller bazı mesleklerde; tanınan diplomalar, mesleki kayıt ve bazı durumlarda Suudi katılımı gibi koşullara bağlı olarak yer alabilir. Kurallar meslekten mesleğe değişir; bu yüzden bir yapı önermeden önce sizinkini kontrol ederiz.']
                },
                {
                    h: 'Doğru yapı mı?',
                    p: ['Her danışmanlık firmasının buna ihtiyacı yoktur. Pek çok danışmanlık faaliyeti olağan hizmet olarak lisanslanır ve LLC kullanabilir. Mesleki şirket, kanunen yalnızca lisanslı profesyonellerin yürütebileceği işler içindir.']
                }
            ],
            faqs: [
                { q: 'Yabancı bir firma mesleki şirket açabilir mi?', a: 'Bazı mesleklerde, mesleğe göre değişen koşullara bağlı olarak evet. Sizin mesleğiniz için gereklilikleri teyit ederiz.' },
                { q: 'Yönetim danışmanlığı firmalarının mesleki şirkete ihtiyacı var mı?', a: 'Genellikle hayır. Pek çok danışmanlık faaliyeti hizmet olarak lisanslanır. Mesleki şirketler, mesleki lisans gerektiren düzenlemeye tabi meslekler içindir.' }
            ],
            services: ['company-formation', 'licences-registrations', 'saudi-partners']
        },

        'regional-headquarters': {
            title: 'Bölgesel genel merkez (RHQ) programı',
            short: 'Grubunuzun bölgesel operasyonlarını program teşvikleriyle Krallık’tan yönetin.',
            meta: {
                title: 'Suudi Arabistan’da bölgesel genel merkez (RHQ) programı',
                description: 'Suudi Arabistan’ın bölgesel genel merkez programının çok uluslu gruplar için nasıl işlediği: bir RHQ’nun ne yaptığı, sunulan teşvikler ve bağlı koşullar.'
            },
            hero: {
                title: 'Krallık’taki *bölgesel genel merkeziniz*.',
                lead: 'Bölgesel genel merkez programı, çok uluslu grupları bölgesel operasyonlarını Suudi Arabistan’dan yönetmeye davet ediyor ve koşullarını karşılayanlara teşvikler sunuyor.'
            },
            facts: [
                { label: 'Yürüten', value: 'Yatırım Bakanlığı' },
                { label: 'Kimin için', value: 'Bölgesel operasyonları olan çok uluslu gruplar' },
                { label: 'Teşvikler', value: 'Koşullara bağlı vergi, Suudileştirme ve vize avantajları' },
                { label: 'Temel koşul', value: 'Krallık’ta gerçek bölgesel yönetim' }
            ],
            sections: [
                {
                    h: 'Bir RHQ ne yapar',
                    p: ['Bölgesel genel merkez, çok uluslu bir grubun bölge genelindeki operasyonlarını yönettiği, denetlediği ve desteklediği kuruluştur — strateji, finans, insan kaynakları, hukuk ve bölgesel yönetim gibi fonksiyonlar. Özellikle bu rol için lisanslanır.']
                },
                {
                    h: 'Teşvikler',
                    p: ['Program; uygun RHQ faaliyetlerinde vergi indirimi, bir süre için Suudileştirme şartlarında esneklik ve personel ile aileleri için vize desteği içerebilen teşvikler sunar. Paketin tam içeriği ve koşulları program tarafından belirlenir.']
                },
                {
                    h: 'Koşullar',
                    p: ['Bir RHQ’dan, belirli bir süre içinde üst düzey yöneticiler dahil asgari sayıda personelle Krallık’tan gerçek bölgesel yönetim fonksiyonları yürütmesi beklenir ve genellikle grubun ticari faaliyetlerini kendisi yürütemez. Bu nedenle pek çok grubun RHQ’nun yanında ayrı bir faaliyet şirketi bulunur.']
                },
                {
                    h: 'Kamu sözleşmeleri',
                    p: ['Suudi Arabistan, bölgesel genel merkezi Krallık’ta olan şirketlerle sözleşme yapmayı tercih edeceğinin sinyalini verdi; bu da programı kamu kuruluşlarıyla çalışan gruplar için önemli kılıyor. Sözleşmelerinize neyin uygulandığını değerlendirmenize yardımcı oluruz.']
                }
            ],
            faqs: [
                { q: 'RHQ faaliyet şirketimizin yerini alır mı?', a: 'Hayır. RHQ grubun bölgesel operasyonlarını yönetir ve destekler ve genellikle ticaret yapmasına izin verilmez. Krallık’ta satış yapan grupların genellikle bir faaliyet şirketi de vardır.' },
                { q: 'Bir RHQ kuruluşu ne kadar sürer?', a: 'Grubun hazırlık düzeyine, belgelerine ve işe alım planlarına bağlıdır. Program personel kilometre taşları belirlediğinden kuruluşu ve işe alım takvimini birlikte planlarız.' }
            ],
            services: ['company-formation', 'corporate-structuring', 'work-visas']
        },

        'vision-2030': {
            title: 'Vizyon 2030 ve yatırım fırsatları',
            short: 'Krallık’ın dönüşüm programının yabancı işletmeler için nasıl fırsatlar yarattığı.',
            meta: {
                title: 'Suudi Arabistan’da Vizyon 2030 ve yatırım fırsatları',
                description: 'Vizyon 2030’un yabancı yatırımcılar için anlamı: açılan sektörler, Invest Saudi’nin rolü, dev projeler, büyük etkinlikler ve nasıl yer alınacağı.'
            },
            hero: {
                title: 'Vizyon 2030: *hareket hâlinde* bir pazar.',
                lead: 'Suudi Arabistan’ın dönüşüm programı ekonomiyi yeniden şekillendiriyor — ve sektörleri, projeleri ve tedarik zincirlerini yabancı işletmelere açıyor.'
            },
            facts: [
                { label: 'Başlangıç', value: '2016' },
                { label: 'Amaç', value: 'Petrolün ötesinde çeşitlendirilmiş bir ekonomi' },
                { label: 'Yatırımcı platformu', value: 'Invest Saudi' },
                { label: 'Kilometre taşları', value: 'Expo 2030 Riyad ve 2034 FIFA Dünya Kupası' }
            ],
            sections: [
                {
                    h: 'Vizyon 2030 nedir',
                    p: ['Vizyon 2030, Suudi Arabistan’ın ekonomiyi çeşitlendirmek, yeni sektörler geliştirmek, özel sektörü büyütmek ve yabancı yatırım çekmek için ulusal programıdır. Krallık’ı yabancı şirketlere açan düzenleyici değişikliklerin çoğu bu programın içindedir.']
                },
                {
                    h: 'Açılan sektörler',
                    p: ['Fırsatlar pek çok sektöre yayılıyor, örneğin:'],
                    list: [
                        'Turizm, konaklama ve eğlence',
                        'Teknoloji, veri ve dijital hizmetler',
                        'Lojistik ve ulaşım',
                        'İmalat, madencilik ve sanayi hizmetleri',
                        'Yenilenebilir enerji ve altyapı hizmetleri',
                        'Sağlık ve eğitim',
                        'Finansal hizmetler ve finans teknolojisi',
                        'İnşaat, gayrimenkul ve mühendislik'
                    ]
                },
                {
                    h: 'Invest Saudi',
                    p: ['Invest Saudi, Yatırım Bakanlığı’nın ulusal yatırım markasıdır. Fırsatları ve teşvikleri yayımlar, yatırımcıları kamu kuruluşlarıyla buluşturur ve kuruluş sürecinde destekler. Biz de yanında pratik tarafı üstleniriz: lisanslama, tescil ve operasyonlar.']
                },
                {
                    h: 'Dev projeler ve büyük etkinlikler',
                    p: ['NEOM, Kızıldeniz projeleri, Qiddiya, Diriyah ve ROSHN gibi büyük ölçekli projeler, Riyad’daki Expo 2030 ve 2034 FIFA Dünya Kupası ile birlikte yüklenicilere, tedarikçilere ve hizmet sağlayıcılara talebi artırıyor. Çoğu, yerel katkıya giderek daha fazla ağırlık vererek tedarikçi kaydı ve ön yeterlilik yoluyla alım yapar.']
                },
                {
                    h: 'Nasıl yer alınır',
                    p: ['Yabancı işletmelerin çoğu net bir giriş planı, lisanslı bir yerel varlık ve hizmet vermek istedikleri alıcılarda kayıtla başlar. Bir Suudi şirketi, yerel işe alım ve güçlü bir yerel katkı konumu iş kazanma şansınızı artırır.']
                }
            ],
            faqs: [
                { q: 'Invest Saudi ile MISA aynı mı?', a: 'Invest Saudi, Yatırım Bakanlığı’nın (MISA) ulusal yatırım markasıdır. MISA yatırım lisanslarını verir; Invest Saudi fırsatları tanıtır ve yatırımcıları destekler.' },
                { q: 'Dev projeler yabancı tedarikçilerden alım yapıyor mu?', a: 'Evet, genellikle kendi kayıt ve ön yeterlilik süreçleri aracılığıyla. Suudi varlığı ve yerel katkı genellikle konumunuzu güçlendirir.' }
            ],
            services: ['market-entry-consulting', 'vendor-registration', 'company-formation']
        }
    },

    eligibility: {
        meta: {
            title: 'MISA lisansı uygunluk kontrolü',
            description: 'Suudi yatırım (MISA) lisansına başvurmak için iyi konumda olup olmadığınıza ilk bakış için altı kısa soru — ücretsiz, hesap veya iletişim bilgisi gerekmez.'
        },
        hero: {
            eyebrow: 'Uygunluk kontrolü',
            title: '*MISA* lisansına hazır mısınız?',
            lead: 'Durumunuza ilk bakış için altı kısa soruyu yanıtlayın. Yaklaşık üç dakika sürer ve hiçbir iletişim bilgisi paylaşmanız gerekmez.'
        },
        question: 'Soru',
        of: '/',
        back: 'Geri',
        next: 'İleri',
        finish: 'Sonucumu göster',
        restart: 'Baştan başla',
        resultEyebrow: 'Sonucunuz',
        pointsTitle: 'Kontrol edilecek noktalar',
        noPoints: 'Yanıtlarınızda endişe verici bir nokta öne çıkmıyor.',
        nextTitle: 'Sonraki adımlarınız',
        nextSteps: ['Suudi şirketinizin yürüteceği faaliyetleri teyit edin.', 'Yatırımcının belgelerini toplayın ve onaylatın.', 'Yapıyı, maliyetleri ve takvimi yazılı bir teklifte netleştirin.'],
        cta: 'Sonucunuzu görüşelim',
        guide: 'MISA lisansı rehberini okuyun',
        disclaimer: 'Bu kontrol, yanıtlarınıza dayalı genel bir gösterge sunar. Resmi bir değerlendirme veya Yatırım Bakanlığı kararı değildir ve BizPath herhangi bir devlet kurumuyla bağlantılı değildir.',
        questions: [
            {
                id: 'investor',
                q: 'Suudi şirketinin sahibi kim olacak?',
                help: 'İşi günlük olarak kimin yöneteceğini değil, payları kimin tutacağını düşünün.',
                options: [
                    { value: 'company', label: 'Mevcut bir şirket', level: 0 },
                    { value: 'individual', label: 'Bir veya daha fazla birey', level: 1, note: 'individual' },
                    { value: 'mixed', label: 'Hem şirketler hem bireyler', level: 0 }
                ]
            },
            {
                id: 'activity',
                q: 'Şirket esas olarak ne yapacak?',
                help: 'Faaliyetiniz lisans türünü ve olası ek onayları belirler.',
                options: [
                    { value: 'services', label: 'Mesleki, danışmanlık veya iş hizmetleri', level: 0 },
                    { value: 'tech', label: 'Teknoloji, yazılım veya dijital hizmetler', level: 0 },
                    { value: 'industry', label: 'İmalat veya sanayi faaliyeti', level: 1, note: 'industrial' },
                    { value: 'trading', label: 'Ticaret, dağıtım veya perakende', level: 1, note: 'trading' },
                    { value: 'contracting', label: 'İnşaat veya müteahhitlik', level: 1, note: 'contracting' },
                    { value: 'regulated', label: 'Sağlık, eğitim, finans veya düzenlemeye tabi başka bir sektör', level: 2, note: 'regulated' },
                    { value: 'unsure', label: 'Henüz emin değilim', level: 1, note: 'activity' }
                ]
            },
            {
                id: 'track',
                q: 'Yatırımcı finansal geçmişini gösterebilir mi?',
                help: 'Bir şirket için son yılın finansal tabloları; bir birey için banka hesap özetleri gibi fon kanıtı.',
                options: [
                    { value: 'yes', label: 'Evet — en az son yıl için', level: 0 },
                    { value: 'partly', label: 'Kısmen — kayıtlar var ama denetlenmemiş', level: 1, note: 'records' },
                    { value: 'no', label: 'Henüz değil — yatırımcı yeni', level: 2, note: 'newInvestor' }
                ]
            },
            {
                id: 'documents',
                q: 'Yatırımcının belgelerinin onaylı suretlerini alabilir misiniz?',
                help: 'Örneğin düzenlendikleri ülkede apostil veya büyükelçilik tasdikiyle.',
                options: [
                    { value: 'yes', label: 'Evet', level: 0 },
                    { value: 'unsure', label: 'Neyin gerektiğinden emin değilim', level: 1, note: 'docsUnsure' },
                    { value: 'no', label: 'Bu zor olur', level: 2, note: 'docsNo' }
                ]
            },
            {
                id: 'ownership',
                q: 'Suudi şirketinin ne kadarı yabancı yatırımcılara ait olacak?',
                help: 'Pek çok faaliyet tamamen yabancı sahipliğe izin verir; bazıları Suudi bir ortak gerektirir veya ondan fayda görür.',
                options: [
                    { value: 'full', label: 'Tamamı (%100)', level: 0 },
                    { value: 'majority', label: 'Çoğunluğu, Suudi bir ortakla', level: 0 },
                    { value: 'minority', label: 'Azınlığı, çoğunluk sahibi Suudi bir ortakla', level: 1, note: 'minority' }
                ]
            },
            {
                id: 'presence',
                q: 'Şirketin Krallık’ta işyeri ve personeli olacak mı?',
                help: 'Lisanslı şirketlerin genellikle bir adrese, bir müdüre ve kısa süre içinde çalışanlara ihtiyacı vardır.',
                options: [
                    { value: 'yes', label: 'Evet, en baştan', level: 0 },
                    { value: 'soon', label: 'İlk yıl içinde', level: 0 },
                    { value: 'no', label: 'Yerel varlık planlanmıyor', level: 1, note: 'presence' }
                ]
            }
        ],
        results: {
            good: { title: 'Başvurmak için iyi konumda görünüyorsunuz.', text: 'Yanıtlarınızda bir MISA yatırım lisansı başvurusunun önünde genellikle engel oluşturacak bir şey yok. Sonraki adım faaliyetinizi, belgelerinizi ve maliyetleri teyit etmek.' },
            check: { title: 'Mümkün — birkaç noktanın kontrolüyle.', text: 'Yanıtlarınız bir lisansın gerçekçi olduğunu gösteriyor; ancak başvurmadan önce bazı noktaların ele alınması gerekiyor. Bunları aşağıda listeledik.' },
            review: { title: 'Bu daha yakından bakılmayı gerektiriyor.', text: 'Yanıtlarınızdan biri veya birkaçı genellikle taahhüt vermeden önce uzman incelemesi gerektirir. Bu, yapılamayacağı anlamına gelmez — yalnızca yolun planlanması gerektiği anlamına gelir.' }
        },
        notes: {
            individual: 'Bireysel yatırımcılar genellikle lisans alabilir; ancak bazı faaliyetler ve lisans türleri tüzel kişi bir yatırımcı bekler ve sizden daha fazla deneyim veya fon kanıtı istenebilir.',
            industrial: 'Sanayi faaliyetleri genellikle yatırım lisansının yanı sıra sanayi lisansı ve çevre onayları gibi ek lisanslar gerektirir.',
            trading: 'Ticaret faaliyetleri yabancı yatırımcılar için sermaye veya varlık şartları gibi ek koşullar taşıyabilir. Modeliniz için güncel koşulları kontrol ederiz.',
            contracting: 'Müteahhitlik genellikle yatırım lisansına ek olarak sınıflandırma ve sektör kayıtları gerektirir.',
            regulated: 'Düzenlemeye tabi sektörler sektör düzenleyicisinin onayını gerektirir ve bazı faaliyetler yabancı yatırımcılara kısıtlı veya kapalıdır. Bu, vaka bazında inceleme gerektirir.',
            activity: 'Faaliyetiniz lisans türünü, sahiplik kurallarını ve sermaye şartlarını belirler; bu yüzden netleştirilmesi gereken ilk konudur.',
            records: 'Tüzel kişi yatırımcılardan genellikle finansal tablo istenir. Denetlenmemiş kayıtların denetlenmesi veya destekleyici kanıt sunulması gerekebilir.',
            newInvestor: 'Finansal kaydı olmayan yeni kurulmuş bir yatırımcı lisans almayı daha zor bulabilir. Köklü bir ana şirket üzerinden yatırım yapmak veya fon kanıtı göstermek yardımcı olabilir.',
            docsUnsure: 'Yatırımcı belgelerinin normalde onaylanması — düzenleyen ülke Apostil Sözleşmesi’ne tarafsa apostille — ve Arapçaya çevrilmesi gerekir. Neyin gerektiğini size tam olarak söyleyebiliriz.',
            docsNo: 'Yatırımcının temel belgelerinin onaylı suretleri olmadan başvuru ilerleyemez. Düzenleyen ülkede bir yol bulmanıza yardımcı olabiliriz.',
            minority: 'Çoğunluk sahibi Suudi bir ortakla lisans, yapı ve ortaklık sözleşmeleri özel özen gerektirir. Bunları düzgün kurmanıza yardımcı oluruz.',
            presence: 'Lisanslı şirketlerin çoğu işyerine, Ulusal Adrese ve yerleşik bir müdüre ihtiyaç duyar. Yerel varlık planlamıyorsanız, bir distribütör veya acente aracılığıyla çalışmak gibi başka bir yol size daha uygun olabilir.'
        }
    }
};
