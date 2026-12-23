// Göçmenlik rehberleri (Türkçe): göçmenlik ana sayfasının bölümleri ve her ülke için ayrıntılı rehber.
// Yalnızca /immigration sayfalarında yüklenir (bkz. ../lazyContent.js). Ücretler, eşikler ve işlem
// süreleri sık değiştiği için bilinçli olarak yer almaz; her rehber resmî kaynağa yönlendirir.
export default {
    labels: {
        overview: 'Genel bakış',
        facts: 'Bir bakışta',
        routesEyebrow: 'Yollar',
        routesTitle: 'Başlıca göç yolları',
        routesLead: 'En sık incelenen yollar. Hangilerinin size uygun olduğu koşullarınıza bağlıdır; yetkili bir danışman uygunluğunuzu teyit edebilir.',
        stepsEyebrow: 'Süreç',
        stepsTitle: 'Süreç genellikle nasıl işler?',
        documents: 'Genellikle istenen belgeler',
        documentsNote: 'Kesin gereklilikler başvuru yoluna ve uyruğunuza göre değişir. Nihai listeyi danışmanınız teyit eder.',
        considerations: 'Planlanması gereken noktalar',
        businessEyebrow: 'İşinizle birlikte taşınmak',
        relatedLinks: 'İlgili BizPath sayfaları',
        sourcesNote: 'Kurallar, ücretler ve işlem süreleri değişir. Başvurmadan önce resmî kaynağı kontrol edin.',
        others: 'Diğer ülkeler',
        types: {
            work: 'Çalışma',
            business: 'İş ve yatırım',
            family: 'Aile',
            study: 'Eğitim',
            permanent: 'Uzun süreli ikamet',
            residence: 'İkamet',
            visit: 'Ziyaret'
        }
    },
    hub: {
        audiencesEyebrow: 'Kimlere yardımcı oluyoruz',
        audiencesTitle: 'Her tür *taşınma* için destek',
        audiences: [
            { title: 'Profesyoneller ve uzmanlar', text: 'Yurt dışındaki yeni bir görev için taşınmanızı planlayın, mesleğinize uygun çalışma yollarını öğrenin ve işverenin ya da danışmanın isteyeceği belgeleri hazırlayın.' },
            { title: 'Girişimciler ve yatırımcılar', text: 'Şirket kuruluşunuzu göç yoluyla uyumlu hâle getirin: şirket içi transferlerden antlaşma yatırımcı vizelerine, Suudi Premium Residency’den Türkiye çalışma izinlerine.' },
            { title: 'Ekibini taşıyan işverenler', text: 'Personeli yeni bir ülkeye transfer ederken veya uluslararası işe alım yaparken şirket kuruluşunu, sponsorluk yükümlülüklerini, bordroyu ve belgeleri koordine edin.' },
            { title: 'Aileler', text: 'Eşinizin ve çocuklarınızın ana başvuru sahibine nasıl katılabileceğini, hangi belgeleri hazırlamanız gerektiğini ve taşınmanın uzun vadeli planlarınızı nasıl etkileyeceğini öğrenin.' }
        ],
        routesEyebrow: 'Yol türleri',
        routesTitle: 'Göç yolları, *açıkça*',
        routesLead: 'Her ülke vizelerini farklı adlandırır, ancak çoğu yol birkaç ana gruba girer. Planınıza uyan grubu bilmek, danışmanla ilk görüşmenizi çok daha verimli kılar.',
        routes: [
            { type: 'work', text: 'Yurt dışında bir iş teklifi veya görevlendirme için. Çoğu çalışma yolu, çalışana sponsor olan veya onun adına dilekçe veren bir işveren gerektirir; birçoğu beceri veya maaş şartı da arar.' },
            { type: 'business', text: 'Girişimciler, yatırımcılar ve şirket grubu içinde transfer edilen çalışanlar için. Bu yollar çoğu zaman şirketin sahiplik, finansman ve yapısına bağlıdır.' },
            { type: 'family', text: 'Bir vatandaşa veya yerleşik kişiye katılan eşler, çocuklar ve diğer akrabalar için. Sponsorun genellikle ilişki, gelir ve konut şartlarını karşılaması gerekir.' },
            { type: 'study', text: 'Tanınmış bir okul, kolej veya üniversiteye kayıt için. Çalışma hakları genellikle sınırlıdır ve programa bağlıdır.' },
            { type: 'permanent', text: 'Kalıcı oturum, yerleşim veya uzun süreli izinlerle kalıcı olarak yerleşmek için; genellikle belirli bir sürenin ardından veya belirli kriterlere göre.' },
            { type: 'visit', text: 'Turizm, aile ziyareti ve toplantı ya da konferans gibi kısa iş seyahatleri için. Ziyaretçi statüsü genellikle ücretli çalışmaya izin vermez.' }
        ],
        stepsEyebrow: 'Süreç nasıl işler',
        stepsTitle: 'İlk görüşmeden *varışa*',
        steps: [
            { title: 'Planınızı paylaşın', text: 'Hedef ülkeyi, taşınma amacınızı, kimlerin taşınacağını ve hedef tarihlerinizi bize iletin.' },
            { title: 'Seçenekleri değerlendirelim', text: 'İncelenmeye değer yolları belirler, uygun olduğunda sizi yetkili göçmenlik uzmanlarıyla buluştururuz.' },
            { title: 'Zemini hazırlayalım', text: 'Başvurunun dayanabileceği şirket kuruluşunu, kurumsal kayıtları, tasdik ve tercüme işlemlerini organize ederiz.' },
            { title: 'Başvurun ve yerleşin', text: 'Başvuruyu danışmanınız yapar, kararı yetkili makamlar verir. Siz vardıktan sonra işin ticari tarafında desteğe devam ederiz.' }
        ],
        noteTitle: 'Yetkili uzmanlardan düzenlenmiş danışmanlık',
        note: 'Göçmenlik danışmanlığı bu ülkelerin her birinde düzenlemeye tabidir. BizPath göçmenlik avukatınız olarak hareket etmez ve uygunluğa karar vermez. Taşınmanın ticari tarafını koordine eder ve düzenlenmiş danışmanlık veren yetkili uzmanlarla birlikte çalışırız; nihai kararı ilgili kamu kurumu verir.'
    },
    countries: {
        'united-states': {
            overview: [
                'Amerika Birleşik Devletleri, her biri belirli bir amaca bağlı geçici (göçmen olmayan) vizeler ve kalıcı (göçmen) yollar sunar: ziyaret, eğitim, sponsor işveren için çalışma, şirket içi transfer, yatırım veya aile birleşimi. Çoğu çalışma yolu ABD’li bir işveren veya dilekçe sahibi gerektirir; bazılarında yıllık kotalar veya katı uygunluk kriterleri bulunur.',
                'Genellikle üç federal kurum devreye girer: ABD içinde sunulan dilekçelerin çoğuna karar veren ABD Vatandaşlık ve Göçmenlik Hizmetleri (USCIS), vizeleri büyükelçilik ve konsolosluklar aracılığıyla düzenleyen Dışişleri Bakanlığı ve sınırda girişe karar veren Gümrük ve Sınır Koruma (CBP). İşletme sahipleri için doğru yol çoğu zaman ABD şirketinin nasıl kurulduğuna ve kime ait olduğuna bağlıdır.'
            ],
            facts: [
                { label: 'Başlıca kurumlar', value: 'USCIS, Dışişleri Bakanlığı ve CBP' },
                { label: 'Geçici mi kalıcı mı', value: 'Belirli amaçlar için göçmen olmayan vizeler; kalıcı oturum için göçmen vizesi veya green card' },
                { label: 'Olağan ilk adım', value: 'Dilekçeyi bir işverenin, akrabanın veya yatırımın destekleyip desteklemeyeceğini belirlemek' },
                { label: 'Kimler danışmanlık verebilir', value: 'ABD lisanslı avukatlar ve tanınmış kuruluşların akredite temsilcileri' }
            ],
            routes: [
                { type: 'work', name: 'Uzmanlık gerektiren meslekler (H-1B)', text: 'Belirli bir alanda genellikle en az lisans derecesi veya dengi gerektiren pozisyonlar için. Dilekçeyi ABD’li işveren sunar; yeni dilekçelerin çoğu yıllık kotaya ve elektronik kayıt sürecine tabidir.', points: ['İşveren sponsorluğunda', 'Yeni dilekçelerin çoğu için yıllık kota ve kayıt', 'Aile üyeleri genellikle eşlik edebilir'] },
                { type: 'business', name: 'Şirket içi transferler (L-1A ve L-1B)', text: 'Yurt dışındaki bir şirketten bağlantılı bir ABD şirketine geçen yöneticiler (L-1A) ve uzmanlık bilgisine sahip çalışanlar (L-1B) için. Başvuru sahibinin genellikle dilekçeden önceki üç yıl içinde yurt dışındaki şirkette kesintisiz bir yıl çalışmış olması gerekir.', points: ['Uygun bir kurumsal ilişki gerektirir', 'Yeni bir ABD ofisi açmak için gönderilen çalışanlara seçenek', 'Bazı yöneticiler için ileride green card’ı destekleyebilir'] },
                { type: 'business', name: 'Antlaşma tüccarları ve yatırımcıları (E-1 ve E-2)', text: 'Yalnızca ABD ile uygun bir antlaşması bulunan ülkelerin vatandaşlarına açıktır. E-2, başvuru sahibinin geliştirip yöneteceği bir ABD işletmesine önemli bir yatırımı; E-1 ise ABD ile antlaşma ülkesi arasındaki önemli ticareti esas alır.', points: ['Uyruğa bağlıdır', 'Şirkete sahiplik ve uyruk kuralları uygulanır', 'Başvuru genellikle ABD konsolosluğunda yapılır'] },
                { type: 'work', name: 'Olağanüstü yetenek sahipleri (O-1)', text: 'Bilim, sanat, eğitim, iş dünyası veya sporda sürekli ulusal ya da uluslararası başarı ya da film veya televizyonda olağanüstü başarı kaydı gösterebilen kişiler için. Dilekçeyi ABD’li bir işveren veya temsilci sunar.', points: ['Kanıta dayalı yol', 'ABD’li işveren veya temsilci gerektirir'] },
                { type: 'permanent', name: 'İstihdama dayalı green card (EB-1–EB-5)', text: 'Öncelikli çalışanlar, ileri derece veya olağanüstü yetenek sahibi profesyoneller, kalifiye ve diğer çalışanlar ile göçmen yatırımcılar için kalıcı oturum. Birçok başvuru iş teklifi ve çalışma sertifikası gerektirir; EB-2 ulusal çıkar muafiyeti ve bazı EB-1 kategorileri ise kişinin kendi adına başvurmasına imkân tanır.', points: ['Birçok EB-2 ve EB-3 başvurusunda çalışma sertifikası (PERM)', 'Bekleme süreleri kategoriye ve doğum ülkesine göre değişir', 'EB-5, istihdam yaratan uygun bir yatırım gerektirir'] },
                { type: 'family', name: 'Aileye dayalı göç', text: 'ABD vatandaşları ve kalıcı oturum sahipleri bazı akrabaları için dilekçe verebilir. ABD vatandaşlarının yakın akrabaları yıllık sayısal sınırlara tabi değildir; diğer aile kategorileri tabidir, bu nedenle bekleme süreleri büyük ölçüde değişir.', points: ['Dilekçeyi sponsor sunar', 'Mali destek yükümlülükleri uygulanır', 'Bekleme süreleri kategoriye göre değişir'] },
                { type: 'study', name: 'Öğrenciler (F-1 ve M-1)', text: 'Öğrenci ve Değişim Ziyaretçi Programı (SEVP) onaylı bir okulda tam zamanlı eğitim için. Çalışma hakları sınırlıdır ve programa bağlıdır.', points: ['Okul tarafından düzenlenen Form I-20', 'Programa bağlı sınırlı çalışma seçenekleri'] },
                { type: 'visit', name: 'Ziyaretçiler (B-1/B-2) ve Vize Muafiyeti Programı', text: 'B-1 toplantı, müzakere ve konferans gibi iş faaliyetlerini; B-2 turizm ve aile ziyaretlerini kapsar. Vize Muafiyeti Programı ülkelerinin vatandaşları kısa süreli kalışlar için onaylı bir ESTA ile de seyahat edebilir.', points: ['ABD’de çalışmaya izin verilmez', 'ESTA yalnızca uygun uyruklar için'] }
            ],
            steps: [
                { title: 'Amacı ve zamanlamayı belirleyin', text: 'Taşınmanın geçici mi kalıcı mı olduğunu, kimlerin taşınacağını ve görevin ya da iş faaliyetinin ne zaman başlaması gerektiğini netleştirin.' },
                { title: 'Yolu bir danışmanla teyit edin', text: 'Göçmenlik avukatı uygunluğu, mevcut kanıtları ve zamanlamayı etkileyen kota veya bekleme sürelerini inceler.' },
                { title: 'Dilekçeyi ve kanıtları hazırlayın', text: 'İşveren, yatırımcı veya akraba kurumsal, mali, eğitim ve ilişki belgelerini toplar ve gerektiğinde dilekçeyi USCIS’e sunar.' },
                { title: 'Vizeye başvurun veya statü değiştirin', text: 'Yurt dışındaki başvuru sahipleri genellikle vize başvurusunu tamamlayıp konsolosluk mülakatına katılır; ABD’de bulunan bazı kişiler statü düzenlemesine başvurabilir.' },
                { title: 'Giriş yapın ve kurallara uyun', text: 'Girişe giriş noktasında CBP karar verir. Vardıktan sonra statünüzün koşullarına uyun ve uzatma ya da değişiklikleri süre dolmadan çok önce planlayın.' }
            ],
            documents: [
                'Geçerli pasaport ve varsa önceki ABD vizeleri veya göçmenlik kayıtları',
                'Eğitim belgeleri ve iş deneyimini gösteren belgeler',
                'Kuruluş kayıtları, sahiplik bilgileri ve mali tablolar gibi şirket belgeleri',
                'İş teklifini, görevi veya iş planını gösteren belgeler',
                'Evlilik ve doğum belgeleri gibi aile üyelerine ait nüfus belgeleri',
                'Başka dillerdeki belgelerin onaylı İngilizce tercümeleri'
            ],
            business: {
                title: 'Şirketinizle birlikte *ABD’ye* taşınmak',
                text: 'ABD’deki birçok yol işletmenizin yapısına bağlıdır. L-1 transferi, yurt dışındaki şirket ile ABD şirketi arasında uygun bir ilişki gerektirir; E-2 ise sahiplik ve uyruğa bağlıdır. BizPath ABD şirketini kurup yönetebilir, banka hesabı açabilir ve kurumsal belgeleri hazırlayabilir; böylece avukatınız dilekçenin ihtiyaç duyduğu kayıtlara sahip olur.',
                links: ['jurisdictions/united-states', 'services/company-formation', 'services/banking-payments', 'services/document-attestation']
            },
            considerations: [
                'ABD’de şirket kurmak tek başına kimseye ABD’de yaşama veya çalışma hakkı vermez.',
                'Yıllık kotalar, kayıt dönemleri ve ülkeye özgü bekleme süreleri, takvimi evraktan daha fazla etkileyebilir.',
                'Şirket kayıtlarını, bordroyu ve sahipliği dilekçede anlatılanla tutarlı tutun; yenilemede yeniden incelenebilirler.',
                'İzin süresini aşmak veya izinsiz çalışmak gelecekteki başvuruları etkileyebilir; uzatma ve statü değişikliklerini erkenden planlayın.'
            ]
        },
        'united-kingdom': {
            overview: [
                'Birleşik Krallık puana dayalı bir göç sistemi uygular. Çoğu çalışma yolu, İçişleri Bakanlığı’ndan sponsor lisansı almış bir işverenden iş teklifi gerektirir; yetenek ve girişimci yolları ise onaylı bir kuruluşun onayına dayanır. Vizesiz seyahat eden birçok ülkenin vatandaşları artık seyahatten önce elektronik seyahat izni (ETA) almak zorundadır.',
                'Başvurulara İçişleri Bakanlığı’na bağlı UK Visas and Immigration karar verir ve göçmenlik statüsü artık fiziksel kart yerine dijital olarak eVisa şeklinde tutulur. Birleşik Krallık’a açılan şirketler için Global Business Mobility yolları, yurt dışındaki işverenlerin bir şube veya grup şirketi kurmak ya da orada çalışmak üzere personel göndermesine imkân tanır.'
            ],
            facts: [
                { label: 'Başlıca kurum', value: 'UK Visas and Immigration (İçişleri Bakanlığı)' },
                { label: 'Çalışma yolları', value: 'Genellikle lisanslı bir sponsor veya onay kuruluşu gerektirir' },
                { label: 'Statü belgesi', value: 'Dijital olarak eVisa şeklinde verilir' },
                { label: 'Kimler danışmanlık verebilir', value: 'Avukatlar ve Immigration Advice Authority tarafından düzenlenen danışmanlar' }
            ],
            routes: [
                { type: 'work', name: 'Skilled Worker', text: 'Sponsor lisansına sahip bir İngiliz işverenden, gerekli beceri düzeyini ve maaşı karşılayan uygun bir meslekte iş teklifi için. İşveren, çalışan başvurmadan önce bir sponsorluk sertifikası düzenler.', points: ['Lisanslı sponsor gerektirir', 'Beceri ve maaş şartları uygulanır', 'Uygun çalışanlar için yerleşime yol açabilir'] },
                { type: 'business', name: 'Global Business Mobility', text: 'Yurt dışındaki işletmeler için bir yol grubu: Birleşik Krallık’ta varlık kurmak üzere gönderilen üst düzey personel için UK Expansion Worker vizesi ve bir İngiliz grup şirketindeki görevlendirmeler için Senior or Specialist Worker vizesi bunlar arasındadır.', points: ['Geçici görevlendirmeler için', 'Henüz Birleşik Krallık’ta faaliyet göstermeyen işletmeler için UK Expansion Worker', 'Yerleşime yol açmaz'] },
                { type: 'business', name: 'Innovator Founder', text: 'Onaylı bir kuruluşun onayladığı yenilikçi, uygulanabilir ve ölçeklenebilir bir iş fikrine sahip deneyimli girişimciler için. Kurucunun işin yönetiminde aktif olarak yer alması gerekir.', points: ['Onay gerektirir', 'Kurucu işi günlük olarak yönetir', 'Yerleşime yol açabilir'] },
                { type: 'work', name: 'Global Talent', text: 'Akademi ve araştırma, sanat ve kültür veya dijital teknoloji alanlarındaki liderler ve potansiyel liderler için; genellikle tanınmış bir kuruluşun onayından sonra. İş teklifi gerekmez.', points: ['Onay veya uygun bir ödül', 'Esnek çalışma hakları'] },
                { type: 'family', name: 'Aile vizeleri', text: 'İngiliz vatandaşlarının veya Birleşik Krallık’ta yerleşik kişilerin eşleri, çocukları ve bazı diğer akrabaları için. Şartlar ilişkiyi, mali durumu, konutu ve birçok durumda İngilizce dil yeterliliğini kapsar.', points: ['Eşler için mali şart', 'Birçok başvuru sahibi için İngilizce şartı'] },
                { type: 'study', name: 'Student', text: 'Lisanslı bir öğrenci sponsorundaki programlar için. Aile üyelerini getirme kuralları kısıtlayıcıdır ve eğitim düzeyine bağlıdır.', points: ['Kurumdan kabul teyidi', 'Uygun derecelerin ardından Graduate yolu gelebilir'] },
                { type: 'permanent', name: 'Yerleşim (süresiz oturum izni)', text: 'Skilled Worker, Global Talent, Innovator Founder ve aile yolları dâhil bazı yollar, belirli bir süre kesintisiz ikametin ardından yerleşime yol açabilir. Yerleşim kuralları gözden geçiriliyor; bir takvime güvenmeden önce güncel şartları kontrol edin.', points: ['Kesintisiz ikamet şartı', 'Çoğu başvuru sahibi için Life in the UK sınavı ve İngilizce'] },
                { type: 'visit', name: 'Standard Visitor ve ETA', text: 'Ziyaretçiler toplantılara, konferanslara ve izin verilen bazı iş faaliyetlerine katılabilir ancak çalışamaz. Vizeye ihtiyaç duymayan ülkelerin vatandaşları genellikle seyahatten önce ETA almalıdır.', points: ['Birleşik Krallık’ta çalışmaya izin verilmez', 'Vizesiz uyrukların çoğu için ETA'] }
            ],
            steps: [
                { title: 'Yolu ve sponsoru belirleyin', text: 'Taşınmanın bir İngiliz işverene, bir grup şirketine, bir onay kuruluşuna veya bir aile ilişkisine dayanıp dayanmadığını teyit edin.' },
                { title: 'Sponsorluk veya onay alın', text: 'İşveren sponsor lisansını kullanarak sponsorluk sertifikası düzenler ya da başvuru sahibi yetenek ve girişimci yolları için onay alır.' },
                { title: 'Çevrim içi başvurun', text: 'Başvuruyu GOV.UK üzerinden tamamlayın, ücretleri ve uygulanıyorsa Immigration Health Surcharge’ı ödeyin ve kimliğinizi doğrulayın.' },
                { title: 'Kararı ve eVisa’yı alın', text: 'Başvuruya UK Visas and Immigration karar verir. Başarılı başvuru sahipleri statülerini pasaportlarına bağlı bir eVisa olarak dijital ortamda alır.' },
                { title: 'Koşullara uyun', text: 'Sponsorların raporlama ve kayıt tutma yükümlülükleri vardır; vize sahipleri yollarının koşullarına uymalı ve zamanında uzatma veya geçiş yapmalıdır.' }
            ],
            documents: [
                'Geçerli pasaport ve seyahat geçmişi',
                'Gerekiyorsa sponsorluk sertifikası veya onay referansı',
                'Gerekiyorsa İngilizce dil yeterliliğini gösteren belge',
                'Gerekiyorsa banka hesap dökümü gibi mali yeterlilik belgeleri',
                'Belirli ülkelerden gelen başvuru sahipleri için tüberküloz testi sonuçları',
                'Eşler ve çocuklar için ilişki ve nüfus belgeleri'
            ],
            business: {
                title: 'İşinizi *Birleşik Krallık’a* taşımak',
                text: 'Birleşik Krallık’a personel transfer etmeyi veya orada işe alım yapmayı planlıyorsanız, İngiliz şirketinin genellikle bir sponsor lisansına ve İçişleri Bakanlığı yükümlülüklerini karşılayan İK sistemlerine ihtiyacı olur. BizPath İngiliz şirketini kurabilir, vergi kaydını yapabilir, banka hesabı açabilir ve kurumsal kayıtları düzenli tutabilir; böylece sponsor lisansı başvurunuz sağlam bir temelden başlar.',
                links: ['jurisdictions/united-kingdom', 'services/company-formation', 'services/banking-payments', 'services/accounting']
            },
            considerations: [
                'Bir İngiliz şirketine sahip olmak size Birleşik Krallık’ta yaşama veya çalışma izni vermez.',
                'Sponsor lisansı sahipleri sponsor oldukları çalışanları izlemeli ve kayıt tutmalıdır; İçişleri Bakanlığı uyum denetimleri yapabilir.',
                'Maaş eşikleri ve uygun meslek listeleri değişir; başvuru sırasında bunları teyit edin.',
                'Vize ücretlerini ve Immigration Health Surcharge’ı taşınma bütçesine dâhil edin.'
            ]
        },
        canada: {
            overview: [
                'Kanada, ziyaretçiler, öğrenciler ve çalışanlar için geçici oturumu, ülkenin her yerinde yaşama ve çalışma imkânı veren kalıcı oturumdan ayırır. Ekonomik göç büyük ölçüde federal kalifiye programlara aday olanları sıralayan Express Entry ile ve yerel işgücü ihtiyaçlarını hedefleyen eyalet ve bölge aday programlarıyla yönetilir.',
                'Başvuruların çoğuna Kanada Göçmenlik, Mülteciler ve Vatandaşlık Kurumu (IRCC) karar verir; sınırda girişe Kanada Sınır Hizmetleri Ajansı izin verir. Quebec, ekonomik göçmenlerin çoğu için kendi seçim sürecini yürütür. Göçmenlik danışmanlığı için ücret almaya yalnızca yetkili temsilciler izinlidir.'
            ],
            facts: [
                { label: 'Başlıca kurum', value: 'Kanada Göçmenlik, Mülteciler ve Vatandaşlık Kurumu (IRCC)' },
                { label: 'Başlıca ekonomik sistem', value: 'Express Entry ve eyalet aday programları' },
                { label: 'Quebec', value: 'Ekonomik göçmenlerinin çoğunu kendisi seçer' },
                { label: 'Ücretli danışmanlık verebilenler', value: 'Avukatlar, Quebec noterleri ve lisanslı göçmenlik danışmanları' }
            ],
            routes: [
                { type: 'permanent', name: 'Express Entry', text: 'Federal Skilled Worker Program, Canadian Experience Class ve Federal Skilled Trades Program başvurularını yöneten çevrim içi bir sistem. Adaylar yaş, eğitim, dil yeterliliği ve iş deneyimi gibi faktörlere göre sıralanır; en üst sıradakiler başvuruya davet edilir.', points: ['Dil sınavı sonuçları gerekir', 'Davetler düzenli çekilişlerle yapılır', 'Bazı çekilişler belirli meslek veya becerileri hedefler'] },
                { type: 'permanent', name: 'Eyalet Aday Programı (PNP)', text: 'Çoğu eyalet ve bölge, işgücü piyasası veya iş ihtiyaçlarını karşılayan kişileri aday gösterebilir. Bazı kanallar Express Entry’ye bağlıdır, diğerleri ayrı bir başvuru süreci kullanır.', points: ['Eyalete özgü kriterler', 'Bazı kanallar işletme sahipleri için', 'Adaylık, Express Entry sıralamasını önemli ölçüde yükseltir'] },
                { type: 'work', name: 'İşverene bağlı çalışma izinleri', text: 'Birçok çalışma izni, yabancı bir çalışanı işe almanın gerekli olduğunu gösteren ve Kanada İstihdam ve Sosyal Kalkınma Bakanlığı’nca düzenlenen İşgücü Piyasası Etki Değerlendirmesi (LMIA) gerektirir. Bazı pozisyonlar ticaret anlaşmaları veya diğer programlar kapsamında muaftır.', points: ['Kanadalı bir işverenden iş teklifi', 'LMIA veya LMIA muafiyeti', 'İzin işverene bağlıdır'] },
                { type: 'business', name: 'Şirket içi transferler', text: 'Üst düzey yöneticiler, kıdemli müdürler ve uzmanlık bilgisine sahip çalışanlar, işverenlerinin Kanada’daki ana şirketine, şubesine, bağlı veya iştirak şirketine genellikle LMIA olmadan transfer olabilir. Yakın dönemdeki kesintisiz istihdama ve Kanada şirketine ilişkin şartlar uygulanır.', points: ['Uygun kurumsal ilişki', 'Çoğu durumda LMIA’dan muaf'] },
                { type: 'family', name: 'Aile sponsorluğu', text: 'Kanada vatandaşları ve kalıcı oturum sahipleri eşlerine, partnerlerine ve bakmakla yükümlü oldukları çocuklarına sponsor olabilir. Ebeveynler ve büyükanne-büyükbabalar ayrı ve sınırlı bir program aracılığıyla davet edilebilir.', points: ['Sponsor mali sorumluluk üstlenir', 'Ebeveynler ve büyükanne-büyükbabalar için ayrı başvuru dönemi'] },
                { type: 'study', name: 'Eğitim izinleri', text: 'Belirlenmiş eğitim kurumlarındaki programlar için. Birçok başvuru sahibine eyalet onay mektubu gibi ek şartlar uygulanır.', points: ['Kabul mektubu gerekir', 'Mali yeterlilik kanıtı gerekir'] },
                { type: 'visit', name: 'Ziyaretçi vizesi ve eTA', text: 'Uyruğa bağlı olarak ziyaretçilerin Kanada’ya uçmak için ziyaretçi vizesine veya elektronik seyahat iznine (eTA) ihtiyacı vardır. İş ziyaretçileri toplantı ve etkinliklere katılabilir ancak Kanada işgücü piyasasına giremez.', points: ['Kanada’da çalışmaya izin verilmez', 'Vizeden muaf hava yolu yolcuları için eTA'] }
            ],
            steps: [
                { title: 'Seçenekleri değerlendirin', text: 'Mesleğinizi, iş deneyiminizi, dil sonuçlarınızı, eğitiminizi ve varsa iş teklifinizi veya eyalet bağlantınızı gözden geçirin.' },
                { title: 'Dil sınavına girin ve diplomalarınızı değerlendirtin', text: 'Çoğu ekonomik yol onaylı dil sınavı sonuçları, birçoğu da yurt dışında alınan diplomalar için Eğitim Belgesi Değerlendirmesi (ECA) gerektirir.' },
                { title: 'Profil oluşturun veya izin dayanağını sağlayın', text: 'Express Entry havuzuna girin, bir eyalet kanalına başvurun ya da işvereninizin LMIA almasını veya muafiyeti teyit etmesini sağlayın.' },
                { title: 'Başvuruyu yapın', text: 'Destekleyici belgelerle IRCC’ye çevrim içi başvurun; istendiğinde biyometri, sağlık muayenesi ve sabıka kaydı işlemlerini tamamlayın.' },
                { title: 'Varın ve yerleşin', text: 'Varışta bir sınır görevlisi girişinizi onaylar. Statünüzü geçerli tutun; yenilemeleri veya kalıcı oturuma geçişi planlayın.' }
            ],
            documents: [
                'Geçerli pasaport',
                'Onaylı bir kuruluştan dil sınavı sonuçları',
                'Gerekiyorsa yabancı diplomalar için Eğitim Belgesi Değerlendirmesi',
                'Geçmiş iş deneyimlerini ayrıntılı anlatan referans mektupları',
                'İstendiğinde sabıka kayıtları ve sağlık muayenesi sonuçları',
                'Muaf değilseniz mali yeterlilik kanıtı ve aile üyelerinin nüfus belgeleri'
            ],
            business: {
                title: 'Kanada’ya *işinizle* birlikte taşınmayı planlamak',
                text: 'Kanada, BizPath’in şirket kuruluşu yaptığı ülkeler arasında değil; ancak taşınmanın ticari tarafını destekleyebiliriz: grup yapılandırması, kurumsal belgelerin hazırlanması ve tasdiki ile pazara giriş planlaması. Göçmenlik başvurusunu ise yetkili bir Kanadalı temsilci yürütür.',
                links: ['services/market-entry-consulting', 'services/corporate-structuring', 'services/document-attestation']
            },
            considerations: [
                'Express Entry davetleri çekiliş turlarına ve puanlara bağlıdır; garanti edilmiş bir takvim yoktur.',
                'Quebec’in, birçok programda Fransızca yeterliliği de dâhil olmak üzere kendine özgü seçim şartları vardır.',
                'IRCC başvuruları temsilci kullanıp kullanmamanızdan bağımsız olarak aynı şekilde değerlendirir; ancak ücret alan herkesin yetkili olması gerekir.',
                'İleride vatandaşlık isteyen kalıcı oturum sahipleri, fiziksel bulunma şartını karşılamalıdır: şu anda başvurudan önceki beş yılda en az 1.095 gün.'
            ]
        },
        'saudi-arabia': {
            overview: [
                'Yabancıların çoğu Suudi Arabistan’da çalışarak yaşar. Suudi işveren pozisyon için bir çalışma vizesi alır, çalışan Krallık’a girer, ardından işveren çalışma iznini ve oturma iznini (iqama) düzenler. Aile üyeleri, ana oturum sahibinin uygunluğuna bağlı olarak genellikle aile veya bakmakla yükümlü olunan kişi vizeleriyle katılabilir.',
                'İşveren sponsoru olmadan oturum isteyenler için Premium Residency; özel yetenekler, yatırımcılar, girişimciler ve mülk sahipleri dâhil çeşitli kategoriler sunar. Ziyaretçiler, uyruk ve amaca göre turist e-vizesine veya iş ziyareti vizesine başvurabilir. Qiwa, Muqeem, Absher ve Dışişleri Bakanlığı vize platformu gibi çeşitli kamu platformları sürece dâhildir.'
            ],
            facts: [
                { label: 'Başlıca kurumlar', value: 'İnsan Kaynakları ve Sosyal Kalkınma Bakanlığı, Pasaport Genel Müdürlüğü (Jawazat) ve Dışişleri Bakanlığı' },
                { label: 'Olağan çalışma yolu', value: 'İşveren sponsorluğunda çalışma vizesi, ardından çalışma izni ve iqama' },
                { label: 'Sponsorsuz seçenek', value: 'Premium Residency Merkezi aracılığıyla Premium Residency' },
                { label: 'Başlıca platformlar', value: 'Qiwa, Muqeem, Absher ve Dışişleri Bakanlığı vize platformu' }
            ],
            routes: [
                { type: 'work', name: 'İşveren sponsorluğunda çalışma vizesi', text: 'İşveren meslek ve uyruk için vize talep eder, çalışan vizeyi bir Suudi temsilciliğinden veya yetkili bir vize merkezinden alır ve varıştan sonra işveren çalışma iznini ve iqama’yı düzenler. İşyerinin Suudileştirme (Nitaqat) durumu alabileceği vizeleri etkileyebilir.', points: ['İşveren faal bir Suudi kuruluşu olmalıdır', 'Sağlık kontrolleri ve tasdikli diplomalar sıkça istenir', 'Seyahat için çıkış-giriş vizesi gerekir'] },
                { type: 'business', name: 'Yatırımcılar ve şirket sahipleri', text: 'Genellikle MISA yatırım lisansıyla Suudi şirketi kuran yabancı yatırımcılar, oturum iznini çoğunlukla bu şirket aracılığıyla alabilir; şirket de ardından çalışanlara sponsor olabilir.', points: ['Yatırım lisansı ve ticaret siciliyle başlar', 'Şirketin kamu hesapları aktif olmalıdır'] },
                { type: 'permanent', name: 'Premium Residency', text: 'İşveren sponsoru gerektirmeyen; süreli ve süresiz sürümleri ile özel yetenek, üstün yetenekli kişiler, yatırımcılar, girişimciler ve gayrimenkul sahipleri için kategorileri bulunan bir oturum. Her kategorinin kendi uygunluk kriterleri ve ücretleri vardır.', points: ['İşveren sponsoru gerekmez', 'Sahibinin aile üyelerine sponsor olmasına imkân tanıyabilir', 'Başvuru Premium Residency Merkezi üzerinden yapılır'] },
                { type: 'family', name: 'Aile ve bakmakla yükümlü olunan kişiler', text: 'Meslek ve gelir gibi uygunluk şartlarını karşılayan oturum sahipleri eşlerini ve çocuklarını, bazı durumlarda diğer akrabalarını aile veya refakatçi vizeleriyle getirebilir. Refakatçi ücretleri uygulanabilir.', points: ['Ana oturum sahibi sponsor olmaya uygun olmalıdır', 'Tasdikli nüfus belgeleri gerekir'] },
                { type: 'visit', name: 'Turist e-vizesi', text: 'Uygun uyruklar turist e-vizesine çevrim içi başvurabilir veya vizeyi varışta alabilir. Turist vizeleri turizmi ve ilgili faaliyetleri kapsar, çalışmayı kapsamaz.', points: ['Uygun uyruklar için çevrim içi başvuru', 'Çalışmaya izin verilmez'] },
                { type: 'business', name: 'İş ziyareti vizesi', text: 'Toplantılar, müzakereler ve diğer kısa iş faaliyetleri için; çoğunlukla bir Suudi şirketinin davetiyle desteklenir. Krallık’ta çalışmaya izin vermez.', points: ['Çoğunlukla davet gerekir', 'Çalışmaya izin verilmez'] }
            ],
            steps: [
                { title: 'İşvereni hazırlayın', text: 'Suudi şirketi kaydını tamamlar ve vize talep edebilmek için Qiwa, GOSI ve Muqeem hesaplarını aktifleştirir.' },
                { title: 'Vizeyi talep edin', text: 'İşveren meslek ve uyruk için vizeyi alır ve çalışana yetkilendirmeyi düzenler.' },
                { title: 'Belgeleri hazırlayın ve tasdik ettirin', text: 'Çalışan gerekli sağlık kontrollerini tamamlar, gerektiğinde diplomalarını tasdik ettirir ve vizeye başvurur.' },
                { title: 'Varın ve iqama’yı çıkarın', text: 'Girişten sonra işveren, öngörülen süre içinde sağlık sigortasını, çalışma iznini ve iqama’yı düzenler.' },
                { title: 'Ailenizi getirin ve kurallara uyun', text: 'Uygun oturum sahipleri aile vizelerine başvurur; işveren izinleri, sigortayı ve iqama’yı zamanında yeniler.' }
            ],
            documents: [
                'Yeterli geçerlilik süresi kalmış pasaport',
                'İmzalı iş sözleşmesi veya iş teklifi',
                'Meslek gerektiriyorsa tasdikli eğitim ve mesleki belgeler',
                'Onaylı bir merkezden sağlık muayenesi sonuçları',
                'İstendiğinde sabıka kaydı',
                'Aile üyeleri için tasdikli evlilik ve doğum belgeleri'
            ],
            business: {
                title: '*Suudi şirketinizle* birlikte taşınmak',
                text: 'Suudi Arabistan’da şirket ve çalışanları birlikte taşınır: vizeler, çalışma izinleri ve iqama’ların tümü işverenin kamu hesapları üzerinden yürür. BizPath, şirket kuruluşunuzla eş zamanlı olarak vize, oturum ve bordro süreçlerini yürütür; böylece lisanslar alındığında ekibiniz işe başlayabilir.',
                links: ['jurisdictions/saudi-arabia', 'services/work-visas', 'services/premium-residency', 'services/visit-visas', 'services/payroll-hr']
            },
            considerations: [
                'Suudileştirme (Nitaqat) şartları, bir işyerinin istihdam edebileceği yabancı çalışan sayısını sınırlayabilir.',
                'Bazı meslekler, çalışma izni veya iqama düzenlenmeden önce ilgili meslek kuruluşundan akreditasyon gerektirir.',
                'İşveren sponsorluğundaki oturum sahiplerinin yurt dışına çıkmadan önce genellikle çıkış-giriş vizesine ihtiyacı vardır.',
                'Premium Residency kriterleri ve ücretleri kategoriye göre değişir; bir yola karar vermeden önce bunları teyit edin.'
            ]
        },
        turkiye: {
            overview: [
                'Türkiye’de vizesiz kalış süresini veya vize süresini aşacak şekilde kalmayı planlayan yabancıların genellikle Göç İdaresi Başkanlığı’ndan ikamet izni alması gerekir. Başvurular e-İkamet üzerinden çevrim içi yapılır, ardından il göç idaresinde randevuya gidilir.',
                'Çalışmak ayrı bir konudur: istihdam, genellikle işverenin başvurduğu ve Çalışma ve Sosyal Güvenlik Bakanlığı’nca verilen bir çalışma izni gerektirir; geçerli çalışma izni aynı zamanda ikamet izni yerine geçer. Şirket sahipleri, kendileri ve şirketleri Bakanlığın kriterlerini karşıladığında Türkiye’de çalışabilir; uzun vadeli seçenekler arasında uzun dönem ikamet izni ve yatırım yoluyla vatandaşlık bulunur.'
            ],
            facts: [
                { label: 'İkamet izinleri', value: 'Göç İdaresi Başkanlığı, e-İkamet üzerinden' },
                { label: 'Çalışma izinleri', value: 'Çalışma ve Sosyal Güvenlik Bakanlığı' },
                { label: 'Çalışma ve ikamet', value: 'Geçerli çalışma izni ikamet izni yerine de geçer' },
                { label: 'Uzun vadeli seçenekler', value: 'Uzun dönem ikamet izni, Turkuaz Kart ve yatırım yoluyla vatandaşlık' }
            ],
            routes: [
                { type: 'visit', name: 'Vize ve e-Vize', text: 'Birçok ülkenin vatandaşı turizm veya iş toplantıları için belirli sınırlar dâhilinde vizesiz ya da e-Vize ile gelebilir. Daha uzun kalışlar ikamet izni gerektirir.', points: ['Uygun uyruklar için çevrim içi e-Vize', 'Çalışmaya izin verilmez'] },
                { type: 'residence', name: 'Kısa dönem ikamet izni', text: 'Ticari bağlantı kurmak, Türkiye’de taşınmaz sahibi olmak veya turizm gibi amaçlarla verilir. Belirli bir süre için düzenlenir ve amaç devam ettiği sürece yenilenebilir.', points: ['Amaç belgelenmelidir', 'Sağlık sigortası gerekir'] },
                { type: 'work', name: 'Çalışma izni', text: 'Genellikle işverenin çevrim içi başvurusunun ardından Çalışma ve Sosyal Güvenlik Bakanlığı tarafından verilir. Karar; pozisyonu, işvereni ve işgücü piyasası koşullarını dikkate alır.', points: ['Çoğu durumda işveren başvurur', 'İkamet izni yerine de geçer'] },
                { type: 'business', name: 'Şirket sahipleri ve yatırımcılar', text: 'Bir Türk şirketinin yabancı ortakları ve yöneticileri şirket aracılığıyla çalışma iznine başvurabilir. Bakanlık; şirketin sermayesi, cirosu veya ihracatı ile Türk çalışan sayısı gibi kriterleri değerlendirir.', points: ['Şirket Bakanlığın kriterlerini karşılamalıdır', 'Başvuru şirket üzerinden yapılır'] },
                { type: 'family', name: 'Aile ikamet izni', text: 'Türk vatandaşlarının veya belirli ikamet izinlerine sahip yabancıların eşleri, çocukları ve bakmakla yükümlü oldukları kişiler aile ikamet iznine başvurabilir. Destekleyicinin gelir, konut ve sağlık sigortası şartlarını karşılaması gerekir.', points: ['Destekleyicinin geliri ve konutu değerlendirilir', 'Tasdikli nüfus belgeleri gerekir'] },
                { type: 'study', name: 'Öğrenci ikamet izni', text: 'Türkiye’deki bir yükseköğretim kurumunda ön lisans, lisans veya lisansüstü programa kayıtlı kişiler için.', points: ['Öğrenci belgesi gerekir'] },
                { type: 'permanent', name: 'Uzun dönem ikamet ve vatandaşlık', text: 'En az sekiz yıl kesintisiz yasal ikameti bulunanlar, belirli koşullarla uzun dönem ikamet iznine başvurabilir. Yüksek nitelikli kişiler Turkuaz Kart için uygun olabilir; Türkiye ayrıca uygun yatırım yapan yabancılara vatandaşlık verir.', points: ['Uzun dönem izin için sekiz yıl kesintisiz ikamet', 'Nitelikli profesyoneller ve yatırımcılar için Turkuaz Kart', 'Yatırım eşikleri mevzuatla belirlenir'] }
            ],
            steps: [
                { title: 'Kalış amacını netleştirin', text: 'İkamet izni mi, çalışma izni mi yoksa her ikisine mi ihtiyacınız olduğunu ve aile üyelerinin size katılıp katılmayacağını belirleyin.' },
                { title: 'Belgeleri ve sigortayı hazırlayın', text: 'Pasaportunuzu, adres bilgilerinizi, sağlık sigortanızı ve kalış amacınızı gösteren belgeleri toplayın.' },
                { title: 'Çevrim içi başvurun', text: 'İkamet başvurusunu e-İkamet üzerinden yapın ya da işvereninizin çalışma izni başvurusunu Bakanlığa sunmasını sağlayın.' },
                { title: 'Randevuya katılın', text: 'Randevu günü asıl belgelerle il göç idaresine gidin. Onaylanan izin kartları genellikle posta ile gönderilir.' },
                { title: 'Zamanında yenileyin', text: 'İzniniz sona ermeden yenileme başvurusu yapın ve adres kaydınızı güncel tutun.' }
            ],
            documents: [
                'Geçerli pasaport ve biyometrik fotoğraflar',
                'Doldurulmuş e-İkamet başvuru formu',
                'Geçerli sağlık sigortası',
                'Kira sözleşmesi gibi Türkiye’deki adresi gösteren belge',
                'Gerekiyorsa yeterli mali kaynak kanıtı',
                'İş sözleşmesi, öğrenci belgesi veya evlilik belgesi gibi kalış amacını destekleyen belgeler'
            ],
            business: {
                title: '*Şirketinizle* birlikte Türkiye’ye taşınmak',
                text: 'Şirket sahipleri için işletme ve çalışma izni el ele gider: sahibin veya yöneticinin çalışma iznine genellikle Türk şirketi başvurur ve şirketin Bakanlığın kriterlerini karşılaması gerekir. BizPath şirketi kurabilir, vergi kaydını yapabilir, muhasebe ve beyannameleri düzenli tutabilir; böylece şirket çalışma izni başvurularını desteklemeye hazır olur.',
                links: ['jurisdictions/turkiye', 'services/company-formation', 'services/accounting', 'services/document-attestation']
            },
            considerations: [
                'İkamet izni tek başına çalışmanıza izin vermez; istihdam için çalışma izni gerekir.',
                'Bazı mahalleler yeni ikamet kayıtlarına kapalı olabilir; kira sözleşmesi imzalamadan önce adresi kontrol edin.',
                'Kalışınızın yasal kalması için mevcut izniniz sona ermeden yenileme başvurusu yapın.',
                'Yatırım yoluyla vatandaşlık tutarları ve koşulları mevzuatla belirlenir ve değişebilir.'
            ]
        }
    }
};
