import { localResources } from './editorial.js';
import saudiZones from './saudi-zones.tr.js';
import { saudiGuides } from './saudi-2027.tr.js';

export default localResources({
    ...saudiZones,
    ...saudiGuides,
    'branch-vs-subsidiary-market-entry': {
        title: 'Yeni bir pazara girerken şube mi, bağlı şirket mi?',
        description: 'Yurt dışında şube veya bağlı şirket seçmeden önce sözleşme tarafını, finansman yöntemini ve işletme giderlerini karşılaştırın.',
        sourceLabels: ['GOV.UK — yabancı şirket kaydı'],
        keyPoints: [
            'Şube genellikle ana şirketin parçası olarak çalışır. Bağlı şirket ise ana şirketin sahip olduğu ayrı bir yerel tüzel kişidir.',
            'İki seçeneği gerçek sözleşme, istihdam, izin ve finansman ihtiyaçlarınıza göre karşılaştırın.',
            'Kuruluş ücretinin yanı sıra düzenli bildirim giderlerini ve pazardan çıkış maliyetini hesaplayın.'
        ],
        sections: [
            { h: 'İlk sözleşmeyi kim imzalayacak?', p: ['Müşterinin hangi şirketle sözleşme yapmak istediğini, ödemenin para birimini ve nereye gönderileceğini yazın. Bir uyuşmazlıkta kimin sorumlu olacağını belirleyin. Şube yapısında sözleşmenin tarafı genellikle ana şirkettir. Bağlı şirket çoğunlukla kendi adına imza atabilir, ancak banka, mal sahibi veya büyük bir müşteri yine de ana şirket garantisi isteyebilir.'] },
            { h: 'Faaliyetiniz iki yapıyla da yürütülebilir mi?', p: ['İki seçeneğin aynı koşullarda mümkün olduğunu varsaymadan önce yerel kuralları inceleyin. Örneğin Birleşik Krallık’ta Companies House, ülkede bir işyeri açan uygun yabancı şirketler için bir kayıt yolu sunar. Hedef pazarda faaliyet konusu, ortaklık yapısı veya ruhsat şartlarının seçenekleri değiştirip değiştirmediğini sorun.'] },
            { h: 'Bir yıllık işletme gideriyle birlikte çıkışı da hesaplayın', p: ['Her iki yapı için bir yıllık bütçe hazırlayın. Sicil, adres, muhasebe, çalışanlar ve ana şirket belgelerinin yenilenmesi için ayrı kalem açın. Plan tutmazsa müşteri sözleşmelerinin devri veya faaliyetin kapatılması için gereken süreyi ve maliyeti de ekleyin.'], list: ['Varlıkların ve fikrî mülkiyetin sahibini belirleyin.', 'Finansmanın sermayeden, borçtan veya müşteri ödemelerinden geleceğini kararlaştırın.', 'İlk sözleşmeyi geciktirebilecek izin veya onayı tespit edin.'] }
        ]
    },
    'cross-border-business-bank-account-checklist': {
        title: 'Uluslararası faaliyet yürüten şirketler için banka hesabı başvuru listesi',
        description: 'Şirketin ortaklarını, imza yetkililerini, fon kaynağını ve hesapta beklenen işlemleri açıklayan bir başvuru dosyası hazırlayın.',
        keyPoints: [
            'Başvuru ile şirket belgelerinde aynı yasal unvanları ve ortaklık bilgilerini kullanın.',
            'Öngörülen ödemeleri mümkünse taraf, para birimi ve işlem hacmiyle açıklayın.',
            'Hassas belge göndermeden önce sağlayıcının kabul şartlarını ve belge biçimlerini sorun.'
        ],
        sections: [
            { h: 'Ortaklık zincirini anlaşılır hâle getirin', p: ['Kuruluş belgesi ve pay kayıtlarıyla başlayın. Zincirdeki her şirketi, en sonunda mülkiyete veya kontrole sahip gerçek kişilere kadar gösteren bir şema ekleyin. Her aşamada ülkeyi ve pay oranını belirtin. Belgelerde farklı ad veya yazım varsa nedenini kaydedin ve düzeltme gerekip gerekmediğini kontrol edin.'] },
            { h: 'Hesabın nasıl kullanılacağını açıklayın', p: ['Ne sattığınızı, müşterilerin nerede olduğunu ve tedarikçi ödemelerinin nereye gideceğini sade bir dille yazın. Faaliyet henüz başlamadıysa tahminleri açıkça işaretleyin ve hangi varsayımlara dayandığını belirtin. Sağlayıcı destekleyici belge istediğinde gerçek bir sözleşme veya fatura, uzun bir sunumdan daha yararlı olabilir.'], list: ['Beklenen para birimlerini ve ödeme ülkelerini yazın.', 'Kurucu sermayesi ile müşteri ödemelerini ayırın.', 'İmza yetkililerini ve her birinin yetki sınırını belirleyin.'] },
            { h: 'Başvuru yapmadan önce sağlayıcıyla teyitleşin', p: ['Sağlayıcının şirket türünüzü, faaliyet konunuzu ve ortaklık profilinizi kabul edip etmediğini kontrol edin. Yüz yüze görüşme, onaylı suret veya güncel adres belgesi isteyip istemediğini sorun. Kimlik belgelerini güvenli kanaldan gönderin ve ilettiklerinizin listesini tutun. Dosyanın eksiksiz olması değerlendirmeyi kolaylaştırır, onay sağlayıcının kontrollerine bağlıdır.'] }
        ]
    },
    'apostille-or-consular-legalisation': {
        title: 'Şirket belgelerinde apostil mi, konsolosluk tasdiki mi?',
        description: 'Şirket belgesi istemeden, vekâletnameyi onaylatmadan veya tercüme yaptırmadan önce hangi tasdik yolunu doğrulamanız gerektiğini öğrenin.',
        sourceLabels: ['HCCH — Apostil Sözleşmesi hakkında bilgi', 'HCCH — sözleşmenin durumu ve yetkili makamlar'],
        keyPoints: [
            'Belgeyi alacak kuruma hangi nüshayı kabul ettiğini sorun.',
            'Apostil Sözleşmesi’nin belgenin düzenlendiği yer ile kullanılacağı yer arasında geçerli olup olmadığını kontrol edin.',
            'Ücret ödemeden önce noter, tasdik ve tercüme işlemlerinin sırasını öğrenin.'
        ],
        sections: [
            { h: 'Apostil neyi doğrular?', p: ['Apostil, Lahey Apostil Sözleşmesi kapsamında yurt dışında kullanılacak uygun bir resmî belgenin kaynağını doğrular. Belgedeki bilgilerin doğruluğunu veya belgenin belirli bir başvuruya yeterli olduğunu göstermez. Hangi kanıtın gerektiğini belgeyi kabul edecek kurum belirler.'] },
            { h: 'Konsolosluk tasdiki ne zaman gündeme gelir?', p: ['Düzenleyen yer ile hedef ülke için yürürlük tarihlerini, varsa itirazları ve bölgesel kapsamı kontrol edin. Sözleşme uygulanmıyorsa ilgili kuruma veya konsolosluğa alternatif bir tasdik süreci ya da muafiyet olup olmadığını sorun. Özel bir vekâletname için tasdikten önce noter işlemi gerekebilir.'] },
            { h: 'Her belge için ayrı bir kontrol listesi oluşturun', p: ['Belge adı, düzenleyen makam, alıcı kurum, kabul edilen belge yaşı ve tasdik yolunu bir tabloda tutun. Asıl nüsha mı, onaylı suret mi, elektronik belge mi istendiğini öğrenin. Tercümenin hangi aşamada yapılacağını ve belirli yetkiye sahip bir tercüman gerekip gerekmediğini teyit edin.'], list: ['Geçerliliği kısa belgeleri başvuru tarihine yakın alın.', 'Göndermeden önce adları, tarihleri ve sicil numaralarını kontrol edin.', 'Tasdikli son nüshayı tercümesiyle birlikte saklayın.'] }
        ]
    },
    'us-ein-for-founders-outside-the-us': {
        title: 'Yurt dışından ABD EIN başvurusu nasıl hazırlanır?',
        description: 'Ana işyeri ABD dışında olan kurucular için SS-4 formu, sorumlu kişi ve IRS başvuru yollarına ilişkin pratik rehber.',
        sourceLabels: ['IRS — EIN ve başvuru yöntemleri', 'IRS — SS-4 formu talimatları'],
        keyPoints: [
            'EIN, ABD federal vergi idaresinin kullandığı bir şirket veya kuruluş kimlik numarasıdır.',
            'Başvuru yolunu, işletmenin ana işyerine ve güncel IRS talimatlarına göre seçin.',
            'Kuruluş kaydıyla uyumlu bilgiler kullanın ve şirketi fiilen kontrol eden sorumlu kişiyi belirleyin.'
        ],
        sections: [
            { h: 'Ana işyeri ABD dışındaysa nasıl başvurulur?', p: ['IRS, ana işyeri ABD dışında bulunan başvuru sahiplerini uluslararası telefon kanalına veya SS-4 formunun faks ya da posta yoluyla gönderilmesine yönlendirir. Kayıtlı temsilcinizin ABD adresi varsa, çevrimiçi seçeneğin kullanılabileceğini varsaymadan önce işletmenin fiilî konumunu belirleyin. Gönderim bilgilerini doğrudan IRS’den kontrol edin.'] },
            { h: 'Başlamadan önce hangi bilgiler hazır olmalı?', p: ['Kuruluş belgesini, yasal unvanı, posta adresini, faaliyet konusunu ve sorumlu kişinin bilgilerini hazırlayın. Başvuruya yardım eden yetkili ile şirketi fiilen kontrol eden kişi farklı olabilir. Sorumlu kişiye ait bir vergi kimlik numarası yoksa ilgili alanı doldurmadan önce IRS’nin durumunuza uygun talimatlarına bakın.'], list: ['Kuruluş belgesindeki adı IRS’nin biçim kurallarına uygun kullanın.', 'Başvurunun bir kopyasını ve gönderim kanıtını saklayın.', 'Cevap beklerken yeni başvuru göndermek yerine mevcut başvuruyu takip edin.'] },
            { h: 'Numara tahsis edildikten sonra ne yapılır?', p: ['IRS onayını finans ekibinizin güvenli biçimde erişebileceği bir yerde saklayın. Banka ve danışmanlarla işlemlerde aynı numara ve unvanı kullanın. Ayrı vergi beyannameleri, eyalet kayıtları veya ruhsatlar gerekip gerekmediğini öğrenin. EIN bir kimlik numarasıdır ve tek başına vergi statüsünü veya banka onayını belirlemez.'] }
        ]
    },
    'turkiye-company-formation-mersis-checklist': {
        title: 'Türkiye’de şirket kuruluşu için MERSİS hazırlık listesi',
        description: 'MERSİS işlemlerine başlamadan önce ticaret sicili için ortak, şirket ve imza yetkisi belgelerini hazırlayın.',
        sourceLabels: ['Invest in Türkiye — Türkiye’de iş kurma rehberi', 'T.C. Ticaret Bakanlığı — MERSİS portalı'],
        keyPoints: [
            'MERSİS, Türkiye’de ticaret sicili işlemlerinde kullanılan elektronik sistemdir.',
            'Belge listesi şirket türüne ve ortakların gerçek ya da tüzel kişi olmasına göre değişir.',
            'Randevu almadan önce yurt dışından gelen belgeler ve imzalar için sicilin talimatlarını kontrol edin.'
        ],
        sections: [
            { h: 'Başvuru için hangi şirket bilgileri gerekir?', p: ['Ticaret unvanı, merkez adresi, faaliyet konusu, sermaye ve payların dağılımıyla başlayın. Şirketi kimin, hangi yetkilerle temsil edeceğini belirleyin. Şirket sözleşmesini hazırlamadan önce limited şirket ile anonim şirketi yönetim ve finansman ihtiyaçlarınız açısından karşılaştırın.'] },
            { h: 'Yabancı ortak için belgeler nasıl değişir?', p: ['Gerçek kişi ortak için sicilin kabul ettiği kimlik belgelerini ve tercümeleri teyit edin. Ortak bir şirketse güncel sicil bilgilerini ve imza yetkisini hangi belgelerin kanıtlayacağını ve kuruluşu onaylayan bir karar gerekip gerekmediğini sorun. İsimler ve tarihler tüm belgelerde tutarlı kalacak şekilde tasdik ve resmî tercüme sırasını planlayın.'] },
            { h: 'Ticaret sicili başvurusunu hangi işler izler?', p: ['Tescil belgelerini saklayın. Mali müşavir, banka ve istihdamdan sorumlu ekip için bir devir listesi hazırlayın. Doğrulanmış adresi, imza yetkililerini ve faaliyet tanımını paylaşın. İşe başlamadan alınması gereken sektörel izin veya ruhsatları açılış takvimine ekleyin.'] }
        ]
    },
    'first-90-days-international-company-checklist': {
        title: 'Yurt dışında şirket kurduktan sonraki ilk 90 gün',
        description: 'Tescili bir çalışma planına dönüştürün. Şirket kayıtları, banka işlemleri, faturalama, işe alım ve düzenli bildirimleri takvime alın.',
        keyPoints: [
            'Şirketinize ve geçerli teslim tarihlerine uygun bir uyum takvimi oluşturun.',
            'Para hareketi başlamadan önce bankacılık onaylarını, fatura düzenini ve muhasebeyi hazırlayın.',
            'Her göreve bir sorumlu ve tamamlanma kanıtı atayın.'
        ],
        sections: [
            { h: '1–15. günler: belgeleri güvene alın ve izinleri teyit edin', p: ['Onaylı tescil belgelerini, şirket sözleşmesini, ortaklık kayıtlarını ve imza yetkilerini kontrollü bir alanda saklayın. İlk ay yapmayı planladığınız işleri yazın ve gerekli izinlerin yürürlükte olduğunu teyit edin. Açık kalan her işe bir tarih ve sorumlu belirleyin.'] },
            { h: '16–45. günler: tahsilat ve ödemeye hazırlanın', p: ['Banka dosyasını tamamlayın, onay limitlerini belirleyin ve sermaye ile masraf iadelerinin nasıl kaydedileceğini kararlaştırın. Mali müşavirden örnek faturayı ve bir ödemenin banka kaydıyla eşleştirilmesini gözden geçirmesini isteyin. İşe alım planlıyorsanız başlangıç tarihinden önce bordro ve çalışma izni şartlarını öğrenin.'] },
            { h: '46–90. günler: ilk raporlama döngüsünü deneyin', p: ['İlk ayın işlemlerini banka ekstreleriyle karşılaştırın ve dayanak belgelerin bulunabildiğini kontrol edin. Her bildirim için dönemi, son tarihi, sorumluyu ve gönderim kanıtının saklanacağı yeri yazın. Dış hizmet sağlayıcıya bağlı işleri erken takip edin.'], note: '90 günlük takvim bir planlama örneğidir. Daha erken doğan yasal yükümlülükler ve süreler önceliklidir.' }
        ]
    },
    'uk-confirmation-statement-checklist': {
        title: 'Birleşik Krallık şirketleri için teyit bildirimi kontrol listesi',
        description: 'Companies House teyit bildiriminden önce şirket kaydını, inceleme dönemini ve kimlik doğrulama gerekliliklerini gözden geçirin.',
        sourceLabels: ['GOV.UK — şirket teyit bildirimi rehberi', 'Companies House — kimlik doğrulama zamanları', 'Companies House — Nisan 2028 hesap bildirimi değişiklikleri (İngilizce)'],
        keyPoints: ['Şirketinize ait son teslim tarihini Companies House sicilinden kontrol edin.', 'Şirket faal olmasa da kayıt bilgilerini inceleyin.', 'Yıllık hesaplar, vergi beyannameleri ve kimlik doğrulama için ayrı hatırlatıcı kullanın.'],
        sections: [
            { h: 'Teyit bildiriminin amacı nedir?', p: ['Bildirim, Companies House’un şirketiniz hakkında tuttuğu bilgilerin doğruluğunu teyit eder. Faal olmayan şirketler de dahil olmak üzere en az 12 ayda bir inceleme yapılması ve bildirim verilmesi gerekir. Erken gönderim yeni bir inceleme dönemi başlatabileceğinden sicildeki şirket tarihlerini kontrol edin.'] },
            { h: 'Hangi bilgiler karşılaştırılmalı?', p: ['Kayıtlı adresi, yöneticileri, sermayeyi, pay sahiplerini, önemli kontrole sahip kişileri ve faaliyet sınıfını kendi kayıtlarınızla karşılaştırın. Teyitten önce hangi değişikliklerin ayrı bildirilmesi gerektiğini öğrenin. Her kişi için güncel kimlik doğrulama talimatlarını inceleyin ve kişisel kodları güvenli kanaldan paylaşın.'] },
            { h: 'Gönderimden sonra neyi saklamalısınız?', p: ['Kabul edilen bildirimi ve makbuzu saklayın, bir sonraki tarihi takvime alın. Mali müşavirin veya şirket sekreterinin ihtiyaç duyduğu belgelere erişmesini sağlayın. Teyit bildiriminin amacı yıllık hesaplardan ve vergi beyanlarından farklıdır. Her biri için ayrı kayıt açın.', '1 Nisan 2028’den itibaren ticari yazılım kullanma planı yıllık hesapların sunulması içindir. Teyit bildirimi için Companies House’un ilgili rehberini izleyin.'], cite: [1, 3] }
        ]
    },
    'pakistan-ezfile-company-formation-checklist': {
        title: 'Pakistan’da şirket kuruluşu için SECP eZfile kontrol listesi',
        description: 'Pakistan’ın SECP eZfile portalına başvurmadan önce şirket adını, kurucu bilgilerini ve tescil belgelerini hazırlayın.',
        sourceLabels: ['SECP — şirket tescili ve eZfile rehberi'],
        keyPoints: ['Başvuruyu hazırlamadan önce şirket türünü seçin.', 'SECP ad rezervasyonunu ayrı olarak veya tescille birlikte yapma seçeneği sunar.', 'Tescilden sonraki işletme hazırlıklarına zaman ayırın.'],
        sections: [
            { h: 'Şirket türünü ve adını birlikte değerlendirin', p: ['Şirketin ortaklarını ve kurucuların yetkilerini belirleyin. SECP, tek ortaklı özel şirketi diğer şirket türlerinden ayrı tanımlar. Uygun alternatif adlar belirleyin ve tercih ettiğiniz adla marka çalışması veya belge hazırlığına başlamadan önce resmî rehberi inceleyin.'] },
            { h: 'Başvuru hangi bilgilere dayanır?', p: ['Kayıtlı adresi, ana faaliyet konusunu, kurucu ve yönetici bilgilerini ve önerilen pay dağılımını bir araya getirin. Kimlik belgeleriyle formlardaki adları karşılaştırın. eZfile’da ad rezervasyonunu ayrı mı, kuruluşla birlikte mi yapacağınızı seçin. Yurt dışında bulunan bir ortak varsa ek belge koşullarını başvuru öncesinde öğrenin.'] },
            { h: 'Onaydan sonra dosyayı nasıl devretmeli?', p: ['Tescil belgesini, gönderilen belgeleri ve ödeme kayıtlarını birlikte saklayın. Vergi kaydı, banka hesabı ve sektörel izinlerin kimin sorumluluğunda olduğunu belirleyin. Yalnızca gerekli kayıtları güvenli kanallardan paylaşın ve ilk bildirim ile yenileme tarihlerini sorumlulara iletin.'] }
        ]
    },
    'bvi-company-registry-records-checklist': {
        title: 'Britanya Virjin Adaları şirketlerinde inceleme için hangi sicil belgeleri gerekir?',
        description: 'İşlem veya banka incelemesi için sicil sorgusu, geçerli durum belgesi ya da belirli bir belgenin onaylı sureti arasında seçim yapın.',
        sourceLabels: ['BVI FSC — sicil araması ve edinilebilen şirket belgeleri', 'BVI FSC — yıllık finansal bildirim düzenlemeleri (İngilizce)', 'BVI FSC — güncellenen formların doldurulmasına ilişkin rehber (İngilizce)'],
        keyPoints: ['Doğru tüzel kişiyi belirlemek için unvan ve sicil numarasıyla başlayın.', 'Temel durum bilgileri için sicil aramasını kullanın. Alıcıya belge ya da onaylı suret gerekip gerekmediğini sorun.', 'Siparişten önce belgenin güncellik ve tasdik koşullarını öğrenin.'],
        sections: [
            { h: 'Sicil sorgusu hangi bilgileri verir?', p: ['Finansal Hizmetler Komisyonu, sicil aramasında şirket numarası, şirketin durumu, kayıtlı temsilci ve kayıtlı ofis gibi bilgilerin edinilebileceğini belirtiyor. Sorgu, işlem öncesinde unvan veya durum farkını incelemeye yarar. Belge siparişinden önce hangi bilgiyi doğrulamak istediğinizi belirleyin.'] },
            { h: 'Ne zaman sertifika veya suret istenebilir?', p: ['Banka, alıcı veya danışman şirketin geçerli durum belgesini ya da belirli bir sicil belgesinin onaylı suretini isteyebilir. Tam belge adını, ne kadar güncel olması gerektiğini ve kabul edilen tasdik biçimini sorun. Durum belgesi tek başına kimin sözleşme imzalayabileceğini göstermeyebilir. Gerekli ek kanıtı teyit edin.'] },
            { h: 'Şirket inceleme dosyası nasıl düzenlenir?', p: ['Her belgenin tarihini, düzenleyen makamı ve alıcısını kaydedin. Sicil raporunda, sözleşmelerde ve iç kayıtlarda şirket numarasını eşleştirin. Bir tutarsızlık varsa dosyaya dayanarak işlem yapmadan önce kayıtlı temsilciye nedenini sorun. Hassas kimlik ve ortaklık belgelerine erişimi sınırlandırın.'] },
            { h: 'Finansal bildirimin yapıldığına dair belge istenirse ne yapılmalı?', p: ['Şirkete ve kayıtlı temsilcisine hangi kanıtı sunabileceklerini sorun. Kapsama giren kuruluşlar yıllık finansal bildirimlerini kayıtlı temsilcilerine verir. Güncellenen formlar 2027 ve sonrasında verilmesi gereken bildirimler için geçerlidir. İncelediğiniz mali dönem için hangi formun kullanıldığını doğrulayın.'], cite: [2, 3] }
        ]
    }
});
