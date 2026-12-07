const references = {
    'united-states': ['resources/us-ein-for-founders-outside-the-us', 'https://www.irs.gov/instructions/i5472', 'https://www.fincen.gov/boi'],
    'united-kingdom': ['resources/uk-confirmation-statement-checklist', 'https://www.gov.uk/guidance/verifying-your-identity-for-companies-house', 'https://www.gov.uk/guidance/people-with-significant-control-pscs'],
    pakistan: ['resources/pakistan-ezfile-company-formation-checklist', 'https://archive.sbp.org.pk/epd/2026/FEC2.htm'],
    turkiye: ['resources/turkiye-company-formation-mersis-checklist', 'https://ticaret.gov.tr/ic-ticaret/sirketler/sirket-bilgiler'],
    'british-virgin-islands': ['news/bvi-beneficial-ownership-filings', 'https://www.bvifsc.vg/news/industry-updates/industry-circular-31-2026-guidance-completing-annual-financial-returns'],
    'saudi-arabia': ['news/saudi-nitaqat-wage-counting-2027', 'news/zatca-e-invoicing-wave-25', 'resources/saudi-commercial-registration-confirmation-2027', 'jurisdictions/saudi-arabia/regional-headquarters']
};

const copy = {
    en: {
        title: 'Key compliance points',
        'united-states': ['Plan for an EIN where needed and track filings in your formation state and any other state where you register. Foreign-owned businesses should check whether Form 5472 applies. FinCEN currently exempts U.S.-created entities from beneficial ownership information (BOI) reporting. Certain foreign entities registered to do business in the U.S. can still be in scope.', 'EIN guide', 'IRS · Form 5472', 'FinCEN · BOI reporting'],
        'united-kingdom': ['Companies House introduced mandatory identity verification for directors and people with significant control (PSCs) on 18 November 2025. Individuals can verify directly or through an Authorised Corporate Service Provider (ACSP). Keep PSC information current at Companies House and track your confirmation statement due date.', 'Confirmation statement guide', 'Companies House · Identity verification', 'Companies House · PSC guidance'],
        pakistan: ['Use the Securities and Exchange Commission of Pakistan’s eZfile system for company registration. If foreign shareholders expect to remit dividends or sale proceeds abroad, confirm the share registration and documentation with a designated authorised dealer before investing.', 'SECP eZfile guide', 'State Bank of Pakistan · Repatriation rules'],
        turkiye: ['Prepare the filing in MERSİS and coordinate registration with the relevant trade registry. Minimum capital is generally TRY 50,000 for a limited company and TRY 250,000 for a joint-stock company under the basic capital system. The registered capital system has a separate threshold.', 'MERSİS formation guide', 'Ministry of Trade · Company and capital rules'],
        'british-virgin-islands': ['Maintain a registered agent and confirm the company’s beneficial ownership filing obligations with that agent. Companies in scope submit an annual financial return to their registered agent. Confirm your reporting period and whether an exemption applies.', 'Beneficial ownership filings', 'Financial Services Commission · Annual return guidance'],
        'saudi-arabia': ['Plan Saudi workforce requirements under Nitaqat and check which FATOORA e-invoicing wave applies to your business. The Commercial Register Law requires annual confirmation of registered information. International groups considering a regional headquarters should review programme eligibility and operating requirements before choosing a structure.', 'Nitaqat wage-counting changes', 'FATOORA Wave 25', 'Annual commercial registration confirmation', 'Regional headquarters eligibility']
    },
    ar: {
        title: 'أهم متطلبات الامتثال',
        'united-states': ['خطّط للحصول على رقم تعريف صاحب العمل عند الحاجة، وتابع الإيداعات في ولاية التأسيس وأي ولاية أخرى تسجّل فيها. وتحقّق مما إذا كان النموذج 5472 ينطبق على شركتك ذات الملكية الأجنبية. وتعفي FinCEN حالياً الكيانات المنشأة في الولايات المتحدة من الإبلاغ عن المستفيد الحقيقي، وقد يشمل الإبلاغ بعض الكيانات الأجنبية المسجّلة للعمل فيها.', 'دليل رقم تعريف صاحب العمل', 'مصلحة الضرائب · النموذج 5472', 'FinCEN · الإبلاغ عن المستفيد الحقيقي'],
        'united-kingdom': ['أصبحت إجراءات التحقق من الهوية إلزامية للمديرين والأشخاص ذوي السيطرة الفعلية في 18 نوفمبر 2025. ويمكن إجراء التحقق مباشرة أو عبر مزوّد خدمات شركات معتمد. حدّث بيانات هؤلاء الأشخاص لدى Companies House وتابع موعد بيان التأكيد.', 'دليل بيان التأكيد', 'Companies House · التحقق من الهوية', 'Companies House · بيانات أصحاب السيطرة'],
        pakistan: ['استخدم نظام eZfile التابع لهيئة الأوراق المالية والبورصات الباكستانية لتسجيل الشركة. وإذا كان المساهمون الأجانب يعتزمون تحويل توزيعات الأرباح أو حصيلة البيع إلى الخارج، فتحقّق من تسجيل الأسهم والمستندات مع وكيل معتمد قبل الاستثمار.', 'دليل SECP eZfile', 'البنك المركزي الباكستاني · قواعد التحويل'],
        turkiye: ['جهّز الطلب في MERSİS ونسّق التسجيل مع مكتب السجل التجاري المختص. ويبلغ الحد الأدنى عادةً 50,000 ليرة للشركة المحدودة و250,000 ليرة للشركة المساهمة وفق نظام رأس المال الأساسي. ويخضع نظام رأس المال المسجّل لحد مختلف.', 'دليل التأسيس عبر MERSİS', 'وزارة التجارة · قواعد الشركات ورأس المال'],
        'british-virgin-islands': ['احتفظ بوكيل تسجيل وتحقّق معه من التزامات الإفصاح عن المستفيد الحقيقي. وتقدّم الشركات المشمولة إقراراً مالياً سنوياً إلى وكيل التسجيل. تأكّد من فترة التقرير وما إذا كان ينطبق إعفاء.', 'إفصاحات المستفيد الحقيقي', 'لجنة الخدمات المالية · الإقرار السنوي'],
        'saudi-arabia': ['خطّط لمتطلبات التوطين ضمن نطاقات وتحقّق من موجة الفوترة الإلكترونية التي تنطبق على منشأتك. يتطلب نظام السجل التجاري تأكيد البيانات سنوياً. وعلى المجموعات الدولية التي تدرس إنشاء مقر إقليمي مراجعة شروط الأهلية والتشغيل قبل اختيار الهيكل.', 'تغييرات احتساب الأجور في نطاقات', 'الموجة 25 من الفوترة الإلكترونية', 'التأكيد السنوي للسجل التجاري', 'أهلية المقر الإقليمي']
    },
    tr: {
        title: 'Başlıca uyum yükümlülükleri',
        'united-states': ['Gerekli olduğunda EIN başvurusunu planlayın. Kuruluş eyaletindeki ve kayıtlı olduğunuz diğer eyaletlerdeki bildirimleri takip edin. Yabancı sermayeli şirketler, Form 5472’nin kapsamına girip girmediklerini kontrol etmelidir. FinCEN, ABD’de kurulan işletmeleri mevcut gerçek faydalanıcı bildirimi yükümlülüğünden muaf tutuyor. ABD’de iş yapmak için tescil edilen bazı yabancı işletmeler kapsamda kalabilir.', 'EIN rehberi', 'IRS · Form 5472', 'FinCEN · Gerçek faydalanıcı bildirimi'],
        'united-kingdom': ['Companies House, yöneticiler ve önemli ölçüde kontrol sahibi kişiler (PSC) için zorunlu kimlik doğrulamasını 18 Kasım 2025’te başlattı. Doğrulama doğrudan veya yetkili bir kurumsal hizmet sağlayıcısı (ACSP) aracılığıyla yapılabilir. PSC bilgilerini Companies House’ta güncel tutun ve teyit beyanı tarihini takip edin.', 'Teyit beyanı rehberi', 'Companies House · Kimlik doğrulama', 'Companies House · PSC rehberi'],
        pakistan: ['Şirket tescili için Pakistan Menkul Kıymetler ve Borsa Komisyonu’nun eZfile sistemini kullanın. Yabancı ortaklar temettü veya satış gelirini yurt dışına aktarmayı planlıyorsa, yatırımdan önce pay tescilini ve belgeleri yetkili finans kuruluşuyla doğrulayın.', 'SECP eZfile rehberi', 'Pakistan Merkez Bankası · Yurt dışına aktarım kuralları'],
        turkiye: ['Başvuruyu MERSİS’te hazırlayın ve ilgili ticaret sicili müdürlüğüyle tescili tamamlayın. Asgari sermaye limited şirketlerde 50.000 TL, esas sermaye sistemindeki anonim şirketlerde 250.000 TL’dir. Kayıtlı sermaye sisteminde ayrı bir eşik uygulanır.', 'MERSİS kuruluş rehberi', 'Ticaret Bakanlığı · Şirket ve sermaye kuralları'],
        'british-virgin-islands': ['Kayıtlı temsilcinizi muhafaza edin ve gerçek faydalanıcı bildirim yükümlülüğünü temsilcinizle doğrulayın. Kapsamdaki şirketler, kayıtlı temsilcilerine yıllık mali bildirim sunar. Dönemi ve olası muafiyetleri kontrol edin.', 'Gerçek faydalanıcı bildirimleri', 'Finansal Hizmetler Komisyonu · Yıllık bildirim rehberi'],
        'saudi-arabia': ['Nitaqat kapsamında Suudi çalışan şartlarını planlayın ve işletmenizin hangi FATOORA e-fatura dalgasına girdiğini kontrol edin. Ticaret Sicili Kanunu, kayıt bilgilerinin her yıl teyidini gerektirir. Bölgesel genel merkez düşünen uluslararası gruplar, yapı seçmeden önce uygunluk ve işletme şartlarını değerlendirmelidir.', 'Nitaqat ücret hesabındaki değişiklikler', 'FATOORA 25. dalga', 'Yıllık ticaret sicili teyidi', 'Bölgesel genel merkez uygunluk şartları']
    }
};

export function complianceCopy(lang) {
    return {
        title: copy[lang].title,
        markets: Object.fromEntries(Object.entries(references).map(([slug, paths]) => {
            const [text, ...labels] = copy[lang][slug];
            return [slug, { text, links: paths.map((href, index) => ({ href, label: labels[index] })) }];
        }))
    };
}
