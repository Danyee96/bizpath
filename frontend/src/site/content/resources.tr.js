// Kaynak kütüphanesinin Türkçe metinleri. İstek üzerine yüklenir (bkz. ../lazyContent.js).
// Makaleler genel bilgidir ve değişen rakamlar konusunda bilinçli olarak temkinlidir.

import additionalArticles from './resources-more.tr.js';
import { makePlaybookArticles } from './playbook-catalog.js';
import playbookFaqs from './playbook-faqs.tr.js';
import market from './playbook/market.tr.js';
import company from './playbook/company.tr.js';
import finance from './playbook/finance.tr.js';
import compliance from './playbook/compliance.tr.js';
import people from './playbook/people.tr.js';
import sales from './playbook/sales.tr.js';
import { RESOURCE_PUBLICATION_DATES, withPublicationDates } from './publication-dates.js';

const content = {
    page: {
        meta: {
            title: 'Makale kütüphanesi',
            description:
                'BizPath’in uluslararası pazarlarda şirket kuruluşu, ruhsat, finans ve işletme konularındaki rehberlerine ve haberlere göz atın.'
        },
        hero: {
            eyebrow: 'Makaleler',
            title: 'Rehberler ve *haberler*.',
            lead: 'Suudi Arabistan ve hizmet verdiğimiz diğer pazarlardan iş rehberleri ve mevzuat haberleri.'
        },
        all: 'Tüm makaleler',
        filterLabel: 'Konuya göre filtrele',
        search: 'Makalelerde ara',
        loadMore: 'Daha fazla makale göster',
        empty: 'Aramanıza uygun makale bulunamadı.',
        results: '{count} makale',
        showAll: 'Tümünü göster',
        showFewer: 'Daha az göster',
        featured: 'Öne çıkan',
        minRead: 'dk okuma',
        updated: 'Yayınlandı',
        read: 'Makaleyi okuyun',
        contents: 'Bu sayfada',
        keyPoints: 'Önemli noktalar',
        sources: 'Resmî kaynaklar',
        related: 'Bu konuyla ilgili hizmetler',
        more: 'Kütüphaneden daha fazlası',
        back: 'Tüm kaynaklar'
    },

    categories: {
        opportunities: 'Fırsatlar',
        setup: 'Şirket kuruluşu',
        licensing: 'Lisanslama',
        tax: 'Vergi ve zekât',
        compliance: 'Uyum',
        people: 'İnsan kaynakları'
    },

    types: { guide: 'Rehber', explainer: 'Açıklama', brief: 'Özet' },

    articles: {
        ...additionalArticles,
        ...makePlaybookArticles({ ...market, ...company, ...finance, ...compliance, ...people, ...sales }, playbookFaqs),
        'foreign-ownership-saudi-arabia': {
            title: 'Suudi Arabistan’da %100 yabancı sahipliği: neler mümkün, neler kontrol edilmeli',
            description: 'Suudi Arabistan’da pek çok faaliyet artık tamamen yabancı sahipliğe izin veriyor. Nasıl işlediği, sınırların nerede olduğu ve bir yapı seçmeden önce nelerin kontrol edilmesi gerektiği.',
            category: 'setup',
            type: 'explainer',
            updated: '2026-11-30',
            featured: true,
            keyPoints: [
                'Pek çok faaliyet, Yatırım Bakanlığı’ndan alınan bir yatırım lisansıyla tamamen yabancı sahipliğe izin verir.',
                'Kısa bir faaliyet listesi yabancı yatırıma kapalı kalır ve bazıları ek koşullar taşır.',
                'Gerçek yabancı sahipliğini bir Suudi adının arkasına gizleyen düzenlemeler yasaktır.',
                'Sahiplik vergiyi etkiler: yabancılara ait paylar genellikle zekât yerine gelir vergisine tabidir.'
            ],
            sections: [
                {
                    h: 'Yabancı sahipliği nasıl işler',
                    p: [
                        'Uzun süre boyunca Suudi Arabistan’daki yabancı yatırımcıların genellikle Suudi bir ortağa ihtiyacı vardı. Vizyon 2030 ile hızlanan art arda reformlar ekonominin büyük kısmını tamamen yabancı sahipliğe açtı. Bugün yabancı bir yatırımcı için başlangıç noktası, yatırımcıyı ve Suudi şirketinin yürüteceği faaliyetleri kaydeden Yatırım Bakanlığı’ndan (MISA) alınan bir yatırım lisansıdır.',
                        'Bu lisansla yabancı bir şirket veya birey, geniş bir faaliyet yelpazesinde bir Suudi limited şirketinin, anonim şirketin veya basit anonim şirketin %100’üne sahip olabilir ya da yabancı bir şirketin şubesini açabilir.'
                    ]
                },
                {
                    h: 'Sınırlar nerede',
                    p: [
                        'Hükümet, yabancı yatırıma kapalı faaliyetlerin bir listesini tutar ve bu liste zaman zaman değişir. Diğer faaliyetler açıktır ancak koşullar taşır — örneğin asgari sermaye, bir sektör düzenleyicisinin onayı, geçmiş deneyim veya belirli mesleklerde ortaklık şartları.',
                        'Kurallar faaliyete bağlı olduğundan ilk pratik adım, Suudi şirketinizin gerçekte ne yapacağını kurumların kullandığı faaliyet sınıflandırmalarıyla eşleştirmektir. Birbirine benzeyen iki işletme farklı kurallara sahip farklı kategorilere girebilir.'
                    ]
                },
                {
                    h: 'Sahiplik ve vergi',
                    p: ['Sahiplik, bir şirketin nasıl vergilendirileceğini de belirler. Genel olarak şirketin Suudi ve diğer KİK’li pay sahiplerine ait kısmı zekâta, diğer yabancı pay sahiplerine ait kısmı ise kurumlar gelir vergisine tabidir. Bu nedenle tamamen yabancı sermayeli bir şirket genellikle gelir vergisi mükellefidir; karma ortaklı bir şirket ise her ikisini de ödeyebilir.']
                },
                {
                    h: 'Nelerden kaçınılmalı',
                    p: ['Bir Suudi vatandaşının veya şirketinin, yabancı bir sahip adına işi kâğıt üzerinde tuttuğu yapılar — ticari muvazaa veya tasattur olarak bilinir — yasaktır ve ağır yaptırımlara tabidir. Bir faaliyet gerçekten Suudi katılımı gerektiriyorsa ortaklık gerçek, belgelenmiş ve şirketin kayıtlarına yansımış olmalıdır.']
                },
                {
                    h: 'Taahhüt vermeden önce neleri kontrol etmeli',
                    p: ['Kısa bir kontrol listesi:'],
                    list: [
                        'Suudi şirketinizin yapacağı işle hangi faaliyet sınıflandırmalarının eşleştiği',
                        'Bunlardan herhangi birinin kısıtlı olup olmadığı veya ek koşullar taşıyıp taşımadığı',
                        'Planlarınıza hangi hukuki biçimin uyduğu — LLC, basit anonim şirket, anonim şirket veya şube',
                        'Yatırımcının hangi belgelere ihtiyaç duyacağı ve bunların nasıl onaylanacağı',
                        'Ortaklık yapısının zekâtı ve vergiyi nasıl etkilediği'
                    ]
                }
            ],
            services: ['company-formation', 'market-entry-consulting', 'saudi-partners']
        },

        'misa-licence-costs': {
            title: 'MISA lisans maliyetleri: Suudi Arabistan’da kurulurken neler için bütçe ayırmalı',
            description: 'Yatırım lisansı ücreti, kuruluş bütçesinde yalnızca tek bir kalemdir. Planlanması gereken kamu, işletme ve profesyonel maliyetler — ve rakamların neden her zaman o tarihte teyit edilmesi gerektiği.',
            category: 'licensing',
            type: 'brief',
            updated: '2026-11-30',
            keyPoints: [
                'Yatırım lisansı için kamu harçları, muafiyet dönemleri dahil zaman içinde değişti.',
                'Lisans, birkaç kamu maliyetinden yalnızca biridir: tescil, üyelikler, belediye ruhsatları ve vizeler de eklenir.',
                'Tekrarlayan maliyetler — yabancı çalışan harcı, iqama yenilemeleri, GOSI ve kira — çoğu zaman tek seferlik ücretlerden ağır basar.',
                'Taahhüt vermeden önce güncel ücretleri her zaman teyit edin; bunları her teklifte açıkça belirtiriz.'
            ],
            sections: [
                {
                    h: 'Neden tek bir rakam yok',
                    p: [
                        'Bir MISA lisansının ne kadar tuttuğunu sorduğunuzda birkaç farklı yanıt alırsınız. Bunun bir nedeni kamu harçlarının yıllar içinde — bazen yeni yatırımcılar için geçici muafiyetlerle — revize edilmesi, diğer nedeni ise lisansın bir Suudi şirketini kurmak ve işletmekle ilgili pek çok maliyetten yalnızca biri olmasıdır.',
                        'Gerçekçi bir bütçe, tek seferlik kuruluş maliyetlerini tekrarlayan işletme maliyetlerinden, kamu harçlarını da profesyonel ücretlerden ayırır.'
                    ]
                },
                {
                    h: 'Tek seferlik kuruluş maliyetleri',
                    p: ['Tipik kalemler şunlardır:'],
                    list: [
                        'Yatırım lisansı harçları ve varsa ilk yıl aboneliği',
                        'Ticaret sicil kaydı ve esas sözleşmenin ilanı',
                        'Ticaret Odası üyeliği',
                        'Yatırımcı belgelerinin onayı ve tercümesi',
                        'İşyeri için belediye ve gerekiyorsa sivil savunma ruhsatları',
                        'İlk çalışanlar için başlangıç vize ve çalışma izni harçları',
                        'Kuruluşun hazırlanması ve yönetimi için profesyonel ücretler'
                    ]
                },
                {
                    h: 'Tekrarlayan maliyetler',
                    p: [
                        'Şirket faaliyete geçtiğinde, tekrarlayan maliyetler genellikle kuruluş ücretlerinden daha önemlidir. Bunlar arasında lisans ve üyeliklerin yıllık yenilemeleri, ofis kirası, yabancı çalışanlar ve bakmakla yükümlü oldukları kişiler için aylık yabancı çalışan harcı, iqama ve çalışma izni yenilemeleri, GOSI primleri, muhasebe ve denetim ile zekât veya vergi yer alır.',
                        'İşe alım planları bu maliyetlerin çoğunu belirler. Küçük bir yabancı yönetici ekibine sahip bir şirketin maliyet profili, onlarca personel çalıştıran bir şirketinkinden çok farklıdır.'
                    ]
                },
                {
                    h: 'Sermaye',
                    p: ['Bazı faaliyetler asgari sermaye şartı taşır; bankalar ve kurumlar da bir şirketin planları için yeterli finansmana sahip olmasını bekler. Sermaye bir ücret değildir — şirketin parası olarak kalır — ancak planlanması ve bazı durumlarda kanıtlanması gerekir.']
                },
                {
                    h: 'Yaklaşımımız',
                    p: ['Taahhüt vermeden önce, yapınız için güncel kamu harçlarını, işe alım planınızın gerektirdiği tekrarlayan maliyetleri ve kendi ücretlerimizi ortaya koyan yazılı bir teklif hazırlarız; böylece bütçe genel bir rakamı değil, sizin dosyanızı yansıtır.']
                }
            ],
            services: ['company-formation', 'market-entry-consulting', 'licences-registrations']
        },

        'commercial-registration-saudi-arabia': {
            title: 'Suudi Arabistan’da ticaret sicil kaydı: nedir ve neleri mümkün kılar',
            description: 'Ticaret sicil kaydı, bir şirketin Krallık’taki hukuki kimliğidir. Yatırım lisansını nasıl izlediği, neleri mümkün kıldığı ve nasıl düzenli tutulacağı.',
            category: 'licensing',
            type: 'guide',
            updated: '2026-11-30',
            keyPoints: [
                'Ticaret Bakanlığı nezdindeki ticaret sicil kaydı, şirkete Krallık’taki hukuki kimliğini verir.',
                'Yabancı yatırımcılar için yatırım lisansını izler ve onun üzerine kurulur.',
                'Bankacılık, vergi kaydı, çalışma hizmetleri ve vizelerin hepsi buna bağlıdır.',
                'Son reformlar sicilin işleyişini değiştirdi; bu nedenle yıllık yükümlülükler güncel kurallara göre kontrol edilmelidir.'
            ],
            sections: [
                {
                    h: 'Ticaret sicil kaydı nedir',
                    p: ['Ticaret sicil kaydı, bir işletmenin Ticaret Bakanlığı tarafından tutulan ticaret siciline girişidir. Şirketin unvanını, hukuki biçimini, sermayesini, faaliyetlerini, sahiplerini ve yöneticilerini kaydeder ve şirkete kurumlar, bankalar ve müşterilerle ilişkilerinde onu tanımlayan bir sicil numarası verir.']
                },
                {
                    h: 'Kuruluş sürecindeki yeri',
                    p: ['Yabancı sermayeli bir şirket için sıra genellikle şöyledir: Yatırım Bakanlığı’ndan yatırım lisansı, ardından ticaret sicil kaydı ve esas sözleşmenin ilanı, ardından Ticaret Odası üyeliği. Bunların çoğu artık Suudi İş Merkezi gibi entegre platformlar üzerinden yapılır; ancak her adım hâlâ bir öncekine bağlıdır.']
                },
                {
                    h: 'Neleri mümkün kılar',
                    p: ['Sicil kaydı çıktıktan sonra şirket şu adımlara geçebilir:'],
                    list: [
                        'Kurumsal banka hesabı açmak',
                        'Zekât, vergi ve KDV için ZATCA’ya kaydolmak',
                        'Ulusal Adresini kaydettirmek',
                        'Qiwa, GOSI ve Muqeem’de hesap açmak',
                        'Vize ve çalışma izni başvurusu yapmak',
                        'Kendi adına sözleşme imzalamak ve fatura düzenlemek'
                    ]
                },
                {
                    h: 'Düzenli tutmak',
                    p: [
                        'Sicil, şirketi gerçekte olduğu gibi yansıtmalıdır. Yöneticilerde, pay sahiplerinde, sermayede, faaliyetlerde veya adreste yapılan değişikliklerin kaydedilmesi gerekir ve şirket bilgilerini güncel tutmalıdır. Ticaret siciline yönelik son reformlar — Krallık’ın tamamını kapsayan tek bir kayıt ve şirket bilgilerinin yıllık teyidi dahil — bazı köklü uygulamaları değiştirdi; bu nedenle yükümlülükler yürürlükteki kurallara göre kontrol edilmelidir.',
                        'Güncel olmayan kayıtlar pratik sorunlara yol açar: bankalar, kamu platformları ve ihale portalları sicili kontrol eder.'
                    ]
                }
            ],
            services: ['licences-registrations', 'company-formation', 'gro-pro-services']
        },

        'corporate-bank-account-saudi-arabia': {
            title: 'Suudi Arabistan’da kurumsal banka hesabı açmak',
            description: 'Suudi bankalarının genellikle neler istediği, hesap açmanın neden zaman aldığı ve yeni şirketinizin beklemede kalmaması için nasıl hazırlanacağınız.',
            category: 'setup',
            type: 'guide',
            updated: '2026-11-30',
            keyPoints: [
                'Banka hesabı genellikle ticaret sicil kaydından ve Ulusal Adresten sonra gelir.',
                'Bankalar şirketin belgelerini, sahiplerini ve imza yetkililerini görmek ister — çoğu zaman en az biri Krallık’ta yerleşik olmalıdır.',
                'Ortaklık yapısı, iş modeli ve fon kaynağı hakkındaki net yanıtlar gecikmelerin çoğunu önler.',
                'Onay her zaman bankanın kararıdır.'
            ],
            sections: [
                {
                    h: 'Ne zaman başvurabilirsiniz',
                    p: ['Suudi bankaları genellikle şirketlere ticaret sicil kaydı, ilan edilmiş esas sözleşme ve kayıtlı bir Ulusal Adres olduğunda hesap açar. Uygulamada hesap, kuruluşun son adımlarından biridir — ve en önemlilerinden biridir; çünkü sermaye, maaşlar ve tedarikçi ödemelerinin hepsi ona bağlıdır.']
                },
                {
                    h: 'Bankaların genellikle istedikleri',
                    p: ['Gereklilikler bankadan bankaya değişir; ancak şunları sağlamayı bekleyin:'],
                    list: [
                        'Ticaret sicil kaydı ve esas sözleşme',
                        'Yabancı sermayeli şirketler için yatırım lisansı',
                        'Ulusal Adres belgesi',
                        'Hesap imza yetkililerini belirten bir karar veya yetki belgesi',
                        'İmza yetkililerinin kimlik belgeleri — bankalar çoğu zaman en az birinin Krallık’ta yerleşik olmasını bekler',
                        'Nihai gerçek faydalanıcıları tanımlayan belgeler ve bazen ana şirketin finansal tabloları',
                        'İşin, beklenen işlemlerin ve fon kaynağının bir tanımı'
                    ]
                },
                {
                    h: 'Neden zaman alır',
                    p: ['Bankalar şirket ve arkasındaki kişiler hakkında müşterini tanı ve kara para aklamayla mücadele kontrolleri yapar. Yabancı sermayeli bir şirket için bu, birkaç ülkeye yayılan bir grup yapısını incelemek anlamına gelebilir. Eksik belgeler, belirsiz ortaklık yapısı veya henüz ikamet almamış bir imza yetkilisi gecikmelerin en yaygın nedenleridir.']
                },
                {
                    h: 'Nasıl hazırlanmalı',
                    p: ['Hesabı kuruluşun başından itibaren planlayın: imza yetkililerinin kim olacağına ve yerleşik olup olmayacaklarına karar verin, işin ve beklenen nakit akışlarının kısa ve tutarlı bir tanımını hazırlayın ve grup belgelerini onaylı ve güncel tutun. Dosyayı oluşturmanıza ve bankanın sorularında size destek olmaya yardımcı oluruz — ancak karar her zaman bankaya aittir.']
                }
            ],
            services: ['banking-payments', 'company-formation', 'work-visas']
        },

        'gosi-registration-saudi-arabia': {
            title: 'GOSI kaydı: Suudi Arabistan’da işverenler için sosyal sigorta',
            description: 'Sosyal Sigortalar Genel Kurumu’na işveren kaydının nasıl işlediği, kimlerin kapsandığı ve primlerin nasıl hesaplanıp ödendiği.',
            category: 'people',
            type: 'explainer',
            updated: '2026-11-30',
            keyPoints: [
                'Her işveren GOSI’ye kaydolmalı ve çalışanlarını kaydettirmelidir.',
                'Primler Suudi ve Suudi olmayan çalışanlar için farklıdır.',
                'Primler ücretler üzerinden hesaplanır ve aylık ödenir.',
                'GOSI verileri Qiwa, ücret koruma ve Suudileştirme ile bağlantılıdır — tutarlı tutun.'
            ],
            sections: [
                {
                    h: 'GOSI nedir',
                    p: ['Sosyal Sigortalar Genel Kurumu (GOSI), Krallık’ın özel sektör çalışanları için sosyal sigorta sistemini yönetir. İşverenler personel çalıştırmaya başladıklarında GOSI’ye kaydolur, her çalışanı kaydettirir ve aylık prim öder.']
                },
                {
                    h: 'Kimler, nasıl kapsanır',
                    p: ['Kapsam uyruğa göre değişir. Suudi çalışanlar emeklilik, iş kazası ve işsizlik sigortası kapsamındadır; primler işveren ile çalışan arasında paylaşılır. Suudi olmayan çalışanlar için işveren iş kazası primi öder. 2024’te yürürlüğe giren yeni Sosyal Sigortalar Kanunu, sisteme katılan Suudi çalışanlar için zamana yayılarak uygulanan değişiklikler getirdi; bu nedenle güncel oranlar her zaman kontrol edilmelidir.']
                },
                {
                    h: 'Primler nasıl hesaplanır',
                    p: ['Primler çalışanın prime esas kazancı — genellikle belirli sınırlar dahilinde temel maaş artı konut ödeneği — üzerinden hesaplanır ve aylık ödenir. GOSI’deki rakamlar, Qiwa’daki iş sözleşmesiyle ve ücret koruma sistemi aracılığıyla fiilen ödenen maaşla eşleşmelidir.']
                },
                {
                    h: 'Tutarlılık neden önemli',
                    p: ['GOSI kayıtları diğer sistemleri besler: Nitaqat kapsamındaki Suudileştirme, GOSI’ye kayıtlı Suudi çalışanları sayar; kamu hizmetleri primlerin ödendiğini kontrol eder ve pek çok ihale GOSI belgesi ister. GOSI, Qiwa ve bordro arasındaki uyumsuz veriler, engellenen işlemlerin yaygın bir nedenidir.']
                },
                {
                    h: 'Pratik adımlar',
                    p: ['Yeni bir işveren için:'],
                    list: [
                        'Çalışanı olduğunda şirketi GOSI’ye kaydettirin',
                        'Her çalışanı işe başladığında derhal kaydettirin, ayrıldığında kaydını silin',
                        'Primleri aylık ödeyin ve bordroyla mutabakatını yapın',
                        'Ücretleri GOSI, Qiwa ve ücret koruma dosyalarında tutarlı tutun'
                    ]
                }
            ],
            services: ['payroll-hr', 'gro-pro-services', 'work-visas']
        },

        'saudization-nitaqat': {
            title: 'Suudileştirme ve Nitaqat: yabancı şirketlerin işe almadan önce bilmesi gerekenler',
            description: 'Nitaqat programının Suudileştirmeyi nasıl ölçtüğü, bandınızın vizeleri ve kamu hizmetlerini nasıl etkilediği ve uyumlu bir işe alım stratejisinin nasıl planlanacağı.',
            category: 'compliance',
            type: 'guide',
            updated: '2026-11-30',
            keyPoints: [
                'Nitaqat, bir şirketin iş gücündeki Suudi vatandaşlarının payını ölçer.',
                'Gerekli seviyeler faaliyete ve şirket büyüklüğüne göre değişir.',
                'Bir şirketin bandı vizeleri, çalışma izni yenilemelerini ve diğer hizmetleri etkiler.',
                'Suudi işe alımlarını yabancı işe alımlarla birlikte en baştan planlayın.'
            ],
            sections: [
                {
                    h: 'Suudileştirme nedir',
                    p: ['Suudileştirme — işlerin Suudi vatandaşları için yerelleştirilmesi — özel sektörde Suudilerin istihdamını artırmaya yönelik köklü bir politikadır. Ana aracı, İnsan Kaynakları ve Sosyal Kalkınma Bakanlığı tarafından yürütülen, her şirketin Suudileştirme oranını ölçen ve onu bir banda yerleştiren Nitaqat programıdır.']
                },
                {
                    h: 'Nitaqat nasıl işler',
                    p: [
                        'Her şirket ekonomik faaliyetine ve büyüklüğüne göre sınıflandırılır. Nitaqat bu sınıflandırma için, en altta kırmızıdan en üstte platine, arada yeşil bantlarla her banda karşılık gelen Suudileştirme oranlarını belirler. Oran GOSI’ye kayıtlı çalışanlardan hesaplanır ve bazı çalışan kategorileri farklı sayılabilir.',
                        'Program zaman zaman güncellenir ve bazı meslek ve faaliyetlerin genel orana ek olarak özel yerelleştirme şartları vardır.'
                    ]
                },
                {
                    h: 'Bandınız neden önemli',
                    p: ['Bir şirketin bandı neler yapabileceğini etkiler. Daha yüksek bantlardaki şirketler yeni çalışma vizeleri, meslek değişiklikleri ve transferler gibi hizmetlere daha kolay erişir. Kırmızı banttaki şirketler, mevcut yabancı personelin çalışma izinlerinin yenilenmesi dahil hizmetlerin kısıtlandığını görebilir.']
                },
                {
                    h: 'Yeni bir şirket için planlama',
                    p: [
                        'Çok küçük ve yeni kurulmuş şirketler bir süre farklı değerlendirilebilir; ancak ekip büyüdükçe yükümlülükler hızla gelir. Yeni bir Suudi şirketinin işe alım planı en baştan Suudi işe alımları içermelidir — hem zorunlu olduğu için hem de pek çok alanda Suudi yetenek havuzu güçlü ve büyüyor olduğu için.',
                        'Birkaç pratik nokta:'
                    ],
                    list: [
                        'Faaliyet sınıflandırmanızı ve gerektirdiği oranı bilin',
                        'Suudi ve yabancı işe alımları birlikte planlayın',
                        'Her çalışanı GOSI’ye kaydettirin ve sözleşmeleri Qiwa’da güncel tutun',
                        'Sektörünüzdeki mesleğe özel yerelleştirme kurallarını takip edin'
                    ]
                }
            ],
            services: ['payroll-hr', 'work-visas', 'gro-pro-services']
        },

        'zakat-tax-saudi-arabia': {
            title: 'Zekât, kurumlar vergisi ve KDV: Suudi Arabistan’da şirketler nasıl vergilendirilir',
            description: 'Suudi Arabistan’daki şirketler için zekât, kurumlar gelir vergisi, KDV, stopaj ve e-faturaya genel bakış ve hangisinin uygulanacağını sahipliğin nasıl belirlediği.',
            category: 'tax',
            type: 'explainer',
            updated: '2026-11-30',
            keyPoints: [
                'Bir şirketin zekât mı, kurumlar gelir vergisi mi yoksa her ikisini mi ödeyeceğini sahiplik belirler.',
                'Bir şirket kayıt eşiğini aştığında KDV çoğu teslime uygulanır.',
                'Yerleşik olmayanlara yapılan ödemeler stopaja tabi olabilir.',
                'E-fatura (Fatoora) işletmelere aşamalı olarak uygulanmaktadır.'
            ],
            sections: [
                {
                    h: 'Zekât mı gelir vergisi mi?',
                    p: [
                        'Suudi Arabistan şirketleri sahiplerine göre vergilendirir. Genel olarak şirketin Suudi ve diğer KİK’li pay sahiplerine ait kısmı, şirketin zekât matrahı üzerinden hesaplanan zekâta tabidir. Diğer yabancı pay sahiplerine ait kısım ise kârları üzerinden %20’lik standart oranla kurumlar gelir vergisine tabidir. Karma ortaklı bir şirket, pay sahiplerinin oranında her ikisini de ödeyebilir.',
                        'Oranlar, matrahlar ve kurallar kanun ve ZATCA düzenlemeleriyle belirlenir ve değişebilir.'
                    ]
                },
                {
                    h: 'KDV',
                    p: ['KDV, Krallık’ta tedarik edilen mal ve hizmetlerin çoğuna %15’lik standart oranla uygulanır. Vergiye tabi teslimler kayıt eşiğini aştığında kayıt zorunludur; eşiğin altında gönüllü kayıt mümkündür. Beyannameler ciroya bağlı olarak aylık veya üç aylık verilir.']
                },
                {
                    h: 'Stopaj',
                    p: ['Bir Suudi şirketinden yerleşik olmayanlara yapılan ödemeler — hizmet bedelleri, telif ücretleri, faiz ve temettüler gibi — Suudi ödeyicinin keserek ZATCA’ya ödediği stopaja tabi olabilir. Oranlar ödeme türüne bağlıdır ve bir vergi anlaşması kapsamında indirilebilir.']
                },
                {
                    h: 'E-fatura',
                    p: ['ZATCA’nın Fatoora olarak bilinen e-fatura programı kapsamında işletmeler belirlenmiş bir formatta elektronik fatura düzenlemelidir. Sonraki bir aşama, faturalama sistemlerinin ZATCA platformuna entegre edilmesini gerektirir ve işletmelere dalgalar hâlinde uygulanır.']
                },
                {
                    h: 'Yıllık yükümlülükler',
                    p: ['Tipik bir yabancı sermayeli şirket:'],
                    list: [
                        'Uygulandığı ölçüde zekât, gelir vergisi ve KDV için ZATCA’ya kaydolur',
                        'Aylık veya üç aylık KDV beyannamesi verir',
                        'Yıllık zekât ve gelir vergisi beyannamesini denetlenmiş finansal tablolarla verir',
                        'Yerleşik olmayanlara yapılan ödemeler için stopaj beyannamesi verir',
                        'Faturaları ve kayıtları gerekli biçimde saklar'
                    ]
                }
            ],
            services: ['zakat-tax', 'accounting', 'corporate-structuring']
        },

        'vendor-registration-saudi-arabia': {
            title: 'Büyük Suudi alıcılarda tedarikçi kaydı: Aramco, SABIC, dev projeler ve kamu',
            description: 'Krallık’ın en büyük alıcılarında tedarikçi kaydı ve ön yeterliliğin nasıl işlediği, neye baktıkları ve yerel katkının şansınızı nasıl etkilediği.',
            category: 'opportunities',
            type: 'guide',
            updated: '2026-11-30',
            featured: true,
            keyPoints: [
                'Büyük alıcılar yalnızca kayıtlı ve ön yeterliliği onaylanmış tedarikçileri ihaleye davet eder.',
                'Her alıcı kendi kaydını yürütür; çoğu zaman ürün veya hizmet kategorisine göre.',
                'Bir Suudi şirketi, geçerli belgeler ve güçlü bir yerel katkı konumu fayda sağlar.',
                'Kamu kuruluşları Etimad platformu üzerinden alım yapar.'
            ],
            sections: [
                {
                    h: 'Kayıt neden önce gelir',
                    p: ['Krallık’ın en büyük alıcıları — Aramco ve SABIC gibi ulusal şirketler, dev projeler ve kamu kuruluşları — genellikle tanımadıkları tedarikçilerden teklif almaz. Kayıtlı ve ön yeterliliği onaylanmış tedarikçi listeleri tutar ve bu tedarikçileri ihaleye davet ederler. Bir tedarikçi için kayıt, fırsatın kapısıdır.']
                },
                {
                    h: 'Genellikle nasıl işler',
                    p: ['Ayrıntılar alıcıya göre değişir; ancak yol genellikle şöyledir:'],
                    list: [
                        'Tedarik etmek istediğiniz alıcıları ve ürün veya hizmet kategorilerini seçin',
                        'Her alıcının tedarikçi portalına şirket bilgileriniz ve belgelerinizle kaydolun',
                        'Kategorileriniz için ön yeterliliği tamamlayın — yetkinlikler, deneyim, kalite, iş sağlığı ve güvenliği ve finansal durum',
                        'Gerektiğinde açıklamalara, denetimlere veya saha ziyaretlerine yanıt verin',
                        'Onaylandıktan sonra profilinizi, belgelerinizi ve evraklarınızı güncel tutun'
                    ]
                },
                {
                    h: 'Alıcıların baktıkları',
                    p: ['Ticaret sicil kaydınız; zekât, KDV, GOSI ve Suudileştirme belgeleriniz; finansal tablolarınız; benzer işler için referanslarınız ve çoğu zaman ISO belgeli kalite ve güvenlik yönetim sistemleriniz istenir. Pek çok kategori fiilen bir Suudi şirketi gerektirir.']
                },
                {
                    h: 'Yerel katkı',
                    p: ['Yerel katkı önemli bir etken hâline geldi. Aramco’nun Krallık içi toplam katma değer programı (IKTVA) ile ulusal yerel katkı ve kamu alım kuralları gibi programlar, bir tedarikçinin Krallık’ta ne kadar değer yarattığını — Suudi çalışanlar, yerel harcama, üretim ve eğitim yoluyla — ölçer ve tekliflerin nasıl değerlendirildiğini etkileyebilir.']
                },
                {
                    h: 'Kamu alımları',
                    p: ['Kamu kuruluşları ihaleleri Etimad kamu alım platformu üzerinden yayımlar ve sözleşmeleri orada verir. Orada kayıt olmak ve şirketinizin kamu belgelerini geçerli tutmak, kamu sektörü işlerinin başlangıç noktasıdır.']
                }
            ],
            services: ['vendor-registration', 'iso-certification', 'company-formation']
        },

        'expo-2030-riyadh': {
            title: 'Expo 2030 Riyad: yabancı işletmeler için anlamı',
            description: 'Riyad, Dünya Expo 2030’a ev sahipliği yapacak. Yükleniciler, tedarikçiler ve hizmet sağlayıcılar için neden önemli olduğu ve işinizi erkenden nasıl konumlandıracağınız.',
            category: 'opportunities',
            type: 'explainer',
            updated: '2026-11-30',
            featured: true,
            keyPoints: [
                'Riyad, Ekim 2030’dan Mart 2031’e kadar sürmesi planlanan Dünya Expo 2030’a ev sahipliği yapacak.',
                'Hazırlıklar inşaat, konaklama, ulaşım, teknoloji ve hizmetlerde talebi artırıyor.',
                'Fırsatların çoğu tedarikçi kaydı ve ön yeterlilik üzerinden gelir.',
                'Erken kurulan şirketler rekabet için daha iyi konumdadır.'
            ],
            sections: [
                {
                    h: 'Etkinlik',
                    p: ['Kasım 2023’te Riyad, Dünya Expo 2030’a ev sahipliği yapmak üzere seçildi. Ekim 2030’dan Mart 2031’e kadar planlanan altı aylık etkinliğin katılımcı ülkeleri, kuruluşları ve milyonlarca ziyareti başkente getirmesi bekleniyor; özel bir Expo alanı ve onu destekleyecek altyapı ile.']
                },
                {
                    h: 'Fırsatlar nerede',
                    p: ['Bu ölçekte bir etkinlik pek çok tedarik zincirinde talep yaratır, örneğin:'],
                    list: [
                        'İnşaat, mühendislik ve proje yönetimi',
                        'Konaklama, yiyecek-içecek ve etkinlikler',
                        'Ulaşım, lojistik ve mobilite',
                        'Teknoloji, güvenlik ve akıllı şehir hizmetleri',
                        'Tesis yönetimi ve bakım',
                        'Profesyonel, yaratıcı ve pazarlama hizmetleri'
                    ]
                },
                {
                    h: 'İşler nasıl verilir',
                    p: ['Fırsatlar Expo organizatörleri, kamu kuruluşları ve onlar için çalışan geliştiriciler, yükleniciler ve işletmeciler üzerinden gelecek. Çoğu kayıt ve ön yeterlilik gerektirecek ve pek çoğu Suudi varlığı ve güçlü yerel katkısı olan tedarikçileri tercih edecek.']
                },
                {
                    h: 'Erken konumlanmak',
                    p: ['Büyük programlar ilk paketleri etkinlikten yıllar önce verir. Hâlihazırda lisanslı bir Suudi şirketi, geçerli belgeleri ve tedarikçi kayıtları olan şirketler fırsatlar ortaya çıktığında yanıt verebilir; bir ihale yayımlandıktan sonra kurulmaya başlayanlar ise çoğu zaman süreyi çok kısa bulur.']
                }
            ],
            services: ['market-entry-consulting', 'vendor-registration', 'company-formation']
        },

        'fifa-world-cup-2034': {
            title: 'Suudi Arabistan’da 2034 FIFA Dünya Kupası: şimdi girmenin gerekçesi',
            description: 'Suudi Arabistan 2034 FIFA Dünya Kupası’na ev sahipliği yapacak. Turnuvanın ve hazırlıklarının yabancı işletmeler için anlamı ve zamanlamanın neden önemli olduğu.',
            category: 'opportunities',
            type: 'explainer',
            updated: '2026-11-30',
            keyPoints: [
                'FIFA, Aralık 2024’te Suudi Arabistan’ı 2034 Dünya Kupası’nın ev sahibi olarak onayladı.',
                'Hazırlıklar birkaç ev sahibi şehirde stadyumları, ulaşımı, konaklamayı ve şehir altyapısını kapsıyor.',
                'Talep inşaat, hizmetler, teknoloji, turizm ve spora yayılacak.',
                'Fırsatlar, Krallık’ta zaten kayıtlı ve var olan tedarikçileri öne çıkarır.'
            ],
            sections: [
                {
                    h: 'Turnuva',
                    p: ['Aralık 2024’te FIFA, Suudi Arabistan’ı 2034 Dünya Kupası’nın ev sahibi olarak onayladı. Maçların Riyad ve Cidde dahil birkaç ev sahibi şehirde, yeni ve yenilenmiş stadyumlar ve destekleyici altyapıyla oynanması planlanıyor.']
                },
                {
                    h: 'On yıllık bir hazırlık',
                    p: ['Turnuva, Expo 2030 ve daha geniş Vizyon 2030 programıyla yan yana duruyor; bu nedenle pek çok yatırım örtüşüyor: havalimanları, ulaşım bağlantıları, oteller, eğlence mekânları ve şehir hizmetleri. Tedarikçiler için bu, tek bir zirve yerine uzun bir iş akışı anlamına gelir.']
                },
                {
                    h: 'İzlenmesi gereken sektörler',
                    p: ['Talebin en güçlü olması beklenen alanlar:'],
                    list: [
                        'Stadyum ve mekân inşaatı, mühendisliği ve iç donanımı',
                        'Konaklama, turizm ve etkinlik hizmetleri',
                        'Ulaşım, lojistik ve kalabalık yönetimi',
                        'Güvenlik, teknoloji ve yayıncılık',
                        'Spor hizmetleri, eğitim ve akademiler',
                        'Tesis yönetimi ve sürdürülebilirlik hizmetleri'
                    ]
                },
                {
                    h: 'Zamanlama neden önemli',
                    p: ['Diğer büyük programlarda olduğu gibi alıcılar kayıtlı ve ön yeterliliği onaylanmış tedarikçilere güvenecek — ve ilk paketler yıllar önceden verilecek. Lisanslı bir Suudi şirketi, doğru belgeler ve bir yerel katkı planı, ihaleler açıldığında rekabet edebilecek konuma gelmenizi sağlar.']
                }
            ],
            services: ['market-entry-consulting', 'vendor-registration', 'iso-certification']
        }
    }
};

export default withPublicationDates(content, 'updated', RESOURCE_PUBLICATION_DATES);
