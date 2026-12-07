const sources = {
    'foreign-ownership-saudi-arabia': ['https://misa.gov.sa/activities/laws-regulations-copy/'],
    'misa-licence-costs': ['https://misa.gov.sa/app/uploads/2026/11/Investor_Guide_13_04_EN.pdf'],
    'commercial-registration-saudi-arabia': ['https://mc.gov.sa/ar/mediacenter/News/Pages/03-04-25-01.aspx', 'https://mc.gov.sa/en/FAQ/pages/default.aspx?sid=400'],
    'saudization-nitaqat': ['https://www.hrsd.gov.sa/knowledge-centre/decisions-and-regulations/ministerial-decisions/778074', 'https://www.hrsd.gov.sa/sites/default/files/2026-11/qrar-wzary-a-tmad-tnzym-ahtsab-alajwr-fy-brnamj-thfyz-almnshat--ly-altwtyn-ntaqat.pdf#page=2'],
    'zakat-tax-saudi-arabia': [
        'https://zatca.gov.sa/ar/HelpCenter/guidelines/Documents/Zakat-General-Guideline-Zakat-Collection-1445AH.pdf#page=56',
        'https://zatca.gov.sa/en/HelpCenter/guidelines/Documents/VAT-Guideline-for-Electronic-Contracts.pdf#page=11',
        'https://zatca.gov.sa/en/HelpCenter/guidelines/Documents/General-Guideline-for-Withholding-Tax-in-accordance-with-the-provisions-of-the-Income-Tax-Law-and-its-Implementing-Regulations.pdf#page=28',
        'https://istitlaa.scbc.gov.sa/en/Finance/ZATCA/Domesticmtaxlaw/Pages/default.aspx'
    ]
};

export const relatedGuideSlug = {
    'commercial-registration-saudi-arabia': 'saudi-commercial-registration-confirmation-2027',
    'saudi-commercial-registration-confirmation-2027': 'commercial-registration-saudi-arabia',
    'corporate-bank-account-saudi-arabia': 'cross-border-business-bank-account-checklist',
    'cross-border-business-bank-account-checklist': 'corporate-bank-account-saudi-arabia'
};

const reviews = {
    en: {
        'foreign-ownership-saudi-arabia': [['MISA · Updated Investment Law']],
        'misa-licence-costs': [['MISA · Investor Guide']],
        'commercial-registration-saudi-arabia': [
            ['Ministry of Commerce · Entry into force', 'Ministry of Commerce · Commercial register FAQ'],
            'The nationwide register and annual confirmation',
            'The Commercial Register Law took effect on 3 April 2025. A business uses one commercial registration across Saudi Arabia. The registration number is the establishment’s unified national number. Businesses confirm their registered information annually from the date of registration.'
        ],
        'saudization-nitaqat': [
            ['HRSD · Current wage-counting rules', 'HRSD · Wage-counting rules from April 2027'],
            'How monthly wages count towards Nitaqat',
            'A Saudi employee on the standard wage bands currently counts as one worker at SAR 4,000 a month or more. From 25 April 2027, the full count requires SAR 5,000, and wages from SAR 4,000 to below SAR 5,000 count as half. From 25 April 2028, the full count requires SAR 6,000, and wages from SAR 5,000 to below SAR 6,000 count as half. Part-time and flexible work have separate rules.'
        ],
        'zakat-tax-saudi-arabia': [
            ['ZATCA · Zakat calculation', 'ZATCA · VAT registration thresholds', 'ZATCA · Withholding tax rates', 'Istitlaa · Draft Domestic Minimum Tax Law'],
            'Rates and thresholds to confirm with your tax adviser',
            'Zakat is generally 2.5% of the zakat base for a Hijri year. For other periods, the rate may be adjusted by the number of days. For Saudi-resident businesses, VAT registration is generally mandatory above SAR 375,000 in taxable supplies and voluntary above SAR 187,500 in taxable supplies or expenses, using the applicable 12-month period.',
            'Withholding tax on payments to non-residents depends on the type of payment and any applicable treaty. ZATCA’s general guidance lists 20% for management fees, 15% for royalties and 5% for dividends, rent and loan charges. Check classification and treaty relief before making payment.',
            'Saudi Arabia has also proposed a domestic minimum top-up tax for qualifying multinational groups for fiscal years beginning on or after 1 January 2027. Check the draft and monitor the final legislation.'
        ]
    },
    ar: {
        'foreign-ownership-saudi-arabia': [['وزارة الاستثمار · نظام الاستثمار المحدّث']],
        'misa-licence-costs': [['وزارة الاستثمار · دليل المستثمر']],
        'commercial-registration-saudi-arabia': [
            ['وزارة التجارة · نفاذ نظام السجل التجاري', 'وزارة التجارة · الأسئلة الشائعة عن السجل التجاري'],
            'السجل الموحّد والتأكيد السنوي',
            'دخل نظام السجل التجاري حيز التنفيذ في 3 أبريل 2025. تستخدم المنشأة سجلاً تجارياً واحداً في جميع أنحاء المملكة، ورقمه هو الرقم الوطني الموحّد للمنشأة. وتؤكد المنشأة بيانات سجلها سنوياً من تاريخ القيد.'
        ],
        'saudization-nitaqat': [
            ['وزارة الموارد البشرية · ضوابط احتساب الأجور الحالية', 'وزارة الموارد البشرية · ضوابط احتساب الأجور اعتباراً من أبريل 2027'],
            'احتساب الأجور الشهرية في نطاقات',
            'يُحتسب العامل السعودي حالياً بواقع عامل كامل عند أجر شهري يبلغ 4,000 ريال أو أكثر وفق الشرائح العامة. ومن 25 أبريل 2027 يرتفع حد الاحتساب الكامل إلى 5,000 ريال، ويُحتسب الأجر من 4,000 إلى أقل من 5,000 ريال بواقع نصف عامل. ومن 25 أبريل 2028 يرتفع الحد إلى 6,000 ريال، وتصبح شريحة النصف من 5,000 إلى أقل من 6,000 ريال. وتخضع ترتيبات العمل الجزئي والمرن لضوابط منفصلة.'
        ],
        'zakat-tax-saudi-arabia': [
            ['هيئة الزكاة والضريبة والجمارك · احتساب الزكاة', 'هيئة الزكاة والضريبة والجمارك · حدود التسجيل في ضريبة القيمة المضافة', 'هيئة الزكاة والضريبة والجمارك · نسب ضريبة الاستقطاع', 'منصة استطلاع · مشروع الضريبة التكميلية المحلية'],
            'نسب وحدود يلزم تأكيدها مع المستشار الضريبي',
            'تبلغ الزكاة عموماً 2.5% من الوعاء الزكوي للسنة الهجرية، وقد تُعدّل النسبة بحسب عدد أيام الفترة الأخرى. ويكون التسجيل في ضريبة القيمة المضافة للمنشآت المقيمة إلزامياً عموماً عند تجاوز التوريدات الخاضعة للضريبة 375,000 ريال، واختيارياً عند تجاوز التوريدات أو المصروفات الخاضعة 187,500 ريال خلال فترة الاثني عشر شهراً المعنية.',
            'تعتمد ضريبة الاستقطاع على طبيعة المدفوعات لغير المقيمين والاتفاقيات المنطبقة. ويسرد دليل الهيئة نسباً منها 20% لأتعاب الإدارة، و15% للإتاوات، و5% للأرباح الموزعة والإيجار وعوائد القروض. تحقّق من التصنيف وأثر الاتفاقيات قبل الدفع.',
            'تقترح المملكة ضريبة تكميلية محلية للمجموعات متعددة الجنسيات المؤهلة للسنوات المالية التي تبدأ في 1 يناير 2027 أو بعده. راجع المشروع وتابع النظام النهائي.'
        ]
    },
    tr: {
        'foreign-ownership-saudi-arabia': [['MISA · Güncellenen Yatırım Kanunu']],
        'misa-licence-costs': [['MISA · Yatırımcı Kılavuzu']],
        'commercial-registration-saudi-arabia': [
            ['Ticaret Bakanlığı · Kanunun yürürlüğe girişi', 'Ticaret Bakanlığı · Ticaret sicili hakkında sık sorulan sorular'],
            'Ülke genelinde tek kayıt ve yıllık teyit',
            'Ticaret Sicili Kanunu 3 Nisan 2025’te yürürlüğe girdi. Bir işletme, Suudi Arabistan genelinde tek bir ticaret sicili kaydı kullanır. Kayıt numarası işletmenin birleşik ulusal numarasıdır. İşletme, kayıt bilgilerini tescil tarihinden itibaren her yıl teyit eder.'
        ],
        'saudization-nitaqat': [
            ['HRSD · Geçerli ücret hesabı kuralları', 'HRSD · Nisan 2027’den itibaren geçerli ücret hesabı kuralları'],
            'Nitaqat’ta aylık ücret nasıl hesaba katılır?',
            'Standart ücret diliminde bir Suudi çalışan, bugün aylık en az 4.000 SAR ile tam çalışan sayılır. 25 Nisan 2027’den itibaren tam sayım eşiği 5.000 SAR olur. 4.000 SAR ve üzeri, 5.000 SAR’ın altındaki ücretler yarım sayılır. 25 Nisan 2028’den itibaren tam sayım eşiği 6.000 SAR, yarım sayım aralığı ise 5.000 SAR ve üzeri, 6.000 SAR’ın altıdır. Kısmi süreli ve esnek çalışma için ayrı kurallar vardır.'
        ],
        'zakat-tax-saudi-arabia': [
            ['ZATCA · Zekât hesabı', 'ZATCA · KDV kayıt eşikleri', 'ZATCA · Stopaj oranları', 'Istitlaa · Yerel asgari vergi kanunu taslağı'],
            'Vergi danışmanınızla teyit edilecek oranlar ve eşikler',
            'Zekât, bir hicri yıl için genellikle zekât matrahının %2,5’idir. Diğer dönemlerde oran gün sayısına göre uyarlanabilir. Suudi Arabistan’da yerleşik işletmelerde ilgili 12 aylık dönemde vergiye tabi satışlar 375.000 SAR’ı aşarsa KDV kaydı genel olarak zorunludur. Vergiye tabi satış veya giderler 187.500 SAR’ı aşarsa isteğe bağlı kayıt mümkündür.',
            'Yurt dışında yerleşik kişilere yapılan ödemelerde stopaj, ödemenin türüne ve uygulanabilir vergi anlaşmasına bağlıdır. ZATCA kılavuzunda yönetim ücretleri için %20, gayrimaddi hak bedelleri için %15, temettü, kira ve kredi getirileri için %5 yer alır. Ödemeden önce sınıflandırmayı ve anlaşma hükümlerini kontrol edin.',
            'Suudi Arabistan, kapsama giren çok uluslu gruplar için yerel asgari tamamlayıcı verginin 1 Ocak 2027 ve sonrasında başlayan mali yıllara uygulanmasını öneriyor. Taslağı inceleyin ve nihai düzenlemeyi takip edin.'
        ]
    }
};

export function withSaudiGuideSources(content, lang) {
    const entries = Object.entries(reviews[lang]).map(([slug, [labels, heading, ...paragraphs]]) => {
        const article = content.articles[slug];
        const references = sources[slug].map((url, index) => ({ label: labels[index], url }));
        return [slug, {
            ...article,
            reviewed: '2026-12-07',
            sources: references,
            sections: heading ? [...article.sections, { h: heading, p: paragraphs, cite: references.map((_, index) => index + 1) }] : article.sections
        }];
    });
    return { ...content, articles: { ...content.articles, ...Object.fromEntries(entries) } };
}
