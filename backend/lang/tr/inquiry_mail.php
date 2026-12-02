<?php

// Danışmanlık talebinden sonra ziyaretçiye giden e-posta (App\Mail\InquiryReceived).

return [
    'subject' => 'Talebinizi aldık · BizPath (:reference)',
    'title_named' => 'Teşekkürler, :name.',
    'title' => 'BizPath ile iletişime geçtiğiniz için teşekkürler.',
    'intro' => 'Ücretsiz görüşme talebinizi aldık. Bir BizPath uzmanı talebinizi inceleyecek ve bir zaman ayarlamak için sizinle :method üzerinden iletişime geçecek.',
    'methods' => ['email' => 'e-posta', 'phone' => 'telefon', 'whatsapp' => 'WhatsApp'],
    'intro_booking' => 'Randevu takviminden bir zaman seçerseniz, video bağlantısını içeren bir takvim daveti de alacaksınız.',
    'reference' => 'Referans numaranız',
    'reference_hint' => 'Bize göndereceğiniz her mesajda belirtin.',
    'request' => 'Talebiniz',
    'services' => 'Hizmetler',
    'jurisdictions' => 'Ülke',
    'timeline' => 'Zamanlama',
    'next' => 'Sonra ne olur',
    'steps' => [
        'Talebinizi inceler ve sizi doğru uzmanla eşleştiririz.',
        'Görüşmeniz için video veya telefonla bir zaman belirleriz.',
        'Önerilen bir yol ve yazılı bir teklif alırsınız; hiçbir yükümlülük olmadan.',
    ],
    'whatsapp' => 'WhatsApp’ta bizimle yazışın',
    'sooner' => 'Daha erken mi konuşmak istersiniz? Bu e-postayı yanıtlayın veya :phone numarasından bizi arayın.',
    'signoff' => 'Saygılarımızla,',
    'team' => 'BizPath ekibi',
    'why' => 'Bu e-postayı, bu adres bizpath.org üzerinden bir görüşme talep etmek için kullanıldığı için alıyorsunuz. Siz değilseniz bu mesajı yok sayabilirsiniz.',
    'footer' => 'BizPath, RGV Technologies LLC desteğiyle · 30 N Gould St, Ste N, Sheridan, WY 82801, USA',
];
