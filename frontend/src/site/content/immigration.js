// Immigration destinations: the short copy every page needs (navigation, home section, contact form,
// SEO titles and official sources). The long country guides live in immigration.{lang}.js, loaded
// only on the immigration pages (see ../lazyContent.js).
export const IMMIGRATION_DESTINATIONS = {
    'united-states': {
        iso: 'US',
        code: 'USA',
        accent: '#8FAED6',
        sources: [
            'https://travel.state.gov/content/travel/en/us-visas/employment.html',
            'https://travel.state.gov/content/travel/en/us-visas/immigrate.html',
            'https://www.uscis.gov/working-in-the-united-states',
            'https://www.uscis.gov/green-card',
            'https://esta.cbp.dhs.gov/',
            'https://www.uscis.gov/scams-fraud-and-misconduct/avoid-scams/legal-services'
        ]
    },
    'united-kingdom': {
        iso: 'GB',
        code: 'UK',
        accent: '#7E95F0',
        sources: [
            'https://www.gov.uk/browse/visas-immigration',
            'https://www.gov.uk/skilled-worker-visa',
            'https://www.gov.uk/uk-expansion-worker-visa',
            'https://www.gov.uk/innovator-founder-visa',
            'https://www.gov.uk/uk-family-visa',
            'https://www.gov.uk/find-an-immigration-adviser'
        ]
    },
    canada: {
        iso: 'CA',
        code: 'CAN',
        accent: '#E0605A',
        sources: [
            'https://www.canada.ca/en/services/immigration-citizenship.html',
            'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry.html',
            'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/provincial-nominees.html',
            'https://www.canada.ca/en/immigration-refugees-citizenship/services/work-canada.html',
            'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/family-sponsorship.html',
            'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigration-citizenship-representative.html'
        ]
    },
    'saudi-arabia': {
        iso: 'SA',
        code: 'KSA',
        accent: '#2FB386',
        sources: [
            'https://www.hrsd.gov.sa/en/%D8%AA%D9%88%D8%B8%D9%8A%D9%81-%D8%BA%D9%8A%D8%B1-%D8%A7%D9%84%D8%B3%D8%B9%D9%88%D8%AF%D9%8A%D9%8A%D9%86',
            'https://pr.gov.sa/',
            'https://qiwa.sa/',
            'https://muqeem.sa/',
            'https://www.absher.sa/',
            'https://visa.mofa.gov.sa/'
        ]
    },
    turkiye: {
        iso: 'TR',
        code: 'TUR',
        accent: '#E58A6E',
        sources: [
            'https://en.goc.gov.tr/residence-permit-types',
            'https://www.csgb.gov.tr/en/frequently-asked-questions/directorate-general-of-international-labour-force/work-permit/',
            'https://en.goc.gov.tr/',
            'https://www.evisa.gov.tr/',
            'https://www.nvi.gov.tr/',
            'https://www.invest.gov.tr/en/'
        ]
    }
};

export const IMMIGRATION_SLUGS = Object.keys(IMMIGRATION_DESTINATIONS);

const copy = {
    en: {
        label: 'Immigration',
        title: 'Immigration and global mobility',
        metaTitle: 'Immigration & visas: US, UK, Canada, KSA, Türkiye',
        lead: 'Plan a move abroad for yourself, your family or your team. Explore visa, work and residence options in the US, the UK, Canada, Saudi Arabia and Türkiye.',
        destinations: 'Explore by destination',
        guidance: 'Before you speak to an adviser',
        official: 'Official sources',
        roleTitle: 'How BizPath can help',
        role: 'Tell us where you plan to move, why you’re moving and when you hope to begin. BizPath can help organise the next steps and coordinate with authorised immigration professionals where available. They assess eligibility and provide regulated advice. The relevant government authority decides the outcome.',
        contact: 'Discuss your immigration plans',
        enquiry: 'Tell us the purpose of your move and who needs to relocate. Keep passport numbers and other sensitive details out of the enquiry.',
        explore: 'Read the guide',
        allGuides: 'All immigration guides',
        menuIntro: 'Visa, work and residence guides for the United States, the United Kingdom, Canada, Saudi Arabia and Türkiye.',
        menuLabels: { destinations: 'By destination', plan: 'Plan your move', related: 'Related services' },
        menuPlan: { audiences: 'Who we help', routes: 'Route types explained', process: 'How it works', advice: 'Regulated advice' },
        tile: { label: 'Immigration enquiry', title: 'Plan your move *with confidence*', text: 'Tell us where you are moving and why. We’ll organise the next steps with authorised professionals.', cta: 'Start an enquiry' },
        home: {
            eyebrow: 'Immigration',
            title: 'Move your *people*, not just your company',
            lead: 'Visa, work and residence guides for the US, the UK, Canada, Saudi Arabia and Türkiye.',
            cta: 'Explore immigration guides'
        },
        countries: {
            'united-states': {
                name: 'United States',
                metaTitle: 'US immigration: work visas, green cards & more',
                menu: 'Work visas, transfers and green cards',
                description: 'Explore US work visas, intracompany transfers and employment- or family-based immigration, and plan the move alongside your business.',
                details: 'Start by clarifying whether the move is temporary or permanent. For a work-related move, discuss the proposed role, the relationship between the overseas and U.S. companies, and whether an employer or petitioner will be involved. An adviser can explain how the route affects accompanying family members.',
                sources: ['U.S. Department of State · Employment visas', 'U.S. Department of State · Immigrant visas', 'USCIS · Working in the United States', 'USCIS · Green card', 'CBP · ESTA travel authorisation', 'USCIS · Finding legal services']
            },
            'united-kingdom': {
                name: 'United Kingdom',
                metaTitle: 'UK immigration: work, business & family visas',
                menu: 'Skilled Worker, expansion and family',
                description: 'Explore sponsored work, Global Business Mobility and family routes to the United Kingdom, and plan a move that fits your business and family.',
                details: 'For a work assignment, confirm which organisation would employ or sponsor the applicant and whether the role is part of an overseas transfer. If family members plan to travel, check whether the proposed route allows dependants and how it may affect longer-term plans.',
                sources: ['GOV.UK · Visas and immigration', 'GOV.UK · Skilled Worker visa', 'GOV.UK · UK Expansion Worker visa', 'GOV.UK · Innovator Founder visa', 'GOV.UK · Family visas', 'GOV.UK · Find an immigration adviser']
            },
            canada: {
                name: 'Canada',
                metaTitle: 'Canada immigration: Express Entry & work permits',
                menu: 'Express Entry, PNP and work permits',
                description: 'Explore Canadian work permits, Express Entry and provincial nominee programmes, intra-company transfers and family sponsorship.',
                details: 'Clarify whether you intend to work in Canada temporarily or pursue permanent residence. An authorised professional can help you understand how your occupation, work history, language results, intended province and any Canadian job offer may affect the options worth exploring.',
                sources: ['Immigration, Refugees and Citizenship Canada', 'IRCC · Express Entry', 'IRCC · Provincial nominees', 'IRCC · Work in Canada', 'IRCC · Family sponsorship', 'IRCC · Using a representative']
            },
            'saudi-arabia': {
                name: 'Saudi Arabia',
                metaTitle: 'Saudi immigration: work visas, iqama & residency',
                menu: 'Work visas, iqama and Premium Residency',
                description: 'Explore Saudi work visas, iqama residency, family visas and Premium Residency, and plan your move to the Kingdom alongside your company setup.',
                details: 'Discuss who will employ the applicant, what work they will perform and which documents the employer will need. If you are considering Premium Residency or relocating family members, ask which requirements apply to your circumstances and how they affect the order of the steps.',
                sources: ['HRSD · Employment of non-Saudis', 'Saudi Premium Residency Center', 'Qiwa · Labour services platform', 'Muqeem · Residency services', 'Absher · Ministry of Interior e-services', 'Ministry of Foreign Affairs · Visa platform']
            },
            turkiye: {
                name: 'Türkiye',
                metaTitle: 'Türkiye immigration: residence & work permits',
                menu: 'Residence and work permits',
                description: 'Explore Turkish residence and work permits, how applications are made through e-İkamet and what company owners need to work in Türkiye.',
                details: 'Clarify the purpose and expected length of your stay, whether you will take up employment and whether family members will accompany you. Work and residence permissions serve different purposes. Discuss which permissions your plans require and when to apply or renew.',
                sources: ['Presidency of Migration Management · Residence permits', 'Ministry of Labour and Social Security · Work permits', 'Presidency of Migration Management', 'Republic of Türkiye · e-Visa', 'General Directorate of Population and Citizenship Affairs', 'Invest in Türkiye']
            }
        }
    },
    ar: {
        label: 'الهجرة',
        title: 'الهجرة والتنقّل الدولي',
        metaTitle: 'الهجرة والتأشيرات: أمريكا وبريطانيا وكندا وغيرها',
        lead: 'خطّط للانتقال إلى الخارج لك أو لأسرتك أو لفريق عملك. تعرّف على خيارات التأشيرات والعمل والإقامة في أمريكا وبريطانيا وكندا والسعودية وتركيا.',
        destinations: 'استكشف الخيارات حسب الوجهة',
        guidance: 'قبل التحدّث إلى المستشار',
        official: 'المصادر الرسمية',
        roleTitle: 'كيف تساعدك BizPath؟',
        role: 'أخبرنا بوجهتك وسبب انتقالك والموعد الذي تستهدفه. تساعدك BizPath في ترتيب الخطوات والتنسيق مع مختصين مخوّلين في شؤون الهجرة عند توفّرهم. يتولى هؤلاء تقييم الأهلية وتقديم المشورة الخاضعة للتنظيم، ويعود القرار النهائي إلى الجهة الحكومية المختصة.',
        contact: 'ناقش خطط الهجرة معنا',
        enquiry: 'اذكر سبب الانتقال ومن سيصاحبك. يُرجى عدم إدراج أرقام جوازات السفر أو غيرها من البيانات الحساسة في الاستفسار.',
        explore: 'اقرأ الدليل',
        allGuides: 'جميع أدلة الهجرة',
        menuIntro: 'أدلة التأشيرات والعمل والإقامة في الولايات المتحدة والمملكة المتحدة وكندا والسعودية وتركيا.',
        menuLabels: { destinations: 'حسب الوجهة', plan: 'خطّط لانتقالك', related: 'خدمات ذات صلة' },
        menuPlan: { audiences: 'من نخدم', routes: 'أنواع المسارات', process: 'آلية العمل', advice: 'المشورة المنظّمة' },
        tile: { label: 'استفسار هجرة', title: 'خطّط لانتقالك *بثقة*', text: 'أخبرنا بوجهتك وسبب انتقالك، ونرتّب الخطوات التالية مع مختصين مخوّلين.', cta: 'ابدأ استفسارك' },
        home: {
            eyebrow: 'الهجرة',
            title: 'انقل *فريقك* لا شركتك فحسب',
            lead: 'أدلة للتأشيرات والعمل والإقامة في أمريكا وبريطانيا وكندا والسعودية وتركيا.',
            cta: 'استكشف أدلة الهجرة'
        },
        countries: {
            'united-states': {
                name: 'الولايات المتحدة',
                metaTitle: 'الهجرة إلى أمريكا: تأشيرات العمل والبطاقة الخضراء',
                menu: 'تأشيرات العمل والنقل والبطاقة الخضراء',
                description: 'تعرّف على تأشيرات العمل في الولايات المتحدة والنقل داخل الشركة والهجرة على أساس العمل أو الأسرة، وخطّط للانتقال بالتوازي مع أعمالك.',
                details: 'حدّد ما إذا كان الانتقال مؤقتاً أم دائماً. وللانتقال للعمل، ناقش طبيعة الوظيفة والعلاقة بين الشركة خارج الولايات المتحدة والشركة الأمريكية ودور صاحب العمل أو مقدّم الالتماس. اسأل المستشار عن وضع أفراد الأسرة المرافقين.',
                sources: ['وزارة الخارجية الأمريكية · تأشيرات العمل', 'وزارة الخارجية الأمريكية · تأشيرات الهجرة', 'دائرة الهجرة والجنسية (USCIS) · العمل في الولايات المتحدة', 'USCIS · البطاقة الخضراء', 'الجمارك وحماية الحدود · تصريح السفر ESTA', 'USCIS · العثور على خدمات قانونية']
            },
            'united-kingdom': {
                name: 'المملكة المتحدة',
                metaTitle: 'الهجرة إلى بريطانيا: تأشيرات العمل والأسرة',
                menu: 'العامل الماهر والتوسّع والأسرة',
                description: 'تعرّف على مسارات العمل برعاية صاحب عمل والتنقّل المهني العالمي ولمّ الشمل العائلي في بريطانيا، وخطّط لانتقال يناسب أعمالك وأسرتك.',
                details: 'تحقّق من الجهة التي ستوظّف المتقدّم أو ترعاه، وما إذا كان تكليف العمل جزءاً من نقل دولي. إذا كانت الأسرة ستنتقل أيضاً، تحقّق من إمكانية اصطحاب المعالين وأثر المسار في الخطط طويلة الأجل.',
                sources: ['الحكومة البريطانية · التأشيرات والهجرة', 'GOV.UK · تأشيرة العامل الماهر', 'GOV.UK · تأشيرة UK Expansion Worker', 'GOV.UK · تأشيرة Innovator Founder', 'GOV.UK · تأشيرات الأسرة', 'GOV.UK · العثور على مستشار هجرة']
            },
            canada: {
                name: 'كندا',
                metaTitle: 'الهجرة إلى كندا: Express Entry وتصاريح العمل',
                menu: 'Express Entry وبرامج المقاطعات وتصاريح العمل',
                description: 'تعرّف على تصاريح العمل في كندا، وبرنامج Express Entry وبرامج ترشيح المقاطعات، والنقل داخل الشركة، وكفالة أفراد الأسرة.',
                details: 'حدّد ما إذا كنت تنوي العمل مؤقتاً أم تسعى إلى الإقامة الدائمة. يمكن للمختص المخوّل توضيح أثر المهنة والخبرة ونتائج اختبارات اللغة والمقاطعة المقصودة وأي عرض عمل كندي على الخيارات المتاحة.',
                sources: ['وزارة الهجرة واللاجئين والمواطنة الكندية', 'IRCC · نظام Express Entry', 'IRCC · برامج ترشيح المقاطعات', 'IRCC · العمل في كندا', 'IRCC · كفالة أفراد الأسرة', 'IRCC · الاستعانة بممثل مخوّل']
            },
            'saudi-arabia': {
                name: 'السعودية',
                metaTitle: 'العمل في السعودية: التأشيرات والإقامة المميزة',
                menu: 'تأشيرات العمل والإقامة والإقامة المميزة',
                description: 'تعرّف على تأشيرات العمل والإقامة وتأشيرات الأسرة والإقامة المميزة في السعودية، وخطّط لانتقالك إلى المملكة بالتوازي مع تأسيس شركتك.',
                details: 'ناقش جهة التوظيف وطبيعة العمل والمستندات التي يحتاجها صاحب العمل. إذا كنت تدرس الإقامة المميزة أو انتقال أسرتك، فتحقّق من المتطلبات لحالتك ومن ترتيب الخطوات.',
                sources: ['وزارة الموارد البشرية والتنمية الاجتماعية · توظيف غير السعوديين', 'مركز الإقامة المميزة', 'منصة قوى', 'منصة مقيم', 'أبشر · خدمات وزارة الداخلية', 'وزارة الخارجية · منصة التأشيرات']
            },
            turkiye: {
                name: 'تركيا',
                metaTitle: 'الإقامة والعمل في تركيا: التصاريح والخطوات',
                menu: 'تصاريح الإقامة والعمل',
                description: 'تعرّف على تصاريح الإقامة والعمل في تركيا، وطريقة التقديم عبر نظام e-İkamet، وما يحتاجه ملّاك الشركات للعمل في تركيا.',
                details: 'حدّد الغرض من الإقامة ومدتها المتوقعة، وما إذا كنت ستعمل أو تصطحب أسرتك. يختلف الغرض من تصريح العمل عن تصريح الإقامة. ناقش التصاريح التي تحتاجها ومواعيد طلبها وتجديدها.',
                sources: ['رئاسة إدارة الهجرة · تصاريح الإقامة', 'وزارة العمل والضمان الاجتماعي · تصاريح العمل', 'رئاسة إدارة الهجرة', 'جمهورية تركيا · التأشيرة الإلكترونية', 'المديرية العامة لشؤون السكان والجنسية', 'مكتب الاستثمار التركي']
            }
        }
    },
    tr: {
        label: 'Göçmenlik',
        title: 'Göçmenlik ve uluslararası mobilite',
        metaTitle: 'Göç ve vize: ABD, İngiltere, Kanada ve dahası',
        lead: 'Siz, aileniz veya ekibiniz için yurt dışına taşınmayı planlayın. ABD, İngiltere, Kanada, Suudi Arabistan ve Türkiye’de vize, çalışma ve ikamet seçenekleri.',
        destinations: 'Ülkelere göre seçenekler',
        guidance: 'Danışmanla görüşmeden önce',
        official: 'Resmî kaynaklar',
        roleTitle: 'BizPath nasıl yardımcı olur?',
        role: 'Hangi ülkeye, ne amaçla ve ne zaman taşınmayı planladığınızı paylaşın. BizPath sonraki adımları planlamanıza ve uygun olduğunda yetkili göçmenlik uzmanlarıyla iletişim kurmanıza yardımcı olur. Uygunluk değerlendirmesini ve mevzuata tabi danışmanlığı bu uzmanlar yapar. Kararı ilgili kamu kurumu verir.',
        contact: 'Taşınma planınızı görüşün',
        enquiry: 'Taşınma amacınızı ve kimlerin taşınacağını belirtin. Başvurunuza pasaport numarası veya başka hassas bilgiler eklemeyin.',
        explore: 'Rehberi okuyun',
        allGuides: 'Tüm göçmenlik rehberleri',
        menuIntro: 'ABD, Birleşik Krallık, Kanada, Suudi Arabistan ve Türkiye için vize, çalışma ve ikamet rehberleri.',
        menuLabels: { destinations: 'Ülkelere göre', plan: 'Taşınmanızı planlayın', related: 'İlgili hizmetler' },
        menuPlan: { audiences: 'Kimlere yardımcı oluyoruz', routes: 'Göç yolları', process: 'Süreç nasıl işler', advice: 'Düzenlenmiş danışmanlık' },
        tile: { label: 'Göçmenlik talebi', title: 'Taşınmanızı *güvenle* planlayın', text: 'Nereye ve neden taşındığınızı paylaşın; sonraki adımları yetkili uzmanlarla birlikte planlayalım.', cta: 'Talep oluşturun' },
        home: {
            eyebrow: 'Göçmenlik',
            title: 'Yalnızca şirketinizi değil, *ekibinizi* de taşıyın',
            lead: 'ABD, İngiltere, Kanada, Suudi Arabistan ve Türkiye için vize, çalışma ve ikamet rehberleri.',
            cta: 'Göçmenlik rehberlerini inceleyin'
        },
        countries: {
            'united-states': {
                name: 'Amerika Birleşik Devletleri',
                metaTitle: 'ABD göçmenlik: çalışma vizeleri ve green card',
                menu: 'Çalışma vizeleri, transferler ve green card',
                description: 'ABD çalışma vizelerini, şirket içi transferleri ve istihdam veya aile temelli göç seçeneklerini inceleyin; taşınmayı işinizle birlikte planlayın.',
                details: 'Taşınmanın geçici mi kalıcı mı olacağını belirleyin. İş için taşınıyorsanız görevin kapsamını, yurt dışındaki şirketle ABD’deki şirket arasındaki ilişkiyi ve işverenin veya dilekçeyi sunacak tarafın rolünü görüşün. Aile üyelerinin durumunu danışmanınızla değerlendirin.',
                sources: ['ABD Dışişleri Bakanlığı · Çalışma vizeleri', 'ABD Dışişleri Bakanlığı · Göçmen vizeleri', 'USCIS · ABD’de çalışma', 'USCIS · Green card', 'CBP · ESTA seyahat izni', 'USCIS · Hukuki hizmet bulma']
            },
            'united-kingdom': {
                name: 'Birleşik Krallık',
                metaTitle: 'Birleşik Krallık vizeleri: çalışma, iş ve aile',
                menu: 'Skilled Worker, genişleme ve aile',
                description: 'Birleşik Krallık’a sponsorlu çalışma, Global Business Mobility ve aile vizesi seçeneklerini inceleyin; işinize ve ailenize uygun bir taşınma planlayın.',
                details: 'Başvuru sahibini kimin işe alacağını veya destekleyeceğini ve görevin bir uluslararası transfer olup olmadığını belirleyin. Aile üyeleri de taşınacaksa, ilgili yolun aile üyelerini kapsayıp kapsamadığını ve uzun vadeli planlara etkisini görüşün.',
                sources: ['GOV.UK · Vizeler ve göçmenlik', 'GOV.UK · Skilled Worker vizesi', 'GOV.UK · UK Expansion Worker vizesi', 'GOV.UK · Innovator Founder vizesi', 'GOV.UK · Aile vizeleri', 'GOV.UK · Göçmenlik danışmanı bulma']
            },
            canada: {
                name: 'Kanada',
                metaTitle: 'Kanada göçmenlik: Express Entry ve çalışma izni',
                menu: 'Express Entry, PNP ve çalışma izinleri',
                description: 'Kanada çalışma izinlerini, Express Entry ve eyalet aday programlarını, şirket içi transferleri ve aile sponsorluğunu inceleyin.',
                details: 'Kanada’da geçici olarak mı çalışmak istediğinizi, yoksa kalıcı oturum mu hedeflediğinizi netleştirin. Yetkili bir uzman, mesleğinizin, deneyiminizin, dil sınavı sonuçlarınızın, hedef eyaletinizin ve varsa iş teklifinizin seçeneklerinizi nasıl etkileyebileceğini açıklayabilir.',
                sources: ['Kanada Göçmenlik, Mülteciler ve Vatandaşlık Kurumu', 'IRCC · Express Entry', 'IRCC · Eyalet aday programları', 'IRCC · Kanada’da çalışma', 'IRCC · Aile sponsorluğu', 'IRCC · Temsilci kullanımı']
            },
            'saudi-arabia': {
                name: 'Suudi Arabistan',
                metaTitle: 'Suudi Arabistan çalışma vizesi, iqama ve ikamet',
                menu: 'Çalışma vizesi, iqama ve Premium Residency',
                description: 'Suudi çalışma vizelerini, iqama, aile vizeleri ve Premium İkamet seçeneklerini inceleyin; Krallık’a taşınmanızı şirket kuruluşunuzla birlikte planlayın.',
                details: 'İşvereni, yapılacak işi ve işverenin ihtiyaç duyacağı belgeleri belirleyin. Premium Residency veya aile üyelerinin taşınması gündemdeyse, durumunuza uygun koşulları ve işlemlerin sırasını görüşün.',
                sources: ['İnsan Kaynakları ve Sosyal Kalkınma Bakanlığı · Yabancıların istihdamı', 'Suudi Arabistan Premium Residency Merkezi', 'Qiwa · Çalışma hizmetleri platformu', 'Muqeem · İkamet hizmetleri', 'Absher · İçişleri Bakanlığı e-hizmetleri', 'Dışişleri Bakanlığı · Vize platformu']
            },
            turkiye: {
                name: 'Türkiye',
                metaTitle: 'Türkiye ikamet ve çalışma izni rehberi',
                menu: 'İkamet ve çalışma izinleri',
                description: 'Türkiye’de ikamet ve çalışma izinlerini, e-İkamet üzerinden başvuruyu ve şirket sahiplerinin Türkiye’de çalışmak için nelere ihtiyaç duyduğunu inceleyin.',
                details: 'Kalış amacınızı, beklenen süreyi, çalışıp çalışmayacağınızı ve aile üyelerinin size eşlik edip etmeyeceğini belirleyin. İkamet ve çalışma izinleri farklı amaçlara hizmet eder. Hangi izinlere ihtiyaç duyduğunuzu, başvuru ve yenileme zamanlarını görüşün.',
                sources: ['Göç İdaresi Başkanlığı · İkamet izni türleri', 'Çalışma ve Sosyal Güvenlik Bakanlığı · Çalışma izinleri', 'Göç İdaresi Başkanlığı', 'T.C. e-Vize', 'Nüfus ve Vatandaşlık İşleri Genel Müdürlüğü', 'Türkiye Yatırım Ofisi']
            }
        }
    }
};

const countryTitles = {
    en: (name) => `${name} immigration`,
    ar: (name) => `الهجرة إلى ${name}`,
    tr: (name) => `${name} için göçmenlik`
};

export function immigrationCopy(lang) {
    const { countries, metaTitle, ...base } = copy[lang];
    return {
        ...base,
        meta: { title: metaTitle, description: base.lead },
        countries: Object.fromEntries(IMMIGRATION_SLUGS.map((slug) => {
            const { sources, metaTitle: title, ...country } = countries[slug];
            return [slug, {
                slug,
                ...country,
                title: countryTitles[lang](country.name),
                meta: { title, description: country.description },
                sources: IMMIGRATION_DESTINATIONS[slug].sources.map((url, index) => ({ url, label: sources[index] }))
            }];
        }))
    };
}
