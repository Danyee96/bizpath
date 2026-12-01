// English copy for the Saudi setup guides and the MISA eligibility check. Loaded on demand
// (see ../lazyContent.js). Regulatory references stay general: rules, fees and programmes change.

export default {
    ui: {
        eyebrow: 'Saudi setup guide',
        atAGlance: 'At a glance',
        contents: 'On this page',
        commonQuestions: 'Common questions',
        services: 'How we can help',
        otherGuides: 'More Saudi setup guides',
        overview: 'Saudi Arabia overview',
        read: 'Read the guide',
        licenceEyebrow: 'Saudi licence guide'
    },

    guides: {
        'misa-licence': {
            title: 'MISA investment licence',
            short: 'The Ministry of Investment licence that lets a foreign investor set up and operate in the Kingdom.',
            meta: {
                title: 'MISA investment licence: a guide for foreign investors',
                description: 'What the MISA investment licence is, who needs one, the documents involved and what comes after it — a plain-language guide from BizPath.'
            },
            hero: {
                title: 'The *MISA* investment licence.',
                lead: 'For most foreign investors, the investment licence from the Ministry of Investment is the first formal step into Saudi Arabia. Here is what it is and how it fits into the wider setup.'
            },
            facts: [
                { label: 'Issued by', value: 'Ministry of Investment (MISA)' },
                { label: 'Needed by', value: 'Foreign investors in a Saudi company or branch' },
                { label: 'Comes before', value: 'Commercial registration' },
                { label: 'Shaped by', value: 'Your activity and legal form' }
            ],
            sections: [
                {
                    h: 'What the licence is',
                    p: [
                        'The investment licence — usually called the MISA licence — is the Ministry of Investment’s approval for a foreign investor to carry out specific activities in the Kingdom. It records who the investor is, which activities the Saudi entity will carry out and the legal form it will take.',
                        'It is the gateway document: commercial registration, the articles of association and the registrations that follow all build on it. Getting the activities and structure right at this stage avoids amendments later.'
                    ]
                },
                {
                    h: 'Who needs one',
                    p: [
                        'A licence is generally needed whenever a foreign company or individual will own all or part of a Saudi company, or open a branch of a foreign company. Investors from other GCC countries may be treated differently for many activities.',
                        'Licences are issued by activity category — for example services, industrial, trading, contracting or professional activities — and some categories carry additional conditions, approvals or capital requirements.'
                    ]
                },
                {
                    h: 'Documents usually involved',
                    p: ['Requirements vary with the investor and the activity, but a corporate investor can typically expect to provide:'],
                    list: [
                        'Its certificate of incorporation or commercial registration',
                        'Its articles or memorandum of association',
                        'Financial statements for the latest financial year, often audited',
                        'A board resolution approving the investment and appointing the Saudi entity’s manager',
                        'Passport copies of the manager and authorised signatories',
                        'Powers of attorney for whoever will act on the investor’s behalf'
                    ],
                    note: 'Foreign documents normally need certifying — by apostille where the issuing country is party to the Apostille Convention — and translating into Arabic.'
                },
                {
                    h: 'What comes next',
                    p: [
                        'With the licence issued, the company is registered with the Ministry of Commerce, its articles are published and it joins the Chamber of Commerce. It then registers its National Address and sets up its accounts with ZATCA, GOSI, Qiwa and Muqeem, before opening a bank account and applying for visas for its first employees.',
                        'Each step depends on the one before, which is why we plan the full sequence from the start.'
                    ]
                }
            ],
            faqs: [
                { q: 'How long does a MISA licence take?', a: 'Once the documents are complete, certified and translated, the licence itself can be issued relatively quickly. Most of the time goes into preparing the investor’s documents, so that is where we start.' },
                { q: 'How much does a MISA licence cost?', a: 'Government fees have changed over time, including periods when some fees were waived, and they are only part of the cost of setting up. We set out the current fees and the other costs in your proposal.' },
                { q: 'Can an individual investor get a licence?', a: 'Often, yes, depending on the activity. Some activities and licence types expect a corporate investor or additional evidence of experience or funds.' }
            ],
            services: ['company-formation', 'licences-registrations', 'document-attestation']
        },

        'services-licence': {
            title: 'Services licence',
            short: 'For foreign investors offering consulting, technology, engineering and other business services.',
            meta: {
                title: 'Services licence in Saudi Arabia: a guide for foreign investors',
                description: 'What the services investment licence covers in Saudi Arabia, which activities need a sector regulator’s approval, and the steps that follow — a plain-language guide from BizPath.'
            },
            hero: {
                title: 'The *services* licence.',
                lead: 'Most foreign companies that sell expertise rather than goods enter Saudi Arabia under a services licence. Here is what it covers, and where extra approvals come in.'
            },
            facts: [
                { label: 'Issued by', value: 'Ministry of Investment (MISA)' },
                { label: 'Covers', value: 'Consulting, technology, engineering and other services' },
                { label: 'Extra approvals', value: 'For regulated services such as health, education and finance' },
                { label: 'Followed by', value: 'Commercial registration' }
            ],
            sections: [
                {
                    h: 'What it covers',
                    p: ['The services licence is the Ministry of Investment’s licence category for companies that provide services rather than make or sell goods. It is the most widely used category, and it spans a broad range of activities, including:'],
                    list: [
                        'Management, business and IT consulting',
                        'Software, technology and digital services',
                        'Engineering, design and project management',
                        'Marketing, advertising and events',
                        'Training and professional development',
                        'Logistics, maintenance and facility services'
                    ]
                },
                {
                    h: 'When a sector regulator is involved',
                    p: [
                        'Some services are regulated by a sector authority as well as by the Ministry of Investment. Healthcare, education, financial services, telecommunications and tourism each have their own regulator, and licensing those activities depends on its approval or registration. Engineering firms and their engineers typically also register with the Saudi Council of Engineers.',
                        'Before applying, we check every activity you plan against the national activity classification, so the licence lists exactly what the company will do.'
                    ]
                },
                {
                    h: 'Ownership and capital',
                    p: ['Most services companies are set up as a limited liability company, wholly owned by the foreign investor where the activity allows it. Some activities carry a minimum capital or still require a Saudi partner. These rules are revised from time to time, so we confirm the current position for your activities before you commit.']
                },
                {
                    h: 'After the licence',
                    p: ['The licence is followed by commercial registration with the Ministry of Commerce, the articles of association, Chamber of Commerce membership, the National Address and registrations with ZATCA, GOSI, Qiwa and Muqeem. The company can then open its bank account, hire staff and invoice clients.']
                }
            ],
            faqs: [
                { q: 'Can a services company be 100% foreign-owned?', a: 'For most service activities, yes. A few activities remain restricted or need a Saudi partner, which is why we check your activity list first.' },
                { q: 'Can we add activities later?', a: 'Yes. Activities can be added to the licence and commercial registration later, although some additions need their own approval. Planning your likely activities at the start keeps amendments to a minimum.' },
                { q: 'What if we sell products as well as services?', a: 'Selling goods usually falls under the trading category, which has its own conditions. We look at your whole business model and recommend how to license it.' }
            ],
            services: ['company-formation', 'licences-registrations', 'gro-pro-services']
        },

        'trading-licence': {
            title: 'Trading licence',
            short: 'For foreign investors importing, distributing or selling goods in the Kingdom — wholesale, retail or online.',
            meta: {
                title: 'Trading licence in Saudi Arabia: a guide for foreign investors',
                description: 'How the trading investment licence works in Saudi Arabia, the conditions attached to foreign-owned trading companies, and the import and product registrations that come with selling goods.'
            },
            hero: {
                title: 'The *trading* licence.',
                lead: 'Selling goods in Saudi Arabia through your own company, rather than through a local distributor, calls for a trading licence. It is a valuable route to the market, and it comes with more conditions than most.'
            },
            facts: [
                { label: 'Issued by', value: 'Ministry of Investment (MISA)' },
                { label: 'Covers', value: 'Wholesale, retail, import, distribution and e-commerce' },
                { label: 'Conditions', value: 'Often stricter for full foreign ownership' },
                { label: 'Also needed', value: 'Customs and product registrations' }
            ],
            sections: [
                {
                    h: 'What it covers',
                    p: ['The trading licence is the Ministry of Investment’s category for buying and selling goods. It lets a foreign-owned company import, hold stock and sell in the Kingdom on its own account, for example through:'],
                    list: ['Wholesale and distribution', 'Retail shops and showrooms', 'E-commerce', 'Import and export', 'Sales of the investor’s own branded products']
                },
                {
                    h: 'Conditions for foreign ownership',
                    p: [
                        'Full foreign ownership of a trading company has long come with extra conditions, such as a higher minimum capital, commitments to employ and train Saudi nationals, and expectations about investment in the Kingdom. These conditions have been revised several times and differ with the type of trading.',
                        'We confirm the conditions that apply to your plans before you apply, and help you compare the alternatives, such as a local distributor or a joint venture, where they make more sense.'
                    ]
                },
                {
                    h: 'Registrations that come with selling goods',
                    p: ['Trading brings requirements beyond the licence itself, which may include:'],
                    list: [
                        'Customs registration for importing goods',
                        'Product conformity certification for regulated products, through the Saudi Standards, Metrology and Quality Organization',
                        'Registration of food, cosmetics, medicines and medical devices with the Saudi Food and Drug Authority',
                        'Registration of commercial agency and distribution agreements with the Ministry of Commerce, where they apply',
                        'Arabic labelling and consumer protection rules for retail and e-commerce'
                    ]
                },
                {
                    h: 'Starting with a local partner instead',
                    p: ['Not every business needs its own trading company on day one. Appointing a Saudi distributor or agent can be a faster way to test the market, while a services company or regional office supports your partners as demand grows. We help you choose the route that suits your volumes and plans.']
                }
            ],
            faqs: [
                { q: 'Do we need a Saudi partner to trade?', a: 'Not necessarily. Full foreign ownership is possible, subject to the conditions in force for your type of trading. A local partner can still make commercial sense.' },
                { q: 'Can we sell online to Saudi customers without a Saudi company?', a: 'Shipping from abroad is possible in many cases, but holding stock, invoicing locally or operating as a Saudi seller usually requires a licensed local company. We look at how you plan to sell before advising.' },
                { q: 'Which products need extra approvals?', a: 'Food, cosmetics, medicines, medical devices, electrical products, toys and many other consumer goods carry conformity or registration requirements. We map these for your product range before your first shipment.' }
            ],
            services: ['company-formation', 'licences-registrations', 'saudi-partners']
        },

        'manufacturing-licence': {
            title: 'Manufacturing licence',
            short: 'For investors setting up a factory or production line, with the industrial licence and site approvals it needs.',
            meta: {
                title: 'Manufacturing licence in Saudi Arabia: a guide for foreign investors',
                description: 'How foreign investors license a factory in Saudi Arabia: the investment licence, the industrial licence from the Ministry of Industry and Mineral Resources, industrial land and the approvals in between.'
            },
            hero: {
                title: 'Licensed to *manufacture*.',
                lead: 'Manufacturing is one of the Kingdom’s priority sectors, with dedicated industrial cities, financing and incentives. Licensing a factory takes more steps than most setups, and they work best planned together.'
            },
            facts: [
                { label: 'Investment licence', value: 'Ministry of Investment, industrial category' },
                { label: 'Industrial licence', value: 'Ministry of Industry and Mineral Resources' },
                { label: 'Typical sites', value: 'Industrial cities and special economic zones' },
                { label: 'Also needed', value: 'Environmental, civil defence and product approvals' }
            ],
            sections: [
                {
                    h: 'Two licences, in sequence',
                    p: [
                        'A foreign-owned manufacturer usually needs an investment licence from the Ministry of Investment in the industrial category, followed by an industrial licence from the Ministry of Industry and Mineral Resources. The investment licence lets the company exist and operate; the industrial licence covers the factory itself — its products, capacity and production.',
                        'Each licence builds on the one before, and the industrial licence depends on a defined site and production plan, so we plan the licensing and the site together.'
                    ]
                },
                {
                    h: 'Finding a site',
                    p: ['Factories are usually located in industrial cities managed by the Saudi Authority for Industrial Cities and Technology Zones (MODON), in special economic zones, or in Jubail and Yanbu under their Royal Commission. Each offers land or ready-built units, utilities and services, with its own lease terms and application process.']
                },
                {
                    h: 'Other approvals along the way',
                    p: ['Depending on the activity, a manufacturing project may also need:'],
                    list: [
                        'Environmental permits for construction and operation',
                        'Civil defence and municipal approvals for the building',
                        'Product conformity certification, or food and drug registration for regulated products',
                        'Customs arrangements for imported machinery and raw materials, including any exemptions the factory qualifies for'
                    ]
                },
                {
                    h: 'Support for manufacturers',
                    p: ['Saudi Arabia supports industrial investment through financing from the Saudi Industrial Development Fund, programmes such as Made in Saudi, and preference for local products in government purchasing. Eligibility depends on the project, and we help you understand which programmes may apply.']
                }
            ],
            faqs: [
                { q: 'Can a factory in Saudi Arabia be 100% foreign-owned?', a: 'In most industrial activities, yes, subject to the investment licence. Some sectors, such as military and defence industries, have their own licensing regimes.' },
                { q: 'Do we need land before applying?', a: 'The investment licence can usually come first, but the industrial licence depends on a defined site and production plan. We run the licence and the site search in parallel so neither holds up the other.' },
                { q: 'Can we start with a smaller operation?', a: 'Yes. Some investors begin with assembly, packaging or a light industrial unit and expand later. We help you license the first phase in a way that leaves room to grow.' }
            ],
            services: ['company-formation', 'licences-registrations', 'free-zones']
        },

        'agricultural-licence': {
            title: 'Agricultural licence',
            short: 'For investors in farming, greenhouses, livestock, poultry, aquaculture and agricultural technology.',
            meta: {
                title: 'Agricultural licence in Saudi Arabia: a guide for foreign investors',
                description: 'How foreign investors enter Saudi agriculture: the investment licence, approvals from the Ministry of Environment, Water and Agriculture, and the water, land and food safety questions to plan for.'
            },
            hero: {
                title: 'Growing in the *Kingdom*.',
                lead: 'Food security is a national priority, and the Kingdom is investing in modern, water-efficient farming. Agricultural projects need an investment licence and sector approvals, planned around land and water from the start.'
            },
            facts: [
                { label: 'Investment licence', value: 'Ministry of Investment, agricultural category' },
                { label: 'Sector regulator', value: 'Ministry of Environment, Water and Agriculture' },
                { label: 'Covers', value: 'Farming, greenhouses, livestock, poultry and aquaculture' },
                { label: 'Key factors', value: 'Water use, land and food safety' }
            ],
            sections: [
                {
                    h: 'What it covers',
                    p: ['The agricultural licence is the Ministry of Investment’s category for foreign investment in farming and related activities. Typical projects include:'],
                    list: [
                        'Greenhouse and controlled-environment farming',
                        'Vertical and hydroponic farming',
                        'Poultry, dairy and livestock',
                        'Aquaculture and fish farming',
                        'Date palm cultivation',
                        'Agricultural technology and services'
                    ]
                },
                {
                    h: 'Sector approvals',
                    p: ['Alongside the investment licence, agricultural projects are licensed by the Ministry of Environment, Water and Agriculture, which sets the technical conditions for each type of project. Activities that handle or process food also fall under the Saudi Food and Drug Authority, and some projects need environmental approval.']
                },
                {
                    h: 'Water and land',
                    p: ['Water is the deciding factor for most agricultural projects in the Kingdom. Rules limit water-intensive crops and favour efficient methods such as greenhouses, drip irrigation and recirculating systems, so the farming method shapes whether a project is approved. Land may be leased from private owners or allocated through government programmes, and each route has its own process.']
                },
                {
                    h: 'Financing and incentives',
                    p: ['The Agricultural Development Fund finances eligible projects, and food security programmes support investment in priority products. What is available depends on the project, its location and its use of water; we help you understand the options before you commit capital.']
                }
            ],
            faqs: [
                { q: 'Can a foreign investor own a farm in Saudi Arabia?', a: 'Foreign investors can carry out licensed agricultural activities through a Saudi company. Owning farmland is subject to separate rules, so many projects lease land instead. We check the position for your project.' },
                { q: 'Which agricultural projects fit current policy best?', a: 'Projects that use water efficiently and support food security priorities, such as greenhouse vegetables, poultry and aquaculture, tend to fit best. We review your plans against the conditions in force.' },
                { q: 'Does processing farm produce need a different licence?', a: 'Turning produce into packaged food is usually an industrial activity, with its own licence and food safety registration. If your project includes processing, we plan both together.' }
            ],
            services: ['company-formation', 'licences-registrations', 'real-estate']
        },

        'branch-office': {
            title: 'Branch of a foreign company',
            short: 'Operate in the Kingdom as an extension of your existing company, without a new legal entity.',
            meta: {
                title: 'Opening a branch of a foreign company in Saudi Arabia',
                description: 'How a branch of a foreign company works in Saudi Arabia, when it makes sense compared with a subsidiary, and what setting one up involves.'
            },
            hero: {
                title: 'A *branch* in the Kingdom.',
                lead: 'A branch lets an existing foreign company operate in Saudi Arabia under its own name. It is simpler than a subsidiary in some ways — and different in ways that matter.'
            },
            facts: [
                { label: 'Legal personality', value: 'Part of the foreign parent company' },
                { label: 'Ownership', value: 'Wholly owned by the parent' },
                { label: 'Licences', value: 'Investment licence and commercial registration' },
                { label: 'Liability', value: 'Rests with the parent company' }
            ],
            sections: [
                {
                    h: 'How a branch works',
                    p: [
                        'A branch is not a separate company. It is the foreign company itself, registered to operate in the Kingdom. It carries out the parent’s activities under the parent’s name, and the parent is responsible for its obligations.',
                        'Like a company, a branch needs an investment licence and commercial registration, a manager based in the Kingdom, and its own registrations for tax, social insurance and labour.'
                    ]
                },
                {
                    h: 'When a branch makes sense',
                    p: ['Branches are often used by companies delivering a specific project or contract in the Kingdom, by groups that want contracts signed by the parent itself, and by businesses that prefer a single legal entity for reporting and liability reasons.']
                },
                {
                    h: 'Branch or subsidiary?',
                    p: ['The main differences:'],
                    list: [
                        'Liability: a subsidiary’s liability is generally limited to its own assets; a branch exposes the parent directly.',
                        'Tax: a branch is taxed on the profits of its Saudi operations, and profits sent to the head office can be subject to withholding tax.',
                        'Activities: a branch can only carry out activities the parent itself carries out.',
                        'Future plans: bringing in a local partner or investor is usually easier with a subsidiary.'
                    ]
                },
                {
                    h: 'Lighter alternatives',
                    p: ['If you only need to promote your products or support customers, without trading or invoicing in the Kingdom, a technical and scientific office — sometimes called a representative office — may be enough. It cannot carry out commercial activities, so it suits a limited range of needs.']
                }
            ],
            faqs: [
                { q: 'Is a branch cheaper to run than a subsidiary?', a: 'Running costs are often similar, because both need licences, registrations, premises and staff. The bigger differences are in liability, tax treatment and flexibility, which we compare with you.' },
                { q: 'Can a branch be turned into a company later?', a: 'A branch can often be replaced by a subsidiary later, but that is usually a new registration and transfer rather than a simple conversion. Choosing the right vehicle at the start saves effort.' }
            ],
            services: ['company-formation', 'corporate-structuring', 'zakat-tax']
        },

        'simplified-joint-stock-company': {
            title: 'Simplified joint stock company (SJSC)',
            short: 'A flexible company form for startups and investor-backed businesses.',
            meta: {
                title: 'Simplified joint stock company (SJSC) in Saudi Arabia',
                description: 'What a simplified joint stock company is, why startups and investor-backed businesses choose it, and how it compares with an LLC in Saudi Arabia.'
            },
            hero: {
                title: 'The *simplified* joint stock company.',
                lead: 'Introduced by the Companies Law that took effect in 2023, the SJSC gives founders and investors more flexibility than traditional company forms.'
            },
            facts: [
                { label: 'Introduced by', value: 'Companies Law (in force since 2023)' },
                { label: 'Shareholders', value: 'One or more' },
                { label: 'Governance', value: 'Set largely by the articles' },
                { label: 'Often used by', value: 'Startups and venture-backed companies' }
            ],
            sections: [
                {
                    h: 'What it is',
                    p: ['The simplified joint stock company is a company with shares, designed to be easier to set up and run than a traditional joint stock company. It can be formed by a single shareholder, and much of how it is managed is left to its articles of association.']
                },
                {
                    h: 'Why founders choose it',
                    p: ['Its appeal lies in flexibility:'],
                    list: [
                        'Share classes with different rights, which suit investment rounds',
                        'Management by one or more managers or a board, as the articles set out',
                        'A familiar share-based structure for investors and employee equity',
                        'A path to convert to another form if the company grows into it'
                    ]
                },
                {
                    h: 'Points to consider',
                    p: ['An SJSC cannot offer its shares to the public. Foreign ownership still requires an investment licence for the activity, and the articles deserve careful drafting, because they carry much of the weight that the law fixes for other company forms.']
                },
                {
                    h: 'SJSC or LLC?',
                    p: ['A limited liability company remains a sound choice for many owner-run businesses and subsidiaries. An SJSC is often the better fit if you expect to issue shares to investors or employees, or want share classes with different rights. We compare the two against your plans.']
                }
            ],
            faqs: [
                { q: 'Can a foreign investor own an SJSC?', a: 'Yes, with an investment licence for the activity. The same activity rules apply as for other company forms.' },
                { q: 'Can an SJSC list on the stock exchange later?', a: 'An SJSC cannot offer shares to the public, but it can convert to a joint stock company if it plans to list.' }
            ],
            services: ['company-formation', 'corporate-structuring', 'business-incubators']
        },

        'joint-stock-company': {
            title: 'Joint stock company (JSC)',
            short: 'The company form for large ventures and companies planning to list.',
            meta: {
                title: 'Joint stock company (JSC) in Saudi Arabia',
                description: 'How a Saudi joint stock company works, when it is the right form, the governance it requires and how it relates to a future listing.'
            },
            hero: {
                title: 'Built for *scale*: the joint stock company.',
                lead: 'A joint stock company suits large ventures, companies with many shareholders and businesses heading for the stock market — with governance to match.'
            },
            facts: [
                { label: 'Capital', value: 'Divided into transferable shares' },
                { label: 'Governance', value: 'Board of directors and general assembly' },
                { label: 'Public offering', value: 'Possible, under Capital Market Authority rules' },
                { label: 'Suits', value: 'Large ventures and future listings' }
            ],
            sections: [
                {
                    h: 'What it is',
                    p: ['A joint stock company has its capital divided into transferable shares, with a board of directors overseeing management and shareholders deciding key matters in general assembly. It is the form used by listed companies and by many large private ventures.']
                },
                {
                    h: 'When it is the right choice',
                    p: ['It is usually chosen when a company needs substantial capital, expects many shareholders, plans to offer shares to the public on the Saudi Exchange, or works in a sector that requires it.']
                },
                {
                    h: 'Governance and obligations',
                    p: ['A joint stock company carries heavier governance than an LLC or SJSC: a board with defined responsibilities, regular general assemblies, audited financial statements and more extensive disclosure. Minimum capital requirements apply.']
                },
                {
                    h: 'On the road to listing',
                    p: ['Offering shares to the public is regulated by the Capital Market Authority, with separate routes to the main market and the parallel market. Many companies start as an LLC and convert before listing, building the governance and reporting a listing requires along the way.']
                }
            ],
            faqs: [
                { q: 'Do we need a joint stock company to list?', a: 'Generally, yes — a company must be a joint stock company to offer its shares to the public. Many convert from another form before listing.' },
                { q: 'Is a JSC more expensive to run?', a: 'Usually, because governance, audit and disclosure requirements are heavier. For companies that need its features, the cost is part of being ready for investors and markets.' }
            ],
            services: ['corporate-structuring', 'process-ipo-readiness', 'company-formation']
        },

        'professional-company': {
            title: 'Professional company',
            short: 'For practising licensed professions such as engineering, accounting or law.',
            meta: {
                title: 'Professional companies in Saudi Arabia',
                description: 'What a professional company is in Saudi Arabia, which professions use it, the licensing it requires and how foreign professionals and firms can take part.'
            },
            hero: {
                title: 'Practise your *profession* in the Kingdom.',
                lead: 'Regulated professions — from engineering to accounting and law — are practised through professional companies, with professional licensing alongside the usual registrations.'
            },
            facts: [
                { label: 'For', value: 'Licensed professions' },
                { label: 'Partners', value: 'Generally licensed professionals' },
                { label: 'Also overseen by', value: 'The relevant professional body' },
                { label: 'Foreign participation', value: 'Possible, with conditions' }
            ],
            sections: [
                {
                    h: 'What it is',
                    p: ['A professional company is formed by licensed professionals to practise a regulated profession. Professions such as engineering, accounting and auditing, and legal services are practised this way, each overseen by its professional body as well as the usual commercial authorities.']
                },
                {
                    h: 'Licensing requirements',
                    p: ['Partners and the professionals who deliver the work generally need professional licences or registrations from the relevant body. Qualifications obtained abroad may need recognition, and some professions set rules on who may own or manage the company.']
                },
                {
                    h: 'Foreign professionals and firms',
                    p: ['Foreign firms and professionals can take part in some professions, subject to conditions such as recognised qualifications, professional registration and, in some cases, Saudi participation. The rules differ from one profession to another, so we check yours before recommending a structure.']
                },
                {
                    h: 'Is it the right vehicle?',
                    p: ['Not every consultancy needs one. Many advisory and consulting activities are licensed as ordinary services and can use an LLC. A professional company is for work that, by law, only licensed professionals may carry out.']
                }
            ],
            faqs: [
                { q: 'Can a foreign firm open a professional company?', a: 'In some professions, yes, subject to conditions that vary by profession. We confirm the requirements for yours.' },
                { q: 'Do management consultancies need a professional company?', a: 'Usually not. Many consulting activities are licensed as services. Professional companies are for regulated professions that require a professional licence.' }
            ],
            services: ['company-formation', 'licences-registrations', 'saudi-partners']
        },

        'regional-headquarters': {
            title: 'Regional headquarters (RHQ) programme',
            short: 'Run your group’s regional operations from the Kingdom, with programme incentives.',
            meta: {
                title: 'Regional headquarters (RHQ) programme in Saudi Arabia',
                description: 'How Saudi Arabia’s regional headquarters programme works for multinational groups: what an RHQ does, the incentives on offer and the conditions attached.'
            },
            hero: {
                title: 'Your *regional headquarters* in the Kingdom.',
                lead: 'The regional headquarters programme invites multinational groups to manage their regional operations from Saudi Arabia, with incentives for those that meet its conditions.'
            },
            facts: [
                { label: 'Run by', value: 'Ministry of Investment' },
                { label: 'For', value: 'Multinational groups with regional operations' },
                { label: 'Incentives', value: 'Tax, Saudization and visa benefits, with conditions' },
                { label: 'Key condition', value: 'Real regional management in the Kingdom' }
            ],
            sections: [
                {
                    h: 'What an RHQ does',
                    p: ['A regional headquarters is the entity from which a multinational group manages, supervises and supports its operations across the region — functions such as strategy, finance, people, legal and regional management. It is licensed specifically for that role.']
                },
                {
                    h: 'Incentives',
                    p: ['The programme offers incentives that can include tax relief on qualifying RHQ activities, flexibility on Saudization requirements for a period, and support with visas for staff and their families. The exact package and its conditions are set by the programme.']
                },
                {
                    h: 'Conditions',
                    p: ['An RHQ is expected to perform real regional management functions from the Kingdom — with a minimum number of staff, including senior executives, within a set period — and generally cannot carry out the group’s commercial activities itself. Many groups therefore have an RHQ alongside a separate operating entity.']
                },
                {
                    h: 'Government contracting',
                    p: ['Saudi Arabia has signalled a preference for contracting with companies whose regional headquarters are in the Kingdom, which makes the programme relevant for groups that work with government entities. We help you assess what applies to your contracts.']
                }
            ],
            faqs: [
                { q: 'Does an RHQ replace our operating company?', a: 'No. An RHQ manages and supports the group’s regional operations and is generally not allowed to trade. Groups that sell in the Kingdom usually also have an operating entity.' },
                { q: 'How long does an RHQ setup take?', a: 'It depends on the group’s readiness, documents and hiring plans. Because the programme sets staffing milestones, we plan the setup and the hiring timeline together.' }
            ],
            services: ['company-formation', 'corporate-structuring', 'work-visas']
        },

        'vision-2030': {
            title: 'Vision 2030 and investment opportunities',
            short: 'How the Kingdom’s transformation programme is creating openings for foreign businesses.',
            meta: {
                title: 'Vision 2030 and investment opportunities in Saudi Arabia',
                description: 'What Vision 2030 means for foreign investors: the sectors opening up, the role of Invest Saudi, giga-projects, major events and how to take part.'
            },
            hero: {
                title: 'Vision 2030: a market *in motion*.',
                lead: 'Saudi Arabia’s transformation programme is reshaping the economy — and opening sectors, projects and supply chains to foreign businesses.'
            },
            facts: [
                { label: 'Launched', value: '2016' },
                { label: 'Aim', value: 'A diversified economy beyond oil' },
                { label: 'Investor platform', value: 'Invest Saudi' },
                { label: 'Milestones', value: 'Expo 2030 Riyadh and the 2034 FIFA World Cup' }
            ],
            sections: [
                {
                    h: 'What Vision 2030 is',
                    p: ['Vision 2030 is Saudi Arabia’s national programme to diversify the economy, develop new industries, grow the private sector and attract foreign investment. Much of the regulatory change that has opened the Kingdom to foreign companies sits within it.']
                },
                {
                    h: 'Sectors opening up',
                    p: ['Opportunities span many sectors, including:'],
                    list: [
                        'Tourism, hospitality and entertainment',
                        'Technology, data and digital services',
                        'Logistics and transport',
                        'Manufacturing, mining and industrial services',
                        'Renewable energy and utilities',
                        'Healthcare and education',
                        'Financial services and fintech',
                        'Construction, real estate and engineering'
                    ]
                },
                {
                    h: 'Invest Saudi',
                    p: ['Invest Saudi is the national investment brand of the Ministry of Investment. It publishes opportunities and incentives, connects investors with government entities and supports them through setup. We take care of the practical side alongside it: licensing, registration and operations.']
                },
                {
                    h: 'Giga-projects and major events',
                    p: ['Large-scale developments such as NEOM, the Red Sea projects, Qiddiya, Diriyah and ROSHN, together with Expo 2030 in Riyadh and the 2034 FIFA World Cup, are driving demand for contractors, suppliers and service providers. Most buy through vendor registration and prequalification, with growing weight on local content.']
                },
                {
                    h: 'How to take part',
                    p: ['Most foreign businesses start with a clear entry plan, a licensed local presence and registration with the buyers they want to serve. A Saudi entity, local hiring and a strong local-content position all improve your chances of winning work.']
                }
            ],
            faqs: [
                { q: 'Is Invest Saudi the same as MISA?', a: 'Invest Saudi is the national investment brand of the Ministry of Investment (MISA). MISA issues investment licences; Invest Saudi promotes opportunities and supports investors.' },
                { q: 'Do giga-projects buy from foreign suppliers?', a: 'Yes, typically through their own registration and prequalification processes. A Saudi presence and local content usually strengthen your position.' }
            ],
            services: ['market-entry-consulting', 'vendor-registration', 'company-formation']
        }
    },

    eligibility: {
        meta: {
            title: 'MISA licence eligibility check',
            description: 'Six quick questions for a first view of whether you are well placed to apply for a Saudi investment (MISA) licence — free, with no account or contact details needed.'
        },
        hero: {
            eyebrow: 'Eligibility check',
            title: 'Are you ready for a *MISA* licence?',
            lead: 'Answer six quick questions for a first view of your position. It takes about three minutes, and you don’t need to share any contact details.'
        },
        question: 'Question',
        of: 'of',
        back: 'Back',
        next: 'Next',
        finish: 'See my result',
        restart: 'Start again',
        resultEyebrow: 'Your result',
        pointsTitle: 'Points to check',
        noPoints: 'Nothing in your answers stands out as a concern.',
        nextTitle: 'Your next steps',
        nextSteps: ['Confirm the activities your Saudi entity will carry out.', 'Gather and certify the investor’s documents.', 'Agree the structure, costs and timeline in a written proposal.'],
        cta: 'Discuss your result',
        guide: 'Read the MISA licence guide',
        disclaimer: 'This check gives a general indication based on your answers. It is not an official assessment or a decision by the Ministry of Investment, and BizPath is not affiliated with any government authority.',
        questions: [
            {
                id: 'investor',
                q: 'Who will own the Saudi company?',
                help: 'Think about who will hold the shares, not who will manage the business day to day.',
                options: [
                    { value: 'company', label: 'An existing company', level: 0 },
                    { value: 'individual', label: 'One or more individuals', level: 1, note: 'individual' },
                    { value: 'mixed', label: 'Both companies and individuals', level: 0 }
                ]
            },
            {
                id: 'activity',
                q: 'What will the company mainly do?',
                help: 'Your activity decides the type of licence and any extra approvals.',
                options: [
                    { value: 'services', label: 'Professional, consulting or business services', level: 0 },
                    { value: 'tech', label: 'Technology, software or digital services', level: 0 },
                    { value: 'industry', label: 'Manufacturing or industrial activity', level: 1, note: 'industrial' },
                    { value: 'trading', label: 'Trading, distribution or retail', level: 1, note: 'trading' },
                    { value: 'contracting', label: 'Construction or contracting', level: 1, note: 'contracting' },
                    { value: 'regulated', label: 'Healthcare, education, finance or another regulated sector', level: 2, note: 'regulated' },
                    { value: 'unsure', label: 'Not sure yet', level: 1, note: 'activity' }
                ]
            },
            {
                id: 'track',
                q: 'Can the investor show a financial track record?',
                help: 'For a company, financial statements for the last year; for an individual, evidence of funds such as bank statements.',
                options: [
                    { value: 'yes', label: 'Yes — for at least the last year', level: 0 },
                    { value: 'partly', label: 'Partly — records exist, but are not audited', level: 1, note: 'records' },
                    { value: 'no', label: 'Not yet — the investor is new', level: 2, note: 'newInvestor' }
                ]
            },
            {
                id: 'documents',
                q: 'Can you obtain certified copies of the investor’s documents?',
                help: 'For example by apostille or embassy attestation in the country where they were issued.',
                options: [
                    { value: 'yes', label: 'Yes', level: 0 },
                    { value: 'unsure', label: 'I’m not sure what is needed', level: 1, note: 'docsUnsure' },
                    { value: 'no', label: 'That would be difficult', level: 2, note: 'docsNo' }
                ]
            },
            {
                id: 'ownership',
                q: 'How much of the Saudi company will foreign investors own?',
                help: 'Many activities allow full foreign ownership; some require or benefit from a Saudi partner.',
                options: [
                    { value: 'full', label: 'All of it (100%)', level: 0 },
                    { value: 'majority', label: 'A majority, with a Saudi partner', level: 0 },
                    { value: 'minority', label: 'A minority, with a Saudi majority partner', level: 1, note: 'minority' }
                ]
            },
            {
                id: 'presence',
                q: 'Will the company have premises and staff in the Kingdom?',
                help: 'Licensed companies usually need an address, a manager and, before long, employees.',
                options: [
                    { value: 'yes', label: 'Yes, from the start', level: 0 },
                    { value: 'soon', label: 'Within the first year', level: 0 },
                    { value: 'no', label: 'No local presence is planned', level: 1, note: 'presence' }
                ]
            }
        ],
        results: {
            good: { title: 'You look well placed to apply.', text: 'Nothing in your answers would usually stand in the way of a MISA investment licence application. The next step is to confirm your activity, documents and costs.' },
            check: { title: 'Possible — with a few points to check.', text: 'Your answers suggest a licence is realistic, but some points need attention before you apply. We have listed them below.' },
            review: { title: 'This needs a closer look.', text: 'One or more of your answers usually calls for a specialist review before you commit. That does not mean it cannot be done — only that the route needs planning.' }
        },
        notes: {
            individual: 'Individual investors can usually be licensed, but some activities and licence types expect a corporate investor, and you may be asked for more evidence of experience or funds.',
            industrial: 'Industrial activities usually need further licences — such as an industrial licence and environmental approvals — alongside the investment licence.',
            trading: 'Trading activities can carry additional conditions for foreign investors, such as capital or presence requirements. We check the current conditions for your model.',
            contracting: 'Contracting usually requires classification and sector registrations in addition to the investment licence.',
            regulated: 'Regulated sectors need approval from the sector regulator, and some activities are restricted or closed to foreign investors. This needs a case-by-case review.',
            activity: 'Your activity decides the licence type, ownership rules and any capital requirements, so it is the first thing to pin down.',
            records: 'Corporate investors are usually asked for financial statements. Records that are not audited may need auditing or supporting evidence.',
            newInvestor: 'A newly formed investor without financial records can find a licence harder to obtain. Investing through an established parent company, or showing evidence of funds, may help.',
            docsUnsure: 'Investor documents normally need certifying — by apostille where the issuing country is party to the Apostille Convention — and translating into Arabic. We can tell you exactly what is needed.',
            docsNo: 'Without certified copies of the investor’s key documents, an application cannot go ahead. We can help you find a route in the issuing country.',
            minority: 'With a Saudi majority partner, the licence, structure and partner agreements need particular care. We help you set them up properly.',
            presence: 'Most licensed companies need premises, a National Address and a resident manager. If you do not plan a local presence, another route — such as working through a distributor or agent — may suit you better.'
        }
    }
};
