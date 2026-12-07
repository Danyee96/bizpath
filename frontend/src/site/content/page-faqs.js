// Localized FAQs for the public pages that do not own a dedicated long-form content file, and for
// each immigration destination. Service, jurisdiction and Saudi guide FAQs remain beside their page
// copy. Keeping these answers centralized makes it harder for the rendered page, static HTML and
// JSON-LD to drift.

const copy = {
    en: {
        services: [
            { q: 'What services does BizPath offer?', a: 'We cover the full life of an international business in four disciplines: establishing it (market-entry planning, company formation, licences and banking), operating it (government transactions, attestation, translation, vendor registration, ISO readiness and premises), people and residency (visas, iqama, Premium Residency and payroll), and finance, legal and growth (accounting, zakat and tax, structuring, legal support and IPO readiness).' },
            { q: 'Can I choose a single service, or do I need a package?', a: 'You can engage us for one service or several. Each service has its own written scope, and many clients start with company formation and add banking, licences or accounting later. We recommend only the services your plans actually need.' },
            { q: 'Are all services available in every country?', a: 'No. Company formation, licences, banking support, market-entry consulting, attestation, ISO readiness, accounting, structuring, legal support and IPO readiness are available across all six jurisdictions. GRO and PRO services, visas, Premium Residency, payroll, zakat and tax, partner search, free zones and vendor registration are specific to Saudi Arabia. Use the market filter on this page to see what is offered where.' },
            { q: 'How are your fees structured?', a: 'Fees depend on the service, the jurisdiction and the scope of work. After a free consultation we send a written proposal that sets out what is included, the documents needed and our fees. Government fees, levies and other third-party costs are separate from our fees, and we flag them before you commit.' },
            { q: 'Who carries out regulated work such as filings, legal opinions and certified translations?', a: 'Independent, licensed local partners handle regulated services such as government filings, visa processing, certified translation, legal opinions, tax filings and registered-agent services. Where your own authorised representatives can submit applications, we coordinate with them. BizPath plans and manages the project and remains your single point of contact.' },
            { q: 'Can you support a company that is already operating?', a: 'Yes. Many clients come to us after setup for additional licences, bank accounts, accounting, payroll, government transactions, restructuring or IPO readiness. We start by reviewing where the company stands today.' }
        ],
        jurisdictions: [
            { q: 'Which country is best for company formation?', a: 'There is no single best country. Saudi Arabia suits businesses targeting a fast-growing Gulf market; the United States gives access to US customers, platforms and investors; the United Kingdom offers credibility and legal certainty; Türkiye bridges Europe, the Middle East and Central Asia; Pakistan offers talent and a large, young market; and the BVI is used for holding and investment structures. The right choice depends on your customers, ownership, banking, tax position and plans for capital.' },
            { q: 'Can foreigners own 100% of a company in these jurisdictions?', a: 'In most cases, yes. The US, the UK and the BVI have no nationality requirement for shareholders. Türkiye gives foreign investors the same rights as local investors in most sectors. Saudi Arabia allows full foreign ownership in many activities after MISA investor registration, and Pakistan permits it in most sectors, subject to security clearance. Some activities are restricted, so we check yours first.' },
            { q: 'Do I need to live in the country where my company is registered?', a: 'Usually not. Owners and directors generally do not need to be resident, although each jurisdiction requires a local registered office or registered agent. Banking, signing documents and hiring can be easier with someone on the ground, and some steps may require a visit. We plan the process around where you and your team are based.' },
            { q: 'Can I set up companies in more than one jurisdiction?', a: 'Yes. Many clients combine jurisdictions, for example a holding company in one country above operating companies in the markets where they trade. We design the structure, align the documents across entities and coordinate with qualified tax advisers so the group works as a whole.' },
            { q: 'What ongoing obligations will my company have?', a: 'Every jurisdiction has its own annual filings, tax returns, renewals and registered office or agent requirements. At handover we give you a compliance calendar for your company, and we can coordinate the ongoing filings with licensed local providers.' }
        ],
        authorities: [
            { q: 'Is BizPath affiliated with these authorities?', a: 'No. BizPath is an independent consultancy and is not affiliated with any government authority. Authority names are shown for identification only, so you know which bodies your company may deal with.' },
            { q: 'Does BizPath submit applications to government authorities?', a: 'We prepare and coordinate applications, registrations and filings. They are submitted by your company’s authorised representatives or by licensed local partners where the rules require it.' },
            { q: 'Which authority registers a company in each country?', a: 'In Saudi Arabia, foreign investors register with the Ministry of Investment (MISA) and the company with the Ministry of Commerce. US companies are formed with the Secretary of State of the chosen state and obtain an EIN from the IRS. UK companies register with Companies House and HMRC, Turkish companies through the trade registry (MERSİS) and the Revenue Administration, Pakistani companies with the SECP and FBR, and BVI companies with the Registry of Corporate Affairs through a licensed registered agent.' },
            { q: 'Why can two companies need different approvals in the same country?', a: 'Approval requirements are usually determined by the activity, legal form, ownership, location, staffing plan and whether the sector has a specialist regulator. We map the authorities and sequence for the specific business rather than relying on a generic checklist.' },
            { q: 'Are government fees included in BizPath’s fees?', a: 'No. Government fees, levies and any fines are paid by the company and are separate from our fees. We tell you which government costs to expect before you commit.' }
        ],
        immigration: [
            { q: 'Does BizPath provide immigration advice?', a: 'BizPath helps you organise the next steps and coordinates with authorised immigration professionals where available. They assess eligibility and give regulated advice. The relevant government authority decides every application.' },
            { q: 'Which countries does BizPath cover for immigration?', a: 'The United States, the United Kingdom, Canada, Saudi Arabia and Türkiye. Choose a destination on this page to see the main routes and what to discuss with an adviser.' },
            { q: 'Can you help my team relocate when we open a company abroad?', a: 'Yes. We plan mobility alongside your company setup, so the entity, the employer’s registrations and the visa steps happen in the right order. In Saudi Arabia we also coordinate work visas, iqamas and Premium Residency applications.' },
            { q: 'Can my family move with me?', a: 'Many routes allow spouses and children to accompany the main applicant, but conditions differ by country and route. Mention family members early so the plan covers them from the start.' },
            { q: 'Can an immigration approval or processing time be guaranteed?', a: 'No. Requirements and processing times change, and every application is decided by the responsible authority. A well-prepared file can reduce avoidable delays, but no consultant can guarantee an approval or exact completion date.' },
            { q: 'What should I include in my enquiry?', a: 'Tell us where you plan to move, the purpose of the move, who needs to relocate and when you hope to begin. Keep passport numbers and other sensitive details out of the enquiry.' }
        ],
        resources: [
            { q: 'What will I find in the BizPath article library?', a: 'Practical guides on company formation, licensing, banking, tax, hiring, compliance and day-to-day operations, along with Saudi setup guides and regulatory news from our six jurisdictions. Use the topic filter or search to find what you need.' },
            { q: 'Who are the BizPath business guides written for?', a: 'The library is designed for founders, international businesses, investors and operating teams making decisions about market entry, company setup, compliance, finance, people and cross-border operations.' },
            { q: 'How up to date are the articles?', a: 'Each article shows when it was last updated or reviewed, and many cite official sources so you can check the current position. Rules and fees change, so we always confirm the latest requirements for your case.' },
            { q: 'Can I rely on these articles as legal or tax advice?', a: 'No. The articles are general information to help you plan and ask the right questions. Your circumstances matter, so speak to us or a qualified adviser before you act.' },
            { q: 'Can BizPath help me apply what I have read?', a: 'Yes. Book a free consultation and we will turn the relevant guidance into a plan for your business, with the steps, documents and costs that apply to you.' }
        ],
        news: [
            { q: 'What does BizPath News cover?', a: 'Regulatory and market changes that affect companies in Saudi Arabia, the United States, the United Kingdom, Türkiye, Pakistan and the British Virgin Islands. Each story explains what changed, when it takes effect and what it means for businesses.' },
            { q: 'Where does the news come from?', a: 'Every story is based on official sources, such as government announcements, regulators and registries, and links to them so you can read the original.' },
            { q: 'How do I know whether a change affects my company?', a: 'Each story explains who is affected. If you are unsure how a change applies to your company, contact us and we will review your situation.' },
            { q: 'Is the news legal or tax advice?', a: 'No. News articles are general information about changes as they were announced. Requirements depend on your circumstances, and we confirm the current position for your case.' }
        ],
        why: [
            { q: 'Why use a business setup consultancy instead of doing it myself?', a: 'Setting up abroad means dealing with registries, agents, banks, accountants, translators and lawyers, each with their own process. Small mistakes in structure, documents or sequence can cost months. A consultancy plans the path, coordinates every party and keeps you informed, while you keep every decision.' },
            { q: 'How is BizPath different from a company formation agent?', a: 'A formation agent usually files the registration and stops there. BizPath starts earlier and stays longer: we help you choose the jurisdiction and structure, map the licences and banking, coordinate visas and handle ongoing compliance, all under one written scope and one team.' },
            { q: 'Does BizPath replace local lawyers, accountants or licensed agents?', a: 'No. We coordinate the project and remain your central point of contact. Appropriately licensed local professionals deliver regulated legal, tax, immigration, filing or registered-agent work where required.' },
            { q: 'Will I have a single point of contact?', a: 'Yes. Your project has a dedicated BizPath team that knows your file and is accountable for moving it forward. You do not have to chase separate agents, banks and advisers.' },
            { q: 'Can you guarantee approvals, licences or a bank account?', a: 'No, and you should be cautious of anyone who does. Authorities, banks and programmes make their own decisions. What we do is prepare complete, consistent applications and approach the right institutions, which gives you the best realistic chance.' },
            { q: 'What happens after my company is set up?', a: 'You receive a complete handover with your records and a compliance calendar. We can stay on for accounting, tax filings, government transactions, renewals, governance and structuring as your business grows.' }
        ],
        about: [
            { q: 'What is BizPath?', a: 'BizPath is a business setup and corporate consultancy operated by RGV Technologies LLC in the United States. We plan and coordinate company formation, licensing, banking support, visas and ongoing compliance in Saudi Arabia, the United States, the United Kingdom, Türkiye, Pakistan and the British Virgin Islands, working with licensed local partners.' },
            { q: 'Who does BizPath work with?', a: 'Founders launching their first company abroad, growing companies opening a subsidiary, branch or regional office, and investors setting up holding vehicles, joint ventures or new investments. Our clients come from many countries.' },
            { q: 'Which markets does BizPath support?', a: 'Our core corporate-services markets are Saudi Arabia, the United States, the United Kingdom, Türkiye, Pakistan and the British Virgin Islands. Immigration planning also covers selected routes in Canada.' },
            { q: 'Is BizPath a law firm or a government agency?', a: 'No. BizPath is an independent consultancy and is not affiliated with any government authority. Legal advice, legal opinions and other regulated services are provided by qualified, licensed professionals, whose work we coordinate.' },
            { q: 'Where is BizPath based?', a: 'BizPath is operated by RGV Technologies LLC, with its registered address in Sheridan, Wyoming, in the United States. We serve clients remotely by video call, phone, email and WhatsApp, and work with licensed partners in each jurisdiction we cover.' },
            { q: 'How does BizPath protect my information?', a: 'Discretion is one of our core principles. We use your information to deliver our services and share it only with the parties your case requires, such as registries, registered agents, banks or local counsel, as described in our Privacy Policy.' }
        ],
        contact: [
            { q: 'Is the consultation really free?', a: 'Yes. The first consultation is free and carries no obligation. We use it to understand your plans and answer your first questions. If you decide to go ahead, we send a written proposal with the scope and fees.' },
            { q: 'What should I prepare before the consultation?', a: 'A short description of your business, the activity you plan to carry out, where you want to operate, who will own the company and your timeline. You do not need documents at this stage. Please do not send passport copies or other sensitive documents through the form.' },
            { q: 'Can I book a consultation time directly?', a: 'Yes. After you send the form, you can choose a time for a video call in our booking calendar. If you prefer, skip that step and we will contact you to arrange a time that suits you.' },
            { q: 'What happens after I submit the form?', a: 'The team reviews your enquiry and follows up using your chosen contact method. After the consultation, we can provide a recommended path and a written proposal setting out the scope, responsibilities and fees.' },
            { q: 'What is the quickest way to reach BizPath?', a: 'For a quick conversation, call or message us on WhatsApp at +1 (229) 536-0928. For a detailed enquiry, the consultation form helps us bring the right specialist to the call.' },
            { q: 'How will you use my details?', a: 'Only to respond to your enquiry and arrange your consultation, as described in our Privacy Policy. We share information only with the parties your case requires once you decide to work with us.' }
        ],
        eligibility: [
            { q: 'What is a MISA licence?', a: 'Foreign investors register their investment with Saudi Arabia’s Ministry of Investment (MISA) before setting up a company in the Kingdom. The step is often still called a MISA licence. Commercial registration and the other registrations follow.' },
            { q: 'Is the MISA eligibility check an official assessment?', a: 'No. It is a private planning tool from BizPath and is not affiliated with the Ministry of Investment. It provides an initial indication only; MISA and any relevant sector authority decide whether an application is accepted.' },
            { q: 'What does the eligibility check review?', a: 'The questions cover the proposed investor, business activity, operating history, financial records, intended structure and readiness of the supporting documents. These are common factors in planning a foreign-investment application.' },
            { q: 'Do I need to share personal details to use the check?', a: 'No. The check is free, takes about three minutes and needs no account or contact details.' },
            { q: 'What if the check shows I am not ready yet?', a: 'The result lists the points to work on, such as your activity, documents or structure. Some activities are restricted or need a sector approval. We can help you plan the steps, or suggest another route into the market.' }
        ],
        destinations: {
            'united-states': [
                { q: 'What are the main ways to work in the United States?', a: 'Most work routes are temporary visas that usually involve a US employer or petitioner, such as visas for specialty occupations or intracompany transferees. Treaty trader and investor visas are open only to nationals of treaty countries. Permanent residence is usually employment- or family-based. An authorised professional confirms which routes fit your case.' },
                { q: 'Can I transfer to the US to open an office for my company?', a: 'The intracompany transferee (L-1) category can allow employees of a foreign company to work for a related US company, including to open a new US office, subject to conditions such as prior employment with the overseas company.' },
                { q: 'Does forming a US company give me a visa?', a: 'No. Owning a US company does not by itself give you the right to live or work in the United States. Immigration status depends on a separate visa or immigration route.' },
                { q: 'Who can give US immigration advice?', a: 'In the United States, immigration legal advice is given by licensed attorneys or accredited representatives. BizPath coordinates with them and helps you prepare.' }
            ],
            'united-kingdom': [
                { q: 'What are the main work routes to the UK?', a: 'Common routes include the Skilled Worker visa, which needs a job with a licensed sponsor, the Global Business Mobility routes for staff of overseas businesses, and the Innovator Founder visa for endorsed business ideas. Each route has its own requirements.' },
                { q: 'Can my overseas company send someone to set up a UK branch?', a: 'The UK Expansion Worker route, part of Global Business Mobility, can allow a senior manager or specialist employee of an overseas business to come to the UK to set up its branch or subsidiary, subject to the route’s requirements.' },
                { q: 'Does setting up a UK company give me the right to live in the UK?', a: 'No. Owning or directing a UK company does not give you immigration permission. You need a visa route that permits the work you plan to do.' },
                { q: 'Who can give UK immigration advice?', a: 'Immigration advice in the UK is regulated. It can be given by qualified solicitors or by advisers registered with the Immigration Advice Authority. BizPath coordinates with them.' }
            ],
            canada: [
                { q: 'What are the main options for moving to Canada?', a: 'The main options are temporary work permits, permanent residence through economic programmes such as Express Entry and provincial nominee programmes, and family sponsorship. Your occupation, work history, language results and any Canadian job offer shape which options are worth exploring.' },
                { q: 'Is Express Entry the only way to get permanent residence?', a: 'No. Provincial nominee programmes, Quebec’s own selection system and family sponsorship are other routes. An authorised representative can compare them for your profile.' },
                { q: 'Can I move to Canada to expand my business?', a: 'Intra-company transfer work permits can allow some employees of a foreign company to work at its Canadian parent, branch or subsidiary, subject to conditions. Other business routes have their own criteria.' },
                { q: 'Who can give Canadian immigration advice?', a: 'Only authorised representatives, such as lawyers, Quebec notaries and licensed immigration consultants, may charge for Canadian immigration advice. BizPath coordinates with them.' }
            ],
            'saudi-arabia': [
                { q: 'How do foreign employees get residency in Saudi Arabia?', a: 'Through their employer. The employer obtains a work visa, and after arrival the employee receives a work permit and a residency permit (iqama). The steps run through platforms such as Qiwa and Muqeem, and visa numbers depend on the company’s labour file and Saudization status.' },
                { q: 'Can I live in Saudi Arabia without an employer sponsor?', a: 'Yes, through Premium Residency, which offers residency not tied to an employer for categories such as investors, entrepreneurs, special talent and property owners. Owners of a Saudi company can also obtain residency through their company.' },
                { q: 'Can my family join me in Saudi Arabia?', a: 'Many residents can bring their spouse and children, subject to conditions set by the authorities, such as profession and income. Premium Residency holders can also sponsor family members under the programme’s rules.' },
                { q: 'How does BizPath help with Saudi immigration?', a: 'We plan and coordinate work visas, work permits, iqamas, family visas, visit visas and Premium Residency applications. Employers submit applications through their own accounts or licensed providers, and the authorities make the decisions.' }
            ],
            turkiye: [
                { q: 'What is the difference between a residence permit and a work permit in Türkiye?', a: 'A residence permit lets you stay in Türkiye for a stated purpose, such as a short-term stay or family reasons. A work permit from the Ministry of Labour and Social Security lets you work, and while it is valid it also counts as a residence permit.' },
                { q: 'How do I apply for a residence permit in Türkiye?', a: 'Applications start online in the Presidency of Migration Management’s e-İkamet system, followed by an appointment at the provincial migration office with your documents.' },
                { q: 'Can I work in Türkiye on a residence permit?', a: 'Generally no. Working in Türkiye requires a work permit, which is usually applied for by the employer.' },
                { q: 'Can foreign company owners get a work permit in Türkiye?', a: 'Foreign shareholders and managers who will work in their own Turkish company can apply, subject to criteria such as the company’s capital, turnover and number of Turkish employees.' }
            ]
        },
        legal: {
            privacy: [
                { q: 'What personal information does BizPath collect?', a: 'BizPath collects the details you choose to provide in an enquiry, technical information needed to operate and secure the website, and—if you become a client—the records required to deliver the agreed services and meet compliance obligations.' },
                { q: 'Does BizPath sell personal information?', a: 'No. Personal information is used to respond to enquiries, deliver services, meet legal obligations and operate the business. It is shared only where needed for those purposes or where disclosure is required by law.' },
                { q: 'How can I ask about or exercise my privacy rights?', a: 'Contact BizPath using the details on the Contact page. Your request will be reviewed under the data-protection rules that apply to your circumstances and location.' }
            ],
            terms: [
                { q: 'Do the website terms form a client engagement?', a: 'No. Using the website or submitting an enquiry does not create a professional or client relationship. An engagement begins only when the relevant parties accept a written proposal or agreement.' },
                { q: 'Which document defines the services BizPath will provide?', a: 'The written proposal or engagement agreement defines the scope, responsibilities, assumptions, fees and any service-specific terms. If it conflicts with general website information, the signed engagement document governs the client work.' },
                { q: 'Can information on the website change?', a: 'Yes. Laws, authority procedures, fees and market conditions can change without notice. Website content may be updated, but current requirements should always be confirmed for a specific transaction.' }
            ],
            disclaimer: [
                { q: 'Is website content legal, tax or investment advice?', a: 'No. Website content is general information and does not take account of your facts. Obtain advice from an appropriately qualified professional before making a legal, tax, immigration, financial or investment decision.' },
                { q: 'Can BizPath guarantee an approval, bank account or timeline?', a: 'No. Registries, regulators, banks and other third parties make their own decisions and control their processing times. BizPath can prepare and coordinate a strong application but cannot guarantee an external outcome.' },
                { q: 'How should I verify time-sensitive information?', a: 'Check the latest guidance from the relevant authority or regulated provider and confirm how it applies to your circumstances. Publication and review dates indicate when an article was prepared, not that a rule will remain unchanged.' }
            ]
        }
    },
    ar: {
        services: [
            { q: 'ما الخدمات التي تقدّمها BizPath؟', a: 'نغطي رحلة الأعمال الدولية كاملة عبر أربعة مجالات: التأسيس (تخطيط دخول السوق، وتأسيس الشركة، والتراخيص، والحسابات البنكية)، والتشغيل (المعاملات الحكومية، والتصديق، والترجمة، وتسجيل الموردين، وجاهزية الأيزو، والمقرات)، والأفراد والإقامة (التأشيرات، والإقامة، والإقامة المميزة، والرواتب)، والمالية والقانون والنمو (المحاسبة، والزكاة والضرائب، والهيكلة، والدعم القانوني، والجاهزية للطرح العام).' },
            { q: 'هل يمكنني اختيار خدمة واحدة، أم أحتاج إلى باقة كاملة؟', a: 'يمكنك التعاقد معنا على خدمة واحدة أو أكثر. لكل خدمة نطاق عمل مكتوب خاص بها، ويبدأ كثير من عملائنا بتأسيس الشركة ثم يضيفون الحسابات البنكية أو التراخيص أو المحاسبة لاحقاً. ولا نوصي إلا بالخدمات التي تحتاجها خطتك فعلاً.' },
            { q: 'هل جميع الخدمات متاحة في كل الدول؟', a: 'لا. تأسيس الشركات، والتراخيص، ودعم الحسابات البنكية، واستشارات دخول الأسواق، والتصديق، وجاهزية الأيزو، والمحاسبة، والهيكلة، والدعم القانوني، والجاهزية للطرح العام متاحة في الوجهات الست. أما التعقيب الحكومي، والتأشيرات، والإقامة المميزة، والرواتب، والزكاة والضرائب، والبحث عن شريك، والمناطق الاقتصادية، وتسجيل الموردين فهي خاصة بالسعودية. استخدم فلتر السوق في هذه الصفحة لمعرفة ما يتوفر في كل وجهة.' },
            { q: 'كيف تُحتسب رسوم خدماتكم؟', a: 'تعتمد الرسوم على الخدمة والوجهة ونطاق العمل. بعد الاستشارة المجانية نرسل لك عرضاً مكتوباً يوضح ما يشمله العمل والمستندات المطلوبة ورسومنا. أما الرسوم الحكومية والمقابل المالي وتكاليف الأطراف الأخرى فهي منفصلة عن رسومنا، ونوضحها لك قبل أن تلتزم.' },
            { q: 'من ينفّذ الأعمال الخاضعة للتنظيم مثل التسجيلات الحكومية والآراء القانونية والترجمة المعتمدة؟', a: 'يتولى شركاء محليون مستقلون ومرخّصون الخدمات الخاضعة للتنظيم، مثل التسجيلات الحكومية، ومعالجة التأشيرات، والترجمة المعتمدة، والآراء القانونية، والإقرارات الضريبية، وخدمات الوكيل المسجّل. وعندما يستطيع ممثلوك المفوّضون تقديم الطلبات بأنفسهم، ننسّق معهم. وتبقى BizPath مسؤولة عن تخطيط المشروع وإدارته وجهة اتصالك الوحيدة.' },
            { q: 'هل يمكنكم دعم شركة قائمة تعمل بالفعل؟', a: 'نعم. يأتينا كثير من العملاء بعد التأسيس لاستخراج تراخيص إضافية، أو فتح حسابات بنكية، أو للمحاسبة، أو الرواتب، أو المعاملات الحكومية، أو إعادة الهيكلة، أو الاستعداد للطرح العام. ونبدأ دائماً بمراجعة وضع الشركة الحالي.' }
        ],
        jurisdictions: [
            { q: 'ما أفضل دولة لتأسيس شركة؟', a: 'لا توجد دولة واحدة هي الأفضل للجميع. تناسب السعودية الأعمال التي تستهدف سوقاً خليجية سريعة النمو، وتتيح الولايات المتحدة الوصول إلى العملاء والمنصات والمستثمرين الأمريكيين، وتمنح بريطانيا المصداقية واليقين القانوني، وتربط تركيا بين أوروبا والشرق الأوسط وآسيا الوسطى، وتوفر باكستان الكفاءات وسوقاً كبيرة وشابة، وتُستخدم جزر العذراء البريطانية للهياكل القابضة والاستثمارية. ويعتمد الاختيار الصحيح على عملائك وملكية الشركة والبنوك ووضعك الضريبي وخططك لرأس المال.' },
            { q: 'هل يمكن للأجانب تملّك الشركة بنسبة 100% في هذه الوجهات؟', a: 'في أغلب الحالات، نعم. لا تشترط الولايات المتحدة وبريطانيا وجزر العذراء البريطانية جنسية معينة للمساهمين، وتمنح تركيا المستثمرين الأجانب الحقوق نفسها التي يتمتع بها المستثمر المحلي في معظم القطاعات. وتسمح السعودية بالملكية الأجنبية الكاملة في كثير من الأنشطة بعد تسجيل المستثمر لدى وزارة الاستثمار، كما تسمح بها باكستان في معظم القطاعات مع اشتراط التصريح الأمني. وبعض الأنشطة مقيّدة، لذلك نتحقق من نشاطك أولاً.' },
            { q: 'هل يجب أن أقيم في الدولة التي أسجّل فيها شركتي؟', a: 'في الغالب لا. لا يُشترط عادةً أن يكون الملّاك والمديرون مقيمين، لكن كل وجهة تتطلب مكتباً مسجّلاً أو وكيلاً مسجّلاً محلياً. وقد يسهّل وجود شخص على أرض الواقع فتح الحساب البنكي وتوقيع المستندات والتوظيف، وقد تتطلب بعض الخطوات زيارة. نخطط للإجراءات وفق مكان إقامتك وإقامة فريقك.' },
            { q: 'هل يمكنني تأسيس شركات في أكثر من وجهة؟', a: 'نعم. يجمع كثير من عملائنا بين أكثر من وجهة، مثل شركة قابضة في دولة تملك شركات تشغيلية في الأسواق التي يعملون فيها. نصمم الهيكل، ونوحّد المستندات بين الكيانات، وننسّق مع مستشارين ضريبيين مؤهلين لتعمل المجموعة ككل متكامل.' },
            { q: 'ما الالتزامات المستمرة التي ستترتب على شركتي؟', a: 'لكل وجهة إقراراتها السنوية وإقراراتها الضريبية وتجديداتها ومتطلبات المكتب أو الوكيل المسجّل الخاصة بها. عند التسليم نقدّم لك تقويماً للالتزامات خاصاً بشركتك، ويمكننا تنسيق الإقرارات المستمرة مع مزوّدين محليين مرخّصين.' }
        ],
        authorities: [
            { q: 'هل ترتبط BizPath بهذه الجهات؟', a: 'لا. BizPath شركة استشارات مستقلة ولا ترتبط بأي جهة حكومية. نعرض أسماء الجهات للتعريف فقط، لتعرف الجهات التي قد تتعامل معها شركتك.' },
            { q: 'هل تقدّم BizPath الطلبات إلى الجهات الحكومية؟', a: 'نُعدّ الطلبات والتسجيلات والإقرارات وننسّقها، ويقدّمها الممثلون المفوّضون عن شركتك أو شركاء محليون مرخّصون حيث تشترط الأنظمة ذلك.' },
            { q: 'ما الجهة التي تسجّل الشركات في كل دولة؟', a: 'في السعودية يسجّل المستثمر الأجنبي لدى وزارة الاستثمار وتُقيَّد الشركة لدى وزارة التجارة. وتُؤسس الشركات الأمريكية لدى سكرتير ولاية الولاية المختارة وتحصل على رقم EIN من مصلحة الضرائب (IRS). وتُسجَّل الشركات البريطانية لدى Companies House وHMRC، والتركية عبر السجل التجاري (MERSİS) وإدارة الإيرادات، والباكستانية لدى SECP وFBR، وشركات جزر العذراء البريطانية لدى سجل الشؤون المؤسسية عبر وكيل مسجّل مرخّص.' },
            { q: 'لماذا قد تحتاج شركتان إلى موافقات مختلفة في الدولة نفسها؟', a: 'تتحدد الموافقات عادةً بحسب النشاط والشكل القانوني والملكية والموقع وخطة التوظيف ووجود جهة تنظيمية متخصصة للقطاع. لذلك نضع خريطة للجهات وتسلسل الإجراءات لكل مشروع بدلاً من الاعتماد على قائمة عامة.' },
            { q: 'هل تشمل رسوم BizPath الرسوم الحكومية؟', a: 'لا. تدفع الشركة الرسوم الحكومية والمقابل المالي وأي غرامات، وهي منفصلة عن رسومنا. ونوضح لك التكاليف الحكومية المتوقعة قبل أن تلتزم.' }
        ],
        immigration: [
            { q: 'هل تقدّم BizPath مشورة في شؤون الهجرة؟', a: 'تساعدك BizPath على ترتيب الخطوات التالية، وتنسّق مع مختصين مخوّلين في شؤون الهجرة عند توفّرهم. يتولى هؤلاء تقييم الأهلية وتقديم المشورة الخاضعة للتنظيم، وتبتّ الجهة الحكومية المختصة في كل طلب.' },
            { q: 'ما الدول التي تغطيها BizPath في شؤون الهجرة؟', a: 'الولايات المتحدة وبريطانيا وكندا والسعودية وتركيا. اختر وجهة من هذه الصفحة لتتعرّف على المسارات الرئيسية وما يجب مناقشته مع المستشار.' },
            { q: 'هل تساعدون فريقي على الانتقال عند افتتاح شركة في الخارج؟', a: 'نعم. نخطط لانتقال الفريق بالتوازي مع تأسيس الشركة، لتتم إجراءات الكيان وتسجيلات صاحب العمل وخطوات التأشيرات بالترتيب الصحيح. وفي السعودية ننسّق أيضاً تأشيرات العمل والإقامات وطلبات الإقامة المميزة.' },
            { q: 'هل يمكن لأسرتي الانتقال معي؟', a: 'تسمح مسارات كثيرة للزوج أو الزوجة والأبناء بمرافقة المتقدّم الرئيسي، لكن الشروط تختلف حسب الدولة والمسار. اذكر أفراد أسرتك مبكراً لتشملهم الخطة من البداية.' },
            { q: 'هل يمكن ضمان الموافقة أو مدة معالجة طلب الهجرة؟', a: 'لا. تتغير المتطلبات ومدد المعالجة، وكل طلب تقرره الجهة المختصة. وقد يقلل الملف الجيد من التأخير الممكن تجنبه، لكن لا يستطيع أي مستشار ضمان الموافقة أو موعد الإنجاز.' },
            { q: 'ماذا أذكر في استفساري؟', a: 'أخبرنا بوجهتك، والغرض من الانتقال، ومن سيحتاج إلى الانتقال، والموعد الذي تستهدفه. ويُرجى عدم إدراج أرقام جوازات السفر أو غيرها من البيانات الحساسة في الاستفسار.' }
        ],
        resources: [
            { q: 'ماذا أجد في مكتبة مقالات BizPath؟', a: 'أدلة عملية عن تأسيس الشركات والتراخيص والبنوك والضرائب والتوظيف والامتثال والتشغيل اليومي، إلى جانب أدلة التأسيس في السعودية والأخبار التنظيمية من وجهاتنا الست. استخدم فلتر الموضوعات أو البحث للوصول إلى ما تحتاجه.' },
            { q: 'لمن كُتبت أدلة BizPath العملية؟', a: 'صُممت المكتبة للمؤسسين والشركات الدولية والمستثمرين وفرق التشغيل الذين يتخذون قرارات بشأن دخول الأسواق وتأسيس الشركات والامتثال والتمويل والموارد البشرية والعمليات العابرة للحدود.' },
            { q: 'ما مدى حداثة المقالات؟', a: 'يعرض كل مقال تاريخ آخر تحديث أو مراجعة، ويستند كثير منها إلى مصادر رسمية لتتحقق من الوضع الحالي بنفسك. ولأن الأنظمة والرسوم تتغير، نؤكد دائماً أحدث المتطلبات لحالتك.' },
            { q: 'هل يمكنني الاعتماد على هذه المقالات بوصفها مشورة قانونية أو ضريبية؟', a: 'لا. المقالات معلومات عامة تساعدك على التخطيط وطرح الأسئلة الصحيحة. ولأن ظروفك تصنع الفرق، تحدّث معنا أو مع مستشار مؤهل قبل اتخاذ أي إجراء.' },
            { q: 'هل تساعدني BizPath على تطبيق ما قرأته؟', a: 'نعم. احجز استشارة مجانية وسنحوّل الإرشادات ذات الصلة إلى خطة لعملك، بالخطوات والمستندات والتكاليف التي تنطبق عليك.' }
        ],
        news: [
            { q: 'ما الذي تغطيه أخبار BizPath؟', a: 'التغييرات التنظيمية والاقتصادية التي تؤثر في الشركات في السعودية والولايات المتحدة وبريطانيا وتركيا وباكستان وجزر العذراء البريطانية. يوضح كل خبر ما الذي تغيّر، ومتى يسري، وماذا يعني للأعمال.' },
            { q: 'من أين تأتي هذه الأخبار؟', a: 'يستند كل خبر إلى مصادر رسمية، مثل الإعلانات الحكومية والجهات التنظيمية والسجلات، ويتضمن روابط إليها لتطّلع على النص الأصلي.' },
            { q: 'كيف أعرف إن كان التغيير يؤثر في شركتي؟', a: 'يوضح كل خبر الفئات المتأثرة به. وإن لم تكن متأكداً من انطباق التغيير على شركتك، تواصل معنا وسنراجع وضعك.' },
            { q: 'هل تُعد الأخبار مشورة قانونية أو ضريبية؟', a: 'لا. الأخبار معلومات عامة عن التغييرات كما أُعلنت. وتعتمد المتطلبات على ظروفك، ونؤكد الوضع الحالي لحالتك.' }
        ],
        why: [
            { q: 'لماذا أستعين بشركة استشارات لتأسيس الأعمال بدلاً من القيام بذلك بنفسي؟', a: 'التأسيس في الخارج يعني التعامل مع جهات تسجيل ووكلاء وبنوك ومحاسبين ومترجمين ومحامين، لكلٍّ منهم إجراءاته. وقد تكلّف أخطاء صغيرة في الهيكل أو المستندات أو ترتيب الخطوات أشهراً من التأخير. تخطط شركة الاستشارات للمسار وتنسّق مع كل الأطراف وتطلعك على كل جديد، بينما يبقى القرار بيدك دائماً.' },
            { q: 'ما الذي يميّز BizPath عن وكيل تأسيس الشركات؟', a: 'وكيل التأسيس يقدّم طلب التسجيل غالباً ويتوقف عند ذلك. أما BizPath فتبدأ مبكراً وتستمر معك لفترة أطول: نساعدك على اختيار الوجهة والهيكل، ونحدد التراخيص والمتطلبات البنكية، وننسّق التأشيرات، ونتابع الامتثال المستمر، ضمن نطاق عمل مكتوب واحد وفريق واحد.' },
            { q: 'هل تحل BizPath محل المحامين أو المحاسبين أو الوكلاء المرخصين؟', a: 'لا. ننسق المشروع ونبقى جهة الاتصال المركزية، بينما ينفذ المتخصصون المحليون المرخصون الأعمال القانونية والضريبية وأعمال الهجرة والإيداعات وخدمات وكيل التسجيل عند الحاجة.' },
            { q: 'هل ستكون لي جهة اتصال واحدة؟', a: 'نعم. لمشروعك فريق مخصّص من BizPath يعرف ملفك ويتحمّل مسؤولية دفعه إلى الأمام، فلا تحتاج إلى متابعة الوكلاء والبنوك والمستشارين كلٍّ على حدة.' },
            { q: 'هل تضمنون الموافقات أو التراخيص أو فتح الحساب البنكي؟', a: 'لا، وننصحك بالحذر ممن يقدّم مثل هذه الضمانات. فالجهات الحكومية والبنوك والبرامج تتخذ قراراتها بنفسها. ما نقوم به هو إعداد طلبات مكتملة ومتسقة والتوجه إلى الجهات المناسبة، وهذا يمنحك أفضل فرصة واقعية.' },
            { q: 'ماذا يحدث بعد تأسيس شركتي؟', a: 'تتسلّم ملفاً كاملاً بسجلات شركتك وتقويماً لالتزاماتها. ويمكننا الاستمرار معك في المحاسبة والإقرارات الضريبية والمعاملات الحكومية والتجديدات والحوكمة والهيكلة مع نمو أعمالك.' }
        ],
        about: [
            { q: 'ما هي BizPath؟', a: 'BizPath شركة استشارات لتأسيس الأعمال وخدمات الشركات، تديرها RGV Technologies LLC في الولايات المتحدة. نخطط وننسّق تأسيس الشركات والتراخيص ودعم الحسابات البنكية والتأشيرات والامتثال المستمر في السعودية والولايات المتحدة وبريطانيا وتركيا وباكستان وجزر العذراء البريطانية، بالتعاون مع شركاء محليين مرخّصين.' },
            { q: 'مع من تعمل BizPath؟', a: 'مع روّاد الأعمال الذين يؤسسون شركتهم الأولى خارج بلادهم، والشركات النامية التي تفتح شركة تابعة أو فرعاً أو مكتباً إقليمياً، والمستثمرين الذين يؤسسون شركات قابضة أو مشاريع مشتركة أو استثمارات جديدة. ويأتي عملاؤنا من دول كثيرة.' },
            { q: 'ما الأسواق التي تدعمها BizPath؟', a: 'أسواقنا الأساسية للخدمات المؤسسية هي السعودية والولايات المتحدة والمملكة المتحدة وتركيا وباكستان وجزر فيرجن البريطانية. ويشمل تخطيط الهجرة أيضاً مسارات مختارة في كندا.' },
            { q: 'هل BizPath مكتب محاماة أو جهة حكومية؟', a: 'لا. BizPath شركة استشارات مستقلة ولا ترتبط بأي جهة حكومية. يقدّم المشورة القانونية والآراء القانونية وغيرها من الخدمات الخاضعة للتنظيم مختصون مؤهلون ومرخّصون، وننسّق نحن أعمالهم.' },
            { q: 'أين يقع مقر BizPath؟', a: 'تدير BizPath شركة RGV Technologies LLC، وعنوانها المسجّل في شيريدان بولاية وايومنغ في الولايات المتحدة. نخدم عملاءنا عن بُعد عبر مكالمات الفيديو والهاتف والبريد الإلكتروني وواتساب، ونعمل مع شركاء مرخّصين في كل وجهة نغطيها.' },
            { q: 'كيف تحمي BizPath معلوماتي؟', a: 'السرية من مبادئنا الأساسية. نستخدم معلوماتك لتقديم خدماتنا، ولا نشاركها إلا مع الأطراف التي تتطلبها حالتك، مثل الجهات المسجِّلة أو الوكلاء المسجّلين أو البنوك أو المستشارين القانونيين المحليين، وفق ما توضحه سياسة الخصوصية.' }
        ],
        contact: [
            { q: 'هل الاستشارة مجانية فعلاً؟', a: 'نعم. الاستشارة الأولى مجانية ودون أي التزام، ونستخدمها لفهم خططك والإجابة عن أسئلتك الأولى. وإذا قررت المضي قدماً نرسل لك عرضاً مكتوباً بنطاق العمل والرسوم.' },
            { q: 'ما الذي أجهّزه قبل الاستشارة؟', a: 'وصف مختصر لنشاطك التجاري، والنشاط الذي تنوي ممارسته، والوجهة التي تريد العمل فيها، ومن سيملك الشركة، وجدولك الزمني. لا تحتاج إلى مستندات في هذه المرحلة، ويُرجى عدم إرسال صور جوازات السفر أو أي مستندات حساسة عبر النموذج.' },
            { q: 'هل يمكنني حجز موعد الاستشارة مباشرة؟', a: 'نعم. بعد إرسال النموذج يمكنك اختيار موعد لمكالمة فيديو من تقويم الحجز. وإن فضّلت، تخطَّ هذه الخطوة وسنتواصل معك لترتيب موعد يناسبك.' },
            { q: 'ماذا يحدث بعد إرسال النموذج؟', a: 'يراجع الفريق استفسارك ويتواصل معك بالطريقة التي اخترتها. وبعد الاستشارة يمكننا تقديم مسار موصى به وعرض مكتوب يوضح نطاق العمل والمسؤوليات والرسوم.' },
            { q: 'ما أسرع طريقة للتواصل مع BizPath؟', a: 'للحديث السريع اتصل بنا أو راسلنا عبر واتساب على ‎+1 (229) 536-0928. أما للاستفسار المفصّل فيساعدنا نموذج الاستشارة على إشراك المختص المناسب في المكالمة.' },
            { q: 'كيف ستستخدمون بياناتي؟', a: 'للرد على استفسارك وترتيب استشارتك فقط، وفق ما توضحه سياسة الخصوصية. ولا نشارك المعلومات إلا مع الأطراف التي تتطلبها حالتك بعد أن تقرر العمل معنا.' }
        ],
        eligibility: [
            { q: 'ما ترخيص وزارة الاستثمار (MISA)؟', a: 'يسجّل المستثمر الأجنبي استثماره لدى وزارة الاستثمار في السعودية قبل تأسيس شركة في المملكة، وما زالت هذه الخطوة تُعرف غالباً بترخيص وزارة الاستثمار. ويليها السجل التجاري والتسجيلات الأخرى.' },
            { q: 'هل فحص أهلية ترخيص وزارة الاستثمار تقييم رسمي؟', a: 'لا. هذه أداة تخطيط خاصة من BizPath ولا تتبع وزارة الاستثمار. وهي تقدم مؤشراً أولياً فقط، بينما تقرر الوزارة وأي جهة قطاعية مختصة قبول الطلب.' },
            { q: 'ما الذي يراجعه فحص الأهلية؟', a: 'تغطي الأسئلة المستثمر المقترح والنشاط التجاري والسجل التشغيلي والبيانات المالية والهيكل المقصود وجاهزية المستندات الداعمة، وهي عوامل شائعة عند التخطيط لطلب استثمار أجنبي.' },
            { q: 'هل أحتاج إلى مشاركة بياناتي الشخصية لاستخدام الاختبار؟', a: 'لا. الاختبار مجاني، ويستغرق نحو ثلاث دقائق، ولا يتطلب حساباً أو بيانات تواصل.' },
            { q: 'ماذا لو أظهر الاختبار أنني لست جاهزاً بعد؟', a: 'تعرض النتيجة النقاط التي تحتاج إلى العمل عليها، مثل النشاط أو المستندات أو الهيكل. وبعض الأنشطة مقيّدة أو تحتاج إلى موافقة جهة قطاعية. يمكننا مساعدتك على تخطيط الخطوات أو اقتراح مسار آخر لدخول السوق.' }
        ],
        destinations: {
            'united-states': [
                { q: 'ما الطرق الرئيسية للعمل في الولايات المتحدة؟', a: 'معظم مسارات العمل تأشيرات مؤقتة تتطلب عادةً صاحب عمل أو مقدّم التماس أمريكياً، مثل تأشيرات المهن التخصصية أو النقل داخل الشركة. وتأشيرات التاجر والمستثمر بموجب المعاهدات متاحة فقط لمواطني الدول الموقّعة على المعاهدات. أما الإقامة الدائمة فتكون غالباً على أساس العمل أو الأسرة. ويؤكد المختص المخوّل المسارات المناسبة لحالتك.' },
                { q: 'هل يمكنني الانتقال إلى الولايات المتحدة لافتتاح مكتب لشركتي؟', a: 'قد تتيح فئة النقل داخل الشركة (L-1) لموظفي شركة أجنبية العمل لدى شركة أمريكية مرتبطة بها، بما في ذلك افتتاح مكتب جديد في الولايات المتحدة، وفق شروط منها العمل السابق لدى الشركة في الخارج.' },
                { q: 'هل يمنحني تأسيس شركة أمريكية تأشيرة؟', a: 'لا. تملّك شركة أمريكية لا يمنحك بحد ذاته حق الإقامة أو العمل في الولايات المتحدة، فالوضع النظامي يعتمد على تأشيرة أو مسار هجرة مستقل.' },
                { q: 'من يحق له تقديم مشورة الهجرة الأمريكية؟', a: 'في الولايات المتحدة يقدّم المشورة القانونية في الهجرة محامون مرخّصون أو ممثلون معتمدون. تنسّق BizPath معهم وتساعدك على الاستعداد.' }
            ],
            'united-kingdom': [
                { q: 'ما مسارات العمل الرئيسية إلى بريطانيا؟', a: 'من المسارات الشائعة تأشيرة العامل الماهر (Skilled Worker) التي تتطلب وظيفة لدى صاحب عمل راعٍ مرخّص، ومسارات التنقّل المهني العالمي (Global Business Mobility) لموظفي الشركات الأجنبية، وتأشيرة المؤسس المبتكر (Innovator Founder) لفكرة عمل معتمدة. ولكل مسار متطلباته.' },
                { q: 'هل يمكن لشركتي في الخارج إرسال موظف لتأسيس فرع في بريطانيا؟', a: 'قد يتيح مسار UK Expansion Worker، ضمن مسارات التنقّل المهني العالمي، لمدير أول أو موظف متخصص في شركة أجنبية القدوم إلى بريطانيا لتأسيس فرعها أو شركتها التابعة، وفق متطلبات المسار.' },
                { q: 'هل يمنحني تأسيس شركة بريطانية حق الإقامة في بريطانيا؟', a: 'لا. تملّك شركة بريطانية أو إدارتها لا يمنحك إذناً بالهجرة، فأنت تحتاج إلى مسار تأشيرة يسمح بالعمل الذي تخطط له.' },
                { q: 'من يحق له تقديم مشورة الهجرة البريطانية؟', a: 'مشورة الهجرة في بريطانيا خاضعة للتنظيم، ويقدّمها محامون مؤهلون (Solicitors) أو مستشارون مسجّلون لدى هيئة مشورة الهجرة (Immigration Advice Authority). تنسّق BizPath معهم.' }
            ],
            canada: [
                { q: 'ما الخيارات الرئيسية للانتقال إلى كندا؟', a: 'تصاريح العمل المؤقتة، والإقامة الدائمة عبر البرامج الاقتصادية مثل Express Entry وبرامج ترشيح المقاطعات، وكفالة أفراد الأسرة. وتحدد مهنتك وخبرتك ونتائج اختبارات اللغة وأي عرض عمل كندي الخيارات الجديرة بالدراسة.' },
                { q: 'هل Express Entry هو الطريق الوحيد للإقامة الدائمة؟', a: 'لا. هناك برامج ترشيح المقاطعات، ونظام الاختيار الخاص بمقاطعة كيبيك، وكفالة الأسرة. ويستطيع الممثل المخوّل مقارنتها وفق ملفك.' },
                { q: 'هل يمكنني الانتقال إلى كندا لتوسيع أعمالي؟', a: 'قد تتيح تصاريح العمل للنقل داخل الشركة لبعض موظفي شركة أجنبية العمل لدى الشركة الأم أو الفرع أو الشركة التابعة في كندا، وفق شروط محددة. ولمسارات الأعمال الأخرى معاييرها الخاصة.' },
                { q: 'من يحق له تقديم مشورة الهجرة الكندية؟', a: 'لا يحق تقاضي أتعاب مقابل مشورة الهجرة الكندية إلا للممثلين المخوّلين، مثل المحامين وكتّاب العدل في كيبيك ومستشاري الهجرة المرخّصين. تنسّق BizPath معهم.' }
            ],
            'saudi-arabia': [
                { q: 'كيف يحصل الموظفون الأجانب على الإقامة في السعودية؟', a: 'عبر صاحب العمل. يستخرج صاحب العمل تأشيرة العمل، وبعد الوصول يحصل الموظف على تصريح العمل والإقامة. وتتم الخطوات عبر منصات مثل قوى ومقيم، ويرتبط عدد التأشيرات بملف المنشأة لدى وزارة الموارد البشرية ونطاقها في نطاقات.' },
                { q: 'هل يمكنني الإقامة في السعودية دون كفيل من صاحب عمل؟', a: 'نعم، عبر الإقامة المميزة التي توفر إقامة غير مرتبطة بصاحب عمل لفئات مثل المستثمرين وروّاد الأعمال والكفاءات الاستثنائية وملّاك العقارات. كما يمكن لملّاك الشركات السعودية الحصول على الإقامة من خلال شركاتهم.' },
                { q: 'هل يمكن لأسرتي اللحاق بي في السعودية؟', a: 'يستطيع كثير من المقيمين استقدام الزوج أو الزوجة والأبناء وفق شروط تحددها الجهات المختصة، مثل المهنة والدخل. كما يمكن لحاملي الإقامة المميزة استضافة أفراد أسرهم وفق أنظمة البرنامج.' },
                { q: 'كيف تساعد BizPath في شؤون الإقامة والتأشيرات بالسعودية؟', a: 'نخطط وننسّق تأشيرات العمل وتصاريح العمل والإقامات وتأشيرات الأسرة وتأشيرات الزيارة وطلبات الإقامة المميزة. ويقدّم أصحاب العمل الطلبات عبر حساباتهم أو عبر مزوّدين مرخّصين، وتتخذ الجهات المختصة القرارات.' }
            ],
            turkiye: [
                { q: 'ما الفرق بين تصريح الإقامة وتصريح العمل في تركيا؟', a: 'يتيح تصريح الإقامة البقاء في تركيا لغرض محدد، مثل الإقامة قصيرة المدة أو لأسباب عائلية. أما تصريح العمل الصادر عن وزارة العمل والضمان الاجتماعي فيتيح لك العمل، ويُعد أيضاً تصريح إقامة طوال مدة صلاحيته.' },
                { q: 'كيف أتقدّم بطلب تصريح إقامة في تركيا؟', a: 'يبدأ الطلب إلكترونياً عبر نظام e-İkamet التابع لرئاسة إدارة الهجرة، ثم تحضر موعداً في مديرية الهجرة بالولاية مع مستنداتك.' },
                { q: 'هل يمكنني العمل في تركيا بتصريح إقامة؟', a: 'في العادة لا. العمل في تركيا يتطلب تصريح عمل، ويتقدّم به صاحب العمل غالباً.' },
                { q: 'هل يمكن لملّاك الشركات الأجانب الحصول على تصريح عمل في تركيا؟', a: 'يمكن للمساهمين والمديرين الأجانب الذين سيعملون في شركتهم التركية التقدّم بطلب، وفق معايير مثل رأس مال الشركة وإيراداتها وعدد موظفيها الأتراك.' }
            ]
        },
        legal: {
            privacy: [
                { q: 'ما المعلومات الشخصية التي تجمعها BizPath؟', a: 'تجمع BizPath البيانات التي تقدمها في الاستفسار والمعلومات التقنية اللازمة لتشغيل الموقع وحمايته، وإذا أصبحت عميلاً تجمع السجلات المطلوبة لتنفيذ الخدمات المتفق عليها والوفاء بالتزامات الامتثال.' },
                { q: 'هل تبيع BizPath المعلومات الشخصية؟', a: 'لا. تُستخدم المعلومات للرد على الاستفسارات وتقديم الخدمات والوفاء بالالتزامات القانونية وتشغيل الأعمال، ولا تُشارك إلا عند الحاجة لهذه الأغراض أو عندما يوجب القانون الإفصاح.' },
                { q: 'كيف أستفسر عن حقوق الخصوصية أو أمارسها؟', a: 'تواصل مع BizPath عبر البيانات الواردة في صفحة الاتصال. وسيُراجع طلبك وفق قواعد حماية البيانات المنطبقة على ظروفك وموقعك.' }
            ],
            terms: [
                { q: 'هل تنشئ شروط الموقع علاقة عميل؟', a: 'لا. استخدام الموقع أو إرسال استفسار لا ينشئ علاقة مهنية أو علاقة عميل. ولا يبدأ التعاقد إلا عند قبول الأطراف المعنية عرضاً أو اتفاقاً مكتوباً.' },
                { q: 'أي مستند يحدد خدمات BizPath؟', a: 'يحدد العرض المكتوب أو اتفاق التعاقد نطاق العمل والمسؤوليات والافتراضات والرسوم وأي شروط خاصة بالخدمة. وإذا تعارض مع المعلومات العامة في الموقع، فيحكم المستند الموقع عمل العميل.' },
                { q: 'هل يمكن أن تتغير معلومات الموقع؟', a: 'نعم. قد تتغير القوانين وإجراءات الجهات والرسوم وظروف السوق دون إشعار. وقد نحدّث محتوى الموقع، لكن يجب دائماً تأكيد المتطلبات الحالية للمعاملة المحددة.' }
            ],
            disclaimer: [
                { q: 'هل محتوى الموقع استشارة قانونية أو ضريبية أو استثمارية؟', a: 'لا. محتوى الموقع معلومات عامة ولا يراعي تفاصيل حالتك. احصل على استشارة من متخصص مؤهل قبل اتخاذ قرار قانوني أو ضريبي أو متعلق بالهجرة أو التمويل أو الاستثمار.' },
                { q: 'هل تضمن BizPath موافقة أو حساباً بنكياً أو مدة محددة؟', a: 'لا. تتخذ السجلات والجهات التنظيمية والبنوك والأطراف الأخرى قراراتها وتتحكم في مددها. ويمكن لـBizPath إعداد طلب قوي وتنسيقه، لكنها لا تضمن نتيجة خارجية.' },
                { q: 'كيف أتحقق من المعلومات المتغيرة زمنياً؟', a: 'راجع أحدث إرشادات الجهة المختصة أو المزود المنظم، وتأكد من انطباقها على ظروفك. ويبين تاريخ النشر أو المراجعة موعد إعداد المقال، لا أن القاعدة ستبقى دون تغيير.' }
            ]
        }
    },
    tr: {
        services: [
            { q: 'BizPath hangi hizmetleri sunuyor?', a: 'Uluslararası bir işletmenin tüm yolculuğunu dört alanda kapsıyoruz: kuruluş (pazara giriş planlaması, şirket kuruluşu, lisanslar ve bankacılık), işletme (kamu işlemleri, tasdik, tercüme, tedarikçi kaydı, ISO hazırlığı ve işyeri), insan ve ikamet (vizeler, iqama, Premium İkamet ve bordro) ile finans, hukuk ve büyüme (muhasebe, zekât ve vergi, yapılandırma, hukuki destek ve halka arza hazırlık).' },
            { q: 'Tek bir hizmet seçebilir miyim, yoksa paket mi gerekir?', a: 'Bir veya birden fazla hizmet için bizimle çalışabilirsiniz. Her hizmetin kendi yazılı kapsamı vardır; müşterilerimizin çoğu şirket kuruluşuyla başlar, bankacılık, lisans veya muhasebeyi daha sonra ekler. Yalnızca planınızın gerçekten ihtiyaç duyduğu hizmetleri öneririz.' },
            { q: 'Tüm hizmetler her ülkede sunuluyor mu?', a: 'Hayır. Şirket kuruluşu, lisanslar, banka desteği, pazara giriş danışmanlığı, tasdik, ISO hazırlığı, muhasebe, yapılandırma, hukuki destek ve halka arza hazırlık altı ülkenin tamamında sunulur. GRO ve PRO hizmetleri, vizeler, Premium İkamet, bordro, zekât ve vergi, ortak arayışı, serbest bölgeler ve tedarikçi kaydı Suudi Arabistan’a özeldir. Hangi hizmetin nerede sunulduğunu görmek için bu sayfadaki pazar filtresini kullanın.' },
            { q: 'Ücretleriniz nasıl belirleniyor?', a: 'Ücretler hizmete, ülkeye ve işin kapsamına göre değişir. Ücretsiz görüşmeden sonra kapsamı, gereken belgeleri ve ücretlerimizi gösteren yazılı bir teklif göndeririz. Resmî harçlar, vergiler ve diğer üçüncü taraf maliyetleri ücretlerimizden ayrıdır ve bunları siz karar vermeden önce belirtiriz.' },
            { q: 'Resmî başvurular, hukuki görüşler ve onaylı tercümeler gibi mevzuata tabi işleri kim yapıyor?', a: 'Resmî başvurular, vize işlemleri, onaylı tercüme, hukuki görüş, vergi beyannameleri ve kayıtlı temsilci hizmetleri gibi mevzuata tabi işleri bağımsız ve lisanslı yerel iş ortakları yürütür. Başvuruları kendi yetkili temsilcileriniz sunabiliyorsa onlarla koordinasyon kurarız. Projeyi BizPath planlar ve yönetir; tek muhatabınız biz oluruz.' },
            { q: 'Halihazırda faaliyette olan bir şirkete destek verebilir misiniz?', a: 'Evet. Pek çok müşterimiz kuruluştan sonra ek lisans, banka hesabı, muhasebe, bordro, kamu işlemleri, yeniden yapılandırma veya halka arza hazırlık için bize gelir. İşe şirketin bugünkü durumunu inceleyerek başlarız.' }
        ],
        jurisdictions: [
            { q: 'Şirket kurmak için en iyi ülke hangisi?', a: 'Herkes için tek bir en iyi ülke yoktur. Suudi Arabistan hızla büyüyen Körfez pazarını hedefleyen işletmelere uygundur; ABD Amerikan müşterilerine, platformlarına ve yatırımcılarına erişim sağlar; Birleşik Krallık itibar ve hukuki güvenlik sunar; Türkiye Avrupa, Orta Doğu ve Orta Asya arasında köprüdür; Pakistan yetenek ve büyük, genç bir pazar sunar; BVI ise holding ve yatırım yapıları için kullanılır. Doğru seçim müşterilerinize, ortaklık yapınıza, bankacılığa, vergi durumunuza ve sermaye planlarınıza bağlıdır.' },
            { q: 'Yabancılar bu ülkelerde şirketin %100’üne sahip olabilir mi?', a: 'Çoğu durumda evet. ABD, Birleşik Krallık ve BVI’da pay sahipleri için uyruk şartı yoktur. Türkiye çoğu sektörde yabancı yatırımcılara yerli yatırımcılarla aynı hakları tanır. Suudi Arabistan birçok faaliyette MISA yatırımcı kaydından sonra tam yabancı sahipliğine izin verir; Pakistan da güvenlik soruşturmasına tabi olarak çoğu sektörde buna izin verir. Bazı faaliyetler kısıtlıdır, bu yüzden önce sizinkini kontrol ederiz.' },
            { q: 'Şirketimin kayıtlı olduğu ülkede yaşamam gerekir mi?', a: 'Genellikle hayır. Sahiplerin ve yöneticilerin çoğunlukla yerleşik olması gerekmez; ancak her ülke yerel bir kayıtlı adres veya kayıtlı temsilci ister. Bankacılık, belge imzalama ve işe alım, sahada biri olduğunda daha kolay olabilir ve bazı adımlar ziyaret gerektirebilir. Süreci sizin ve ekibinizin bulunduğu yere göre planlarız.' },
            { q: 'Birden fazla ülkede şirket kurabilir miyim?', a: 'Evet. Müşterilerimizin çoğu ülkeleri birleştirir; örneğin bir ülkedeki holding şirketi, faaliyet gösterdikleri pazarlardaki işletme şirketlerinin üzerinde yer alır. Yapıyı tasarlar, belgeleri şirketler arasında uyumlu hale getirir ve grubun bir bütün olarak çalışması için nitelikli vergi danışmanlarıyla koordinasyon kurarız.' },
            { q: 'Şirketimin süregelen yükümlülükleri neler olacak?', a: 'Her ülkenin kendine özgü yıllık bildirimleri, vergi beyannameleri, yenilemeleri ve kayıtlı adres veya temsilci şartları vardır. Teslimde şirketinize özel bir uyum takvimi veririz ve süregelen bildirimleri lisanslı yerel sağlayıcılarla koordine edebiliriz.' }
        ],
        authorities: [
            { q: 'BizPath bu kurumlarla bağlantılı mı?', a: 'Hayır. BizPath bağımsız bir danışmanlık firmasıdır ve hiçbir kamu kurumuyla bağlantısı yoktur. Kurum adları yalnızca tanımlama amacıyla, şirketinizin hangi kurumlarla muhatap olabileceğini bilmeniz için gösterilir.' },
            { q: 'BizPath kamu kurumlarına başvuru yapıyor mu?', a: 'Başvuruları, kayıtları ve bildirimleri hazırlar ve koordine ederiz. Bunları şirketinizin yetkili temsilcileri veya mevzuatın gerektirdiği durumlarda lisanslı yerel iş ortakları sunar.' },
            { q: 'Her ülkede şirketleri hangi kurum tescil ediyor?', a: 'Suudi Arabistan’da yabancı yatırımcılar Yatırım Bakanlığı’na (MISA), şirket ise Ticaret Bakanlığı’na kaydolur. ABD şirketleri seçilen eyaletin Secretary of State ofisinde kurulur ve IRS’ten EIN alır. Birleşik Krallık şirketleri Companies House ve HMRC’ye, Türk şirketleri ticaret sicili (MERSİS) ve Gelir İdaresi’ne, Pakistan şirketleri SECP ve FBR’ye, BVI şirketleri ise lisanslı bir kayıtlı temsilci aracılığıyla Registry of Corporate Affairs’e kaydolur.' },
            { q: 'Aynı ülkedeki iki şirket neden farklı izinlere ihtiyaç duyar?', a: 'İzinler genellikle faaliyete, hukuki yapıya, ortaklığa, konuma, işe alım planına ve sektör düzenleyicisine göre belirlenir. Genel bir kontrol listesi yerine işletmeye özel kurum ve işlem sırası çıkarırız.' },
            { q: 'Resmî harçlar BizPath ücretlerine dahil mi?', a: 'Hayır. Resmî harçlar, vergiler ve olası cezalar şirket tarafından ödenir ve ücretlerimizden ayrıdır. Beklenen resmî maliyetleri siz karar vermeden önce belirtiriz.' }
        ],
        immigration: [
            { q: 'BizPath göçmenlik danışmanlığı veriyor mu?', a: 'BizPath sonraki adımları planlamanıza yardımcı olur ve uygun olduğunda yetkili göçmenlik uzmanlarıyla koordinasyon kurar. Uygunluk değerlendirmesini ve mevzuata tabi danışmanlığı bu uzmanlar yapar. Her başvuruya ilgili kamu kurumu karar verir.' },
            { q: 'BizPath göçmenlikte hangi ülkeleri kapsıyor?', a: 'Amerika Birleşik Devletleri, Birleşik Krallık, Kanada, Suudi Arabistan ve Türkiye. Ana seçenekleri ve danışmanla neleri görüşmeniz gerektiğini görmek için bu sayfadan bir ülke seçin.' },
            { q: 'Yurt dışında şirket açtığımızda ekibimin taşınmasına yardımcı olur musunuz?', a: 'Evet. Taşınmayı şirket kuruluşunuzla birlikte planlarız; böylece şirket, işveren kayıtları ve vize adımları doğru sırayla ilerler. Suudi Arabistan’da çalışma vizelerini, iqamaları ve Premium İkamet başvurularını da koordine ederiz.' },
            { q: 'Ailem benimle taşınabilir mi?', a: 'Birçok seçenek eş ve çocukların ana başvuru sahibine eşlik etmesine izin verir; ancak koşullar ülkeye ve seçeneğe göre değişir. Planın baştan onları da kapsaması için aile üyelerini erkenden belirtin.' },
            { q: 'Göçmenlik onayı veya işlem süresi garanti edilebilir mi?', a: 'Hayır. Şartlar ve işlem süreleri değişir; her başvuruyu sorumlu kurum karara bağlar. İyi hazırlanmış bir dosya önlenebilir gecikmeleri azaltabilir, ancak hiçbir danışman onayı veya kesin tarihi garanti edemez.' },
            { q: 'Talebime neleri yazmalıyım?', a: 'Nereye taşınmayı planladığınızı, taşınmanın amacını, kimlerin taşınacağını ve ne zaman başlamak istediğinizi belirtin. Pasaport numaraları ve diğer hassas bilgileri talebinize eklemeyin.' }
        ],
        resources: [
            { q: 'BizPath makale kütüphanesinde neler var?', a: 'Şirket kuruluşu, lisanslama, bankacılık, vergi, işe alım, uyum ve günlük işletme hakkında pratik rehberler; ayrıca Suudi kuruluş rehberleri ve altı ülkemizden mevzuat haberleri. İhtiyacınızı bulmak için konu filtresini veya aramayı kullanın.' },
            { q: 'BizPath iş rehberleri kimler için hazırlanmıştır?', a: 'Kütüphane; pazara giriş, şirket kuruluşu, uyum, finans, insan kaynakları ve sınır ötesi operasyonlar hakkında karar veren kurucular, uluslararası şirketler, yatırımcılar ve operasyon ekipleri için hazırlanmıştır.' },
            { q: 'Makaleler ne kadar güncel?', a: 'Her makale en son ne zaman güncellendiğini veya gözden geçirildiğini gösterir; birçoğu güncel durumu kontrol edebilmeniz için resmî kaynaklara atıf yapar. Kurallar ve ücretler değiştiği için dosyanız için en güncel şartları her zaman teyit ederiz.' },
            { q: 'Bu makaleleri hukuki veya vergisel danışmanlık olarak kullanabilir miyim?', a: 'Hayır. Makaleler, planlama yapmanıza ve doğru soruları sormanıza yardımcı olan genel bilgilerdir. Koşullarınız önemlidir; harekete geçmeden önce bizimle veya nitelikli bir danışmanla görüşün.' },
            { q: 'BizPath okuduklarımı uygulamama yardımcı olabilir mi?', a: 'Evet. Ücretsiz bir görüşme ayarlayın; ilgili bilgileri, size uygulanan adımlar, belgeler ve maliyetlerle birlikte işinize özel bir plana dönüştürelim.' }
        ],
        news: [
            { q: 'BizPath Haberler neleri kapsıyor?', a: 'Suudi Arabistan, ABD, Birleşik Krallık, Türkiye, Pakistan ve Britanya Virjin Adaları’ndaki şirketleri etkileyen mevzuat ve piyasa değişikliklerini. Her haber neyin değiştiğini, ne zaman yürürlüğe girdiğini ve işletmeler için ne anlama geldiğini açıklar.' },
            { q: 'Haberler nereden geliyor?', a: 'Her haber; kamu duyuruları, düzenleyici kurumlar ve sicil kurumları gibi resmî kaynaklara dayanır ve orijinal metni okuyabilmeniz için bu kaynaklara bağlantı verir.' },
            { q: 'Bir değişikliğin şirketimi etkileyip etkilemediğini nasıl anlarım?', a: 'Her haber kimlerin etkilendiğini açıklar. Bir değişikliğin şirketinize nasıl uygulanacağından emin değilseniz bizimle iletişime geçin, durumunuzu inceleyelim.' },
            { q: 'Haberler hukuki veya vergisel danışmanlık mıdır?', a: 'Hayır. Haberler, değişikliklerin duyurulduğu haliyle genel bilgilerdir. Şartlar koşullarınıza bağlıdır ve dosyanız için güncel durumu teyit ederiz.' }
        ],
        why: [
            { q: 'Neden kendim yapmak yerine bir şirket kuruluşu danışmanlığıyla çalışmalıyım?', a: 'Yurt dışında şirket kurmak; sicil kurumları, temsilciler, bankalar, muhasebeciler, tercümanlar ve avukatlarla, her birinin kendi süreciyle çalışmak demektir. Yapıda, belgelerde veya sıralamada küçük hatalar aylara mal olabilir. Danışmanlık firması yolu planlar, tüm tarafları koordine eder ve sizi bilgilendirir; tüm kararlar ise sizde kalır.' },
            { q: 'BizPath’i bir şirket kuruluş acentesinden ayıran nedir?', a: 'Kuruluş acentesi genellikle tescil başvurusunu yapar ve orada durur. BizPath daha erken başlar ve daha uzun süre yanınızda kalır: ülke ve yapı seçiminize yardım eder, lisansları ve bankacılığı planlar, vizeleri koordine eder ve süregelen uyumu yönetiriz; hepsi tek bir yazılı kapsam ve tek bir ekiple.' },
            { q: 'BizPath yerel avukatların, muhasebecilerin veya lisanslı acentelerin yerini alır mı?', a: 'Hayır. Projeyi koordine eder ve merkezi muhatabınız oluruz. Gerektiğinde düzenlemeye tabi hukuk, vergi, göçmenlik, bildirim ve kayıtlı acente işlerini uygun lisanslı yerel uzmanlar yürütür.' },
            { q: 'Tek bir muhatabım olacak mı?', a: 'Evet. Projenizin, dosyanızı bilen ve onu ilerletmekten sorumlu, özel bir BizPath ekibi vardır. Temsilcileri, bankaları ve danışmanları ayrı ayrı takip etmeniz gerekmez.' },
            { q: 'Onay, lisans veya banka hesabı garantisi veriyor musunuz?', a: 'Hayır; bunu garanti eden herkese karşı dikkatli olmalısınız. Kamu kurumları, bankalar ve programlar kendi kararlarını verir. Biz eksiksiz ve tutarlı başvurular hazırlar ve doğru kurumlara başvururuz; bu da size en gerçekçi şansı verir.' },
            { q: 'Şirketim kurulduktan sonra ne oluyor?', a: 'Kayıtlarınızı ve uyum takviminizi içeren eksiksiz bir teslim alırsınız. İşiniz büyüdükçe muhasebe, vergi beyannameleri, kamu işlemleri, yenilemeler, yönetişim ve yapılandırma için yanınızda kalabiliriz.' }
        ],
        about: [
            { q: 'BizPath nedir?', a: 'BizPath, ABD’de RGV Technologies LLC tarafından işletilen bir şirket kuruluşu ve kurumsal danışmanlık firmasıdır. Suudi Arabistan, ABD, Birleşik Krallık, Türkiye, Pakistan ve Britanya Virjin Adaları’nda şirket kuruluşu, lisanslama, banka desteği, vizeler ve sürekli uyumu lisanslı yerel iş ortaklarıyla planlar ve koordine ederiz.' },
            { q: 'BizPath kimlerle çalışıyor?', a: 'Yurt dışında ilk şirketini kuran girişimcilerle, bağlı şirket, şube veya bölge ofisi açan büyüyen şirketlerle ve holding, ortak girişim veya yeni yatırım yapıları kuran yatırımcılarla. Müşterilerimiz pek çok farklı ülkeden gelir.' },
            { q: 'BizPath hangi pazarları destekler?', a: 'Temel kurumsal hizmet pazarlarımız Suudi Arabistan, Amerika Birleşik Devletleri, Birleşik Krallık, Türkiye, Pakistan ve Britanya Virjin Adaları’dır. Göçmenlik planlaması Kanada’daki seçili yolları da kapsar.' },
            { q: 'BizPath bir hukuk bürosu veya kamu kurumu mu?', a: 'Hayır. BizPath bağımsız bir danışmanlık firmasıdır ve hiçbir kamu kurumuyla bağlantısı yoktur. Hukuki danışmanlık, hukuki görüş ve mevzuata tabi diğer hizmetler nitelikli ve lisanslı uzmanlarca verilir; biz onların çalışmasını koordine ederiz.' },
            { q: 'BizPath nerede bulunuyor?', a: 'BizPath, kayıtlı adresi ABD’nin Wyoming eyaletindeki Sheridan’da bulunan RGV Technologies LLC tarafından işletilir. Müşterilerimize görüntülü görüşme, telefon, e-posta ve WhatsApp ile uzaktan hizmet verir, kapsadığımız her ülkede lisanslı iş ortaklarıyla çalışırız.' },
            { q: 'BizPath bilgilerimi nasıl korur?', a: 'Gizlilik temel ilkelerimizden biridir. Bilgilerinizi hizmetlerimizi sunmak için kullanır ve yalnızca dosyanızın gerektirdiği taraflarla, örneğin sicil kurumları, kayıtlı temsilciler, bankalar veya yerel avukatlarla, Gizlilik Politikamızda açıklandığı şekilde paylaşırız.' }
        ],
        contact: [
            { q: 'Görüşme gerçekten ücretsiz mi?', a: 'Evet. İlk görüşme ücretsizdir ve hiçbir yükümlülük doğurmaz. Planlarınızı anlamak ve ilk sorularınızı yanıtlamak için kullanırız. Devam etmeye karar verirseniz kapsam ve ücretleri içeren yazılı bir teklif göndeririz.' },
            { q: 'Görüşmeden önce neler hazırlamalıyım?', a: 'İşinizin kısa bir tanımı, yürütmeyi planladığınız faaliyet, faaliyet göstermek istediğiniz ülke, şirketin sahipleri ve takviminiz. Bu aşamada belgeye ihtiyaç yoktur. Lütfen form üzerinden pasaport kopyası veya başka hassas belgeler göndermeyin.' },
            { q: 'Görüşme saatini doğrudan seçebilir miyim?', a: 'Evet. Formu gönderdikten sonra randevu takviminden görüntülü görüşme için bir saat seçebilirsiniz. Dilerseniz bu adımı atlayın; size uygun bir zamanı ayarlamak için biz sizinle iletişime geçeriz.' },
            { q: 'Formu gönderdikten sonra ne olur?', a: 'Ekip başvurunuzu inceler ve seçtiğiniz iletişim yöntemiyle size ulaşır. Görüşmeden sonra önerilen yol ile kapsamı, sorumlulukları ve ücretleri açıklayan yazılı bir teklif sunabiliriz.' },
            { q: 'BizPath’e en hızlı nasıl ulaşırım?', a: 'Kısa bir görüşme için +1 (229) 536-0928 numarasından arayın veya WhatsApp’tan yazın. Ayrıntılı bir talep için görüşme formu, görüşmeye doğru uzmanı katmamıza yardımcı olur.' },
            { q: 'Bilgilerimi nasıl kullanacaksınız?', a: 'Yalnızca talebinizi yanıtlamak ve görüşmenizi ayarlamak için, Gizlilik Politikamızda açıklandığı şekilde. Bilgileri, ancak bizimle çalışmaya karar verdiğinizde ve yalnızca dosyanızın gerektirdiği taraflarla paylaşırız.' }
        ],
        eligibility: [
            { q: 'MISA lisansı nedir?', a: 'Yabancı yatırımcılar, Suudi Arabistan’da şirket kurmadan önce yatırımlarını Yatırım Bakanlığı’na (MISA) kaydettirir. Bu adım çoğunlukla hâlâ MISA lisansı olarak anılır. Ardından ticaret sicili ve diğer kayıtlar gelir.' },
            { q: 'MISA uygunluk kontrolü resmî bir değerlendirme midir?', a: 'Hayır. Bu, BizPath’in özel planlama aracıdır ve Yatırım Bakanlığı ile bağlantılı değildir. Yalnızca ilk göstergeyi sunar; başvurunun kabulüne MISA ve ilgili sektör kurumu karar verir.' },
            { q: 'Uygunluk kontrolü neleri inceler?', a: 'Sorular planlanan yatırımcıyı, iş faaliyetini, operasyon geçmişini, mali kayıtları, hedef yapıyı ve destekleyici belgelerin hazırlığını kapsar. Bunlar yabancı yatırım başvurusu planlanırken sık değerlendirilen unsurlardır.' },
            { q: 'Kontrolü kullanmak için kişisel bilgi paylaşmam gerekir mi?', a: 'Hayır. Kontrol ücretsizdir, yaklaşık üç dakika sürer ve hesap veya iletişim bilgisi gerektirmez.' },
            { q: 'Kontrol henüz hazır olmadığımı gösterirse ne olur?', a: 'Sonuç; faaliyet, belgeler veya yapı gibi üzerinde çalışmanız gereken noktaları listeler. Bazı faaliyetler kısıtlıdır veya sektörel onay gerektirir. Adımları planlamanıza yardımcı olabilir ya da pazara girmek için başka bir yol önerebiliriz.' }
        ],
        destinations: {
            'united-states': [
                { q: 'ABD’de çalışmanın başlıca yolları nelerdir?', a: 'Çalışma seçeneklerinin çoğu, genellikle bir ABD’li işveren veya dilekçe sahibi gerektiren geçici vizelerdir; örneğin uzmanlık gerektiren meslekler veya şirket içi transferler için vizeler. Antlaşmaya dayalı tüccar ve yatırımcı vizeleri yalnızca antlaşma ülkelerinin vatandaşlarına açıktır. Kalıcı oturum genellikle istihdam veya aile temellidir. Hangi seçeneklerin size uyduğunu yetkili bir uzman teyit eder.' },
                { q: 'Şirketim için ofis açmak üzere ABD’ye transfer olabilir miyim?', a: 'Şirket içi transfer (L-1) kategorisi, yabancı bir şirketin çalışanlarının bağlantılı bir ABD şirketinde, yeni bir ABD ofisi açmak dahil, çalışmasına imkân tanıyabilir. Bu, yurt dışındaki şirkette önceden çalışmış olmak gibi koşullara bağlıdır.' },
                { q: 'ABD’de şirket kurmak bana vize sağlar mı?', a: 'Hayır. Bir ABD şirketine sahip olmak tek başına ABD’de yaşama veya çalışma hakkı vermez. Göçmenlik statüsü ayrı bir vize veya göç yoluna bağlıdır.' },
                { q: 'ABD göçmenlik danışmanlığını kimler verebilir?', a: 'ABD’de göçmenlik hukuku danışmanlığını lisanslı avukatlar veya akredite temsilciler verir. BizPath onlarla koordinasyon kurar ve hazırlanmanıza yardımcı olur.' }
            ],
            'united-kingdom': [
                { q: 'Birleşik Krallık’a başlıca çalışma yolları nelerdir?', a: 'Yaygın seçenekler arasında lisanslı bir sponsor işverende iş gerektiren Skilled Worker vizesi, yurt dışı şirketlerin çalışanlarına yönelik Global Business Mobility seçenekleri ve onaylı iş fikirleri için Innovator Founder vizesi bulunur. Her birinin kendi şartları vardır.' },
                { q: 'Yurt dışındaki şirketim, Birleşik Krallık’ta şube kurmak için birini gönderebilir mi?', a: 'Global Business Mobility kapsamındaki UK Expansion Worker seçeneği, yurt dışındaki bir işletmenin üst düzey yöneticisinin veya uzman çalışanının, işletmenin şubesini veya bağlı şirketini kurmak için Birleşik Krallık’a gelmesine, şartlara tabi olarak imkân tanıyabilir.' },
                { q: 'Birleşik Krallık’ta şirket kurmak bana orada yaşama hakkı verir mi?', a: 'Hayır. Bir Birleşik Krallık şirketine sahip olmak veya yöneticisi olmak göçmenlik izni vermez. Planladığınız işe izin veren bir vize yoluna ihtiyacınız vardır.' },
                { q: 'Birleşik Krallık göçmenlik danışmanlığını kimler verebilir?', a: 'Birleşik Krallık’ta göçmenlik danışmanlığı mevzuata tabidir; nitelikli solicitor’lar veya Immigration Advice Authority’ye kayıtlı danışmanlar tarafından verilebilir. BizPath onlarla koordinasyon kurar.' }
            ],
            canada: [
                { q: 'Kanada’ya taşınmak için başlıca seçenekler nelerdir?', a: 'Geçici çalışma izinleri, Express Entry ve eyalet aday programları gibi ekonomik programlarla kalıcı oturum ve aile sponsorluğu. Mesleğiniz, deneyiminiz, dil sınavı sonuçlarınız ve varsa Kanada’dan bir iş teklifi, hangi seçeneklerin değerlendirilmeye değer olduğunu belirler.' },
                { q: 'Kalıcı oturum için tek yol Express Entry mi?', a: 'Hayır. Eyalet aday programları, Quebec’in kendi seçim sistemi ve aile sponsorluğu diğer yollardır. Yetkili bir temsilci bunları profilinize göre karşılaştırabilir.' },
                { q: 'İşimi büyütmek için Kanada’ya taşınabilir miyim?', a: 'Şirket içi transfer çalışma izinleri, yabancı bir şirketin bazı çalışanlarının Kanada’daki ana şirket, şube veya bağlı şirkette çalışmasına koşullara bağlı olarak imkân tanıyabilir. Diğer iş seçeneklerinin kendi kriterleri vardır.' },
                { q: 'Kanada göçmenlik danışmanlığını kimler verebilir?', a: 'Kanada göçmenlik danışmanlığı için ücret alma yetkisi yalnızca avukatlar, Quebec noterleri ve lisanslı göçmenlik danışmanları gibi yetkili temsilcilere aittir. BizPath onlarla koordinasyon kurar.' }
            ],
            'saudi-arabia': [
                { q: 'Yabancı çalışanlar Suudi Arabistan’da nasıl ikamet izni alır?', a: 'İşverenleri aracılığıyla. İşveren çalışma vizesini alır; çalışan ülkeye vardıktan sonra çalışma izni ve ikamet belgesi (iqama) alır. Adımlar Qiwa ve Muqeem gibi platformlar üzerinden yürür; vize sayısı şirketin işgücü dosyasına ve Suudileştirme durumuna bağlıdır.' },
                { q: 'Bir işveren sponsoru olmadan Suudi Arabistan’da yaşayabilir miyim?', a: 'Evet, işverene bağlı olmayan ikamet sunan Premium İkamet ile; yatırımcılar, girişimciler, üstün yetenekler ve gayrimenkul sahipleri gibi kategoriler için. Suudi bir şirketin sahipleri de şirketleri aracılığıyla ikamet izni alabilir.' },
                { q: 'Ailem Suudi Arabistan’da bana katılabilir mi?', a: 'Birçok yerleşik kişi, meslek ve gelir gibi yetkililerin belirlediği koşullara bağlı olarak eşini ve çocuklarını yanına getirebilir. Premium İkamet sahipleri de programın kurallarına göre aile üyelerine sponsor olabilir.' },
                { q: 'BizPath Suudi Arabistan’da göçmenlik konusunda nasıl yardımcı olur?', a: 'Çalışma vizelerini, çalışma izinlerini, iqamaları, aile vizelerini, ziyaret vizelerini ve Premium İkamet başvurularını planlar ve koordine ederiz. İşverenler başvuruları kendi hesaplarından veya lisanslı sağlayıcılar aracılığıyla sunar; kararları yetkili makamlar verir.' }
            ],
            turkiye: [
                { q: 'Türkiye’de ikamet izni ile çalışma izni arasındaki fark nedir?', a: 'İkamet izni, kısa dönem kalış veya aile gibi belirli bir amaçla Türkiye’de kalmanıza izin verir. Çalışma ve Sosyal Güvenlik Bakanlığı’nın verdiği çalışma izni ise çalışmanıza izin verir ve geçerli olduğu sürece ikamet izni yerine de geçer.' },
                { q: 'Türkiye’de ikamet iznine nasıl başvurulur?', a: 'Başvuru, Göç İdaresi Başkanlığı’nın e-İkamet sistemi üzerinden çevrimiçi başlar; ardından belgelerinizle il göç idaresindeki randevunuza gidersiniz.' },
                { q: 'İkamet izniyle Türkiye’de çalışabilir miyim?', a: 'Genellikle hayır. Türkiye’de çalışmak için çalışma izni gerekir ve başvuruyu genellikle işveren yapar.' },
                { q: 'Yabancı şirket sahipleri Türkiye’de çalışma izni alabilir mi?', a: 'Kendi Türk şirketinde çalışacak yabancı ortaklar ve yöneticiler; şirketin sermayesi, cirosu ve Türk çalışan sayısı gibi kriterlere bağlı olarak başvurabilir.' }
            ]
        },
        legal: {
            privacy: [
                { q: 'BizPath hangi kişisel bilgileri toplar?', a: 'BizPath; başvuruda verdiğiniz bilgileri, web sitesini işletmek ve korumak için gereken teknik verileri ve müşteri olmanız hâlinde kararlaştırılan hizmetleri sunmak ve uyum yükümlülüklerini karşılamak için gereken kayıtları toplar.' },
                { q: 'BizPath kişisel bilgileri satar mı?', a: 'Hayır. Bilgiler başvuruları yanıtlamak, hizmet sunmak, hukuki yükümlülükleri yerine getirmek ve işletmeyi yürütmek için kullanılır; yalnızca bu amaçlar gerektiğinde veya kanunen zorunlu olduğunda paylaşılır.' },
                { q: 'Gizlilik haklarım hakkında nasıl talepte bulunabilirim?', a: 'İletişim sayfasındaki bilgilerden BizPath’e ulaşın. Talebiniz, durumunuza ve bulunduğunuz yere uygulanan veri koruma kuralları kapsamında incelenir.' }
            ],
            terms: [
                { q: 'Web sitesi şartları müşteri ilişkisi kurar mı?', a: 'Hayır. Web sitesini kullanmak veya başvuru göndermek profesyonel ya da müşteri ilişkisi oluşturmaz. Bir ilişki ancak ilgili tarafların yazılı teklif veya sözleşmeyi kabul etmesiyle başlar.' },
                { q: 'BizPath’in sağlayacağı hizmetleri hangi belge tanımlar?', a: 'Yazılı teklif veya hizmet sözleşmesi kapsamı, sorumlulukları, varsayımları, ücretleri ve hizmete özel şartları belirler. Genel web sitesi bilgileriyle çelişmesi hâlinde imzalı hizmet belgesi esas alınır.' },
                { q: 'Web sitesindeki bilgiler değişebilir mi?', a: 'Evet. Kanunlar, kurum işlemleri, ücretler ve piyasa koşulları bildirim yapılmadan değişebilir. Web içeriği güncellenebilir; ancak belirli bir işlem için güncel şartlar her zaman ayrıca doğrulanmalıdır.' }
            ],
            disclaimer: [
                { q: 'Web sitesi içeriği hukuk, vergi veya yatırım danışmanlığı mıdır?', a: 'Hayır. Web sitesi içeriği genel bilgidir ve durumunuza özel değildir. Hukuki, vergisel, göçmenlik, finans veya yatırım kararı vermeden önce uygun yetkili uzmandan görüş alın.' },
                { q: 'BizPath onay, banka hesabı veya süre garantisi verir mi?', a: 'Hayır. Siciller, düzenleyiciler, bankalar ve diğer üçüncü taraflar kendi kararlarını verir ve işlem sürelerini kontrol eder. BizPath güçlü bir başvuru hazırlayıp koordine edebilir, ancak dış sonucu garanti edemez.' },
                { q: 'Zamana duyarlı bilgileri nasıl doğrulamalıyım?', a: 'İlgili kurumun veya düzenlemeye tabi sağlayıcının en güncel rehberini kontrol edin ve durumunuza nasıl uygulandığını teyit edin. Yayın veya inceleme tarihi makalenin ne zaman hazırlandığını gösterir; kuralın değişmeyeceğini göstermez.' }
            ]
        }
    }
};

export function pageFaqCopy(lang) {
    return copy[lang] || copy.en;
}

// The last question on every destination page: who decides the application.
const decisionLabels = {
    en: {
        question: (country) => `Who decides whether my ${country} application is approved?`,
        answer: 'The responsible government authority makes the final decision. BizPath can help plan the process and coordinate with an appropriately authorised immigration professional, but neither can guarantee approval.'
    },
    ar: {
        question: (country) => `من يقرر الموافقة على طلبي إلى ${country}؟`,
        answer: 'تتخذ الجهة الحكومية المختصة القرار النهائي. ويمكن لـBizPath المساعدة في تخطيط الإجراءات والتنسيق مع خبير هجرة مخول، لكن لا يستطيع أي منهما ضمان الموافقة.'
    },
    tr: {
        question: (country) => `${country} başvurumun onayına kim karar verir?`,
        answer: 'Nihai kararı sorumlu kamu kurumu verir. BizPath süreci planlamanıza ve uygun yetkili göçmenlik uzmanıyla koordinasyona yardımcı olabilir; ancak hiçbiri onayı garanti edemez.'
    }
};

/** FAQs for an immigration destination page (country: an entry of immigrationCopy(lang).countries). */
export function immigrationDestinationFaqs(lang, country) {
    const faqs = pageFaqCopy(lang).destinations[country.slug] || [];
    const labels = decisionLabels[lang] || decisionLabels.en;
    return [...faqs, { q: labels.question(country.name), a: labels.answer }];
}
