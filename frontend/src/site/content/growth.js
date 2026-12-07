const copy = {
    en: {
        title: 'From setup to growth',
        stages: [
            { title: 'Set up', text: 'Choose a business structure, register your company and plan the approvals you need.' },
            { title: 'Connect', text: 'Coordinate with local providers for business banking, and plan how founders and teams will relocate.' },
            { title: 'Grow', text: 'Keep on top of tax and corporate filings, strengthen your operations and prepare for expansion.' }
        ],
        reasonsTitle: 'What you can expect from BizPath',
        reasons: [
            { title: 'One point of contact', text: 'A dedicated team coordinates the work, tracks dependencies and keeps you informed.' },
            { title: 'Licensed delivery', text: 'Appropriately licensed or authorised providers handle regulated work where required.' },
            { title: 'A written scope', text: 'Your proposal sets out the work, responsibilities and fees before you decide to proceed.' },
            { title: 'Support beyond setup', text: 'Plan ongoing obligations, team mobility and the operational changes that come with entering a new market.' }
        ],
        reviewed: 'Last reviewed'
    },
    ar: {
        title: 'من التأسيس إلى النمو',
        stages: [
            { title: 'أسّس', text: 'اختر الهيكل المناسب، وسجّل شركتك، وحدّد الموافقات التي تحتاجها.' },
            { title: 'تواصل', text: 'نسّق مع مزوّدي الخدمات البنكية المحليين وخطّط لانتقال المؤسسين وفرق العمل.' },
            { title: 'انمُ', text: 'تابع الالتزامات الضريبية وإيداعات الشركة، وعزّز عملياتك، واستعدّ للتوسّع.' }
        ],
        reasonsTitle: 'ما الذي يمكنك توقّعه من BizPath؟',
        reasons: [
            { title: 'جهة اتصال واحدة', text: 'ينسّق فريق مخصّص العمل ويتابع ترابط الخطوات ويطلعك على المستجدات.' },
            { title: 'تنفيذ عبر جهات مرخّصة', text: 'يتولى مزوّدون مرخّصون أو مخوّلون الأعمال الخاضعة للتنظيم عند الاقتضاء.' },
            { title: 'نطاق عمل مكتوب', text: 'يوضح العرض نطاق العمل والمسؤوليات والرسوم قبل أن تقرّر المضي قدماً.' },
            { title: 'دعم بعد التأسيس', text: 'خطّط للالتزامات المستمرة وتنقّل فريق العمل والتغييرات التشغيلية المرتبطة بدخول سوق جديدة.' }
        ],
        reviewed: 'آخر مراجعة'
    },
    tr: {
        title: 'Kuruluştan büyümeye',
        stages: [
            { title: 'Kurun', text: 'Şirket yapınızı seçin, tescilinizi tamamlayın ve gerekli izinleri planlayın.' },
            { title: 'Bağlantı kurun', text: 'Ticari bankacılık için yerel sağlayıcılarla görüşün, kurucuların ve ekiplerin taşınmasını planlayın.' },
            { title: 'Büyüyün', text: 'Vergi ve şirket bildirimlerini takip edin, operasyonlarınızı güçlendirin ve büyümeye hazırlanın.' }
        ],
        reasonsTitle: 'BizPath ile çalışırken neler bekleyebilirsiniz?',
        reasons: [
            { title: 'Tek muhatap', text: 'Size ayrılan ekip işleri koordine eder, adımları takip eder ve sizi bilgilendirir.' },
            { title: 'Yetkili uzmanlar', text: 'Mevzuata tabi işleri gerektiğinde yetkili veya lisanslı sağlayıcılar yürütür.' },
            { title: 'Yazılı iş kapsamı', text: 'Karar vermeden önce teklifinizde iş kapsamını, sorumlulukları ve ücretleri görürsünüz.' },
            { title: 'Kuruluş sonrası destek', text: 'Devam eden yükümlülükleri, ekiplerin taşınmasını ve yeni bir pazara girmenin gerektirdiği operasyonel değişiklikleri planlayın.' }
        ],
        reviewed: 'Son inceleme'
    }
};

const links = ['services/company-formation', 'immigration', 'services/accounting'];
export const growthCopy = (lang) => ({ ...copy[lang], stages: copy[lang].stages.map((stage, i) => ({ ...stage, path: links[i] })) });
