// BizPath web sitesinin Türkçe metinleri. `*kelime*` marka vurgu stilinde gösterilir.
// Mevzuat atıfları bilinçli olarak geneldir: gereklilikler değişir ve her durum, çalışma
// başlamadan önce müşteriyle teyit edilir (bkz. sorumluluk reddi sayfası).

import servicesMore from './services-more.tr.js';
import { immigrationCopy } from './immigration.js';
import { growthCopy } from './growth.js';
import { complianceCopy } from './compliance.js';
import { pageFaqCopy } from './page-faqs.js';

const services = {
    'company-formation': {
        title: 'Uluslararası şirket kuruluşu',
        short: 'Doğru yapı, doğru yerde — ilk günden itibaren düzgün kurulmuş.',
        meta: {
            title: 'Uluslararası şirket kuruluşu hizmetleri',
            description:
                'Suudi Arabistan, ABD, Birleşik Krallık, Türkiye, Pakistan veya BVI’da şirket kurun. Ülke ve yapıları karşılaştırır, başvuruları teslime kadar yönetiriz.'
        },
        hero: {
            title: 'Şirketiniz, ait olduğu yerde *kuruluyor*.',
            lead: 'Planlarınıza uygun ülkeyi ve hukuki yapıyı seçmenize yardımcı oluyor, ardından belgeleri hazırlıyor ve başvuruları yetkili temsilcileriniz veya lisanslı yerel sağlayıcılarla koordine ediyoruz.'
        },
        overview: [
            'Şirketi nerede kurduğunuz, sonrasında gelen hemen her şeyi belirler: şirkete kimin sahip olabileceğini, nasıl vergilendirileceğini, hangi bankaların sizinle çalışacağını ve ne kadar kolay sermaye bulup büyüyebileceğini. Temeli baştan doğru atmak, sonradan düzeltmekten çok daha ucuzdur.',
            'BizPath seçenekleri sizinle birlikte karşılaştırır, artı ve eksileri sade bir dille açıklar, ardından belge hazırlığından teslime kadar kuruluşu yönetir. Başvuruları ve sicil yazışmalarını yetkili temsilcileriniz veya yerel sağlayıcılar yürütür.'
        ],
        idealFor: [
            'Yurt dışında ilk şirketini kuran girişimciler',
            'Bağlı şirket, şube veya bölge ofisi açan işletmeler',
            'Holding ya da özel amaçlı şirket kuran yatırımcılar'
        ],
        includes: [
            { title: 'Ülke ve şirket türü seçimi', text: 'Seçeneklerin faaliyetiniz, ortaklık yapınız, vergi durumunuz ve büyüme planlarınızla yan yana karşılaştırması.' },
            { title: 'Unvan ve kuruluş belgeleri', text: 'Unvan kontrolü ve rezervasyonu, esas sözleşme veya ana sözleşme, kararlar ve pay sahibi kayıtları.' },
            { title: 'Başvuru ve tescil', text: 'İlgili sicile veya kuruma başvurular; tüm sorular ve takipler sizin adınıza yürütülür.' },
            { title: 'Kayıtlı adres ve temsilci', text: 'Bir ülkenin yerel adres veya kayıtlı temsilci şartı olduğunda lisanslı sağlayıcılar aracılığıyla düzenlenir.' },
            { title: 'Şirket kayıtları', text: 'Belgeler, defterler ve kuruluş evrakı düzenlenip tek bir yerde teslim edilir.' },
            { title: 'Kuruluş sonrası teslim', text: 'Şirketinizin yerine getirmesi gereken bildirim, yenileme ve son tarihlerin net bir listesi.' }
        ],
        steps: [
            { title: 'Görüşme', text: 'Faaliyetiniz, ortaklarınız, pazarlarınız ve zamanlamanız.' },
            { title: 'Öneri', text: 'Ülke, yapı ve yazılı kapsam.' },
            { title: 'Belgeler ve kontroller', text: 'Kimlik, şirket belgeleri ve gerekli onaylar.' },
            { title: 'Başvuru', text: 'Başvuru, sicil yazışmaları ve onaylar.' },
            { title: 'Teslim', text: 'Kayıtlar, sonraki adımlar ve uyum takviminiz.' }
        ],
        notes: [
            'Süreler ülkeye, faaliyete ve belgelerin ne kadar hızlı hazırlandığına bağlıdır. Dosyanızı inceledikten sonra size gerçekçi bir tahmin veririz.',
            'Bazı ülke ve faaliyetler yüz yüze işlem, onaylı veya apostilli belge ya da asgari sermaye gerektirir. Bunu taahhüt vermeden önce size söyleriz.'
        ],
        faqs: [
            { q: 'Şirketimi kurmak için seyahat etmem gerekir mi?', a: 'Çoğu zaman hayır. Pek çok adım uzaktan tamamlanabilir; ancak bazı tescil ve banka hesabı açılış süreçleri yüz yüze ziyaret veya görüntülü doğrulama gerektirir. Bunu sizin ülkeniz için en başta netleştiririz.' },
            { q: 'Yabancı uyruklu olarak şirketin %100’üne sahip olabilir miyim?', a: 'Pek çok ülke ve faaliyette evet. Bazı faaliyetler yabancı sahipliğini sınırlar veya ek onay gerektirir. Bir yapı önermeden önce faaliyetinizi özel olarak kontrol ederiz.' },
            { q: 'Hangi belgelere ihtiyacım olacak?', a: 'Genellikle her pay sahibi ve yönetici için pasaport kopyası ve adres belgesi ile işin kısa bir tanımı. Tüzel kişi pay sahiplerinin de kendi şirket belgeleri gerekir; bunlar bazen onaylı veya apostilli olmalıdır.' },
            { q: 'Kuruluş ne kadar sürer?', a: 'Ülkeye, faaliyete ve belgelerin hazır olmasına göre değişir. Dosyanızı inceledikten sonra size gerçekçi bir takvim verir ve her aşamada sizi bilgilendiririz.' },
            { q: 'Bağlı şirket mi yoksa şube mi kurmalıyım?', a: 'Bağlı şirket ayrı bir tüzel kişidir; bu nedenle yükümlülükleri genellikle kendi içinde kalır. Şube ise mevcut şirketinizin bir uzantısıdır ve şirketiniz onun yükümlülüklerinden sorumlu olmaya devam eder. Vergi, tescil ve bankacılık açısından farklılık gösterirler; planlarınıza göre karşılaştırırız.' },
            { q: 'Şirketim tescil edildikten sonra ne olur?', a: 'Genellikle vergi kayıtları, faaliyetinizin gerektirdiği lisanslar, banka hesabı ve ilk yıllık yükümlülükler. Teslimde şirket kayıtlarınızı ve uyum takviminizi alırsınız; sonraki adımları da koordine edebiliriz.' }
        ],
        related: ['licences-registrations', 'banking-payments', 'corporate-structuring']
    },

    'licences-registrations': {
        title: 'Lisanslar, kayıtlar ve vergi numaraları',
        short: 'İşletmenizin yasal olarak faaliyet göstermesi için gereken her lisans, kayıt ve vergi numarası.',
        meta: {
            title: 'İşletme lisansları, kayıtlar ve vergi numaraları',
            description:
                'Şirketinizin faaliyete geçmesi için gereken lisanslar, yatırımcı ve sicil kayıtları, vergi numaraları ve işveren hesapları; BizPath ile planlanır ve izlenir.'
        },
        hero: {
            title: 'Lisanslı, kayıtlı ve faaliyete *hazır*.',
            lead: 'Tescil edilmiş bir şirket henüz faaliyette olan bir şirket değildir. Faaliyetinizin gerektirdiği her lisansı, kaydı ve vergi numarasını belirler ve başvuruları doğru sırayla koordine ederiz.'
        },
        overview: [
            'Her ülke, kuruluşun üzerine kendi gerekliliklerini ekler: yatırım ve ticari lisanslar, vergi ve KDV kayıtları, sektör izinleri ve işveren hesapları. Birinin eksik olması bankacılığı, sözleşmeleri veya ilk faturanızı geciktirebilir.',
            'Faaliyetinize hangi kuralların uygulandığını belirler, başvuru dosyalarını hazırlar ve yenilemeleri takip ederiz. Başvuruları ve kurumlarla yazışmaları yetkili temsilcileriniz veya lisanslı yerel sağlayıcılar yürütür.'
        ],
        idealFor: [
            'Faaliyete başlamaya hazırlanan yeni şirketler',
            'Yeni faaliyet veya lokasyon ekleyen mevcut şirketler',
            'Yeni bir pazarda ilk çalışanlarını işe alan işletmeler'
        ],
        includes: [
            { title: 'Faaliyet ve lisans haritası', text: 'Faaliyetinizin ihtiyaç duyduğu lisans ve kayıtların, gerekli oldukları sırayla net bir listesi.' },
            { title: 'Yatırımcı ve ticaret sicili kayıtları', text: 'Örneğin Suudi Arabistan’da MISA yatırımcı kaydı ve ticaret sicili kaydı.' },
            { title: 'Vergi kayıtları', text: 'ABD’de EIN, Birleşik Krallık’ta HMRC nezdinde Kurumlar Vergisi ve KDV veya Pakistan’da NTN gibi.' },
            { title: 'Sektöre özel izinler', text: 'Faaliyetiniz ek onay gerektirdiğinde ilgili düzenleyici kurumla koordine edilir.' },
            { title: 'İşveren kayıtları', text: 'İşe alıma hazır olduğunuzda bordro, sosyal sigorta ve çalışma kayıtları.' },
            { title: 'Yenileme takvimi', text: 'Bitiş tarihleri ve yıllık yükümlülükler takip edilir, her son tarihten çok önce hatırlatma yapılır.' }
        ],
        steps: [
            { title: 'Faaliyet incelemesi', text: 'Ne yapacağınız, nerede ve kiminle.' },
            { title: 'Gereklilik haritası', text: 'Lisanslar, kayıtlar ve sıraları.' },
            { title: 'Başvurular', text: 'Hazırlanır, sunulur ve takip edilir.' },
            { title: 'Onaylar', text: 'Belgeler ve numaralar alınır ve dosyalanır.' },
            { title: 'Yenilemeler', text: 'Hiçbir şeyin süresi dolmasın diye sürekli takip.' }
        ],
        notes: [
            'Lisans gereklilikleri faaliyetinizin tam niteliğine bağlıdır. Güncel gereklilikleri dosyanız için ilgili kurumla teyit ederiz.',
            'Düzenlemeye tabi bir faaliyet lisanslı bir uzman veya yerel temsilci gerektirdiğinde, nitelikli iş ortaklarıyla koordinasyon sağlarız.'
        ],
        faqs: [
            { q: 'Şirketimin hangi vergi kayıtlarına ihtiyacı olacak?', a: 'Ülkeye, faaliyetinize ve cironuza bağlıdır. Çoğu şirketin kurumlar vergisi kaydına ihtiyacı vardır; birçoğunun da belirli bir eşiğe ulaştığında veya belirli mal ve hizmetleri sattığında KDV ya da satış vergisi kaydı gerekir. Bunu sizinle birlikte belirleriz.' },
            { q: 'Zaten var olan bir şirkete lisans ekleyebilir misiniz?', a: 'Evet. Mevcut şirketlerin faaliyet eklemesine, lisanslarını güncellemesine veya kuruluşta atlanan kayıtları tamamlamasına düzenli olarak yardımcı oluyoruz.' },
            { q: 'Yenilemeleri de yürütüyor musunuz?', a: 'Evet. Yenileme tarihlerini ve yıllık yükümlülükleri takip edebilir, başvuruları sizin adınıza hazırlayabiliriz.' },
            { q: 'Şirket tescili ile işletme lisansı arasındaki fark nedir?', a: 'Tescil, şirketi bir tüzel kişi olarak oluşturur. Lisanslar ve izinler belirli faaliyetlere izin verir; vergi kayıtları ise fatura kesmenizi ve vergi ödemenizi sağlar. Çoğu şirketin faaliyete geçmeden önce üçüne de ihtiyacı vardır.' },
            { q: 'Bir lisansın veya kaydın süresi dolarsa ne olur?', a: 'Süresi dolmuş bir lisans cezalara, kamu hizmetlerinin durdurulmasına ve bankalarla müşterilerin soru sormasına yol açabilir. Son kullanma tarihlerini ve yıllık yükümlülükleri izleriz; böylece yenilemeler her son tarihten çok önce hazırlanır.' }
        ],
        related: ['company-formation', 'banking-payments', 'legal-support']
    },

    'banking-payments': {
        title: 'Kurumsal bankacılık ve ödemeler',
        short: 'İlk günden ödeme almanızı sağlayan banka hesapları ve ödeme altyapısı.',
        meta: {
            title: 'Kurumsal banka hesabı açılış desteği',
            description:
                'Güçlü bir kurumsal banka başvurusu hazırlayın, uygun banka ve ödeme kuruluşlarını bulun, ödeme altyapısı ve çoklu döviz araçlarını kurun.'
        },
        hero: {
            title: 'Banka hesapları ve ödemeler, *eksiksiz* hazırlanmış.',
            lead: 'Yurt dışında kurumsal hesap açmak çoğu zaman en yavaş adımdır. Sizi titizlikle hazırlar, şirketinizi açıkça tanıtır ve ödeme almanızı sağlayacak araçları kurmanıza yardımcı oluruz.'
        },
        overview: [
            'Bankalar her yeni işletmeyi dikkatle değerlendirir: kimin sahibi olduğunu, parasının nereden geldiğini, ne iş yaptığını ve nerede ticaret yaptığını. Eksik veya belirsiz başvurular gecikmelerin en yaygın nedenidir.',
            'Eksiksiz ve tutarlı bir başvuru hazırlamanıza yardımcı olur, sizi uygun bankacılık ve ödeme seçenekleriyle tanıştırır ve hesap açılış sürecinde destek veririz. Onay her zaman bankanın kararıdır — bizim işimiz başvurunuzu olabildiğince güçlü ve net hale getirmektir.'
        ],
        idealFor: [
            'İlk hesabını açan yeni kurulmuş şirketler',
            'Yeni bir ülkede bankacılık yapan yerleşik olmayan şirket sahipleri',
            'Ödeme altyapısına ve çoklu döviz hesaplarına ihtiyaç duyan çevrim içi işletmeler'
        ],
        includes: [
            { title: 'Bankacılık hazırlık incelemesi', text: 'Herhangi bir başvurudan önce ortaklık yapısı, iş modeli, fon kaynağı ve belgeler kontrol edilir.' },
            { title: 'Banka ve sağlayıcı seçenekleri', text: 'Ülkenize, faaliyetinize ve kullandığınız para birimlerine uygun geleneksel bankalar ve lisanslı ödeme kuruluşları.' },
            { title: 'Başvuru desteği', text: 'Formlar, iş tanımları ve destekleyici belgeler tutarlı ve eksiksiz şekilde hazırlanır.' },
            { title: 'Ödeme altyapısı', text: 'Satış yaptığınız pazarlar için kartla ödeme, çevrim içi ödeme sayfası ve üye iş yeri hesapları.' },
            { title: 'Çoklu döviz araçları', text: 'İşletmenizin kullandığı para birimlerinde ödeme alma, tutma ve yapma seçenekleri.' },
            { title: 'Sürekli KYC güncellemeleri', text: 'Sağlayıcılarınızın periyodik incelemelerine ve bilgi taleplerine yanıt vermede destek.' }
        ],
        steps: [
            { title: 'Hazırlık incelemesi', text: 'Belgeler, ortaklık yapısı ve fon kaynağı.' },
            { title: 'Seçenekler', text: 'Profilinize uyan bankalar ve sağlayıcılar.' },
            { title: 'Başvuru', text: 'Hazırlanır, sunulur ve desteklenir.' },
            { title: 'Hesap açılışı', text: 'Doğrulama, görüşmeler ve takipler.' },
            { title: 'Ödemeler aktif', text: 'Ödeme altyapıları ve araçlar bağlanır.' }
        ],
        notes: [
            'Hiçbir danışman banka hesabı açılacağını garanti edemez. Bankalar kendi risk politikalarına göre bağımsız karar verir.',
            'Bazı bankalar yüz yüze görüşme veya yerel bir yönetici ister; süreler kurumdan kuruma büyük farklılık gösterir.'
        ],
        faqs: [
            { q: 'Hesabımın açılacağını garanti edebilir misiniz?', a: 'Hayır — ve bunu garanti eden herkese karşı dikkatli olmalısınız. Hesap kararları her bankaya aittir. Eksiksiz ve doğru bir başvuru hazırlayarak ve profilinize uygun sağlayıcılara başvurarak şansınızı en üst düzeye çıkarırız.' },
            { q: 'Ülkeyi ziyaret etmeden hesap açabilir miyim?', a: 'Bazen. Bazı bankalar ve ödeme kuruluşları uzaktan hesap açılışı sunar; bazıları ise yüz yüze ziyaret ister. Ülkeniz ve profiliniz için mevcut seçenekleri açıklarız.' },
            { q: 'Çevrim içi ödeme altyapılarında yardımcı oluyor musunuz?', a: 'Evet. Pazarlarınıza ve iş modelinize uygun kartla ödeme, çevrim içi ödeme sayfası ve üye iş yeri hesaplarını seçmenize ve kurmanıza yardımcı oluruz.' },
            { q: 'Bankalar kurumsal hesap açarken hangi belgeleri ister?', a: 'Genellikle şirketin tescil belgeleri, ortaklık şeması, sahiplerin, yöneticilerin ve imza yetkililerinin kimlik ve adres belgeleri, işin tanımı, fonların kaynağı ve beklenen işlemler. Bazı bankalar sözleşme veya fatura da ister.' },
            { q: 'Banka yerine bir ödeme kuruluşu kullanabilir miyim?', a: 'Çoğu zaman evet. Lisanslı ödeme ve elektronik para kuruluşlarında hesap açmak daha hızlı olabilir ve çoklu döviz özellikleri sunarlar; ancak her bankacılık hizmetini sunmayabilirler. Birçok işletme bir ödeme kuruluşunu geleneksel banka hesabıyla birlikte kullanır.' }
        ],
        related: ['company-formation', 'licences-registrations', 'corporate-structuring']
    },

    'corporate-structuring': {
        title: 'Şirket yapılandırma ve pay sahipleri sözleşmeleri',
        short: 'Kurucuları, ortakları ve yatırımcıları koruyan yapılar ve sözleşmeler.',
        meta: {
            title: 'Şirket yapılandırma ve pay sahipleri sözleşmesi',
            description:
                'Kurucuları, ortakları ve yatırımcıları koruyan holding yapıları, pay grupları, ortak girişimler ve pay sahipleri sözleşmeleri; altı ülkede.'
        },
        hero: {
            title: 'Kurduğunuzu *koruyan* yapılar.',
            lead: 'Doğru yapı sahipliği netleştirir, kararları öngörülebilir kılar ve büyümeyi kolaylaştırır. Yapıyı hedeflerinize göre tasarlamanıza yardımcı olur, belgeleri lisanslı yerel avukatlarla koordine ederiz.'
        },
        overview: [
            'Birden fazla ortak, birden fazla şirket veya birden fazla ülke devreye girdiği anda yapı önem kazanır. Kontrolü, değerin nasıl aktığını, riskin nasıl sınırlandığını ve yatırımcı almanın ya da çıkış yapmanın ne kadar kolay olduğunu belirler.',
            'Grup, holding ve ortaklık yapılarını tasarlamanıza yardımcı olur ve ilgili sözleşmeler için lisanslı yerel avukatlarla koordinasyonu sağlarız.'
        ],
        idealFor: [
            'Ortaklıklarını resmileştiren kurucu ortaklar',
            'Holding şirketi veya yeni bağlı şirket ekleyen gruplar',
            'Ortak girişime katılan yatırımcılar ve ortaklar'
        ],
        includes: [
            { title: 'Grup ve holding yapıları', text: 'Şirketlerinizin ülkeler arasında birbiriyle nasıl ilişkilenmesi gerektiği ve neden.' },
            { title: 'Pay sahipleri sözleşmeleri', text: 'Haklar, karar alma, pay devirleri, hak kazanımı, kilitlenme, çıkış ve uyuşmazlık hükümleri.' },
            { title: 'Pay grupları ve ortaklık tabloları', text: 'Adi, imtiyazlı ve diğer pay hakları açıkça tasarlanır ve kaydedilir.' },
            { title: 'Ortak girişimler', text: 'Şirketler veya yatırımcılar arasındaki ortaklıklar için yapılar ve sözleşmeler.' },
            { title: 'Yeniden yapılandırma', text: 'Pay devirleri, yeniden düzenlemeler ve şirketlerin gruplar içinde veya arasında taşınması.' },
            { title: 'Yönetişim', text: 'Yönetim kurulu yapısı, ortaklara saklı konular ve kararları geçerli kılan karar metinleri.' }
        ],
        steps: [
            { title: 'Hedefler', text: 'Sahiplik, kontrol, yatırım ve çıkış hedefleri.' },
            { title: 'Tasarım', text: 'Yapı seçenekleri ve artı-eksileri.' },
            { title: 'Belgelendirme', text: 'Sözleşmeler ve esas sözleşme değişiklikleri hazırlanır.' },
            { title: 'Uygulama', text: 'Başvurular, devirler ve defterler güncellenir.' },
            { title: 'Gözden geçirme', text: 'İşletmeniz geliştikçe güncel tutulur.' }
        ],
        notes: [
            'Yapıların çoğu zaman vergisel sonuçları vardır. Böyle durumlarda tasarımın sağlam kalması için nitelikli vergi danışmanlarıyla birlikte çalışırız.',
            'Sözleşmeler talimatlarınıza göre hazırlanır ve imzalanmadan önce her tarafça incelenmelidir.'
        ],
        faqs: [
            { q: 'Pay sahipleri sözleşmesine ne zaman ihtiyacım olur?', a: 'Şirketin birden fazla pay sahibi olduğu anda. Kararların nasıl alınacağını, birisi ayrılmak isterse ne olacağını ve uyuşmazlıkların nasıl çözüleceğini — bu sorular acil hale gelmeden önce — belirler.' },
            { q: 'Neden bir holding şirketine ihtiyacım olsun?', a: 'Holding şirketi sahipliği operasyondan ayırabilir, yatırımcı almayı basitleştirebilir ve birden fazla işletmeye sahip olmayı ya da yeni pazarlara açılmayı kolaylaştırabilir. Mantıklı olup olmadığı planlarınıza bağlıdır.' },
            { q: 'Vergi danışmanlığı veriyor musunuz?', a: 'Bir yapının vergisel etkileri olduğunda, ilgili ülkelerdeki nitelikli vergi danışmanlarıyla çalışır ve onların görüşlerini tasarladığımız yapıyla koordine ederiz.' },
            { q: 'Adi paylar ile imtiyazlı paylar arasındaki fark nedir?', a: 'Adi paylar genellikle oy hakkı ve kârdan pay verir. İmtiyazlı paylar ise kâr payında veya satış ya da tasfiye durumunda öncelik tanır ve çoğunlukla yatırımcılar için kullanılır. Doğru karışım, kontrolü ve değeri nasıl paylaşmak istediğinize bağlıdır.' },
            { q: 'Mevcut bir grubu yeniden yapılandırabilir misiniz?', a: 'Evet. Nitelikli avukatlar ve vergi danışmanlarıyla birlikte yeni holding şirketleri, pay devirleri, şubenin bağlı şirkete dönüştürülmesi ve grup yapılarının sadeleştirilmesi konularında destek veririz.' }
        ],
        related: ['legal-support', 'company-formation', 'process-ipo-readiness']
    },

    'process-ipo-readiness': {
        title: 'İş süreçleri geliştirme ve halka arza hazırlık',
        short: 'Büyümeye — ya da borsaya kote olmaya — hazırlayan sistemler, yönetişim ve raporlama.',
        meta: {
            title: 'Süreç geliştirme ve halka arza hazırlık',
            description:
                'Şirketinizi büyümeye, sermaye bulmaya veya borsaya kote olmaya hazırlayan süreç tasarımı, yönetişim, iç kontroller ve halka arz hazırlık değerlendirmeleri.'
        },
        hero: {
            title: '*Büyümeye* hazır. Halka arza hazır.',
            lead: 'Büyüme her zayıf süreci ortaya çıkarır. Yatırımcıların, denetçilerin ve piyasaların beklediği operasyon, yönetişim ve raporlama disiplinini kurmanıza yardımcı oluruz.'
        },
        overview: [
            'Şirketler büyüyemediğinde sebep nadiren hırs eksikliğidir. Çoğu zaman on kişiyle işleyen süreçler elli kişide çöker, kararların net bir sahibi olmaz ve raporlama işin hızına yetişemez.',
            'Şirketinizin nasıl işlediğini belgeler ve iyileştirir, yönetişim ve politikaları yerine koyarız; ufukta halka arz varsa hazırlık düzeyinizi değerlendirir ve hazırlığı, halka arzın gerektirdiği lisanslı danışmanlarla birlikte koordine ederiz.'
        ],
        idealFor: [
            'İşleyişini kurumsallaştıran hızlı büyüyen şirketler',
            'Yatırıma veya durum tespitine hazırlanan işletmeler',
            'Halka arzı değerlendiren şirketler'
        ],
        includes: [
            { title: 'Süreç haritalama ve SOP’ler', text: 'Temel süreçler belgelenir, sadeleştirilir ve standart işletim prosedürlerine dönüştürülür.' },
            { title: 'Yönetişim çerçevesi', text: 'Yönetim kurulu yapısı, komiteler, yetki devirleri ve karar hakları.' },
            { title: 'Politikalar ve kontroller', text: 'İşletmeyle birlikte ölçeklenen iç politikalar ve kontrol çerçeveleri.' },
            { title: 'Raporlamaya hazırlık', text: 'Yatırımcılar ve denetçiler için yönetim ve finansal raporlama, muhasebecilerinizle birlikte hazırlanır.' },
            { title: 'Halka arz hazırlık değerlendirmesi', text: 'Halka arz beklentilerine göre bir eksiklik analizi ve eksikleri kapatmak için önceliklendirilmiş bir plan.' },
            { title: 'Veri odası hazırlığı', text: 'Kurumsal, hukuki ve operasyonel belgeler yatırımcılar veya danışmanlar için düzenlenir.' }
        ],
        steps: [
            { title: 'Teşhis', text: 'İşletme bugün nasıl işliyor.' },
            { title: 'Eksiklik analizi', text: 'Hedeflerinize veya halka arz beklentilerine göre.' },
            { title: 'Yol haritası', text: 'Önceliklendirilmiş aksiyonlar ve sorumlular.' },
            { title: 'Uygulama', text: 'Süreçler, politikalar ve yönetişim yerinde.' },
            { title: 'Hazırlık incelemesi', text: 'Yatırımcılar veya danışmanlar gelmeden önce kontrol edilir.' }
        ],
        notes: [
            'Halka arz; denetçiler, hukuk müşavirleri ve finansal danışmanlar gibi lisanslı danışmanları içerir. Şirketinizi hazırlar ve onlarla koordinasyon sağlarız; onların yerini almayız.',
            'Halka arz şartları borsadan borsaya farklılık gösterir ve zamanla değişir. Hazırlık planınız hedef pazarınızın güncel kurallarına göre oluşturulur.'
        ],
        faqs: [
            { q: 'Halka arz hazırlığını ne kadar erken düşünmeliyiz?', a: 'Çoğu şirketin düşündüğünden daha erken. Yönetişim, raporlama ve kontrollerin yerleşmesi zaman alır ve yatırımcılar geçmiş performansa bakar. Çalışmaya halka arzdan çok önce başlamak süreci kolaylaştırır.' },
            { q: 'Mevcut danışmanlarımızla çalışıyor musunuz?', a: 'Evet. Muhasebecileriniz, denetçileriniz ve hukuk müşavirlerinizle birlikte çalışır, iş akışlarını aralarında hiçbir şey boşta kalmayacak şekilde koordine ederiz.' },
            { q: 'Halka arz planımız yok. Bu yine de bizi ilgilendirir mi?', a: 'Evet. Aynı disiplin şirketi yönetmeyi kolaylaştırır, yatırım almayı kolaylaştırır ve satışta değerini artırır.' },
            { q: 'Halka arz hazırlık değerlendirmesi neleri kapsar?', a: 'Hedef borsanın şartlarına göre yönetişim ve yönetim kurulu, finansal raporlama ve denetim geçmişi, iç kontroller, hukuki düzen, politikalar ve veri odası hazırlığı. Bir eksiklik listesi ve bunları kapatma planı alırsınız.' },
            { q: 'Hangi borsalara hazırlanmamıza yardımcı olabilirsiniz?', a: 'Planı hedef borsanızın kurallarına göre, örneğin Suudi Borsası’nın Ana Pazarı veya Nomu Paralel Pazarı, oluşturur ve o borsanın gerektirdiği lisanslı danışmanlarla birlikte çalışırız.' }
        ],
        related: ['corporate-structuring', 'legal-support', 'licences-registrations']
    },

    'legal-support': {
        title: 'Hukuki durum tespiti ve kurumsal hukuki destek',
        short: 'Her aşamada açık gözle yapılan durum tespiti ve güvenilir hukuki destek.',
        meta: {
            title: 'Hukuki durum tespiti ve şirket sekreterliği',
            description:
                'Altı ülkede nitelikli yerel avukatlarla birlikte hukuki durum tespiti, şirket sekreterliği desteği, sözleşme incelemesi ve işlem desteği.'
        },
        hero: {
            title: 'Neyi imzaladığınızı bilin. İmzalamadan *önce*.',
            lead: 'Yatırım yapıyor, ortaklık kuruyor ya da sadece şirketinizi yönetiyor olun; riskleri net görmenize ve şirket işlerinizi düzenli tutmanıza yardımcı oluruz.'
        },
        overview: [
            'Her yatırım, ortaklık ve sözleşme hukuki risk taşır. Durum tespiti bu riski taahhütte bulunmadan önce görünür kılar; iyi bir şirket düzeni ise başkaları şirketinizi incelediğinde savunulabilir olmasını sağlar.',
            'İncelemenin kapsamını belirler, kayıtları düzenler ve çalışmayı koordine ederiz. Hukuki durum tespiti, sözleşme hazırlığı, hukuki görüşler ve lisans gerektiren diğer hukuki işler yerel lisanslı avukatlar tarafından yürütülür.'
        ],
        idealFor: [
            'Bir şirketi veya ortağı değerlendiren yatırımcılar',
            'Önemli sözleşmeler veya işlemler yapan şirketler',
            'Güvenilir şirket sekreterliği desteğine ihtiyaç duyan gruplar'
        ],
        includes: [
            { title: 'Hukuki durum tespiti', text: 'Hedef şirketlerin, ortakların ve yatırımların kurumsal, sözleşmesel ve uyum açısından incelenmesi; net bulgularla.' },
            { title: 'Şirket sekreterliği', text: 'Yönetim kurulu ve genel kurul tutanakları, yasal defterler ve yıllık bildirimler güncel tutulur.' },
            { title: 'Sözleşme inceleme ve hazırlama', text: 'Ticari sözleşmeler, gizlilik sözleşmeleri ve standart şartlar incelenir veya hazırlanır.' },
            { title: 'İşlem desteği', text: 'Pay devirleri, sermaye değişiklikleri ve kapanış belgeleri baştan sona koordine edilir.' },
            { title: 'Uyum takvimi', text: 'Şirketlerinizin yasal son tarihleri tek bir yerden takip edilir.' },
            { title: 'Yerel avukat koordinasyonu', text: 'Bir konu yerel lisans gerektirdiğinde nitelikli avukatlar görevlendirilir ve yönetilir.' }
        ],
        steps: [
            { title: 'Kapsam', text: 'Neyin incelenmesi veya desteklenmesi gerektiği.' },
            { title: 'Bilgi', text: 'Belgeler toplanır ve düzenlenir.' },
            { title: 'İnceleme', text: 'Sorunlar belirlenir ve değerlendirilir.' },
            { title: 'Bulgular', text: 'Net bir rapor ve önerilen aksiyonlar.' },
            { title: 'Destek', text: 'Müzakere, kapanış ve takip.' }
        ],
        notes: [
            'BizPath kurumsal hizmetler sunar. Belirli bir ülkede lisanslı avukat gerektiren konular nitelikli yerel avukatlarla yürütülür.',
            'Durum tespiti, sunulan bilgilere dayanır. Her raporda kapsamı ve sınırlarını açıkça belirtiriz.'
        ],
        faqs: [
            { q: 'Bir hukuk bürosu musunuz?', a: 'BizPath ABD merkezli bir kurumsal danışmanlık şirketidir. Sözleşme taslaklarını, hukuki görüşleri ve lisans gerektiren diğer hukuki işleri lisanslı yerel avukatlar yürütür. BizPath kapsamı belirler ve çalışmayı koordine eder.' },
            { q: 'Durum tespiti raporu neleri kapsar?', a: 'Genellikle şirketin hukuki durumu ve ortaklık yapısı, önemli sözleşmeler, lisans ve izinler, uyum, uyuşmazlıklar ve diğer yükümlülükler — işlemin büyüklüğüne ve niteliğine göre kapsamlandırılır.' },
            { q: 'Şirket sekreterimiz olarak görev yapabilir misiniz?', a: 'Şirket sekreterliği desteği verebiliriz: tutanaklar, defterler, kararlar ve yasal bildirimler. Resmi atama şartları ülkeye göre değişir; seçenekleri size açıklarız.' },
            { q: 'Durum tespiti ne zaman yapılmalı?', a: 'Bir satın alma, yatırım, ortak girişim veya büyük bir sözleşme için bağlayıcı bir anlaşma imzalamadan önce. Erken yapılan durum tespiti size yeniden müzakere etmek, güvence istemek veya vazgeçmek için zaman tanır.' },
            { q: 'Şirket sekreterliği desteği neleri kapsar?', a: 'Yasal defterlerin, tutanakların ve kararların güncel tutulması; yönetici, ortak veya sermaye değişiklikleri için bildirimlerin hazırlanması ve yıllık bildirimlerle son tarihlerin takibi.' }
        ],
        related: ['corporate-structuring', 'process-ipo-readiness', 'company-formation']
    }
};

const jurisdictions = {
    'saudi-arabia': {
        marketEntry: {
            eyebrow: 'Suudi pazarına giriş',
            title: '*Suudi Arabistan*’daki ilk adımlarınızı planlayın.',
            lead: 'Krallık’ta ilk şirketinizi açıyor ya da mevcut bir grubu genişletiyor olun, işe Suudi şirketinin gerçekte yapacağı işten başlayın.',
            text: 'Ne satacağınızı, işletmenin kime ait olacağını ve yerel olarak işe alım yapıp yapmayacağınızı bize anlatın. Suudi şirketi ile şubeyi karşılaştırmanıza, gereken belge ve onayları belirlemenize, bankacılığı ve faaliyetin ilk aylarını planlamanıza yardımcı olalım.',
            cta: 'Suudi kuruluşunuzu görüşelim',
            guide: 'Suudi Arabistan’da şirket kuruluşunu inceleyin',
            eligibility: 'MISA uygunluğunuzu kontrol edin',
            reviewTitle: 'Sizinle birlikte incelediklerimiz',
            review: [
                { title: 'Faaliyet ve ortaklık yapısı', text: 'Hangi faaliyetleri tescil ettirmek istediğiniz, payları kimin tutacağı ve bir faaliyetin ayrı bir onay gerektirip gerektirmediği.' },
                { title: 'Şirket ve pay sahibi belgeleri', text: 'Hangi şirket kayıtlarının toplanacağı ve bunların tercüme, onay veya tasdik gerektirip gerektirmediği.' },
                { title: 'Faaliyet gereklilikleri', text: 'Bankacılık, vergi kayıtları ve işe alım planlıyorsanız işveren kayıtları için neler hazırlanması gerektiği.' }
            ]
        },
        name: 'Suudi Arabistan',
        city: 'Riyad',
        chosenFor: 'Körfez’in kalbinde hızla dönüşen ve Vizyon 2030 kapsamında yabancı yatırıma açılan bir pazar.',
        meta: {
            title: 'Suudi Arabistan’da şirket kuruluşu ve iş kurma',
            description:
                'BizPath ile Suudi Arabistan’da şirket kurun: MISA yatırımcı kaydı, ticaret sicili, ZATCA, GOSI ve bankacılık, lisanslı yerel iş ortaklarıyla koordineli.'
        },
        hero: {
            title: '*Suudi Arabistan*’da inşa edin.',
            lead: 'Krallık ekonomisini yeniden şekillendiriyor ve yabancı yatırımcıları aktif olarak ağırlıyor. Lisanslama, tescil ve sonrasındaki her adımda size rehberlik ediyoruz.'
        },
        overview: [
            'Suudi Arabistan Körfez’in en büyük ekonomisidir ve Vizyon 2030 kapsamında iddialı bir çeşitlendirme programının tam ortasındadır. Teknoloji ve turizmden lojistik, imalat ve eğlenceye kadar pek çok sektör açılıyor; hükümet de yabancı şirketlerin yatırım yapmasını ve faaliyet göstermesini kolaylaştırdı.',
            'Kuruluş, sırayla çalışan birkaç kurumu içerir — MISA yatırımcı kaydı, ticaret sicili, vergi, çalışma ve ikamet. Tüm bu sırayı koordine ederiz; böylece şirketiniz yalnızca tescil edilmekle kalmaz, faaliyet gösterebilir hale gelir.'
        ],
        reasons: [
            { title: 'Dönüşen bir pazar', text: 'Vizyon 2030 kapsamındaki büyük ölçekli yatırımlar ve reformlar pek çok sektörde fırsatlar yaratıyor.' },
            { title: 'Yabancı sahipliğe açık', text: 'Pek çok faaliyet, ilgili koşullara ve gerekli onaylara tabi olarak MISA yatırımcı kaydından sonra tamamen yabancı sahipliğe izin verir.' },
            { title: 'Bölgesel erişim', text: 'Körfez ve daha geniş Orta Doğu’daki müşterilere hizmet vermek için bir üs.' }
        ],
        structures: [
            { name: 'Limited şirket (LLC)', text: 'Yabancı yatırımcılar için en yaygın yapı. Sahiplik kuralları, sermaye ve lisanslama faaliyete bağlıdır.' },
            { name: 'Yabancı şirket şubesi', text: 'Mevcut bir şirketin ayrı bir tüzel kişilik kurmadan Krallık’ta faaliyet göstermesini sağlar.' },
            { name: 'Bölgesel genel merkez (RHQ)', text: 'Bölgesel operasyonlarını Suudi Arabistan’dan yöneten çok uluslu gruplar için, özel bir program kapsamında.' },
            { name: 'Anonim şirket', text: 'Daha büyük girişimler ve sermaye piyasası hedefleri olan şirketler için uygundur.' },
            { name: 'Basit anonim şirket (SJSC)', text: '2023’te yürürlüğe giren Şirketler Kanunu ile getirilen daha yeni ve esnek bir tür; genellikle girişimler ve yatırımcı almayı planlayan şirketler için uygundur.' },
            { name: 'Mesleki şirket', text: 'Mühendislik, muhasebe veya hukuk hizmetleri gibi lisanslı mesleki faaliyetler için; ortakların genellikle ilgili mesleki lisansa sahip olması gerekir.' }
        ],
        authorities: [
            { name: 'Yatırım Bakanlığı (MISA)', role: 'Yabancı yatırımcıların kaydı' },
            { name: 'Ticaret Bakanlığı', role: 'Ticaret sicil kaydı ve şirket işlemleri' },
            { name: 'Suudi İş Merkezi', role: 'Pek çok şirket tescil hizmeti için tek erişim noktası' },
            { name: 'Zekât, Vergi ve Gümrük Kurumu (ZATCA)', role: 'Zekât, vergi ve KDV kaydı ile e-fatura' },
            { name: 'İnsan Kaynakları ve Sosyal Kalkınma Bakanlığı', role: 'Çalışma, çalışma izinleri ve Suudileştirme şartları' },
            { name: 'Qiwa', role: 'Çalışma izinleri, sözleşmeler ve Suudileştirme için çalışma hizmetleri platformu' },
            { name: 'Sosyal Sigortalar Genel Kurumu (GOSI)', role: 'İşverenler için sosyal sigorta kaydı' },
            { name: 'Muqeem', role: 'Yabancı personel için ikamet (iqama) hizmetleri' },
            { name: 'Suudi Posta (SPL)', role: 'Şirketin Ulusal Adres kaydı' }
        ],
        considerations: [
            'Faaliyetiniz; lisans türünü, tamamen yabancı sahipliğe izin verilip verilmediğini ve sermaye şartlarını belirler.',
            'İşverenler, sektöre ve şirket büyüklüğüne göre değişen Suudileştirme (Nitaqat) şartlarını karşılamalıdır.',
            'Yurt dışından gelen şirket belgelerinin genellikle onaylanması veya apostil yapılması, bazılarının da Arapçaya çevrilmesi gerekir.',
            'Ticaret sicil kaydından sonra şirket, tam olarak faaliyet gösterebilmeden önce genellikle Ulusal Adres, ZATCA, GOSI, Qiwa ve Muqeem gibi çeşitli devlet platformlarında tanımlanır.',
            'Krallık’ta görev yapacak yabancı çalışanların, şirketin çalışma dosyasına ve Suudileştirme durumuna bağlı çalışma vizelerine ve ikamet izinlerine (iqama) ihtiyacı vardır.',
            'Özel ekonomik bölgeler ve Bölgesel Genel Merkez programı, uygun şirketlere her biri kendi koşullarına sahip ek teşvikler sunar.',
            'Banka hesabı açılışı genellikle ticaret sicil kaydından sonra gelir ve yüz yüze ziyaret gerektirebilir.'
        ],
        faqs: [
            { q: 'Yabancı bir yatırımcı Suudi şirketinin %100’üne sahip olabilir mi?', a: 'Pek çok faaliyette evet. Yabancı yatırımcılar yatırımlarını Yatırım Bakanlığına (MISA) kaydettirir. Bazı faaliyetler yabancı yatırımcılara kapalı veya kısıtlıdır; bazıları da sektör düzenleyicisinin onayını gerektirir. Taahhütte bulunmadan önce faaliyetinizin durumunu teyit ederiz.' },
            { q: 'Kuruluş için Suudi Arabistan’da bulunmam gerekir mi?', a: 'Pek çok adım sizin adınıza yürütülebilir; ancak banka hesabı açılışı veya bazı kayıtlar gibi bazı adımlar ziyaret gerektirebilir. Süreci seyahati en aza indirecek şekilde planlarız.' },
            { q: 'Ticaret sicil kaydından sonra ne olur?', a: 'Ticaret sicili kaydının ardından, faaliyet için gereken kayıtları şirketin yetkili temsilcileri veya lisanslı yerel iş ortakları tamamlar. Bunlar Ulusal Adres, ZATCA, GOSI, Qiwa, Muqeem, Balady ve Ticaret Odası kayıtlarını içerebilir. Banka hesabı başvurularını da koordine ederiz.' },
            { q: 'Kârlar Suudi Arabistan dışına transfer edilebilir mi?', a: 'Genel olarak evet. Suudi Arabistan kâr veya sermayenin yurt dışına transferini kısıtlamaz. Yerleşik olmayan pay sahiplerine yapılan ödemeler stopaja tabi olabilir ve bankalar şirketin bildirimlerinin ve kayıtlarının düzenli olmasını bekler. Yapınıza neyin uygulandığını açıklarız.' },
            { q: 'Bölgesel Genel Merkez programı nedir?', a: 'Bölgesel operasyonlarını Suudi Arabistan’dan yürüten çok uluslu şirketler için bir programdır. Kendine özgü uygunluk kriterleri ve yükümlülükleri vardır; bunları size adım adım anlatabiliriz.' },
            { q: 'Suudileştirme (Nitaqat) şartları nelerdir?', a: 'Suudi işverenlerin, sektörlerine ve büyüklüklerine göre belirlenen oranda Suudi vatandaşı istihdam etmesi gerekir. Şirketin Nitaqat statüsü, alabileceği çalışma vizesi sayısını ve kullanabileceği kamu hizmetlerini etkiler; bu nedenle işe alımı en baştan planlamak faydalıdır.' }
        ]
    },

    'united-states': {
        name: 'Amerika Birleşik Devletleri',
        city: 'Sheridan, Wyoming',
        chosenFor: 'Esnek şirket türleri ve küresel müşterilere, platformlara ve sermayeye erişimiyle dünyanın en büyük ekonomisi.',
        meta: {
            title: 'Yabancılar için ABD’de LLC ve şirket kuruluşu',
            description:
                'Dünyanın her yerinden ABD’de LLC veya C corporation kurun: eyalet seçimi, kayıtlı temsilci, EIN, banka hesabı desteği ve yabancı sahipler için yıllık uyum.'
        },
        hero: {
            title: '*Amerika Birleşik Devletleri*’nde başlayın.',
            lead: 'Bir ABD şirketi, dünyanın dört bir yanındaki müşterilere, ödeme platformlarına ve yatırımcılara kapı açar. Doğru eyaleti ve yapıyı seçmenize ve uyumlu kalmanıza yardımcı oluruz.'
        },
        overview: [
            'Amerika Birleşik Devletleri esnek şirket yapıları, geniş bir müşteri ve yatırımcı havuzu ve küresel işletmelerin dayandığı ödeme ve ticaret platformlarına erişim sunar. Şirketler eyalet düzeyinde kurulur ve her eyaletin kendi harçları, başvuru kuralları ve yıllık yükümlülükleri vardır.',
            'LLC ile corporation arasında seçim yapmanıza, planlarınıza uygun eyaleti belirlemenize yardımcı olur; kuruluşu, federal vergi kaydını, kayıtlı temsilciyi ve bankacılığı — yabancı sermayeli şirketlerin takip etmesi gereken düzenli bildirimlerle birlikte — yönetiriz.'
        ],
        reasons: [
            { title: 'Pazar ve platformlar', text: 'ABD’li müşterilere ve onların etrafında kurulmuş ödeme, pazar yeri ve yazılım platformlarına erişim.' },
            { title: 'Esnek yapılar', text: 'Sadelik ve esneklik için LLC; pay ihracı ve sermaye toplamak için corporation.' },
            { title: 'Yatırımcı aşinalığı', text: 'ABD corporation’ları, girişim sermayesi ve kurumsal yatırımcılar için tanıdık ve iyi bilinen bir yapıdır.' }
        ],
        structures: [
            { name: 'Limited şirket (LLC)', text: 'Esnek ortaklık ve yönetim. Vergilendirme, üye sayısına ve yapılan tercihlere bağlıdır.' },
            { name: 'C corporation', text: 'Girişim sermayesi toplamayı, hisse opsiyonu vermeyi veya ileride halka arz olmayı planlayan şirketlerin olağan tercihi.' },
            { name: 'Eyalet seçimi', text: 'Wyoming ve Delaware farklı nedenlerle sık tercih edilir. Doğru eyalet, nerede ve nasıl faaliyet gösterdiğinize bağlıdır.' }
        ],
        authorities: [
            { name: 'Secretary of State (eyalet düzeyi)', role: 'Şirket kuruluşu, yıllık raporlar ve faaliyet durumu (good standing)' },
            { name: 'Internal Revenue Service (IRS)', role: 'İşveren Kimlik Numarası (EIN) ve federal vergi' },
            { name: 'Kayıtlı temsilci', role: 'Resmi bildirimler için zorunlu eyalet içi adres' },
            { name: 'Eyalet vergi idareleri', role: 'Gerekli olduğunda satış vergisi ve eyalet düzeyinde vergi kayıtları' }
        ],
        considerations: [
            'Her şirketin kurulduğu eyalette bir kayıtlı temsilcisi olmalıdır ve çoğu eyalet yıllık rapor veya franchise vergisi ister.',
            'Yabancı sermayeli ABD şirketlerinin, ABD’de geliri olmasa bile federal raporlama yükümlülükleri olabilir.',
            'Federal gerçek faydalanıcı bildirim kuralları yakın zamanda değişti. Şirketinize neyin uygulandığını başvuru sırasında teyit ederiz.',
            'Yerleşik olmayan şirket sahiplerinin ABD’de banka hesabı açmak için ek belgelere ihtiyacı olabilir.'
        ],
        faqs: [
            { q: 'LLC mi yoksa corporation mı kurmalıyım?', a: 'LLC, sahibi tarafından yönetilen işletmeler için çoğu zaman daha basittir. Girişim sermayesi toplamayı, hisse opsiyonu vermeyi veya halka arz olmayı planlıyorsanız genellikle C corporation tercih edilir. Durumunuz için vergisel ve pratik sonuçları açıklarız.' },
            { q: 'Hangi eyaleti seçmeliyim?', a: 'Nerede faaliyet göstereceğinize, nasıl finansman sağlamayı planladığınıza ve yıllık harçlar için bütçenize bağlıdır. Wyoming ve Delaware popülerdir ancak farklı ihtiyaçlara uygundur. Planlarınızı anladıktan sonra bir eyalet öneririz.' },
            { q: 'ABD’de yerleşik olmayan biri ABD şirketine sahip olabilir mi?', a: 'Evet. LLC veya corporation sahibi olmak için ABD vatandaşlığı veya ikameti şartı yoktur; ancak yerleşik olmayanlar bankacılık ve vergi raporlama gereklilikleri için plan yapmalıdır.' },
            { q: 'Yabancı bir sahip, Sosyal Güvenlik Numarası olmadan EIN alabilir mi?', a: 'Evet. Yabancılara ait ABD şirketleri, SSN veya ITIN olmadan Form SS-4 ile IRS’ten İşveren Kimlik Numarası (EIN) alabilir. İşlem, ABD’li başvuru sahiplerine açık çevrimiçi başvurudan daha uzun sürebilir.' },
            { q: 'Bir ABD şirketinin yıllık yükümlülükleri nelerdir?', a: 'Çoğu eyalet yıllık rapor, franchise vergisi veya her ikisini ister ve her şirketin kayıtlı bir temsilcisi olmalıdır. Ayrıca federal vergi beyannameleri verilir; yabancıya ait tek üyeli LLC’ler için Form 5472 gibi, yabancılara ait birçok şirket için bilgi beyannameleri de buna dahildir.' }
        ]
    },

    'united-kingdom': {
        name: 'Birleşik Krallık',
        city: 'Londra',
        chosenFor: 'Güvenilir bir hukuk sistemi, verimli şirket kuruluşu ve uluslararası iş için saygın bir üs.',
        meta: {
            title: 'Yabancılar için İngiltere’de şirket kuruluşu',
            description:
                'BizPath ile Birleşik Krallık’ta limited şirket kurun: Companies House tescili, kayıtlı adres, HMRC kayıtları, banka desteği ve sürekli uyum.'
        },
        hero: {
            title: '*Birleşik Krallık*’ta kurulun.',
            lead: 'Birleşik Krallık, saygın bir hukuk sistemini verimli ve büyük ölçüde dijital bir kuruluş süreciyle birleştirir. Şirketinizi düzgün kurar ve faaliyet durumunu iyi tutarız.'
        },
        overview: [
            'Bir Birleşik Krallık şirketi, dünya genelindeki müşteriler, ortaklar ve yatırımcılar nezdinde güvenilirlik taşır. Companies House üzerinden kuruluş verimlidir, İngiliz hukuku uluslararası sözleşmelerde yaygın olarak kullanılır ve Londra dünyanın önde gelen finans merkezlerinden biri olmayı sürdürür.',
            'Kuruluşu, kayıtlı adresi, HMRC kayıtlarını ve düzenli bildirimleri koordine ederiz. Düzenlemeye tabi işlemleri yetkili temsilcileriniz veya lisanslı yerel sağlayıcılar tamamlar.'
        ],
        reasons: [
            { title: 'Güvenilirlik', text: 'Müşteriler, ortaklar ve yatırımcılar için tanıdık ve saygın bir ülke.' },
            { title: 'Verimli kuruluş', text: 'Companies House üzerinden net ve büyük ölçüde çevrim içi bir süreç.' },
            { title: 'Hukuki öngörülebilirlik', text: 'İngiliz hukuku ve mahkemeleri uluslararası ticari sözleşmelerde yaygın olarak tercih edilir.' }
        ],
        structures: [
            { name: 'Payla sınırlı özel şirket (Ltd)', text: 'Çoğu işletme için standart yapı; sorumluluk sahip olunan paylarla sınırlıdır.' },
            { name: 'Sınırlı sorumlu ortaklık (LLP)', text: 'Sınırlı sorumlulukla esneklik isteyen mesleki firmalar ve ortaklıklar tarafından sıkça kullanılır.' },
            { name: 'Yabancı şirketin Birleşik Krallık işyeri', text: 'Yeni bir bağlı şirket kurmadan yabancı bir şirketin Birleşik Krallık’taki varlığını tescil eder.' },
            { name: 'Halka açık şirket (PLC)', text: 'Paylarını halka arz etmeyi amaçlayan şirketler için.' }
        ],
        authorities: [
            { name: 'Companies House', role: 'Kuruluş, teyit beyanları, finansal tablolar ve kamuya açık sicil' },
            { name: 'HM Revenue & Customs (HMRC)', role: 'Kurumlar Vergisi, KDV ve bordro (PAYE)' },
            { name: 'Kayıtlı adres', role: 'Resmi yazışmalar için zorunlu Birleşik Krallık adresi' }
        ],
        considerations: [
            'Her Birleşik Krallık şirketinin Birleşik Krallık’ta kayıtlı bir adresi olmalıdır.',
            'Şirketler önemli kontrole sahip kişilerin sicilini tutmalı, yıllık finansal tablolarını ve teyit beyanını sunmalıdır.',
            'Yöneticiler ve önemli kontrole sahip kişiler için yeni kimlik doğrulama şartları aşamalı olarak uygulanmaktadır.',
            'KDV kaydı belirli bir ciro eşiğinin üzerinde zorunlu hale gelir; gönüllü kayıt da bazen faydalı olabilir.'
        ],
        faqs: [
            { q: 'Yerleşik olmayan biri Birleşik Krallık’ta şirket kurabilir mi?', a: 'Evet. Yöneticilerin ve pay sahiplerinin Birleşik Krallık’ta yaşaması gerekmez; ancak şirketin Birleşik Krallık’ta kayıtlı bir adresi olmalı ve yöneticileri kimlik doğrulama şartlarını karşılamalıdır.' },
            { q: 'Bir Birleşik Krallık şirketinin düzenli bildirimleri nelerdir?', a: 'En azından Companies House’a yıllık finansal tablolar ve teyit beyanı, HMRC’ye de Kurumlar Vergisi beyannamesi. Diğer bildirimler KDV kaydına ve personel çalıştırıp çalıştırmadığınıza bağlıdır.' },
            { q: 'Yerleşik olmayan biri olarak Birleşik Krallık’ta banka hesabı açmak zor mu?', a: 'Daha uzun sürebilir ve bazı bankalar Birleşik Krallık’ta yerleşik yönetici ister. Lisanslı ödeme ve elektronik para kuruluşları bir alternatif olabilir. Uygun bir seçenek bulmanıza yardımcı oluruz.' },
            { q: 'Birleşik Krallık’ta şirket tescili ne kadar sürer?', a: 'Companies House, eksiksiz çevrimiçi başvuruları genellikle yaklaşık bir gün içinde tescil eder. Yöneticilerin ve önemli kontrol sahibi kişilerin kimlik doğrulaması ile banka hesabı açılışı daha uzun sürebilir; bu yüzden bunlara erken hazırlanmak faydalıdır.' },
            { q: 'Birleşik Krallık’ta limited şirket için asgari sermaye var mı?', a: 'Hayır. Özel limited şirketler için asgari sermaye şartı yoktur ve birçoğu sembolik bir tutarla başlar. Yine de bankalar ve iş ortakları şirketin faaliyetine uygun şekilde finanse edilmesini bekleyebilir.' }
        ]
    },

    turkiye: {
        name: 'Türkiye',
        city: 'İstanbul',
        chosenFor: 'Avrupa ile Asya arasında köprü kuran, AB ile gümrük birliği bulunan ve güçlü bir sanayi tabanına sahip büyük ve çeşitlendirilmiş bir ekonomi.',
        meta: {
            title: 'Yabancılar için Türkiye’de şirket kuruluşu',
            description:
                'Yabancı yatırımcı olarak Türkiye’de limited veya anonim şirket kurun: ticaret sicili, vergi numarası, yeminli tercüme, banka hesabı ve sürekli uyum.'
        },
        hero: {
            title: '*Türkiye*’ye açılın.',
            lead: 'Türkiye Avrupa’yı, Orta Doğu’yu ve Orta Asya’yı birbirine bağlar ve yabancı yatırımcıya yerli yatırımcıyla aynı muameleyi yapar. Tescil, vergi ve bankacılık süreçlerinde size eşlik eder, şirketinizi uyumlu tutarız.'
        },
        overview: [
            '85 milyonu aşkın nüfusu, sanayi ürünlerinde Avrupa Birliği ile gümrük birliği ve geniş sanayi ve hizmet tabanıyla Türkiye hem büyük bir pazar hem de bölgesel bir merkezdir. Ticari merkezi olan İstanbul’dan Avrupa’ya, Körfez’e ve Orta Asya’ya doğrudan uçuşlar vardır.',
            'Doğrudan Yabancı Yatırımlar Kanunu kapsamında yabancı yatırımcılar, Türk yatırımcılarla aynı şartlarda şirket kurabilir ve şirketin tamamına sahip olabilir. Şirketler Ticaret Bakanlığı’nın MERSİS sistemi üzerinden ticaret siciline, ardından vergi dairesine ve Sosyal Güvenlik Kurumu’na kaydedilir. Her adımı ve arkasındaki belgeleri koordine ederiz.'
        ],
        reasons: [
            { title: 'Bölgeler arası köprü', text: 'Avrupa, Orta Doğu, Kafkasya ve Orta Asya’daki müşterilere hizmet vermek için bir üs.' },
            { title: 'Yatırımcılara eşit muamele', text: 'Çoğu sektörde tamamen yabancı sahiplik; Türk sermayeli şirketlerle aynı haklar.' },
            { title: 'Sanayi ve yetenek', text: 'Güçlü bir sanayi tabanı ile büyük, nitelikli ve genç bir iş gücü.' }
        ],
        structures: [
            { name: 'Limited şirket (Ltd. Şti.)', text: 'Küçük ve orta ölçekli işletmeler için en yaygın yapı. Tek ortaklı olabilir ve sorumluluk taahhüt edilen sermayeyle sınırlıdır.' },
            { name: 'Anonim şirket (A.Ş.)', text: 'Daha büyük girişimler, yatırımcı alan şirketler ve bunu gerektiren düzenlemeye tabi sektörler için uygundur. Paylar serbestçe devredilebilir.' },
            { name: 'Yabancı şirket şubesi', text: 'Yabancı bir şirketin yeni bir şirket kurmadan Türkiye’de ticari faaliyet göstermesini sağlar; yükümlülüklerinden ana şirket sorumlu kalır.' },
            { name: 'İrtibat bürosu', text: 'Yalnızca pazar araştırması ve temsil içindir. Ticari faaliyet yürütemez ve Sanayi ve Teknoloji Bakanlığı’nın iznini gerektirir.' }
        ],
        authorities: [
            { name: 'Ticaret Bakanlığı (MERSİS)', role: 'Şirket tescil sistemi ve ticaret sicili işlemleri' },
            { name: 'Ticaret sicili müdürlükleri', role: 'Şirket tescili ve Türkiye Ticaret Sicili Gazetesi’nde ilan' },
            { name: 'Gelir İdaresi Başkanlığı (GİB)', role: 'Vergi numarası, KDV, kurumlar vergisi ve e-fatura' },
            { name: 'Sosyal Güvenlik Kurumu (SGK)', role: 'İşveren kaydı ve sosyal güvenlik primleri' },
            { name: 'Çalışma ve Sosyal Güvenlik Bakanlığı', role: 'Yabancı çalışanlar için çalışma izinleri' },
            { name: 'Cumhurbaşkanlığı Yatırım Ofisi', role: 'Yabancı yatırımcılar için bilgi ve destek' }
        ],
        considerations: [
            'Yabancı ortakların ve yöneticilerin Türk vergi numarasına ihtiyacı vardır; yurt dışında düzenlenen belgelerin apostilli veya tasdikli olması, yeminli tercüman tarafından Türkçeye çevrilmesi ve genellikle noter onayı alması gerekir.',
            'Limited ve anonim şirketler için asgari sermaye şartları uygulanır ve bu tutarlar yakın zamanda artırıldı. Yapınız için güncel tutarları teyit ederiz.',
            'Şirketler yasal defterleri tutar, KDV ve kurumlar vergisi beyannamelerini Gelir İdaresi’ne verir ve eşikleri aştıklarında e-fatura ve e-deftere geçer.',
            'Yabancı çalışanların, şirketin sermayesi, cirosu ve Türk çalışan sayısı gibi koşullara bağlı olarak Çalışma ve Sosyal Güvenlik Bakanlığı’ndan çalışma izni alması gerekir.',
            'Banka hesabı açmak genellikle vergi numarası, tescil belgeleri ve yetkili bir imzacının şahsen başvurusunu gerektirir.'
        ],
        faqs: [
            { q: 'Bir yabancı Türk şirketinin %100’üne sahip olabilir mi?', a: 'Çoğu sektörde evet. Doğrudan Yabancı Yatırımlar Kanunu yabancı yatırımcılara Türk yatırımcılarla aynı hakları tanır ve bir şirket tek bir yabancı ortağa sahip olabilir. Yayıncılık, havacılık ve bazı gayrimenkul konuları gibi sektörlerin özel kuralları vardır.' },
            { q: 'Kuruluş için Türkiye’ye gelmem gerekir mi?', a: 'Her zaman değil. Tescil genellikle bir Türk konsolosluğunda imzalanan veya yurt dışında apostillenen bir vekâletname ile yürütülebilir. Banka hesabı açılışı ve bazı noter işlemleri yine de ziyaret gerektirebilir.' },
            { q: 'Limited şirket mi anonim şirket mi?', a: 'Limited şirket daha basittir ve sahibi tarafından yönetilen çoğu işletmeye uygundur. Anonim şirket daha büyük projelere, dış yatırımcılara veya ileride halka arza uygundur ve bazı düzenlemeye tabi faaliyetler bunu şart koşar. Planlarınıza göre ikisini karşılaştırırız.' },
            { q: 'Türkiye’de şirket tescili için hangi belgeler gerekir?', a: 'Genellikle ortakların ve yöneticilerin pasaportları ve Türk vergi numaraları, esas sözleşme ve imza beyannameleri. Yabancı tüzel kişi ortakların şirket belgelerinin de apostilli veya tasdikli olması, yeminli tercüman tarafından Türkçeye çevrilmesi ve çoğunlukla noter onayı alması gerekir.' },
            { q: 'Bir Türk şirketinin yabancı müdürü olabilir mi?', a: 'Evet. Müdürlerin Türk vatandaşı veya Türkiye’de yerleşik olması gerekmez; ancak Türk vergi numarasına ve Türkiye’de çalışacaklarsa çalışma iznine ihtiyaçları vardır.' }
        ]
    },

    pakistan: {
        name: 'Pakistan',
        city: 'İslamabad',
        chosenFor: 'Derin yetenek havuzuna ve büyüyen bir teknoloji ve hizmet sektörüne sahip, büyük ve genç bir pazar.',
        meta: {
            title: 'Yabancılar için Pakistan’da şirket tescili',
            description:
                'BizPath ile Pakistan’da şirket tescil ettirin: SECP kuruluşu, NTN ve vergi kaydı, şube ve irtibat ofisi onayları, bankacılık ve kurumsal uyum.'
        },
        hero: {
            title: '*Pakistan*’da büyüyün.',
            lead: 'Pakistan büyük ve genç bir pazar ile derin bir yetenek havuzu sunar. Kuruluş, vergi kaydı ve yabancı yatırımcıların ihtiyaç duyduğu onaylar boyunca size eşlik ediyoruz.'
        },
        overview: [
            'Dünyanın en kalabalık ve en genç nüfuslarından birine sahip Pakistan, büyük bir tüketici pazarı ve hızla büyüyen bir teknoloji, BT ve hizmet yeteneği tabanı sunar. Konumu Güney Asya’yı, Orta Asya’yı ve Orta Doğu’yu birbirine bağlar.',
            'Şirket tescili Pakistan Sermaye Piyasası Kurulu (SECP) üzerinden yapılır; ardından vergi kaydı gelir ve şube veya irtibat ofisi açan yabancı şirketler için Yatırım Kurulu onayı gerekir. Her adımı koordine ederiz.'
        ],
        reasons: [
            { title: 'Yetenek', text: 'Özellikle teknoloji, BT hizmetleri ve mühendislikte büyük ve nitelikli bir iş gücü.' },
            { title: 'Pazar büyüklüğü', text: 'Genç ve giderek dijitalleşen nüfusuyla dünyanın en kalabalık ülkelerinden biri.' },
            { title: 'Stratejik konum', text: 'Güney Asya, Orta Asya, Çin ve Körfez arasında bir köprü.' }
        ],
        structures: [
            { name: 'Özel limited şirket', text: 'SECP’ye tescil edilen, pay sahipleri için sınırlı sorumluluk sağlayan en yaygın yapı.' },
            { name: 'Tek ortaklı şirket (SMC)', text: 'Tek pay sahibi olan, tek başına kurucular için uygun bir özel şirket.' },
            { name: 'Şube veya irtibat ofisi', text: 'Yatırım Kurulu onayına tabi olarak yabancı bir şirketin Pakistan’da faaliyet göstermesini veya temsil edilmesini sağlar.' },
            { name: 'Halka açık şirket', text: 'Daha büyük işletmeler ve halktan sermaye toplamayı planlayan şirketler için.' }
        ],
        authorities: [
            { name: 'Pakistan Sermaye Piyasası Kurulu (SECP)', role: 'Şirket kuruluşu ve kurumsal uyum' },
            { name: 'Federal Gelir İdaresi (FBR)', role: 'Ulusal Vergi Numarası (NTN) ve federal vergiler' },
            { name: 'Yatırım Kurulu (BOI)', role: 'Yabancı şirketlerin şube ve irtibat ofisleri için onaylar' },
            { name: 'Eyalet gelir idareleri', role: 'Eyalete bağlı olarak hizmetler üzerindeki satış vergisi' }
        ],
        considerations: [
            'Yabancı yöneticiler ve pay sahipleri, tescil sürecinin bir parçası olarak güvenlik soruşturmasına tabi olabilir.',
            'Hizmetler üzerindeki satış vergisi eyalet düzeyinde yönetilir; bu nedenle yükümlülükler faaliyet gösterdiğiniz yere bağlıdır.',
            'Yabancı yatırım ve kârların ülkeye geri transferi Pakistan Merkez Bankası düzenlemelerine tabidir.',
            'Yurt dışında düzenlenen belgelerin genellikle tasdik edilmesi veya apostil yapılması gerekir.'
        ],
        faqs: [
            { q: 'Yabancı uyruklu biri Pakistan’da şirket sahibi olabilir mi?', a: 'Çoğu sektörde evet. Yabancı pay sahipleri ve yöneticiler güvenlik soruşturmasına ihtiyaç duyabilir ve bazı sektörlerin özel kuralları vardır. Faaliyetiniz için gereklilikleri teyit ederiz.' },
            { q: 'Şube ile bağlı şirket arasındaki fark nedir?', a: 'Bağlı şirket, işletmenize ait ayrı bir Pakistan şirketidir. Şube veya irtibat ofisi ise yabancı şirketinizin bir uzantısıdır ve Yatırım Kurulu onayı gerektirir. Her birinin farklı vergi, sorumluluk ve faaliyet sonuçları vardır.' },
            { q: 'Hangi vergi kayıtları gereklidir?', a: 'Çoğu şirketin FBR’den bir Ulusal Vergi Numarasına ihtiyacı vardır. Faaliyetinize ve konumunuza bağlı olarak federal veya eyalet düzeyinde satış vergisi kaydı da gerekebilir.' },
            { q: 'Pakistan’da şirket nasıl tescil edilir?', a: 'Tescil SECP üzerinden çevrimiçi yapılır: isim rezervasyonu, kuruluş belgelerinin sunulması ve kuruluş belgesinin düzenlenmesi. Ardından şirket FBR’den Ulusal Vergi Numarası alır ve banka hesabı açar. Yabancı ortaklar ve yöneticiler güvenlik soruşturmasına tabi olabilir.' },
            { q: 'Kârlar Pakistan’dan yurt dışına transfer edilebilir mi?', a: 'Genel olarak evet. Kâr payları ve kârlar, ilgili vergiler ödendikten sonra Pakistan Devlet Bankası döviz düzenlemeleri çerçevesinde bankacılık sistemi üzerinden yurt dışına gönderilebilir. Yabancı yatırımı giriş anında doğru kaydetmek, ileride transferi kolaylaştırır.' }
        ]
    },

    'british-virgin-islands': {
        name: 'Britanya Virjin Adaları',
        city: 'Road Town',
        chosenFor: 'Holding şirketleri, ortak girişimler ve yatırım yapıları için köklü bir uluslararası iş merkezi.',
        meta: {
            title: 'BVI şirket kuruluşu: Business Company',
            description:
                'Holding, ortak girişim veya yatırım yapıları için BVI Business Company kurun: lisanslı kayıtlı temsilci, ekonomik öz rehberliği ve bankacılık desteği.'
        },
        hero: {
            title: '*BVI* üzerinden yapılandırın.',
            lead: 'Britanya Virjin Adaları, uluslararası holding ve yatırım yapıları için uzun süredir yerleşik bir merkezdir. BVI şirketinizi düzgün şekilde kurar ve sürdürürüz.'
        },
        overview: [
            'BVI Business Company, uluslararası holding şirketleri, ortak girişimler ve yatırım yapıları için dünyada en yaygın kullanılan araçlardan biridir. Hukuk sistemi İngiliz common law’una dayanır, şirketler hukuku esnektir ve ülke vergi açısından nötrdür.',
            'Her BVI şirketi lisanslı bir kayıtlı temsilci aracılığıyla çalışmalı ve bölgenin şeffaflık ve ekonomik öz kurallarını karşılamalıdır. Kuruluşu lisanslı sağlayıcılarla koordine eder, sürekli yükümlülüklerinizi anlamanıza ve yerine getirmenize yardımcı oluruz.'
        ],
        reasons: [
            { title: 'Esnek şirketler hukuku', text: 'Kolay şirket yönetimi ve esnek pay yapıları.' },
            { title: 'Vergi nötrlüğü', text: 'Uluslararası holding ve yatırım yapıları için nötr bir üs.' },
            { title: 'Tanıdık hukuk sistemi', text: 'İngiliz common law’una dayalı, gelişmiş bir ticaret mahkemesiyle.' }
        ],
        structures: [
            { name: 'BVI Business Company (BC)', text: 'Holding, ticaret ve yatırım amaçlarıyla kullanılan standart payla sınırlı şirket.' },
            { name: 'Holding ve özel amaçlı şirketler', text: 'Pay, varlık veya fikri mülkiyet tutmak ya da bir projeyi ayrıştırmak için kullanılan BC’ler.' },
            { name: 'Komandit ortaklık', text: 'Bazı yatırım fonu ve ortaklık yapılarında kullanılır.' }
        ],
        authorities: [
            { name: 'BVI Finansal Hizmetler Komisyonu (FSC)', role: 'Kayıtlı temsilciler dahil finansal hizmetlerin düzenleyicisi' },
            { name: 'Şirketler Sicili (Registry of Corporate Affairs)', role: 'Şirket kuruluşu ve şirketler sicili' },
            { name: 'Lisanslı kayıtlı temsilci', role: 'Her BVI şirketi için kanunen zorunlu' }
        ],
        considerations: [
            'Her BVI şirketinin lisanslı bir kayıtlı temsilcisi ve BVI’da kayıtlı bir adresi olmalıdır.',
            'Belirli ilgili faaliyetleri yürüten şirketler ekonomik öz şartlarını karşılamalıdır.',
            'Gerçek faydalanıcı bilgileri kayıtlı temsilci aracılığıyla tutulur ve yıllık bildirimler uygulanır.',
            'BVI şirketleri için banka hesapları, işin nerede yürütüldüğüne bağlı olarak çoğu zaman BVI dışında açılır.'
        ],
        faqs: [
            { q: 'Bir BVI şirketi genellikle ne için kullanılır?', a: 'Esnek şirketler hukuku ve vergi açısından nötr statüsü nedeniyle çoğunlukla holding şirketi, ortak girişim aracı veya bir yatırım yapısının parçası olarak.' },
            { q: 'Ekonomik öz şartları nelerdir?', a: 'Belirli “ilgili faaliyetleri” yürüten BVI şirketleri, BVI’da yeterli öz — yönetim, çalışanlar veya işyeri gibi — gösterdiklerini kanıtlamalıdır. Uygulanıp uygulanmayacağı şirketinizin ne yaptığına bağlıdır.' },
            { q: 'Bir BVI şirketi müşterilerle ticaret yapmaya uygun mu?', a: 'Olabilir; ancak pek çok işletme BVI şirketini, ticaret yaptıkları pazarlardaki faaliyet şirketlerinin üzerinde bir holding aracı olarak kullanır. Planlarınıza hangi yapının uyduğuna karar vermenize yardımcı oluruz.' },
            { q: 'Bir BVI şirketinin kaç yöneticisi ve ortağı olmalı?', a: 'En az bir yönetici ve bir ortak; bunlar aynı kişi olabilir. Herhangi bir uyrukta gerçek veya tüzel kişi olabilirler ve BVI’da yaşamaları gerekmez.' },
            { q: 'BVI şirketleri vergi öder mi?', a: 'BVI, BVI Business Company’lerden kurumlar gelir vergisi almaz; bu şirketler bunun yerine yıllık devlet harcı öder. Ancak sahipler yaşadıkları veya faaliyet gösterdikleri ülkelerde vergilendirilebilir; bu yüzden yapınız için vergi danışmanlığı alın.' }
        ]
    }
};

export default {
    immigration: immigrationCopy('tr'),
    growth: growthCopy('tr'),
    compliance: complianceCopy('tr'),
    pageFaqs: pageFaqCopy('tr'),
    meta: {
        tagline: 'Küresel işe giden yolunuz',
        description:
            'BizPath, ABD merkezli bir şirket kuruluşu ve kurumsal danışmanlıktır. Altı ülkede şirket kuruluşunu, lisanslamayı, bankacılığı ve kurumsal desteği lisanslı yerel iş ortaklarıyla planlar ve koordine ederiz.',
        ogImageAlt: 'BizPath logosu'
    },

    ui: {
        skip: 'İçeriğe geç',
        mainNav: 'Ana menü',
        footerNav: 'Alt bilgi menüsü',
        homeLabel: 'BizPath ana sayfa',
        openMenu: 'Menüyü aç',
        closeMenu: 'Menüyü kapat',
        menu: 'Menü',
        language: 'Dil',
        breadcrumb: 'Sayfa yolu',
        home: 'Ana sayfa',
        localTime: 'Yerel saat',
        explore: 'Keşfet',
        serviceLabel: 'Hizmet',
        of: '/',
        scroll: 'Kaydır',
        whatsappFab: 'WhatsApp’ta bizimle yazışın',
        whatsappMessage: 'Merhaba BizPath, iş kurmak hakkında görüşmek istiyorum.',
        relatedServices: 'İlgili hizmetler',
        otherJurisdictions: 'Diğer ülkeler',
        idealFor: 'Kimler için ideal',
        included: 'Neler dahil',
        howItWorks: 'Nasıl işler',
        goodToKnow: 'Bilmekte fayda var',
        availableIn: 'Sunulduğu ülkeler',
        commonQuestions: 'Sık sorulan sorular',
        overview: 'Genel bakış',
        why: 'Neden',
        structures: 'Yaygın yapılar',
        structuresTitle: 'Doğru *yapıyı* seçin.',
        authorities: 'Muhatap olabileceğiniz kurumlar',
        authoritiesNote: 'BizPath bağımsızdır ve herhangi bir devlet kurumuyla bağlantılı değildir.',
        considerations: 'Dikkate alınması gerekenler',
        whatWeHandle: 'Burada nasıl destek oluyoruz',
        disclaimerShort: 'Yalnızca genel bilgidir — hukuki veya vergisel danışmanlık değildir. Gereklilikler değişir ve koşullarınıza bağlıdır; dosyanız için güncel durumu teyit ederiz.',
        readDisclaimer: 'Sorumluluk reddini okuyun',
        globeLabel: 'BizPath’in altı ülkesini gösteren küre: Suudi Arabistan, Amerika Birleşik Devletleri, Birleşik Krallık, Türkiye, Pakistan ve Britanya Virjin Adaları.',
        dragHint: 'Döndürmek için sürükleyin',
        pageNotFound: 'Sayfa bulunamadı',
        soon: 'Yakında',
        comingSoon: 'Çok yakında'
    },

    nav: {
        services: 'Hizmetler',
        jurisdictions: 'Ülkeler',
        'why-bizpath': 'Neden BizPath',
        about: 'Hakkımızda',
        faq: 'SSS',
        news: 'Haberler',
        contact: 'İletişim',
        login: 'Müşteri girişi',
        allServices: 'Tüm hizmetler',
        allJurisdictions: 'Tüm ülkeler',
        servicesIntro: 'Dört disiplinde yirmi iki hizmet — kuruluş, işletme, insan kaynakları ve finans.',
        resources: 'Makaleler',
        allResources: 'Tüm makaleler',
        browseArticles: '{count} makalenin tümüne göz atın',
        saudiGuides: 'Suudi kuruluş rehberleri',
        eligibility: 'MISA uygunluk kontrolü',
        formation: 'Şirket kuruluşu',
        licences: 'Lisanslar',
        'why-saudi': 'Neden Suudi Arabistan',
        immigration: 'Göçmenlik',

        // Mega menü ve mobil menü (layout/navMenus.js).
        formationIntro: 'Suudi Arabistan, Amerika Birleşik Devletleri, Birleşik Krallık, Türkiye, Pakistan veya Britanya Virjin Adaları’nda planlarınıza uyan yapıyla kurulun.',
        licencesIntro: 'Suudi Arabistan’da iş yapmak için ticari, sınai ve özel lisanslar.',
        whySaudiIntro: 'Vizyon 2030 kapsamında petrol dışı sektörlerde yatırım fırsatları sunan büyük bir Körfez pazarı.',
        formationService: 'Kuruluş hizmetimiz',
        licencesService: 'Lisanslama hizmetimiz',
        menuLabels: {
            disciplines: 'Disipline göre',
            jurisdictions: 'Ülkeye göre',
            companyTypes: 'Suudi şirket türleri',
            planSetup: 'Kuruluşunuzu planlayın',
            licences: 'Suudi lisansları',
            beforeApplying: 'Başvurmadan önce',
            relatedServices: 'Yardımcı hizmetler',
            opportunity: 'Fırsat',
            investing: 'Yabancı olarak yatırım',
            programmes: 'Programlar ve bölgeler'
        },
        menuItems: {
            // Şirket kuruluşu: ülkeler (`jurisdictions`’tan adlandırılır) ve Suudi şirket türleri.
            'saudi-arabia': { text: 'Yabancı yatırımcılara açılan, hızla değişen bir pazar.' },
            'united-states': { text: 'Esnek şirket türleri ve küresel sermayeye erişim.' },
            'united-kingdom': { text: 'Güvenilir bir hukuk sistemi ve verimli şirket kuruluşu.' },
            turkiye: { text: 'Avrupa ile Asya arasında, yatırımcılara açık bir köprü.' },
            pakistan: { text: 'Derin yetenek havuzuna sahip büyük ve genç bir pazar.' },
            'british-virgin-islands': { text: 'Holding şirketleri ve yatırım yapıları.' },
            llc: { title: 'Limited şirket (LLC)' },
            'branch-office': { title: 'Yabancı şirket şubesi' },
            'simplified-joint-stock-company': { title: 'Basit anonim şirket' },
            'joint-stock-company': { title: 'Anonim şirket' },
            'professional-company': { title: 'Mesleki şirket' },
            'regional-headquarters': { title: 'Bölgesel genel merkez (RHQ)' },
            // Lisanslar
            'services-licence': { title: 'Hizmet lisansı', text: 'Danışmanlık, teknoloji ve diğer hizmetler.' },
            'trading-licence': { title: 'Ticaret lisansı', text: 'İthalat, dağıtım, perakende ve e-ticaret.' },
            'misa-licence': { title: 'MISA yatırımcı kaydı', text: 'Yabancı yatırımcıların ilk adımı.' },
            'manufacturing-licence': { title: 'İmalat lisansı', text: 'Fabrikalar, üretim hatları ve sanayi tesisleri.' },
            'agricultural-licence': { title: 'Tarım lisansı', text: 'Tarım, hayvancılık, su ürünleri ve tarım teknolojisi.' },
            'commercial-registration': { title: 'Ticaret sicil kaydı', text: 'Şirketin hukuki kimliği ve sağladıkları.' },
            // Neden Suudi Arabistan
            overview: { title: 'Suudi Arabistan’a genel bakış', text: 'Pazar, yapılar ve kurumlar.' },
            'vision-2030': { title: 'Vizyon 2030', text: 'Yeni sektörleri açan ulusal program.' },
            'expo-2030': { title: 'Expo 2030 Riyad', text: 'Dünya fuarının iş dünyası için anlamı.' },
            'world-cup-2034': { title: 'FIFA Dünya Kupası 2034', text: '2034 öncesi projeler ve tedarik zincirleri.' },
            'foreign-ownership': { title: 'Yabancı sahipliği', text: 'Tamamen yabancı sahipliğin mümkün olduğu alanlar.' },
            'setup-costs': { title: 'Kuruluş maliyetleri', text: 'MISA yatırımcı kaydı ve kuruluş için bütçe.' },
            saudization: { title: 'Suudileştirme ve Nitaqat', text: 'İşe almadan önce yerel istihdam kotaları.' },
            tax: { title: 'Zekât, vergi ve KDV', text: 'Krallık’ta şirketler nasıl vergilendirilir.' },
            'free-zones': { title: 'Özel ekonomik bölgeler', text: 'Vergi, gümrük ve istihdam teşvikleri sunan bölgeler.' },
            incubators: { title: 'İş kuluçka merkezleri', text: 'Girişimler için yumuşak iniş desteği.' },
            'premium-residency': { title: 'Premium İkamet', text: 'İşveren sponsoru olmadan ikamet.' }
        },
        panelTitle: 'Nereden başlayacağınızdan emin değil misiniz?',
        panelText: 'Ne planladığınızı anlatın. Size yolu önerelim.',
        consultCta: 'Görüşme planlayın',
        guidesCta: 'Rehberlere göz atın'
    },

    cta: {
        book: 'Ücretsiz görüşme',
        whatsapp: 'WhatsApp’ta yazışın',
        exploreServices: 'Hizmetleri keşfedin',
        call: 'Bizi arayın'
    },

    authoritiesPage: {
        eyebrow: 'Kurumlar ve siciller',
        title: 'İşlem yapabileceğiniz *kurumlar ve siciller*.',
        lead: 'BizPath başvuruları, kayıtları ve bildirimleri hazırlamanıza yardımcı olur. Gerektiğinde bunları yetkili temsilcileriniz veya lisanslı yerel iş ortakları sunar.',
        filterLabel: 'Ülkeye göre filtrele',
        all: 'Tümü',
        note: 'İsimler yalnızca tanımlama amacıyla gösterilmiştir. BizPath bağımsızdır ve herhangi bir devlet kurumuyla bağlantılı değildir.',
        items: [
            { mark: 'MISA', name: 'Yatırım Bakanlığı', code: 'KSA', role: 'Yabancı yatırımcıların kaydı' },
            { mark: 'MC', name: 'Ticaret Bakanlığı', code: 'KSA', role: 'Ticaret sicil kaydı ve şirket işlemleri' },
            { mark: 'SBC', name: 'Suudi İş Merkezi', code: 'KSA', role: 'Şirket tescili için tek erişim noktası' },
            { mark: 'ZATCA', name: 'Zekât, Vergi ve Gümrük Kurumu', code: 'KSA', role: 'Zekât, vergi ve KDV kaydı, e-fatura' },
            { mark: 'HRSD', name: 'İnsan Kaynakları ve Sosyal Kalkınma Bakanlığı', code: 'KSA', role: 'Çalışma, çalışma izinleri ve Suudileştirme' },
            { mark: 'Qiwa', name: 'Çalışma hizmetleri platformu', code: 'KSA', role: 'Çalışma izinleri ve iş sözleşmeleri' },
            { mark: 'GOSI', name: 'Sosyal Sigortalar Genel Kurumu', code: 'KSA', role: 'İşverenler için sosyal sigorta kaydı' },
            { mark: 'Muqeem', name: 'İkamet hizmetleri platformu', code: 'KSA', role: 'Yabancı personel için iqama hizmetleri' },
            { mark: 'SPL', name: 'Suudi Posta · Ulusal Adres', code: 'KSA', role: 'Şirketin Ulusal Adres kaydı' },
            { mark: 'IRS', name: 'Internal Revenue Service', code: 'USA', role: 'İşveren Kimlik Numarası (EIN) ve federal vergi' },
            { mark: 'Secretary of State', name: 'Eyalet şirket başvuruları', code: 'USA', role: 'Kuruluş, yıllık raporlar ve faaliyet durumu' },
            { mark: 'FinCEN', name: 'Financial Crimes Enforcement Network', code: 'USA', role: 'Uygulandığı durumlarda gerçek faydalanıcı bildirimi' },
            { mark: 'Companies House', name: 'Birleşik Krallık şirketler sicili', code: 'UK', role: 'Kuruluş, teyit beyanları ve finansal tablolar' },
            { mark: 'HMRC', name: 'HM Revenue & Customs', code: 'UK', role: 'Kurumlar Vergisi, KDV ve bordro (PAYE)' },
            { mark: 'MERSİS', name: 'Ticaret Bakanlığı', code: 'TUR', role: 'Şirket tescili ve ticaret sicili işlemleri' },
            { mark: 'GİB', name: 'Gelir İdaresi Başkanlığı', code: 'TUR', role: 'Vergi numarası, KDV ve kurumlar vergisi' },
            { mark: 'SGK', name: 'Sosyal Güvenlik Kurumu', code: 'TUR', role: 'İşveren kaydı ve primler' },
            { mark: 'ÇSGB', name: 'Çalışma ve Sosyal Güvenlik Bakanlığı', code: 'TUR', role: 'Yabancı çalışanlar için çalışma izinleri' },
            { mark: 'SECP', name: 'Pakistan Sermaye Piyasası Kurulu', code: 'PAK', role: 'Şirket kuruluşu ve kurumsal uyum' },
            { mark: 'FBR', name: 'Federal Gelir İdaresi', code: 'PAK', role: 'Ulusal Vergi Numarası (NTN) ve federal vergiler' },
            { mark: 'BOI', name: 'Yatırım Kurulu', code: 'PAK', role: 'Şube ve irtibat ofisleri için onaylar' },
            { mark: 'SBP', name: 'Pakistan Merkez Bankası', code: 'PAK', role: 'Bankacılık ve döviz düzenlemeleri' },
            { mark: 'FSC', name: 'BVI Finansal Hizmetler Komisyonu', code: 'BVI', role: 'Kayıtlı temsilcilerin ve finansal hizmetlerin düzenleyicisi' },
            { mark: 'ROCA', name: 'Şirketler Sicili', code: 'BVI', role: 'Şirket kuruluşu ve şirketler sicili' }
        ]
    },

    home: {
        // Ülke ana sayfaları (/ksa/tr/, /us/tr/...). {country} ülke adının bulunma hâlidir (countryNames);
        // {intro} ülkenin tek satırlık özetidir (nav.menuItems). Sayfanın geri kalanı /tr/ ile ortaktır.
        market: {
            metaTitle: '{country} iş kurulumu ve kurumsal hizmetler',
            metaDescription: 'BizPath, {country} pazarında şirket kuruluşu ve ruhsat işlemlerini destekler, banka hesabı başvurularını lisanslı sağlayıcılarla koordine eder.',
            eyebrow: '{country} iş kuruluşu',
            title: '*{country}* işinize giden net yol.',
            // Türkçede ülke adı cümle içinde bulunma hâli ekiyle kullanılır.
            countryNames: {
                'saudi-arabia': 'Suudi Arabistan’da',
                'united-states': 'Amerika Birleşik Devletleri’nde',
                'united-kingdom': 'Birleşik Krallık’ta',
                turkiye: 'Türkiye’de',
                pakistan: 'Pakistan’da',
                'british-virgin-islands': 'Britanya Virjin Adaları’nda'
            }
        },
        meta: {
            title: 'Yurt dışında şirket kuruluşu ve iş kurma',
            description:
                'Suudi Arabistan, ABD, Birleşik Krallık, Türkiye, Pakistan veya BVI’da şirketinizi kurun: kuruluş, lisans, banka, vize ve uyum için tek ekip.',
        },
        hero: {
            eyebrow: 'Uluslararası iş ve göçmenlik',
            title: 'Şirketinizi kurun ve *uluslararası* pazarlarda büyüyün.',
            lead: 'Şirket kuruluşu, pazara giriş ve operasyonlar için tek ekip. Kurucuların, ailelerin ve ekiplerin yurt dışına taşınmasını planlayın.',
            explore: 'İş seçeneklerini keşfedin',
            // Her kahraman fotoğrafı için alternatif metin.
            sceneAlts: {
                'saudi-arabia': 'Akşam vakti Kingdom Centre kulesi ve Riyad silueti',
                'united-states': 'Akşam vakti One World Trade Center ve Aşağı Manhattan silueti, New York',
                'united-kingdom': 'Gece The Shard ve Londra City silueti',
                turkiye: 'Mavi saatte Galata Kulesi ve İstanbul silueti',
                pakistan: 'Mavi saatte ışıklandırılmış İslamabad’daki Faysal Camii',
                'british-virgin-islands': 'Altın saatte Tortola’da bir plajın üzerindeki yamaç evleri, Britanya Virjin Adaları'
            },
            markets: 'Pazarları keşfedin',
            previousMarket: 'Önceki pazar: {country}',
            nextMarket: 'Sonraki pazar: {country}'
        },
        // Kahraman alanının altındaki kamu kurumları şeridi. Kahramanın gösterdiği ülkeyi izler.
        agencies: {
            note: 'Herhangi bir devlet bağlantısı yoktur.',
            more: 'Tüm kurumlar',
            sets: {
                'saudi-arabia': {
                    title: 'Tüm Suudi kamu kurumlarıyla çalışıyoruz',
                    items: [
                        { key: 'MISA', name: 'Yatırım Bakanlığı (MISA)' },
                        { key: 'MC', name: 'Ticaret Bakanlığı' },
                        { key: 'SBC', name: 'Suudi İş Merkezi' },
                        { key: 'ZATCA', name: 'Zekât, Vergi ve Gümrük Kurumu (ZATCA)' },
                        { key: 'HRSD', name: 'İnsan Kaynakları ve Sosyal Kalkınma Bakanlığı (HRSD)' },
                        { key: 'Qiwa', name: 'Qiwa' },
                        { key: 'GOSI', name: 'Sosyal Sigortalar Genel Kurumu (GOSI)' },
                        { key: 'Muqeem', name: 'Muqeem' },
                        { key: 'SPL', name: 'Suudi Posta (SPL)' }
                    ]
                },
                'united-states': {
                    title: 'ABD federal ve eyalet kurumlarıyla çalışıyoruz',
                    items: [
                        { key: 'IRS', name: 'Internal Revenue Service (IRS)' },
                        { key: 'WYSOS', name: 'Wyoming Secretary of State', caption: 'Wyoming Secretary of State' },
                        { key: 'FinCEN', name: 'Financial Crimes Enforcement Network (FinCEN)', caption: 'FinCEN' },
                        { key: 'DEDOC', name: 'Delaware Division of Corporations', caption: 'Delaware Division of Corporations' },
                        { key: 'USCIS', name: 'ABD Vatandaşlık ve Göçmenlik Hizmetleri (USCIS)' }
                    ]
                },
                'united-kingdom': {
                    title: 'Birleşik Krallık kamu kurumlarıyla çalışıyoruz',
                    items: [
                        { key: 'CH', name: 'Companies House', caption: 'Companies House' },
                        { key: 'HMRC', name: 'HM Revenue & Customs (HMRC)' },
                        { key: 'ICO', name: 'Information Commissioner’s Office (ICO)' },
                        { key: 'FCA', name: 'Financial Conduct Authority (FCA)' }
                    ]
                },
                turkiye: {
                    title: 'Türkiye kamu kurumlarıyla çalışıyoruz',
                    items: [
                        { key: 'MERSIS', name: 'Ticaret Bakanlığı (MERSİS)', caption: 'Ticaret Bakanlığı · MERSİS' },
                        { key: 'GIB', name: 'Gelir İdaresi Başkanlığı (GİB)', caption: 'Gelir İdaresi Başkanlığı' },
                        { key: 'SGK', name: 'Sosyal Güvenlik Kurumu (SGK)', caption: 'Sosyal Güvenlik Kurumu' },
                        { key: 'CSGB', name: 'Çalışma ve Sosyal Güvenlik Bakanlığı', caption: 'Çalışma ve Sosyal Güvenlik Bakanlığı' },
                        { key: 'YO', name: 'Cumhurbaşkanlığı Yatırım Ofisi' },
                        { key: 'GOC', name: 'Göç İdaresi Başkanlığı', caption: 'Göç İdaresi Başkanlığı' }
                    ]
                },
                pakistan: {
                    title: 'Pakistan kamu kurumlarıyla çalışıyoruz',
                    items: [
                        { key: 'SECP', name: 'Pakistan Sermaye Piyasası Kurulu (SECP)', caption: 'SECP' },
                        { key: 'FBR', name: 'Federal Gelir İdaresi (FBR)' },
                        { key: 'BOI', name: 'Yatırım Kurulu (BOI)' },
                        { key: 'SBP', name: 'Pakistan Devlet Bankası (SBP)', caption: 'Pakistan Devlet Bankası' },
                        { key: 'TDAP', name: 'Pakistan Ticareti Geliştirme Kurumu (TDAP)', caption: 'Ticareti Geliştirme Kurumu' }
                    ]
                },
                'british-virgin-islands': {
                    title: 'BVI kamu kurumlarıyla çalışıyoruz',
                    items: [
                        { key: 'FSC', name: 'BVI Finansal Hizmetler Komisyonu (FSC)', caption: 'Financial Services Commission' },
                        { key: 'ROCA', name: 'Şirketler Sicili (ROCA)', caption: 'Registry of Corporate Affairs' },
                        { key: 'GVI', name: 'Virgin Adaları Hükümeti', caption: 'Virgin Adaları Hükümeti' }
                    ]
                }
            }
        },
        services: {
            eyebrow: 'Neler yapıyoruz',
            title: 'Kurun, işletin ve *büyüyün*.',
            lead: 'İhtiyacınız olan hizmeti seçin ya da şirket kuruluşundan sürekli operasyonlara kadar tek bir ekiple çalışın.',
            all: 'Tüm hizmetleri görün',
            featuredLead: 'Planlarınıza uyan ülkeyi ve hukuki yapıyı seçin. Belgelerinizi hazırlar ve başvuruları yetkili temsilcileriniz veya lisanslı yerel sağlayıcılarla koordine ederiz.',
            featuredCta: 'Kuruluşu keşfedin',
            start: 'Buradan başlayın',
            allTitle: 'Tüm hizmetler',
            allText: 'Kuruluş, operasyon, insan kaynakları ve finans alanlarında {n} hizmet daha — tasdik ve vizelerden serbest bölgelere ve halka arza hazırlığa kadar.',
            marketText: 'Bu pazarda sunulan tüm hizmetleri görün.'
        },
        jurisdictions: {
            eyebrow: 'Nerede çalışıyoruz',
            title: 'Altı ülke. *Tek* bir özen standardı.',
            lead: 'Her pazarın kendi kuralları, sicilleri ve ritmi vardır. Nasıl işlediklerini — ve birlikte nasıl işletileceklerini — biliyoruz.',
            cardCta: 'Keşfedin',
            previous: 'Önceki ülke',
            next: 'Sonraki ülke',
            helpTitle: 'Nerede kuracağınızdan emin değil misiniz?',
            helpText: 'Seçenekleri sizinle karşılaştırırız — sahiplik kuralları, bankacılık, vergi durumu ve ulaşmak istediğiniz pazarlar.',
            helpCta: 'Öneri alın'
        },
        process: {
            eyebrow: 'Nasıl işler',
            title: 'Fikirden *faaliyete*.',
            lead: 'Net bir sıra, tek bir muhatap ve sırada ne olduğuna dair sürpriz yok.',
            stepLabel: 'Adım',
            prev: 'Önceki adımlar',
            next: 'Sonraki adımlar',
            steps: [
                { title: 'Görüşme', text: 'İşinizi, nerede faaliyet göstermek istediğinizi, kime ait olduğunu ve başarının sizin için ne anlama geldiğini anlayarak başlarız.' },
                { title: 'Yol haritanız', text: 'Ülkeyi, yapıyı ve adımların sırasını önerir; taahhüt vermeden önce kapsamı, belgeleri ve ücretleri ortaya koyarız.' },
                { title: 'Hazırlık', text: 'Belgelerinizi hazırlar, gerekli onay veya tasdik işlemlerini koordine eder ve kimlik kontrollerini sizinle tamamlarız.' },
                { title: 'Tescil', text: 'Faaliyetinizin gerektirdiği başvuruları koordine ederiz. Başvuruları ilgili kurumlara yetkili temsilciler veya lisanslı sağlayıcılar sunar.' },
                { title: 'Bankacılık', text: 'Banka başvurunuzu hazırlar, ticaret yapmanız için gereken hesapları ve ödeme araçlarını kurmanıza yardımcı oluruz.' },
                { title: 'Faaliyette — ve sonrası', text: 'Eksiksiz bir teslim alırsınız. Uyum, yapılandırma, yönetişim ve büyüme için yanınızda kalırız.' }
            ]
        },
        audiences: {
            title: 'İşiniz için *sıradaki adım* ne?',
            lead: 'Bugünkü ihtiyacınıza uygun seçeneği belirleyin. Seçtiğiniz pazardaki sonraki adımları planlamanıza yardımcı olalım.',
            pathLabel: 'Bu adıma uygun hizmetler',
            cta: 'Bu seçeneği konuşalım',
            helpText: 'Nereden başlayacağınıza henüz karar vermediniz mi?',
            helpCta: 'Seçeneklerinizi konuşalım',
            tabs: [
                {
                    key: 'formation',
                    label: 'Şirket kurun',
                    summary: 'Yeni bir iş kuran girişimciler için.',
                    title: 'Şirket kuruluşunuzu planlayın.',
                    text: 'Ülke ve hukuki yapı seçimine destek oluyor, gerekli belgeleri belirliyor, tescil, lisans ve banka hesabı başvurularını ilgili hizmet sağlayıcılarla koordine ediyoruz.',
                    services: ['company-formation', 'licences-registrations', 'banking-payments']
                },
                {
                    key: 'expansion',
                    label: 'Yeni bir pazara girin',
                    summary: 'Yurt dışına açılan şirketler ve yatırımcılar için.',
                    title: 'Yeni pazarınıza nasıl gireceğinizi belirleyin.',
                    text: 'Şube, bağlı şirket ve diğer yerel yapıları karşılaştırmanıza ve yeni yapının mevcut faaliyetlerinizle nasıl uyum sağlayacağını planlamanıza yardımcı oluyoruz.',
                    services: ['market-entry-consulting', 'company-formation', 'corporate-structuring']
                },
                {
                    key: 'operations',
                    label: 'İşinizi yönetin ve büyütün',
                    summary: 'Faaliyete geçmiş işletmeler için.',
                    title: 'Kuruluştan sonra destek alın.',
                    text: 'Muhasebe, düzenli bildirimler ve şirket kayıtlarınızı organize etmenize yardımcı oluyor, uzman desteği gerektiğinde lisanslı yerel iş ortaklarıyla koordinasyon sağlıyoruz.',
                    services: ['accounting', 'legal-support', 'process-ipo-readiness']
                }
            ]
        },
        principles: {
            eyebrow: 'Yaklaşımımız',
            title: '*Bizden* neler bekleyebilirsiniz.',
            lead: 'Tek bir ekip, net bir plan ve kuruluştan çok sonra da süren destek.',
            stats: { jurisdictions: 'Ülke', services: 'Hizmet', contact: 'Muhatap' },
            items: [
                { title: 'Baştan sona tek ekip', text: 'Dosyanızı bilen özel bir ekip — temsilciler, bankalar ve danışmanlar arasında elden ele geçen bir zincir değil.' },
                { title: 'Taahhütten önce netlik', text: 'Herhangi bir başvuru yapılmadan önce önerilen yolu, ilgili belgeleri ve iş kapsamını görürsünüz.' },
                { title: 'Planınıza göre tasarlanır', text: 'Bize uyan bir paketi değil, faaliyetinize, ortaklık yapınıza ve hedeflerinize uyan yapıyı öneririz.' },
                { title: 'İlk günden sonra da buradayız', text: 'Kuruluş yalnızca başlangıçtır. Uyum, yönetişim ve büyüme desteği işinizi yolunda tutar.' }
            ]
        },
        guides: {
            eyebrow: 'Planlama rehberleri',
            title: '*Kurulmadan* önce neler hazırlanmalı.',
            lead: 'Tescilden önce ve sonra karşınıza çıkacak kararlara hazırlanmak için bu başlangıç noktalarını kullanın.',
            library: 'Kaynak kütüphanesine göz atın',
            items: {
                'company-formation': {
                    title: 'Şirket türü seçeneklerini karşılaştırın',
                    text: 'Şirkete kimin sahip olacağını, müşterilerinizin nerede olduğunu ve yeni işin sözleşme imzalaması, işe alım yapması veya sermaye toplaması gerekip gerekmediğini not edin. Bu, şube, bağlı şirket veya bağımsız şirket seçeneklerini karşılaştırmanız için bir temel sağlar.',
                    cta: 'Kuruluş seçeneklerini keşfedin'
                },
                'banking-payments': {
                    title: 'Kurumsal bankacılığa hazırlanın',
                    text: 'Ortaklık kayıtlarınızı toplayın ve finansmanınızın nereden geldiğini, müşterilerin size ne için ödeme yaptığını ve hangi para birimlerini kullandığınızı açıklamaya hazır olun. Çevrim içi satış yapıyorsanız ödemeleri nasıl almayı planladığınızı da ekleyin.',
                    cta: 'Bankacılık desteğini keşfedin'
                },
                'legal-support': {
                    title: 'Uyumun ilk yılını planlayın',
                    text: 'Şirket kayıtlarını kimin tutacağına ve başvuru ile yenileme tarihlerini kimin takip edeceğine karar verin. Belgelerinizi, defterlerinizi ve kararlarınızı bir arada tutun; böylece bir banka, danışman veya kurum istediğinde ekibiniz bunları bulabilir.',
                    cta: 'Uyum desteğini keşfedin'
                }
            }
        },
        faq: {
            eyebrow: 'SSS',
            title: 'Sorular, *yanıtlar*.',
            lead: 'En sık duyduğumuz sorular. Sizinki burada yoksa doğrudan bize sorun.',
            all: 'Tüm soruları görün'
        }
    },

    services: { ...services, ...servicesMore },
    delivery: {
        model: {
            eyebrow: 'Nasıl çalışıyoruz',
            title: 'Lisanslı yerel iş ortaklarıyla çalışan bir ABD danışmanlık şirketi.',
            text: 'BizPath, ABD’deki RGV Technologies LLC tarafından işletilen bir şirket kuruluşu ve kurumsal danışmanlık markasıdır. Projenize danışmanlık verir, süreci baştan sona planlar ve yönetiriz. Kamu başvuruları, vize işlemleri, yeminli tercüme, hukuki görüşler, vergi beyannameleri ve kayıtlı temsilci hizmetleri gibi düzenlemeye tabi işleri bağımsız ve lisanslı yerel iş ortakları yürütür. Yetkili temsilcileriniz başvuruları doğrudan sunabiliyorsa süreci onlarla koordine ederiz. BizPath tek iletişim noktanız olarak kalır.'
        },
        label: 'Hizmeti sunan',
        services: {
            'company-formation': 'Sicil başvurularını yetkili temsilcileriniz veya yerel sağlayıcılar sunar. Gerektiğinde kayıtlı temsilci hizmetlerini lisanslı yerel iş ortakları verir. BizPath süreci koordine eder.',
            'licences-registrations': 'Kamu başvuruları, gerektiğinde şirketin yetkili temsilcileri veya lisanslı yerel sağlayıcılar tarafından sunulur. BizPath gereklilikleri belirler, dosyaları hazırlar ve koordine eder.',
            'banking-payments': 'Bankalar ve ödeme sağlayıcıları kendi kararlarını verir ve kendi kontrollerini yürütür.',
            'corporate-structuring': 'Hukuki belgeler ve hukuki görüşler, ilgili ülkede lisanslı nitelikli avukatlar tarafından sunulur. BizPath ticari kapsamı oluşturur ve hukuk danışmanını koordine eder.',
            'process-ipo-readiness': 'Halka arz danışmanlığı, aracılık yüklenimi ve hukuki görüşler lisanslı finansal danışmanlar ve hukuk büroları tarafından sunulur. Biz hazırlık ve koordinasyonu destekleriz.',
            'legal-support': 'Sözleşme taslağı ve her türlü hukuki görüş, ilgili ülkede lisanslı nitelikli avukatlar tarafından sunulur. BizPath işi kapsamlandırır, hukuk danışmanını yönetir ve işlemi koordine eder.',
            'saudi-partners': 'Göstermelik hissedar veya yönetici sağlamayız.',
            'free-zones': 'Başvurular, gerektiğinde müşterinin yetkili temsilcileri veya lisanslı yerel sağlayıcılar aracılığıyla sunulur. BizPath dosyayı hazırlar ve süreci koordine eder.',
            'gro-pro-services': 'Suudi Arabistan’daki kamu ilişkileri işleri, müşterinin yetkilendirmesiyle lisanslı kamu hizmetleri iş ortakları tarafından yürütülür.',
            'document-attestation': 'Tasdik ve apostil yetkili makamlarca düzenlenir. Belgeleri hazırlar, yetkili kanallardan sunar ve takip ederiz.',
            'legal-translation': 'Yeminli tercümeler, teslim alan makamın kabul ettiği lisanslı tercüme büroları tarafından düzenlenir.',
            'iso-certification': 'Kuruluşları belgelendirmeye hazırlarız. Belgeler yalnızca akredite belgelendirme kuruluşları tarafından verilir.',
            'real-estate': 'Gayrimenkul işlemleri lisanslı emlak komisyoncuları tarafından yürütülür ve gerektiğinde kira sözleşmeleri Ejar’a kaydedilir.',
            'work-visas': 'Başvurular işverenin kendi Qiwa ve Muqeem hesaplarından veya lisanslı bir kamu hizmetleri sağlayıcısı aracılığıyla sunulur. BizPath dosyayı hazırlar ve her adımı yönetir.',
            'visit-visas': 'Başvurular, rehberliğimizle başvuru sahibi veya davet eden şirket tarafından resmi platformlarda sunulur.',
            'premium-residency': 'Başvurular, Premium İkamet Merkezi’nin resmi platformunda başvuru sahibinin adına sunulur.',
            'payroll-hr': 'Bordro, şirketin kendi GOSI ve Mudad hesaplarında şirket veya lisanslı bir bordro iş ortağı tarafından yürütülür.',
            'job-applications': 'Bireylerin özgeçmiş, profil ve başvurularını hazırlamalarına yardımcı oluruz. İşe alım ajansı değiliz ve işe yerleştirme yapmayız.',
            accounting: 'Defter tutma nitelikli muhasebeciler tarafından sunulur. Yasal denetimler yalnızca lisanslı denetim firmalarınca yapılır.',
            'zakat-tax': 'Beyannameler kayıtlarınızdan hazırlanır ve şirketiniz veya ZATCA portalında atanmış bir vergi temsilcisi tarafından sunulur. Denetlenmiş finansal tablolar lisanslı bir denetçi tarafından hazırlanır.'
        }
    },
    serviceGroups: {
        establish: { title: 'Kuruluş', lead: 'Girişinizi planlayın, şirketi kurun, lisanslayın ve hesaplarını açın.' },
        operate: { title: 'İşletme', lead: 'Kamu işlemleri, belgeler, tedarikçiler, standartlar ve işyerleri.' },
        people: { title: 'İnsan kaynakları ve ikamet', lead: 'Sahipler, çalışanlar ve ziyaretçiler için vize, ikamet ve bordro.' },
        finance: { title: 'Finans, hukuk ve büyüme', lead: 'Muhasebe, vergi, yapı, hukuki destek ve büyümeye hazırlık.' }
    },
    saudiHub: {
        eyebrow: 'Suudi kuruluş rehberleri',
        title: '*Suudi* kuruluşunda derinleşin.',
        lead: 'Şirket türleri, lisanslar ve programlar sade bir dille anlatılıyor.',
        checkTitle: 'MISA lisansı için uygun musunuz?',
        checkText: 'Durumunuza ilk bakış için altı kısa soruyu yanıtlayın. Yaklaşık üç dakika sürer ve hesap gerektirmez.',
        checkCta: 'Uygunluk kontrolünü başlatın'
    },
    servicesPage: {
        marketFilter: 'Pazara göre hizmetler',
        allMarkets: 'Tüm pazarlar',
        meta: {
            title: 'Şirket kuruluşu ve kurumsal hizmetler',
            description:
                '22 iş hizmetini keşfedin: şirket kuruluşu, lisanslar, banka hesabı desteği, vizeler, GRO/PRO, muhasebe, zekât ve vergi ile şirket yapılandırma.'
        },
        hero: {
            eyebrow: 'Hizmetler',
            title: 'İhtiyacınız olan her hizmet. *Tek* ekip.',
            lead: 'Her hizmet tek başına alınabilir. Birlikte ise tüm yolculuğu kapsar — şirketi nerede kuracağınızı seçmekten büyümeye hazır bir şirketi yönetmeye kadar.'
        },
        engage: {
            eyebrow: 'Bizimle çalışmak',
            title: '*Başlamak* kolay.',
            steps: [
                { title: 'Bizimle konuşun', text: 'Planlarınızı anlamak ve ilk sorularınızı yanıtlamak için bir görüşme.' },
                { title: 'Teklifinizi alın', text: 'Kapsamı, belgeleri ve ücretleri yazılı olarak belirtilmiş önerilen bir yol.' },
                { title: 'İşe koyuluyoruz', text: 'Size özel ekibiniz işi devralır ve her adımda sizi bilgilendirir.' }
            ]
        }
    },

    jurisdictions,
    jurisdictionsPage: {
        meta: {
            title: 'Şirket kuruluşu için ülkeleri karşılaştırın',
            description:
                'Suudi Arabistan, ABD, Birleşik Krallık, Türkiye, Pakistan ve BVI’da şirket kuruluşunu karşılaştırın: yapılar, sicil kurumları, sahiplik kuralları.'
        },
        hero: {
            eyebrow: 'Ülkeler',
            title: 'Altı ülke, *tek* ekip.',
            lead: 'Farklı pazarlar, farklı kurallar. İşinizi nerede kuracağınızı seçmenize — ve yapınızdaki her ülkenin birlikte çalışmasına — yardımcı oluruz.'
        },
        glance: {
            eyebrow: 'Bir bakışta',
            title: '*Seçenekleri* karşılaştırın.',
            columns: ['Ülke', 'Yaygın kullanılan yapılar', 'Başlıca sicil veya kurum', 'Genellikle tercih nedeni'],
            rows: {
                'saudi-arabia': ['LLC, şube, bölgesel genel merkez', 'Yatırım Bakanlığı ve Ticaret Bakanlığı', 'Büyük bir Körfez pazarına ve petrol dışı sektörlerdeki fırsatlara erişim'],
                'united-states': ['LLC, C corporation', 'Seçilen eyaletin Secretary of State’i; IRS', 'ABD’li müşteriler, platformlar ve yatırımcılar'],
                'united-kingdom': ['Özel limited şirket, LLP', 'Companies House; HMRC', 'Güvenilirlik ve hukuki öngörülebilirlik'],
                turkiye: ['Limited şirket, anonim şirket, şube', 'Ticaret Bakanlığı (MERSİS); ticaret sicili; GİB', 'Avrupa’ya, Orta Doğu’ya ve Orta Asya’ya köprü'],
                pakistan: ['Özel limited şirket, SMC, şube', 'SECP; FBR; Yatırım Kurulu', 'Yetenek ve büyük, genç bir pazar'],
                'british-virgin-islands': ['BVI Business Company', 'Şirketler Sicili; lisanslı temsilci', 'Holding ve yatırım yapıları']
            }
        },
        choose: {
            eyebrow: 'Doğru seçim',
            title: '*Doğru* ülkeyi belirleyen etkenler.',
            factors: [
                { title: 'Müşterilerinizin nerede olduğu', text: 'Bazı pazarlar yerel bir şirket gerektirir — ya da ödüllendirir.' },
                { title: 'İşin kime ait olduğu', text: 'Sahiplik kuralları, uyruk ve ikamet seçenekleri şekillendirir.' },
                { title: 'Nasıl bankacılık yapacağınız', text: 'Bankacılık ve ödeme erişimi, tescilin kendisi kadar önemli olabilir.' },
                { title: 'Vergi durumunuz', text: 'Şirketin ve sahiplerinin nerede vergilendirildiği; vergi danışmanlarıyla koordineli olarak.' },
                { title: 'Sermaye planlarınız', text: 'Yatırımcılar, halka arz hedefleri ve çıkışlar belirli yapıları öne çıkarır.' },
                { title: 'Öz ve operasyonlar', text: 'Kararların nerede alındığının ve insanların nerede çalıştığının hukuki ve vergisel sonuçları vardır.' }
            ],
            cta: 'Öneri alın'
        }
    },

    about: {
        meta: {
            title: 'Hakkımızda: şirket kuruluşu danışmanlığı',
            description:
                'BizPath; girişimcilerin, şirketlerin ve yatırımcıların altı ülkede kurulmasına ve büyümesine tek bir ekiple yardımcı olan ABD merkezli bir danışmanlıktır.'
        },
        hero: {
            eyebrow: 'BizPath hakkında',
            title: 'Karmaşık olanı *netleştiriyoruz*.',
            lead: 'BizPath tek bir nedenle var: yurt dışında iş kurmak, konuşmadığınız bir dilde bulmaca çözmek gibi hissettirmemeli.'
        },
        story: {
            eyebrow: 'Hikâyemiz',
            title: '*On* görüşme yerine tek ekip.',
            paragraphs: [
                'Uluslararası büyüme genellikle aynı anda pek çok tarafla çalışmak demektir — siciller, temsilciler, bankalar, muhasebeciler, avukatlar ve tercümanlar; her birinin kendi süreci ve takvimi vardır. Bilgiler aralarında kaybolur ve işletme sahibi proje yöneticisine dönüşür.',
                'BizPath hepsini bir araya getirir. Size yolu planlayan, her tarafı koordine eden ve sizi bilgilendiren tek bir özel ekip veririz; böylece iyi kararlar alır ve işinizi kurmaya odaklanırsınız.'
            ]
        },
        model: {
            eyebrow: 'Nasıl çalışıyoruz',
            title: 'Siz bizimle konuşun. Gerisini biz *koordine edelim*.',
            lead: 'Size özel BizPath ekibiniz projenizin merkezinde yer alır ve her adımın gerektirdiği uzmanlarla çalışır.',
            you: 'Siz',
            team: 'BizPath ekibiniz',
            nodes: ['Siciller ve kurumlar', 'Kayıtlı temsilciler', 'Bankalar ve ödeme kuruluşları', 'Yerel avukatlar', 'Vergi danışmanları ve muhasebeciler', 'Tercümanlar ve noterler']
        },
        values: {
            eyebrow: 'Bize yön verenler',
            title: '*Çalışma* ilkelerimiz.',
            items: [
                { title: 'Dolaysız yanıtlar', text: 'Bir ülkenin gerçekte neyi gerektirdiğini — yavaş, maliyetli veya belirsiz kısımlar dahil — size söyleriz.' },
                { title: 'Sahiplenme', text: 'Projenizin, onu ilerletmekten sorumlu özel bir ekibi vardır.' },
                { title: 'Gizlilik', text: 'Bilgileriniz özenle işlenir ve yalnızca dosyanızın gerektirdiği taraflarla paylaşılır.' },
                { title: 'Uzun vadeli bakış', text: 'Yalnızca ilk başvuru için değil, işinizin gittiği yer için tasarlarız.' }
            ]
        },
        company: {
            eyebrow: 'Şirket',
            title: '*BizPath*.',
            text: 'Suudi Arabistan, Amerika Birleşik Devletleri, Birleşik Krallık, Türkiye, Pakistan ve Britanya Virjin Adaları’nda iş kuran ve büyüten müşterilere hizmet veriyoruz.',
            addressLabel: 'Adres'
        }
    },

    why: {
        meta: {
            title: 'Şirket kuruluşunda neden BizPath?',
            description:
                'Sorumluluk alan tek ekip, işe başlamadan yazılı kapsam, lisanslı yerel iş ortakları ve kuruluştan sonra da süren destek. BizPath ile çalışmayı keşfedin.'
        },
        hero: {
            eyebrow: 'Neden BizPath',
            title: 'Tek ekip. Tek *net* yol.',
            lead: 'Yurt dışında iş kurmak, her sicili, bankayı ve danışmanı kendiniz yönetmek anlamına gelmemeli. BizPath sizinle birlikte yürüdüğünde nelerin değiştiğini görün.'
        },
        statement: {
            eyebrow: 'Sözümüz',
            text: 'Yurt dışına açılmak yeni yasalar, yeni lisanslar, yeni bankalar ve yeni evraklar demektir. BizPath tüm bunları tek bir net yola dönüştürür — ve ilk fikirden tam faaliyete kadar o yolu sizinle birlikte yürür.',
            facts: [
                { value: '1', label: 'tüm yolculuğunuz için özel ekip' },
                { value: '6', label: 'üç kıtada ülke' }
            ]
        }
    },

    contact: {
        meta: {
            title: 'İletişim: ücretsiz şirket kuruluşu görüşmesi',
            description:
                'Şirket kuruluşu, lisanslar, bankacılık, vizeler veya yapılandırma için ücretsiz ve bağlayıcı olmayan görüşme alın. Arayın veya WhatsApp: +1 (229) 536-0928.'
        },
        hero: {
            eyebrow: 'İletişim',
            title: 'Bir *sohbetle* başlayın.',
            lead: 'Ne planladığınızı anlatın. Bir görüşme ayarlamak ve yolu birlikte konuşmak için size geri dönelim.'
        },
        side: {
            title: 'Hemen konuşmak mı istersiniz?',
            text: 'Bizi arayın veya WhatsApp’tan mesaj gönderin.',
            phone: 'Telefon ve WhatsApp',
            email: 'E-posta',
            hours: 'Çalışma saatleri',
            address: 'Adres',
            reassure: ['Ücretsiz ve yükümlülük yok', 'Pazarınızı bilen bir uzman', 'Bilgileriniz gizli kalır'],
            office: 'Ofis',
            openMaps: 'Haritalarda aç',
            nextTitle: 'Sonra ne olur',
            next: ['Neye ihtiyacınız olduğunu ve size nasıl ulaşacağımızı anlatın.', 'Size uyan bir zamanı seçin — ya da biz sizinle iletişime geçip ayarlayalım.', 'Bir uzmanla görüşün; önerilen bir yol ve yazılı bir teklif alın.']
        },
        form: {
            title: 'Ücretsiz görüşmenizi talep edin',
            intro: '* ile işaretli alanlar zorunludur.',
            servicesLabel: 'Hangi konuda yardıma ihtiyacınız var?',
            jurisdictionsLabel: 'Nerede kurulmak istiyorsunuz?',
            notSure: 'Henüz emin değilim',
            name: 'Ad soyad',
            email: 'E-posta',
            phone: 'Telefon veya WhatsApp',
            phoneHint: 'Ülke kodunu ekleyin',
            company: 'Şirket adı',
            optional: 'isteğe bağlı',
            country: 'İkamet ettiğiniz ülke',
            countryPlaceholder: 'Bir ülke seçin',
            timeline: 'Ne zaman başlamak istersiniz?',
            timelineOptions: [
                { value: 'asap', label: 'Mümkün olan en kısa sürede' },
                { value: '1-3-months', label: '1–3 ay içinde' },
                { value: '3-6-months', label: '3–6 ay içinde' },
                { value: 'exploring', label: 'Sadece araştırıyorum' }
            ],
            contactMethod: 'Size nasıl ulaşalım?',
            methods: [
                { value: 'email', label: 'E-posta' },
                { value: 'phone', label: 'Telefon araması' },
                { value: 'whatsapp', label: 'WhatsApp' }
            ],
            message: 'Planlarınızdan bahsedin',
            messagePlaceholder: 'İşiniz, yürütmeyi planladığınız faaliyet ve bilmemiz gereken diğer her şey.',
            consent: 'BizPath’in bu bilgileri talebime yanıt vermek için kullanabileceğini kabul ediyorum; ayrıntılar şurada açıklanmıştır:',
            privacy: 'Gizlilik Politikası',
            submit: 'Talebi gönder',
            // Adımlar (BpInquiryForm). Üçüncüsü, randevu, yalnızca bir Cal.com bağlantısı ayarlandığında görünür.
            steps: ['İhtiyaçlarınız', 'Bilgileriniz', 'Randevu seçin'],
            servicesShort: 'Hizmetler',
            servicesFor: '{country} sunulan hizmetler',
            servicesForMany: 'Seçtiğiniz ülkelerde sunulan hizmetler',
            showAll: '{n} hizmetin tümünü göster',
            showFewer: 'Daha az hizmet göster',
            edit: 'Düzenle',
            noneSelected: 'Henüz bir seçim yok — görüşmede konuşuruz',
            stepOf: 'Adım {n} / {total}',
            step1Title: 'Size nasıl yardımcı olabiliriz?',
            step1Intro: 'Uygun olanların hepsini seçin; görüşmeye doğru uzmanı getirmemize yardımcı olur. Henüz emin değil misiniz? Devam edin.',
            step2Title: 'Size nasıl ulaşalım?',
            step3Title: 'Ücretsiz görüşmeniz için bir zaman seçin',
            step3Intro: 'Bir BizPath uzmanıyla görüntülü görüşme. Bilgileriniz zaten dolduruldu; size uyan bir zamanı seçin.',
            next: 'Devam',
            back: 'Geri',
            toBooking: 'Randevuya devam et',
            saved: 'Talebiniz kaydedildi.',
            skipBooking: 'Atla — zamanı ayarlamak için benimle iletişime geçin',
            bookingLoading: 'Uygun zamanlar yükleniyor…',
            bookingFallback: 'Randevu takvimi burada yüklenemedi.',
            bookingOpen: 'Randevu sayfasını açın',
            bookedTitle: 'Görüşmeniz planlandı.',
            bookedWhen: 'Zaman',
            bookedText: 'Video bağlantısını içeren takvim daveti {email} adresine gönderiliyor.',
            sending: 'Gönderiliyor…',
            errors: {
                required: 'Bu alan zorunludur.',
                email: 'Geçerli bir e-posta adresi girin.',
                phone: 'Ülke kodu dahil geçerli bir telefon numarası girin.',
                consent: 'Size yanıt verebilmemiz için lütfen onay verin.',
                summary: 'Lütfen işaretli alanları kontrol edin.',
                network: 'Talebinizi şu anda gönderemedik. Lütfen tekrar deneyin veya bize WhatsApp’tan yazın.',
                rate: 'Kısa sürede çok fazla deneme yapıldı. Lütfen bir dakika bekleyip tekrar deneyin.'
            },
            success: {
                title: 'Teşekkürler — talebiniz gönderildi.',
                text: 'Görüşmenizi ayarlamak için sizinle iletişime geçeceğiz.',
                reference: 'Referans numaranız',
                whatsapp: 'WhatsApp’ta devam edin',
                again: 'Başka bir talep gönderin'
            }
        }
    },

    faqPage: {
        meta: {
            title: 'Şirket kuruluşu SSS: sahiplik, banka, ücretler',
            description:
                'Uluslararası şirket kuruluşu hakkında net yanıtlar: yabancı sahipliği, belgeler, süreler, banka hesapları, Suudi kuruluşu, ücretler ve BizPath ile çalışma.'
        },
        hero: {
            eyebrow: 'SSS',
            title: 'Sorular, *yanıtlar*.',
            lead: 'Müşterilerimizin en çok sorduklarına net yanıtlar. Sizinki burada yoksa doğrudan yardımcı olmaktan memnuniyet duyarız.'
        },
        groups: [
            {
                title: 'Başlarken',
                items: [
                    { q: 'İşim için hangi ülke doğru?', a: 'Müşterilerinizin nerede olduğuna, işin kime ait olduğuna, nasıl bankacılık yapacağınıza, vergi durumunuza ve sermaye toplama planlarınıza bağlıdır. Bir görüşmede seçenekleri karşılaştırır ve bir yol öneririz.' },
                    { q: 'Başlamak için sizden neye ihtiyacınız var?', a: 'İşinizin ve planlarınızın kısa bir tanımı, ortakların ve yöneticilerin bilgileri ve zaman planınıza dair bir fikir. Bir yol önerdiğimizde hangi belgelerin gerektiğini tam olarak söyleriz.' },
                    { q: 'Şirketim zaten varsa yardımcı olabilir misiniz?', a: 'Evet. Pek çok müşteri, hâlihazırda faaliyette olan şirketleri için lisans, bankacılık, yeniden yapılandırma, şirket sekreterliği desteği veya halka arza hazırlık amacıyla bize gelir.' },
                    { q: 'Her ülkeden müşteriyle çalışıyor musunuz?', a: 'Müşterilerimiz pek çok ülkeden geliyor. Hizmetlerimiz Suudi Arabistan, Amerika Birleşik Devletleri, Birleşik Krallık, Türkiye, Pakistan ve Britanya Virjin Adaları’nda iş kurmaya ve işletmeleri desteklemeye odaklanır.' }
                ]
            },
            {
                title: 'Kuruluş ve sahiplik',
                items: [
                    { q: 'Yabancı olarak şirketimin %100’üne sahip olabilir miyim?', a: 'Pek çok ülke ve faaliyette evet. Bazı faaliyetler yabancı sahipliğini sınırlar veya ek onay gerektirir. Bir yapı önermeden önce faaliyetinizi özel olarak kontrol ederiz.' },
                    { q: 'Seyahat etmem gerekir mi?', a: 'Çoğu zaman hayır; ancak bazı tescil ve banka hesabı açılış süreçleri yüz yüze ziyaret veya görüntülü doğrulama gerektirir. Bunu en başta söyler ve seyahati en aza indirecek şekilde planlarız.' },
                    { q: 'Ne kadar sürer?', a: 'Süreler ülkeye, faaliyete ve belgelerin ne kadar hızlı hazırlandığına göre değişir. Dosyanızı inceledikten sonra gerçekçi bir tahmin verir ve süreç boyunca sizi bilgilendiririz.' },
                    { q: 'Belgelerimin onaylanması veya tercüme edilmesi gerekecek mi?', a: 'Sıklıkla. Pek çok kurum onaylı, noter tasdikli veya apostilli suretler ister; bazıları tercüme de ister. Neyin gerektiğini tam olarak söyler ve koordine edebiliriz.' }
                ]
            },
            {
                title: 'Bankacılık',
                items: [
                    { q: 'Banka hesabını garanti edebilir misiniz?', a: 'Hiç kimse banka hesabını garanti edemez — kararlar her bankaya aittir. Eksiksiz ve doğru bir başvuru hazırlar ve profilinize uygun sağlayıcılara başvururuz; bu size en iyi şansı verir.' },
                    { q: 'Uzaktan banka hesabı açabilir miyim?', a: 'Bazı bankalar ve lisanslı ödeme kuruluşları uzaktan hesap açılışı sunar; bazıları ise ziyaret ister. Ülkeniz ve profiliniz için gerçekçi seçenekleri açıklarız.' }
                ]
            },
            {
                title: 'Suudi Arabistan',
                items: [
                    { q: 'Suudi bir ortağa veya sponsora ihtiyacım var mı?', a: 'Çoğu zaman hayır. Bir faaliyet yabancı yatırıma açıksa yabancı yatırımcı, MISA yatırımcı kaydından sonra şirketin tamamına sahip olabilir. Suudi bir ortak gerekli veya faydalıysa uygun adayları bulup incelemenize yardımcı oluruz. Her yapı gerçek sahipliği yansıtır; göstermelik ortaklık düzenlemeleri (tasattur) Suudi Arabistan’da yasaktır ve bunlara aracılık etmeyiz.' },
                    { q: 'Kârlar Suudi Arabistan dışına transfer edilebilir mi?', a: 'Genel olarak evet. Suudi Arabistan kâr veya sermayenin yurt dışına transferini kısıtlamaz. Yerleşik olmayan pay sahiplerine yapılan ödemeler stopaja tabi olabilir ve bankalar şirketin bildirimlerinin ve kayıtlarının düzenli olmasını bekler.' },
                    { q: 'Ekibimizin vize ve ikamet işlemlerinde yardımcı olabilir misiniz?', a: 'Evet. Çalışma vizeleri, çalışma izinleri, iqama’lar, aile ve ziyaret vizeleri ile Premium İkamet başvurularını planlar ve koordine ederiz. İşverenler çalışma ve ikamet başvurularını kendi hesaplarından veya Suudi Arabistan’daki lisanslı sağlayıcılar aracılığıyla sunar. Ziyaret vizeleri ve Premium İkamet için ilgili resmî platformlar kullanılır. Nihai karar ilgili makama aittir.' },
                    { q: 'Kuruluştan sonra muhasebe, zekât ve vergiyi de üstleniyor musunuz?', a: 'Defter tutma, bordro ve GOSI, KDV, zekât ve gelir vergisi uyumu ile kamu ilişkilerini koordine ederiz. Düzenlemeye tabi işler Krallık’taki lisanslı iş ortakları tarafından sunulur.' }
                ]
            },
            {
                title: 'BizPath ile çalışmak',
                items: [
                    { q: 'Hizmetlerinizin ücreti nedir?', a: 'Ücretler ülkeye, yapıya ve iş kapsamına bağlıdır. Görüşmeden sonra yazılı bir teklif göndeririz; böylece taahhüt vermeden önce neyin dahil olduğunu bilirsiniz.' },
                    { q: 'Hukuki veya vergisel danışmanlık veriyor musunuz?', a: 'BizPath işletme ve kurumsal danışmanlık sunar. Hukuk ve vergi danışmanlığını lisanslı yerel avukatlar ve vergi danışmanları verir. Biz onların çalışmalarını koordine ederiz.' },
                    { q: 'Bilgilerim gizli tutuluyor mu?', a: 'Evet. Bilgilerinizi hizmetlerimizi sunmak için kullanır ve yalnızca dosyanızın gerektirdiği taraflarla — siciller, kayıtlı temsilciler, bankalar veya yerel avukatlar gibi — Gizlilik Politikamızda açıklandığı şekilde paylaşırız.' },
                    { q: 'Nasıl iletişim kuracağız?', a: 'Görüntülü görüşme, telefon, e-posta veya WhatsApp ile — size hangisi uygunsa. Size özel ekibiniz sizi her aşamada bilgilendirir.' }
                ]
            }
        ]
    },

    legal: {
        updatedLabel: 'Son güncelleme',
        updated: '2 Aralık 2026',
        contents: 'Bu sayfada',
        docs: {
            privacy: {
                title: 'Gizlilik Politikası',
                description: 'RGV Technologies LLC’nin bir markası olan BizPath’in kişisel bilgileri nasıl topladığı, kullandığı ve koruduğu.',
                intro: 'Bu politika, RGV Technologies LLC’nin bir markası olan BizPath’in (“BizPath”, “biz”) web sitemizi ziyaret ettiğinizde veya bizimle iletişime geçtiğinizde kişisel bilgileri nasıl topladığını, kullandığını, paylaştığını ve koruduğunu açıklar.',
                sections: [
                    { h: 'Biz kimiz', p: ['BizPath, RGV Technologies LLC, 30 N Gould St, Ste N, Sheridan, WY 82801, ABD tarafından işletilmektedir. Bu politikada açıklanan kişisel bilgilerden RGV Technologies LLC sorumludur.'] },
                    { h: 'Topladığımız bilgiler', p: ['Bize verdiğiniz bilgiler: bir talep gönderdiğinizde veya bizimle iletişime geçtiğinizde; adınız, e-posta adresiniz, telefon numaranız, şirket adınız, ikamet ettiğiniz ülke, ilgilendiğiniz hizmetler ve ülkeler ile mesajınız gibi sağladığınız bilgileri toplarız.', 'Otomatik olarak toplanan bilgiler: sunucularımız, web sitesini işletmek ve güvenliğini sağlamak için gereken IP adresiniz, tarayıcı türünüz ve talep edilen sayfalar gibi teknik bilgileri kaydeder. Web sitesinin seçtiğiniz dilde açılması için dil tercihinizi tarayıcınızda saklarız.', 'Projenize ilişkin bilgiler: müşterimiz olursanız, hizmetlerimizi sunmak için gereken kimlik belgeleri, şirket belgeleri ve ortaklar ile yöneticiler hakkındaki bilgileri toplarız.'] },
                    { h: 'Bilgileri nasıl kullanıyoruz', p: ['Kişisel bilgileri; taleplere yanıt vermek ve görüşme ayarlamak, hizmetlerimizi sunmak ve yönetmek, yasal, düzenleyici ve müşterini tanı yükümlülüklerini yerine getirmek, web sitemizin ve sistemlerimizin güvenliğini sağlamak ve hizmetlerimizi geliştirmek için kullanırız.', 'Kişisel bilgileri satmayız ve sizin üzerinizde hukuki sonuç doğuran otomatik karar alma süreçlerinde kullanmayız.'] },
                    { h: 'Hukuki dayanaklar', p: ['Veri koruma yasalarının hukuki dayanak gerektirdiği durumlarda şunlara dayanırız: bir sözleşme kurmadan önce talebiniz üzerine adım atılması ve bu sözleşmenin ifası; yasal yükümlülüklere uyum; haklarınızla dengelenmiş olarak işimizi yürütme ve güvenliğini sağlamadaki meşru menfaatlerimiz; ve istediğimiz durumlarda açık rızanız. Rızanızı istediğiniz zaman geri çekebilirsiniz.'] },
                    { h: 'Bilgilerin paylaşılması', p: ['Kişisel bilgileri yalnızca gerektiğinde paylaşırız: dosyanızda yer alan siciller, kamu kurumları, kayıtlı temsilciler, bankalar, ödeme kuruluşları, yerel avukatlar, vergi danışmanları, tercümanlar ve noterlerle; uygun gizlilik yükümlülükleri altında web sitemizi, sistemlerimizi ve iletişimimizi barındıran hizmet sağlayıcılarla (bir görüşme zamanı seçtiğinizde randevuları yöneten Cal.com dahil); ve kanunen gerektiğinde veya haklarımızı korumak için.', 'Bize WhatsApp üzerinden ulaşırsanız mesajlarınız WhatsApp tarafından da kendi şartları ve gizlilik politikası kapsamında işlenir.'] },
                    { h: 'Uluslararası aktarımlar', p: ['Birden fazla ülkede çalıştığımız için bilgileriniz, Amerika Birleşik Devletleri dahil kendi ülkeniz dışındaki ülkelere aktarılabilir ve orada işlenebilir. Gerektiğinde bu aktarımlar için uygun güvenceler kullanırız.'] },
                    { h: 'Saklama', p: ['Talep bilgilerini talebinize yanıt vermek ve takip etmek için gerektiği süre boyunca, müşteri bilgilerini ise hizmetlerimizi sunmak ve yasal ve düzenleyici kayıt tutma yükümlülüklerini yerine getirmek için gerektiği süre boyunca saklarız. Ardından siler veya anonimleştiririz.'] },
                    { h: 'Güvenlik', p: ['Kişisel bilgileri korumak için şifreli bağlantılar ve erişim kontrolleri dahil teknik ve idari tedbirler kullanırız. Hiçbir iletim veya saklama yöntemi tamamen güvenli değildir; ancak bilgilerinizi korumak ve herhangi bir olaya hızla yanıt vermek için çalışırız.'] },
                    { h: 'Haklarınız', p: ['Yaşadığınız yere bağlı olarak; kişisel bilgilerinize erişme, bunları düzeltme veya silme, belirli işlemelere itiraz etme veya bunları kısıtlama, veri taşınabilirliği ve rızanızı geri çekme haklarına sahip olabilirsiniz. Bir veri koruma otoritesine şikâyette bulunma hakkınız da olabilir. Haklarınızı kullanmak için aşağıdaki iletişim bilgilerinden bize ulaşın.'] },
                    { h: 'Çerezler, analitik ve yerel depolama', p: ['Web sitemiz reklam çerezleri kullanmaz. Dil tercihinizi ve analitik seçiminizi tarayıcınızın yerel depolama alanında saklarız. Analitik yapılandırılmışsa, web sitesinde gösterilen gizlilik seçenekleri aracılığıyla kabul edene kadar kapalı kalır. Bu seçimi istediğiniz zaman değiştirebilirsiniz.'] },
                    { h: 'Bu politikadaki değişiklikler', p: ['Bu politikayı zaman zaman güncelleyebiliriz. “Son güncelleme” tarihi en son ne zaman değiştiğini gösterir.'] },
                    { h: 'İletişim', p: ['Gizlilikle ilgili sorular veya talepler için hello@bizpath.org adresine e-posta gönderin, +1 (229) 536-0928 (telefon veya WhatsApp) numarasından bize ulaşın ya da RGV Technologies LLC, 30 N Gould St, Ste N, Sheridan, WY 82801, ABD adresine yazın.'] }
                ]
            },
            terms: {
                title: 'Kullanım Şartları',
                description: 'BizPath web sitesini kullanımınız için geçerli şartlar.',
                intro: 'Bu şartlar, RGV Technologies LLC tarafından işletilen BizPath web sitesini kullanımınız için geçerlidir. Web sitesini kullanarak bu şartları kabul etmiş olursunuz. Hizmetlerimiz ayrı yazılı hizmet sözleşmeleri kapsamında sunulur.',
                sections: [
                    { h: 'Bu web sitesi hakkında', p: ['Web sitesi BizPath ve hizmetleri hakkında genel bilgi sunar. Bir müşteri ilişkisi oluşturmaz. Müşteri ilişkisi ancak sizinle yazılı olarak bir hizmet anlaşması yaptığımızda başlar.'] },
                    { h: 'Mesleki danışmanlık değildir', p: ['Web sitesindeki içerik genel bilgidir; hukuki, vergisel, finansal veya başka bir mesleki danışmanlık değildir. Koşullarınızı dikkate alan bir danışmanlık almadan buna dayanarak hareket etmeyin. Daha fazla ayrıntı için Sorumluluk Reddimize bakın.'] },
                    { h: 'Web sitesinin kullanımı', p: ['Web sitesini hukuka uygun şekilde kullanmayı ve kötüye kullanmamayı kabul edersiniz — örneğin yetkisiz erişim girişiminde bulunmak, işleyişine müdahale etmek, yanlış bilgi göndermek veya formları aracılığıyla istenmeyen ya da otomatik mesajlar göndermek gibi.'] },
                    { h: 'Fikri mülkiyet', p: ['Web sitesi ve metin, grafik, logo ve tasarım dahil içeriği RGV Technologies LLC’ye veya lisans verenlerine aittir. Sayfaları kendi başvurunuz için görüntüleyip yazdırabilirsiniz; ancak yazılı iznimiz olmadan ticari amaçlarla çoğaltamaz, dağıtamaz veya değiştiremezsiniz.'] },
                    { h: 'Üçüncü taraf bağlantıları ve hizmetleri', p: ['Web sitesi, WhatsApp veya harita hizmetleri gibi üçüncü taraf web sitelerine ve hizmetlerine bağlantı verebilir. Bunların içeriğinden, erişilebilirliğinden veya gizlilik uygulamalarından sorumlu değiliz.'] },
                    { h: 'Erişilebilirlik', p: ['Web sitesini erişilebilir ve doğru tutmayı amaçlarız; ancak kesintisiz, hatasız veya her zaman güncel olacağını garanti etmeyiz ve içeriği istediğimiz zaman değiştirebilir veya kaldırabiliriz.'] },
                    { h: 'Sorumluluğun sınırlandırılması', p: ['Kanunun izin verdiği ölçüde RGV Technologies LLC, web sitesini veya içeriğini kullanmanızdan ya da bunlara dayanmanızdan doğan hiçbir kayıptan sorumlu değildir. Bu şartlardaki hiçbir hüküm, kanunen sınırlandırılamayan sorumluluğu sınırlamaz.'] },
                    { h: 'Uygulanacak hukuk', p: ['Bu şartlar, kanunlar ihtilafı kurallarına bakılmaksızın Amerika Birleşik Devletleri Wyoming Eyaleti yasalarına tabidir ve bunlarla ilgili uyuşmazlıklar, yaşadığınız yerdeki emredici hukuk aksini öngörmedikçe, bu eyaletin mahkemelerine tabidir.'] },
                    { h: 'Dil', p: ['Bu şartlar İngilizce, Arapça ve Türkçe olarak yayımlanmıştır. Sürümler arasında farklılık olması hâlinde İngilizce sürüm geçerlidir.'] },
                    { h: 'Değişiklikler', p: ['Bu şartları zaman zaman güncelleyebiliriz. Bir değişiklikten sonra web sitesini kullanmaya devam etmeniz, güncellenmiş şartları kabul ettiğiniz anlamına gelir.'] },
                    { h: 'İletişim', p: ['Bu şartlarla ilgili sorularınızı hello@bizpath.org adresine e-postayla, RGV Technologies LLC, 30 N Gould St, Ste N, Sheridan, WY 82801, ABD adresine yazılı olarak ya da +1 (229) 536-0928 numarasından telefon veya WhatsApp ile iletebilirsiniz.'] }
                ]
            },
            disclaimer: {
                title: 'Sorumluluk Reddi',
                description: 'BizPath web sitesindeki içeriğin genel niteliği hakkında önemli bilgiler.',
                intro: 'BizPath web sitesindeki herhangi bir bilgiye dayanmadan önce lütfen bu sorumluluk reddini okuyun.',
                sections: [
                    { h: 'Yalnızca genel bilgi', p: ['Bu web sitesindeki ülkeler, şirket yapıları, lisanslar, vergi kayıtları, bankacılık ve mevzuat hakkındaki bilgiler genel rehberlik amacıyla sunulmaktadır. Hukuki, vergisel, finansal veya yatırım danışmanlığı değildir ve özel koşullarınıza ilişkin danışmanlığın yerini tutmaz.'] },
                    { h: 'Gereklilikler değişir', p: ['Kanunlar, düzenlemeler, harçlar ve idari uygulamalar sık sık değişir ve faaliyete, uyruğa, ikamete ve yapıya göre farklılık gösterir. Web sitesini doğru tutmaya özen göstersek de bilgiler en güncel durumu yansıtmayabilir. Taahhüt vermeden önce dosyanız için güncel gereklilikleri teyit ederiz.'] },
                    { h: 'Sonuç garantisi yoktur', p: ['Sicillerin, kamu kurumlarının, bankaların, ödeme kuruluşlarının ve diğer üçüncü tarafların kararları bağımsız olarak alınır. BizPath onayları, süreleri, hesap açılışlarını veya üçüncü bir tarafa bağlı başka herhangi bir sonucu garanti etmez.'] },
                    { h: 'Mesleki hizmetler', p: ['BizPath kurumsal hizmetler sunar. Bir konu belirli bir ülkede lisanslı bir avukat, vergi danışmanı, denetçi veya düzenlemeye tabi başka bir uzman gerektirdiğinde, kendi danışmanlıklarından sorumlu olmaya devam eden nitelikli uzmanlarla çalışırız.'] },
                    { h: 'Üçüncü taraf adları', p: ['Kamu kuruluşlarının, programların ve diğer kuruluşların adları yalnızca tanımlama amacıyla kullanılmaktadır. BizPath bağımsızdır; herhangi bir devlet kurumuyla bağlantılı değildir ve herhangi bir devlet kurumu tarafından onaylanmamıştır.'] }
                ]
            }
        }
    },

    analyticsConsent: {
        title: 'Gizlilik tercihleriniz',
        text: 'İzninizle, web sitesinin nasıl kullanıldığını anlamak ve geliştirmek için analitik kullanırız. Kabul etmediğiniz sürece analitik kapalı kalır.',
        privacy: 'Gizlilik Politikamızı okuyun.',
        accept: 'Analitiği kabul et',
        decline: 'Reddet',
        settings: 'Gizlilik tercihleri'
    },

    footer: {
        statement: 'Küresel bir işe giden tek net yol.',
        regulatory: 'BizPath, RGV Technologies LLC’nin markasıdır; adresi 30 N Gould St, Ste N, Sheridan, WY 82801, USA’dır. BizPath bir hukuk bürosu, muhasebe firması, banka veya devlet kurumu değildir ve herhangi bir kamu otoritesiyle bağlantılı değildir. Düzenlemeye tabi hizmetler lisanslı iş ortakları aracılığıyla sunulur.',
        servicesTitle: 'Hizmetler',
        jurisdictionsTitle: 'Ülkeler',
        companyTitle: 'Şirket',
        contactTitle: 'İletişim',
        legalTitle: 'Yasal',
        privacy: 'Gizlilik Politikası',
        terms: 'Kullanım Şartları',
        disclaimer: 'Sorumluluk Reddi',
        rights: 'Tüm hakları saklıdır.',
        backToTop: 'Başa dön',
        social: {
            linkedin: 'LinkedIn’de BizPath',
            x: 'X’te BizPath',
            instagram: 'Instagram’da BizPath',
            facebook: 'Facebook’ta BizPath',
            youtube: 'YouTube’da BizPath',
            tiktok: 'TikTok’ta BizPath'
        }
    },

    notFound: {
        meta: { title: 'Sayfa bulunamadı', description: 'Aradığınız sayfa bulunamadı.' },
        eyebrow: '404',
        title: 'Bu yol henüz *hiçbir yere* çıkmıyor.',
        text: 'Aradığınız sayfa taşınmış veya artık mevcut değil. Bu bağlantılar sizi yeniden doğru yola çıkaracak.',
        home: 'Ana sayfaya dön',
        services: 'Hizmetlerimiz',
        contact: 'Bize ulaşın'
    }
};
