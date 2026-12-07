export const IMMIGRATION_DESTINATIONS = {
    'united-states': { iso: 'US', sources: ['https://travel.state.gov/content/travel/en/us-visas/employment.html', 'https://travel.state.gov/content/travel/en/us-visas/immigrate.html'] },
    'united-kingdom': { iso: 'GB', sources: ['https://www.gov.uk/browse/visas-immigration'] },
    canada: { iso: 'CA', sources: ['https://www.canada.ca/en/services/immigration-citizenship.html'] },
    'saudi-arabia': { iso: 'SA', sources: ['https://www.hrsd.gov.sa/en/%D8%AA%D9%88%D8%B8%D9%8A%D9%81-%D8%BA%D9%8A%D8%B1-%D8%A7%D9%84%D8%B3%D8%B9%D9%88%D8%AF%D9%8A%D9%8A%D9%86', 'https://pr.gov.sa/'] },
    turkiye: { iso: 'TR', sources: ['https://en.goc.gov.tr/residence-permit-types', 'https://www.csgb.gov.tr/en/frequently-asked-questions/directorate-general-of-international-labour-force/work-permit/'] }
};

export const IMMIGRATION_SLUGS = Object.keys(IMMIGRATION_DESTINATIONS);

const copy = {
    en: {
        label: 'Immigration',
        title: 'Immigration and global mobility',
        lead: 'Plan a move abroad for yourself, your family or your team. Explore visa, work and residence options in the US, the UK, Canada, Saudi Arabia and Türkiye.',
        destinations: 'Explore by destination',
        guidance: 'What to discuss with an adviser',
        official: 'Official guidance',
        roleTitle: 'How BizPath can help',
        role: 'Tell us where you plan to move, why you’re moving and when you hope to begin. BizPath can help organise the next steps and coordinate with authorised immigration professionals where available. They assess eligibility and provide regulated advice. The relevant government authority decides the outcome.',
        contact: 'Discuss your immigration plans',
        enquiry: 'Tell us the purpose of your move and who needs to relocate. Keep passport numbers and other sensitive details out of the enquiry.',
        countries: {
            'united-states': ['United States', 'Explore US work visas, intracompany transfers and employment- or family-based immigration, and plan the move alongside your business.', 'Start by clarifying whether the move is temporary or permanent. For a work-related move, discuss the proposed role, the relationship between the overseas and U.S. companies, and whether an employer or petitioner will be involved. An adviser can explain how the route affects accompanying family members.', ['U.S. Department of State · Employment visas', 'U.S. Department of State · Immigrant visas']],
            'united-kingdom': ['United Kingdom', 'Explore sponsored work, Global Business Mobility and family routes to the United Kingdom, and plan a move that fits your business and family.', 'For a work assignment, confirm which organisation would employ or sponsor the applicant and whether the role is part of an overseas transfer. If family members plan to travel, check whether the proposed route allows dependants and how it may affect longer-term plans.', ['GOV.UK · Visas and immigration']],
            canada: ['Canada', 'Explore Canadian work permits, Express Entry and provincial nominee programmes, intra-company transfers and family sponsorship.', 'Clarify whether you intend to work in Canada temporarily or pursue permanent residence. An authorised professional can help you understand how your occupation, work history, language results, intended province and any Canadian job offer may affect the options worth exploring.', ['Immigration, Refugees and Citizenship Canada']],
            'saudi-arabia': ['Saudi Arabia', 'Explore Saudi work visas, iqama residency, family visas and Premium Residency, and plan your move to the Kingdom alongside your company setup.', 'Discuss who will employ the applicant, what work they will perform and which documents the employer will need. If you are considering Premium Residency or relocating family members, ask which requirements apply to your circumstances and how they affect the order of the steps.', ['HRSD · Employment of non-Saudis', 'Saudi Premium Residency Center']],
            turkiye: ['Türkiye', 'Explore Turkish residence and work permits, how applications are made through e-İkamet and what company owners need to work in Türkiye.', 'Clarify the purpose and expected length of your stay, whether you will take up employment and whether family members will accompany you. Work and residence permissions serve different purposes. Discuss which permissions your plans require and when to apply or renew.', ['Presidency of Migration Management · Residence permits', 'Ministry of Labour and Social Security · Work permits']]
        }
    },
    ar: {
        label: 'الهجرة',
        title: 'الهجرة والتنقّل الدولي',
        lead: 'خطّط للانتقال إلى الخارج لك أو لأسرتك أو لفريق عملك. تعرّف على خيارات التأشيرات والعمل والإقامة في أمريكا وبريطانيا وكندا والسعودية وتركيا.',
        destinations: 'استكشف الخيارات حسب الوجهة',
        guidance: 'ما الذي تناقشه مع المستشار؟',
        official: 'المصادر الرسمية',
        roleTitle: 'كيف تساعدك BizPath؟',
        role: 'أخبرنا بوجهتك وسبب انتقالك والموعد الذي تستهدفه. تساعدك BizPath في ترتيب الخطوات والتنسيق مع مختصين مخوّلين في شؤون الهجرة عند توفّرهم. يتولى هؤلاء تقييم الأهلية وتقديم المشورة الخاضعة للتنظيم، ويعود القرار النهائي إلى الجهة الحكومية المختصة.',
        contact: 'ناقش خطط الهجرة معنا',
        enquiry: 'اذكر سبب الانتقال ومن سيصاحبك. يُرجى عدم إدراج أرقام جوازات السفر أو غيرها من البيانات الحساسة في الاستفسار.',
        countries: {
            'united-states': ['الولايات المتحدة', 'تعرّف على تأشيرات العمل في الولايات المتحدة والنقل داخل الشركة والهجرة على أساس العمل أو الأسرة، وخطّط للانتقال بالتوازي مع أعمالك.', 'حدّد ما إذا كان الانتقال مؤقتاً أم دائماً. وللانتقال للعمل، ناقش طبيعة الوظيفة والعلاقة بين الشركة خارج الولايات المتحدة والشركة الأمريكية ودور صاحب العمل أو مقدّم الالتماس. اسأل المستشار عن وضع أفراد الأسرة المرافقين.', ['وزارة الخارجية الأمريكية · تأشيرات العمل', 'وزارة الخارجية الأمريكية · تأشيرات الهجرة']],
            'united-kingdom': ['المملكة المتحدة', 'تعرّف على مسارات العمل برعاية صاحب عمل والتنقّل المهني العالمي ولمّ الشمل العائلي في بريطانيا، وخطّط لانتقال يناسب أعمالك وأسرتك.', 'تحقّق من الجهة التي ستوظّف المتقدّم أو ترعاه، وما إذا كان تكليف العمل جزءاً من نقل دولي. إذا كانت الأسرة ستنتقل أيضاً، تحقّق من إمكانية اصطحاب المعالين وأثر المسار في الخطط طويلة الأجل.', ['الحكومة البريطانية · التأشيرات والهجرة']],
            canada: ['كندا', 'تعرّف على تصاريح العمل في كندا، وبرنامج Express Entry وبرامج ترشيح المقاطعات، والنقل داخل الشركة، وكفالة أفراد الأسرة.', 'حدّد ما إذا كنت تنوي العمل مؤقتاً أم تسعى إلى الإقامة الدائمة. يمكن للمختص المخوّل توضيح أثر المهنة والخبرة ونتائج اختبارات اللغة والمقاطعة المقصودة وأي عرض عمل كندي على الخيارات المتاحة.', ['وزارة الهجرة واللاجئين والمواطنة الكندية']],
            'saudi-arabia': ['السعودية', 'تعرّف على تأشيرات العمل والإقامة وتأشيرات الأسرة والإقامة المميزة في السعودية، وخطّط لانتقالك إلى المملكة بالتوازي مع تأسيس شركتك.', 'ناقش جهة التوظيف وطبيعة العمل والمستندات التي يحتاجها صاحب العمل. إذا كنت تدرس الإقامة المميزة أو انتقال أسرتك، فتحقّق من المتطلبات لحالتك ومن ترتيب الخطوات.', ['وزارة الموارد البشرية والتنمية الاجتماعية · توظيف غير السعوديين', 'مركز الإقامة المميزة']],
            turkiye: ['تركيا', 'تعرّف على تصاريح الإقامة والعمل في تركيا، وطريقة التقديم عبر نظام e-İkamet، وما يحتاجه ملّاك الشركات للعمل في تركيا.', 'حدّد الغرض من الإقامة ومدتها المتوقعة، وما إذا كنت ستعمل أو تصطحب أسرتك. يختلف الغرض من تصريح العمل عن تصريح الإقامة. ناقش التصاريح التي تحتاجها ومواعيد طلبها وتجديدها.', ['رئاسة إدارة الهجرة · تصاريح الإقامة', 'وزارة العمل والضمان الاجتماعي · تصاريح العمل']]
        }
    },
    tr: {
        label: 'Göçmenlik',
        title: 'Göçmenlik ve uluslararası mobilite',
        lead: 'Siz, aileniz veya ekibiniz için yurt dışına taşınmayı planlayın. ABD, İngiltere, Kanada, Suudi Arabistan ve Türkiye’de vize, çalışma ve ikamet seçenekleri.',
        destinations: 'Ülkelere göre seçenekler',
        guidance: 'Danışmanla görüşülecek konular',
        official: 'Resmî kaynaklar',
        roleTitle: 'BizPath nasıl yardımcı olur?',
        role: 'Hangi ülkeye, ne amaçla ve ne zaman taşınmayı planladığınızı paylaşın. BizPath sonraki adımları planlamanıza ve uygun olduğunda yetkili göçmenlik uzmanlarıyla iletişim kurmanıza yardımcı olur. Uygunluk değerlendirmesini ve mevzuata tabi danışmanlığı bu uzmanlar yapar. Kararı ilgili kamu kurumu verir.',
        contact: 'Taşınma planınızı görüşün',
        enquiry: 'Taşınma amacınızı ve kimlerin taşınacağını belirtin. Başvurunuza pasaport numarası veya başka hassas bilgiler eklemeyin.',
        countries: {
            'united-states': ['Amerika Birleşik Devletleri', 'ABD çalışma vizelerini, şirket içi transferleri ve istihdam veya aile temelli göç seçeneklerini inceleyin; taşınmayı işinizle birlikte planlayın.', 'Taşınmanın geçici mi kalıcı mı olacağını belirleyin. İş için taşınıyorsanız görevin kapsamını, yurt dışındaki şirketle ABD’deki şirket arasındaki ilişkiyi ve işverenin veya dilekçeyi sunacak tarafın rolünü görüşün. Aile üyelerinin durumunu danışmanınızla değerlendirin.', ['ABD Dışişleri Bakanlığı · Çalışma vizeleri', 'ABD Dışişleri Bakanlığı · Göçmen vizeleri']],
            'united-kingdom': ['Birleşik Krallık', 'Birleşik Krallık’a sponsorlu çalışma, Global Business Mobility ve aile vizesi seçeneklerini inceleyin; işinize ve ailenize uygun bir taşınma planlayın.', 'Başvuru sahibini kimin işe alacağını veya destekleyeceğini ve görevin bir uluslararası transfer olup olmadığını belirleyin. Aile üyeleri de taşınacaksa, ilgili yolun aile üyelerini kapsayıp kapsamadığını ve uzun vadeli planlara etkisini görüşün.', ['GOV.UK · Vizeler ve göçmenlik']],
            canada: ['Kanada', 'Kanada çalışma izinlerini, Express Entry ve eyalet aday programlarını, şirket içi transferleri ve aile sponsorluğunu inceleyin.', 'Kanada’da geçici olarak mı çalışmak istediğinizi, yoksa kalıcı oturum mu hedeflediğinizi netleştirin. Yetkili bir uzman, mesleğinizin, deneyiminizin, dil sınavı sonuçlarınızın, hedef eyaletinizin ve varsa iş teklifinizin seçeneklerinizi nasıl etkileyebileceğini açıklayabilir.', ['Kanada Göçmenlik, Mülteciler ve Vatandaşlık Kurumu']],
            'saudi-arabia': ['Suudi Arabistan', 'Suudi çalışma vizelerini, iqama, aile vizeleri ve Premium İkamet seçeneklerini inceleyin; Krallık’a taşınmanızı şirket kuruluşunuzla birlikte planlayın.', 'İşvereni, yapılacak işi ve işverenin ihtiyaç duyacağı belgeleri belirleyin. Premium Residency veya aile üyelerinin taşınması gündemdeyse, durumunuza uygun koşulları ve işlemlerin sırasını görüşün.', ['İnsan Kaynakları ve Sosyal Kalkınma Bakanlığı · Yabancıların istihdamı', 'Suudi Arabistan Premium Residency Merkezi']],
            turkiye: ['Türkiye', 'Türkiye’de ikamet ve çalışma izinlerini, e-İkamet üzerinden başvuruyu ve şirket sahiplerinin Türkiye’de çalışmak için nelere ihtiyaç duyduğunu inceleyin.', 'Kalış amacınızı, beklenen süreyi, çalışıp çalışmayacağınızı ve aile üyelerinin size eşlik edip etmeyeceğini belirleyin. İkamet ve çalışma izinleri farklı amaçlara hizmet eder. Hangi izinlere ihtiyaç duyduğunuzu, başvuru ve yenileme zamanlarını görüşün.', ['Göç İdaresi Başkanlığı · İkamet izni türleri', 'Çalışma ve Sosyal Güvenlik Bakanlığı · Çalışma izinleri']]
        }
    }
};

const countryTitles = {
    en: (name) => `${name} immigration`,
    ar: (name) => `الهجرة إلى ${name}`,
    tr: (name) => `${name} için göçmenlik`
};

export function immigrationCopy(lang) {
    const { countries, ...base } = copy[lang];
    return {
        ...base,
        countries: Object.fromEntries(IMMIGRATION_SLUGS.map((slug) => {
            const [name, description, details, labels] = countries[slug];
            return [slug, {
                slug,
                name,
                title: countryTitles[lang](name),
                description,
                details,
                sources: IMMIGRATION_DESTINATIONS[slug].sources.map((url, index) => ({ url, label: labels[index] }))
            }];
        }))
    };
}
