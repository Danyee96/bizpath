import { localNews } from './editorial.js';
import { saudiNews } from './saudi-2027.tr.js';
import outlook2027 from './news-2027.tr.js';
import december2026 from './news-december-2026.tr.js';

export default localNews({
    ...december2026,
    ...saudiNews,
    ...outlook2027,
    'turkiye-january-2026-trade-figures': {
        title: 'Türkiye’nin ocak ayı ihracatı 20,3 milyar dolar oldu',
        description: 'Ticaret Bakanlığı ocak ihracatında yıllık yüzde 3,9 düşüş, ocak sonu itibarıyla son 12 ayın ihracatında ise yüzde 3,7 artış açıkladı.',
        cover: { figure: '20,3 mlr $', label: 'Ocak 2026 mal ihracatı' },
        sourceLabels: ['T.C. Ticaret Bakanlığı — Ocak 2026 dış ticaret verileri'],
        sections: [
            { h: 'Ticaret Bakanlığı ne açıkladı?', p: ['Bakanlığın 2 Şubat açıklamasına göre ocak ayı mal ihracatı 20 milyar 328 milyon dolar oldu. Bu rakam Ocak 2025’e göre yüzde 3,9 daha düşük. İthalat 28 milyar 681 milyon dolarla geçen yılın aynı ayına yakın seyrederken ticaret hacmi 49 milyar 9 milyon dolar olarak kaydedildi.'], cite: [1] },
            { h: 'Aylık düşüş ile 12 aylık artış nasıl birlikte okunur?', p: ['Ocak sonu itibarıyla son 12 ayda ihracat 272 milyar 529 milyon dolara ulaştı. Bu, bir önceki karşılaştırılabilir döneme göre yüzde 3,7 artış demek. Aylık ölçüm tek bir ocak ayını karşılaştırır. Daha uzun dönem, aydan aya değişimi yumuşatır. İki ölçüm de tek başına belirli bir ürüne olan talebi göstermez.'], cite: [1] },
            { h: 'Pazara girmeden önce hangi veriler gerekli?', p: ['Ulusal rakamları başlangıç noktası olarak kullanın. Kendi ürününüz ve hedef pazarınız için satış verisini ve alıcı beklentilerini araştırın. Navlun, gümrük vergileri, ödeme koşulları ve kur riskini içeren bir maliyet tablosu hazırlayın.'], list: ['İthalatı ve gümrük belgelerini kimin üstleneceğini belirleyin.', 'Şirket kurmaya karar vermeden önce distribütörle satış ile doğrudan satışı karşılaştırın.'] }
        ]
    },
    'uk-companies-house-fees-february-2026': {
        title: 'Companies House, Birleşik Krallık’ta kuruluş ve bildirim ücretlerini değiştirdi',
        description: '1 Şubat 2026’dan itibaren dijital şirket kuruluşu 100 £, dijital teyit bildirimi 50 £ ve dijital isteğe bağlı sicilden terkin 13 £ oldu.',
        cover: { figure: '100 £', label: '1 Şubat’tan itibaren dijital kuruluş ücreti' },
        sourceLabels: ['Companies House — Şubat 2026 ücret değişikliği duyurusu', 'Companies House — tam ücret tarifesi'],
        sections: [
            { h: 'Kurucular için öne çıkan üç ücret', p: ['1 Şubat 2026’dan itibaren dijital kuruluş başvurusunun ücreti 100 £, 12 aylık ödeme dönemindeki ilk dijital teyit bildiriminin ücreti 50 £ ve dijital isteğe bağlı sicilden terkin başvurusunun ücreti 13 £. Kâğıt başvuru ve yazılımla gönderim farklı ücretlere tabi olabileceğinden kullanacağınız kanalı tarifeden kontrol edin.'], cite: [1, 2] },
            { h: '100 £ tutarındaki ödeme neyi kapsıyor?', p: ['Bu, Companies House’un başvuru ücretidir. Hizmet teklifinde adres, belge hazırlama veya danışmanlık gibi kalemler de bulunabilir. Resmî ücretlerin ve hizmet bedellerinin ayrı yazılmasını, kuruluş sonrası tekrarlayan kalemlerin belirtilmesini isteyin.'] },
            { h: 'İlk yıl bütçesine neleri eklemeli?', p: ['Teyit bildirimi için ayrı bir kalem açın. Şirketinizin durumuna göre hesapların hazırlanması, vergi işlemleri ve profesyonel desteği de bütçelendirin. Şirketi kapatmayı planlıyorsanız 13 £ tutarındaki ücrete dayanarak hareket etmeden önce isteğe bağlı terkin şartlarını kontrol edin.'], cite: [2] }
        ]
    },
    'us-irs-2026-individual-filing-season': {
        title: 'ABD’de IRS 2026 bireysel vergi beyanı sezonunu açtı',
        description: 'IRS, 2025 vergi yılına ait federal bireysel gelir vergisi beyannamelerini 26 Ocak 2026’da almaya başladı. Kurucuların şirket yükümlülüklerini ayrıca değerlendirmesi gerekiyor.',
        cover: { figure: '26 Ocak', label: '2026 bireysel beyan sezonunun başlangıcı' },
        sourceLabels: ['IRS — 2026 beyan sezonunun açılışı'],
        sections: [
            { h: '26 Ocak’ta hangi süreç başladı?', p: ['ABD Gelir İdaresi IRS, 2025 vergi yılına ait federal bireysel gelir vergisi beyannamelerini 26 Ocak 2026’da almaya ve işlemeye başladı. Duyuru, bireysel federal beyannameler için genel son tarihi 15 Nisan 2026 olarak veriyor.'], cite: [1] },
            { h: 'Şirket ile kurucu için neden ayrı takvim gerekir?', p: ['Duyuru kişisel beyannamelerle ilgili. Şirketin ayrıca federal veya eyalet düzeyinde beyanları, bilgi bildirimleri ve bordro yükümlülükleri olabilir. Şirket unvanı tek başına şirketin vergi statüsünü göstermez. Danışmanınızdan şirket ve ortak için geçerli beyanları ayrı ayrı belirlemesini isteyin.'] },
            { h: 'Beyan hazırlığında hangi bilgiler işe yarar?', p: ['Önceki beyannameleri, yıl sonu hesaplarını, ortakların şirkete koyduğu veya şirketten çektiği tutarları ve resmî bildirimleri derleyin. Ortaklık, faaliyet veya çalışılan eyalet değişikliklerini belirtin. ABD dışında ikamet ediyorsanız veya yurt dışı geliriniz varsa, size uygulanacak kuralların ve tarihlerin incelenebilmesi için bunu en başta açıklayın.'] }
        ]
    },
    'bvi-fsc-prudential-return-reminder': {
        title: 'Britanya Virjin Adaları’nda FSC, şirket hizmet sağlayıcılarına yıllık bildirimi hatırlattı',
        description: 'FSC’nin Ocak 2026 genelgesi, tröst ve şirket hizmet sağlayıcıları için 31 Ocak tarihini hatırlattı. Bu bildirim şirketlerin yıllık mali bildiriminden ayrı.',
        cover: { figure: '31 Ocak', label: 'Hizmet sağlayıcıların düzenleyici bildirim tarihi' },
        sourceLabels: ['BVI FSC — 2026 tarihli 1 numaralı sektör genelgesi', 'BVI FSC — şirketlerin yıllık mali bildirimine ilişkin açıklama'],
        sections: [
            { h: 'Genelge kimlere yönelik?', p: ['Finansal Hizmetler Komisyonu’nun 23 Ocak tarihli genelgesi, tröst ve şirket hizmeti sunan kuruluşlara yönelik. Genelge, düzenleyici yıllık bildirimin komisyona sunulması için 31 Ocak tarihini hatırlatıyor ve güncellenen elektronik forma yönlendiriyor.'], cite: [1] },
            { h: 'Şirketin yıllık mali bildirimi bundan nasıl ayrılır?', p: ['FSC ayrı bir açıklamasında, kapsama giren BVI şirketlerinin yıllık mali bildirimini kayıtlı temsilcilerine sunduğunu belirtiyor. Bu bildirimin takvimi şirketin mali yılına bağlıdır. Ocak genelgesindeki tarihi müşteri şirketin mali bildirim tarihi olarak kullanmayın.'], cite: [1, 2] },
            { h: 'Yöneticiler temsilcilerine ne sormalı?', p: ['Şirket için geçerli bildirimleri, hangi dönemin kapsandığını, kayıtları ne zaman iletmeniz gerektiğini ve kullanılacak formu yazılı olarak teyit edin. Teslim teyidini saklayın. Her bildirimin adı, alıcısı ve sorumlusunun ayrı kaydedilmesi, birbirine benzeyen yükümlülüklerin karışmasını önler.'] }
        ]
    },
    'saudi-commercial-registrations-q4-2025': {
        title: 'Suudi Arabistan’da 2025’in son çeyreğinde 123 bin ticari sicil kaydı düzenlendi',
        description: 'Ticaret Bakanlığı’nın son çeyrek bültenine göre yeni ticari sicil kayıtlarında Riyad ilk sırada yer aldı. Riyad’ı Doğu Bölgesi ve Mekke izledi.',
        cover: { figure: '123 bin', label: '2025’in dördüncü çeyreğinde düzenlenen ticari sicil kaydı' },
        sourceLabels: ['Suudi Arabistan Ticaret Bakanlığı — 2025 dördüncü çeyrek iş dünyası bülteni, sayfa 22'],
        sections: [
            { h: 'Çeyrek bülteninde hangi sayılar var?', p: ['Suudi Arabistan Ticaret Bakanlığı, 2025’in son çeyreğinde yaklaşık 123 bin ticari sicil kaydı düzenlendiğini bildirdi. Riyad’da 45.623, Doğu Bölgesi’nde 20.087, Mekke’de 19.218 kayıt düzenlendi. Bakanlığa göre üç bölgenin toplam payı yüzde 69.'], cite: [1] },
            { h: 'Toplam kayıt sayısı şirket türlerini gösteriyor mu?', p: ['Manşetteki sayı, düzenlenen ticari sicil kayıtlarının toplamı. Bülten, şirket türlerine ilişkin ayrı bir dağılım veriyor. Örneğin limited şirket türünde 42.850 kayıt bulunuyor. Şirket türlerini karşılaştırırken toplama bakmak yerine bu dağılımı kullanın.'], cite: [1] },
            { h: 'Kuruluş yeri seçerken bu veriyi nasıl kullanabilirsiniz?', p: ['Sicil kayıtları araştırılacak bölgeler için bir başlangıç noktası sağlar. Karar vermeden önce müşterilere ve çalışanlara yakınlığı, işyeri şartlarını, faaliyetin gerektirdiği izinleri ve bunların maliyetini karşılaştırın. Bunlar, şirketinizin faaliyete geçme planı açısından toplam kayıt sayısından daha anlamlıdır.'] }
        ]
    },
    'pakistan-secp-registrations-first-half-fy2026': {
        title: 'Pakistan’da 2026 mali yılının ilk yarısında 21.668 şirket tescil edildi',
        description: 'Pakistan Menkul Kıymetler ve Borsa Komisyonu, 2025–26 mali yılının ilk altı ayında şirket kuruluşlarının bir önceki yıla göre yüzde 29 arttığını açıkladı.',
        cover: { figure: '21.668', label: '2026 mali yılının ilk yarısında tescil edilen şirket' },
        sourceLabels: ['SECP — ilk yarı şirket tescil verileri, 6 Ocak 2026'],
        sections: [
            { h: 'Tesciller nasıl değişti?', p: ['Pakistan Menkul Kıymetler ve Borsa Komisyonu (SECP), Temmuz–Aralık 2025 döneminde 21.668 yeni şirket kaydettiğini açıkladı. Bir önceki yılın aynı döneminde bu sayı 16.839’du. Yeni şirketlerin toplam ödenmiş sermayesi 30,7 milyar Pakistan rupisi olarak bildirildi.'], cite: [1] },
            { h: 'Hangi alan tescil sayısında öne çıktı?', p: ['Bilgi teknolojileri ve e-ticaret kategorisi 4.277 yeni şirketle ilk sırada yer aldı. Bu, şirket kurma faaliyetine ilişkin bir gösterge. Şirketlerin kaçının ticarete başladığını veya ne kadar müşteri talebi bulduğunu tek başına göstermez.'], cite: [1] },
            { h: 'Şirket kurmayı planlayanlar ne hazırlamalı?', p: ['Kurucuları ve görevlerini, ana faaliyeti, uygun şirket türünü ve kayıtlı adresi belirleyin. Vergi kurulumu, banka hesabı ve faaliyete özel izinler gibi kuruluş sonrası işlere ayrıca bütçe ayırın. Bir ortak yurt dışındaysa ilgili belgeleri hazırlamadan önce sicilin hangi kanıtları kabul ettiğini öğrenin.'] }
        ]
    }
});
