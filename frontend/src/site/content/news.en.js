// English copy for the news pages and the home page's latest-news section. Loaded on demand (see
// ../lazyContent.js). Stories report developments in BizPath's six jurisdictions and cite their
// sources: keep every figure traceable to a source listed under the story, and say plainly when
// sources disagree. Story order and slugs live in NEWS_SLUGS (../slugs.js).

import additionalArticles from './news-more.en.js';
import { NEWS_PUBLICATION_DATES, withPublicationDates } from './publication-dates.js';

const content = {
    page: {
        meta: {
            title: 'News',
            description:
                'Regulatory and market news for companies in Saudi Arabia, the United States, the United Kingdom, Türkiye, Pakistan and the British Virgin Islands — what changed, when, and what it means for your business.'
        },
        hero: {
            eyebrow: 'News',
            title: 'What’s changing where you *do business*.',
            lead: 'New rules, deadlines and market signals across our six jurisdictions — explained in plain language, with the sources linked.'
        },
        home: {
            eyebrow: 'News',
            title: 'Latest *news*.',
            all: 'All news'
        },
        all: 'All jurisdictions',
        filterLabel: 'Filter by jurisdiction',
        topic: 'Topic',
        clearTopic: 'Clear topic filter',
        search: 'Search news',
        sort: 'Sort',
        sortLabel: 'Sort news',
        newest: 'Newest',
        oldest: 'Oldest',
        media: 'Covers',
        mediaLabel: 'Show cover images',
        readMore: 'Read more',
        empty: { title: 'No stories found.', text: 'Try another jurisdiction or search term.' },
        clear: 'Clear filters',
        loadMore: 'Load more',
        minRead: 'min read',
        back: 'News',
        contents: 'On this page',
        source: 'Source',
        sources: 'Sources',
        sourcesTitle: 'Primary references',
        related: 'Services for this topic',
        keepReading: 'Keep reading',
        allNews: 'All news'
    },

    topics: {
        investment: 'Investment',
        tax: 'Tax and e-invoicing',
        compliance: 'Compliance',
        property: 'Property',
        registration: 'Company registration'
    },

    articles: {
        ...additionalArticles,
        'zatca-e-invoicing-wave-25': {
            jurisdiction: 'saudi-arabia',
            topic: 'tax',
            date: '2026-11-24',
            title: 'Saudi e-invoicing wave 25: smaller businesses must connect to FATOORA by 1 February 2027',
            description:
                'ZATCA’s 25th integration wave reaches VAT-registered businesses with taxable revenue above SAR 187,500 in any year from 2022 to 2025. Here is who is in scope and what to do in the two months that remain.',
            cover: { figure: '1 Feb 2027', label: 'Integration deadline for wave 25' },
            services: ['zakat-tax', 'accounting', 'gro-pro-services'],
            sections: [
                {
                    eyebrow: 'What changed',
                    h: 'The 25th wave of Phase 2 has been named',
                    p: [
                        'The Zakat, Tax and Customs Authority (ZATCA) has announced the 25th wave of Phase 2 of e-invoicing, the stage in which a business’s invoicing system must connect directly to ZATCA’s FATOORA platform. Resident taxpayers whose revenue subject to VAT exceeded SAR 187,500 in 2022, 2023, 2024 or 2025 must be integrated by 1 February 2027.',
                        'It is the first wave to use 2025 revenue as a test, so businesses that only crossed the threshold last year are now included.'
                    ],
                    cite: [1, 2]
                },
                {
                    eyebrow: 'Why it matters',
                    h: 'The rollout now reaches small businesses',
                    p: [
                        'Phase 1, which required electronic invoices in a set format, has applied since December 2021. Phase 2 began in January 2023 with the largest taxpayers, and each wave since has lowered the revenue threshold. SAR 187,500 is the same figure as the voluntary VAT registration threshold, so this wave reaches businesses far smaller than the earlier ones.',
                        'ZATCA notifies each wave at least six months before its deadline. Advisers’ summaries of this announcement do not all quote the threshold the same way, so rely on the notification your business receives from ZATCA.'
                    ],
                    cite: [1, 2, 3]
                },
                {
                    eyebrow: 'What to do now',
                    h: 'Two months is enough — if you start this week',
                    p: ['Integration is mostly a systems project, and the deadline does not move for a supplier that is slow to deliver.'],
                    list: [
                        'Confirm whether you received a wave 25 notification, and check your revenue for each year from 2022 to 2025.',
                        'Ask your accounting or point-of-sale provider whether its software is already able to connect to FATOORA, and when it can onboard you.',
                        'Register your invoicing units on the FATOORA portal and run test invoices before the deadline.',
                        'Check that simplified (B2C) and standard (B2B) invoices both carry the required fields and QR code.'
                    ],
                    cite: [3]
                },
                {
                    eyebrow: 'How we help',
                    h: 'Where BizPath fits',
                    p: [
                        'We check whether your company is in scope, work with your software provider on onboarding and keep your VAT and e-invoicing records aligned with your bookkeeping. If you are setting up in the Kingdom now, we plan e-invoicing into your first-year compliance calendar from the start.'
                    ]
                }
            ],
            sources: [
                { label: 'KPMG — Saudi Arabia: E-invoicing mandatory for taxpayers with revenue above SAR 187,500', url: 'https://kpmg.com/us/en/taxnewsflash/news/2026/07/saudi-arabia-e-invoicing-mandatory-for-taxpayers-with-revenue-above-sar-187500.html' },
                { label: 'EY — Saudi Arabia announces 25th wave of Phase 2 e-invoicing integration', url: 'https://www.ey.com/en_gl/technical/tax-alerts/saudi-arabia-announces-25th-wave-of-phase-2-e-invoicing-integration' },
                { label: 'ZATCA — E-invoicing', url: 'https://zatca.gov.sa/en/E-Invoicing/Pages/default.aspx' }
            ]
        },

        'us-beneficial-ownership-reporting-foreign-companies': {
            jurisdiction: 'united-states',
            topic: 'compliance',
            date: '2026-11-20',
            title: 'US ownership reporting now applies only to foreign companies',
            description:
                'FinCEN’s final rule permanently removes beneficial ownership reporting for companies formed in the United States. Companies formed abroad that register to do business in a US state must still report within 30 days.',
            cover: { figure: '30 days', label: 'For foreign companies to report after US registration' },
            services: ['company-formation', 'corporate-structuring', 'legal-support'],
            sections: [
                {
                    eyebrow: 'What changed',
                    h: 'A permanent exemption for US-formed companies',
                    p: [
                        'In August 2026 the Financial Crimes Enforcement Network (FinCEN) finalised a rule that permanently exempts companies created in the United States, and US persons, from beneficial ownership information (BOI) reporting under the Corporate Transparency Act. It makes permanent the interim rule of March 2025, which had already stopped reporting for domestic companies.',
                        'Companies that were previously treated as domestic reporting companies have nothing to file, update or correct.'
                    ],
                    cite: [1, 2]
                },
                {
                    eyebrow: 'Who still reports',
                    h: 'Foreign companies registered in a US state',
                    p: [
                        'A company formed under the law of another country that registers to do business in a US state is a “foreign reporting company”. It must file a BOI report within 30 calendar days of being notified that its US registration is effective. Its report lists foreign individuals who own or control it, but not US persons. Civil and criminal penalties still apply to foreign reporting companies.'
                    ],
                    cite: [1, 2, 3]
                },
                {
                    eyebrow: 'What it means for founders',
                    h: 'Structure now decides whether you file',
                    p: [
                        'For an overseas founder, the difference is clear. A Delaware or Wyoming LLC that you own from Riyadh or Karachi is a US-formed company, so it has no BOI report to file. A Saudi or Pakistani company that registers a branch in a US state does.',
                        'Reporting is not the only reason to choose a structure — tax, liability, banking and how you plan to raise money matter more — but it is now part of the comparison.'
                    ],
                    list: [
                        'Banks still verify who owns and controls an account holder when they open a business account.',
                        'State filings, registered agent duties and annual reports are unchanged.',
                        'If you registered a foreign company in a US state, check that its BOI report was filed within 30 days.'
                    ]
                },
                {
                    eyebrow: 'How we help',
                    h: 'Where BizPath fits',
                    p: [
                        'We compare a US subsidiary with a branch of your existing company for your plans, form the entity you choose and keep its state filings on schedule. For foreign companies that register in a US state, we prepare the BOI report as part of the registration.'
                    ]
                }
            ],
            sources: [
                { label: 'Federal Register — FinCEN final rule on beneficial ownership information reporting (document 2026-16576)', url: 'https://public-inspection.federalregister.gov/2026-16576.pdf' },
                { label: 'KPMG — CTA beneficial ownership information reporting: FinCEN final rule', url: 'https://kpmg.com/us/en/articles/2026/cta-beneficial-ownership-info-boi-reporting-fincen-final-rule.html' },
                { label: 'FinCEN — Beneficial ownership information', url: 'https://www.fincen.gov/boi' }
            ]
        },

        'uk-companies-house-identity-verification': {
            jurisdiction: 'united-kingdom',
            topic: 'compliance',
            date: '2026-11-18',
            title: 'Companies House ID checks: the transition year for existing directors has ended',
            description:
                'Every director of a UK company must now have verified their identity with Companies House. A company cannot file its confirmation statement until all of its directors have done so.',
            cover: { figure: '17 Nov 2026', label: 'End of the transition year for existing directors' },
            services: ['company-formation', 'legal-support', 'corporate-structuring'],
            sections: [
                {
                    eyebrow: 'What changed',
                    h: 'Identity verification is now universal',
                    p: [
                        'Identity verification became mandatory on 18 November 2025 for anyone newly appointed as a director or registered as a person with significant control (PSC). Existing directors were given a year: each had to verify by the time their company filed a confirmation statement due between 18 November 2025 and 17 November 2026. That window has now closed.',
                        'From here, acting as a director without a verified identity is an offence, and a company cannot file its confirmation statement until all of its directors have verified.'
                    ],
                    cite: [1, 2]
                },
                {
                    eyebrow: 'How it works',
                    h: 'Two ways to verify',
                    list: [
                        'Directly with GOV.UK One Login, using photo identification such as a passport.',
                        'Through an Authorised Corporate Service Provider (ACSP), which checks the person’s identity and confirms it to Companies House.',
                        'Each verified person receives a personal code, which is used to link their verified identity to every company they are involved in.'
                    ],
                    note: 'People with significant control have their own timing, and Companies House contacts each one. Separate checks for people who file documents on a company’s behalf will follow later.',
                    cite: [1, 3]
                },
                {
                    eyebrow: 'What it means for overseas founders',
                    h: 'Verify before you incorporate or appoint',
                    p: [
                        'Directors and PSCs who live outside the UK must verify too. If you are forming a UK company from abroad, build verification into the timetable: a new company cannot be incorporated until its directors are verified, and new appointments to an existing company need it as well.',
                        'Companies House has said it will take a proportionate approach to enforcement, but a blocked confirmation statement is an immediate, practical problem.'
                    ],
                    cite: [2, 3]
                },
                {
                    eyebrow: 'How we help',
                    h: 'Where BizPath fits',
                    p: [
                        'We check which of your directors and PSCs still need to verify, explain which route suits each person and coordinate the codes with your filings. For new UK companies, verification is the first step in our formation timeline.'
                    ]
                }
            ],
            sources: [
                { label: 'GOV.UK — Companies House confirms identity verification rollout from 18 November 2025', url: 'https://www.gov.uk/government/news/companies-house-confirms-identity-verification-rollout-from-18-november-2025' },
                { label: 'GOV.UK — Identity verification is making the UK’s company register more trustworthy', url: 'https://www.gov.uk/government/news/identity-verification-is-making-the-uks-company-register-more-trustworthy' },
                { label: 'ICAEW — Companies House ID changes: what directors need to know', url: 'https://www.icaew.com/insights/viewpoints-on-the-news/2025/oct-2025/co-house-id-changes-what-directors-need-to-know' }
            ]
        },

        'saudi-foreign-investor-licences-regional-hq': {
            jurisdiction: 'saudi-arabia',
            topic: 'investment',
            date: '2026-11-13',
            title: 'Saudi licences for foreign investors up 110%, with 780 regional headquarters in the Kingdom',
            description:
                'Investment Minister Fahad Al-Saif says licences issued to foreign investors more than doubled year on year and that 780 international companies now run regional headquarters in Saudi Arabia.',
            cover: { figure: '110%', label: 'Year-on-year rise in licences for foreign investors' },
            services: ['company-formation', 'licences-registrations', 'market-entry-consulting'],
            sections: [
                {
                    eyebrow: 'The figures',
                    h: 'More foreign investors, more regional headquarters',
                    p: [
                        'Speaking on 12 November 2026, Investment Minister Fahad Al-Saif said licences issued to foreign investors had risen 110% on the previous year, and that 780 international companies have now established regional headquarters in the Kingdom. He also said foreign direct investment inflows grew by 33% in 2025.'
                    ],
                    list: [
                        'Licences issued to foreign investors: up 110% year on year.',
                        'Regional headquarters of international companies in Saudi Arabia: 780.',
                        'Foreign direct investment inflows in 2025: up 33%.'
                    ],
                    cite: [1]
                },
                {
                    eyebrow: 'The background',
                    h: 'A law built around equal treatment',
                    p: [
                        'The Investment Law that took effect in February 2025 guarantees foreign investors the same treatment as Saudi investors and protects investments against expropriation without compensation. The Ministry of Investment (MISA) remains the starting point for any foreign investor, and its investor guide sets out the current steps.',
                        'The regional headquarters programme gives international groups incentives to run their Middle East operations from Saudi Arabia, and is increasingly linked to winning government contracts.'
                    ],
                    cite: [2, 3]
                },
                {
                    eyebrow: 'What it means',
                    h: 'Plan for a busier market',
                    p: [
                        'More entrants mean more competition for good office space, staff and the attention of banks and partners. Companies that prepare their documents, activity choice and Saudization plan before they apply move through registration faster than those that sort them out along the way.'
                    ]
                },
                {
                    eyebrow: 'How we help',
                    h: 'Where BizPath fits',
                    p: [
                        'We confirm whether your activity is open to full foreign ownership, register you with MISA, form the company and open the bank account — and, if your group is weighing a regional headquarters, compare the programme’s requirements with a standard subsidiary.'
                    ]
                }
            ],
            sources: [
                { label: 'Saudi Gazette — Al-Saif: 780 global firms establish regional headquarters as foreign investor licences surge 110%', url: 'https://saudigazette.com.sa/article/666206/saudi-arabia/al-saif-780-global-firms-establish-regional-headquarters-in-saudi-arabia-as-foreign-investor-licenses-surge-110' },
                { label: 'US Department of State — 2026 Investment Climate Statement: Saudi Arabia', url: 'https://www.state.gov/wp-content/uploads/2026/09/701264_2026-Saudi-Arabia-Investment-Climate-Statement.pdf' },
                { label: 'Ministry of Investment — Investor guide', url: 'https://misa.gov.sa/app/uploads/2026/09/Investor-Guide_13-03-en.pdf' }
            ]
        },

        'bvi-beneficial-ownership-filings': {
            jurisdiction: 'british-virgin-islands',
            topic: 'compliance',
            date: '2026-11-10',
            title: 'BVI ownership filings: the 2026 deadlines have passed — what companies must keep up to date',
            description:
                'BVI companies have had to file their registers and beneficial ownership information with the Registrar, and access for people with a legitimate interest opened in April 2026. The information stays off any public register.',
            cover: { figure: '1 Jan 2026', label: 'Filing deadline for existing BVI companies' },
            services: ['company-formation', 'corporate-structuring', 'legal-support'],
            sections: [
                {
                    eyebrow: 'What changed',
                    h: 'Ownership information now sits with the Registrar',
                    p: [
                        'Amendments to the BVI Business Companies Act, followed by beneficial ownership regulations that took effect on 1 July 2025, require BVI companies to file their registers and beneficial ownership information with the Registrar of Corporate Affairs. Existing companies had until 1 January 2026 to file.',
                        'The Financial Services Commission published revised beneficial ownership guidelines on 2 January 2026.'
                    ],
                    cite: [1, 2, 3]
                },
                {
                    eyebrow: 'Who can see it',
                    h: 'Legitimate-interest access, not a public register',
                    p: [
                        'Applications to inspect beneficial ownership information, or for a copy of an entry, could not be made before 1 April 2026, and access is limited to people who can show a legitimate interest. The BVI has said it will not introduce a public register of beneficial owners until that becomes a global norm. Since 2 January 2026, individuals have also been able to apply for an exemption from disclosure in limited circumstances.'
                    ],
                    cite: [2, 3, 4]
                },
                {
                    eyebrow: 'What to keep up to date',
                    h: 'Changes must be reported, not just recorded',
                    list: [
                        'Tell your registered agent promptly about any change in shareholders, directors or beneficial owners, so the filed information stays current.',
                        'Keep identity documents for beneficial owners ready; registered agents must verify them.',
                        'If your company missed the January 2026 filing, speak to your registered agent now — penalties apply for late filing.'
                    ],
                    cite: [2, 4]
                },
                {
                    eyebrow: 'How we help',
                    h: 'Where BizPath fits',
                    p: [
                        'We form BVI companies with their registers and ownership filings complete from day one, and coordinate with the registered agent whenever your shareholders, directors or owners change.'
                    ]
                }
            ],
            sources: [
                { label: 'Mourant — Amendments to the BVI beneficial ownership regime in force', url: 'https://www.mourant.com/news-and-views/updates/updates-2025/amendments-to-the-bvi-beneficial-ownership-regime-in-force.aspx' },
                { label: 'Appleby — Key developments in the BVI beneficial ownership regime', url: 'https://www.applebyglobal.com/publications/key-developments-in-the-bvi-beneficial-ownership-regime/' },
                { label: 'BVI Financial Services Commission — Revised beneficial ownership guidelines (2 January 2026)', url: 'https://www.bvifsc.vg/sites/default/files/revised_bo_guidelines_final_version_for_publication_02.01.26_0.pdf' },
                { label: 'Collas Crill — Changes to the BVI beneficial ownership rules: what you really need to know', url: 'https://www.collascrill.com/articles/changes-to-the-bvi-beneficial-ownership-rules-what-you-really-need-to-know/' }
            ]
        },

        'pakistan-secp-company-registrations': {
            jurisdiction: 'pakistan',
            topic: 'registration',
            date: '2026-11-06',
            title: 'Pakistan’s company registrations up 21% as the SECP automates incorporation',
            description:
                'The Securities and Exchange Commission of Pakistan registered 21% more companies in February to April 2026 than a year earlier, and is building automated name reservation and registration.',
            cover: { figure: '+21%', label: 'New company registrations, Feb–Apr 2026' },
            services: ['company-formation', 'licences-registrations', 'accounting'],
            sections: [
                {
                    eyebrow: 'The figures',
                    h: 'More companies, registered almost entirely online',
                    p: [
                        'The Securities and Exchange Commission of Pakistan (SECP) registered 10,511 companies between February and April 2026, 21% more than the 8,693 registered in the same months of 2025. By early July, more than 18,000 companies had been registered in 2026.',
                        'Almost all registrations are now completed online, and the SECP has launched a central portal for disclosing ultimate beneficial owners.'
                    ],
                    cite: [1, 2, 3]
                },
                {
                    eyebrow: 'What comes next',
                    h: 'Automation and facilitation centres',
                    list: [
                        'AI-assisted company name reservation.',
                        'Automated processing of incorporation forms.',
                        'Digital monitoring of companies’ ongoing filings.',
                        'Business facilitation centres in major cities, including Islamabad, Lahore and Karachi.'
                    ],
                    note: 'These are announced plans; the SECP has not given dates for every item.',
                    cite: [2, 3]
                },
                {
                    eyebrow: 'What it means',
                    h: 'Faster registration puts the focus on what comes after',
                    p: [
                        'As incorporation gets quicker, the steps around it — sector licences, tax registration, bank onboarding and, for foreign shareholders, security clearance — take a larger share of the timeline. Ownership details declared at registration also need to stay current in the beneficial ownership portal.'
                    ]
                },
                {
                    eyebrow: 'How we help',
                    h: 'Where BizPath fits',
                    p: [
                        'We register companies with the SECP, handle the tax and sector registrations that follow and keep annual returns and ownership filings on schedule — for local founders and foreign investors alike.'
                    ]
                }
            ],
            sources: [
                { label: 'Associated Press of Pakistan — SECP reports 21% growth in new company registrations', url: 'https://www.app.com.pk/business/secp-reports-21-growth-in-new-company-registrations-surge-in-foreign-investment/' },
                { label: 'Profit — SECP outlines broad reform agenda (8 July 2026)', url: 'https://profit.pakistantoday.com.pk/2026/07/08/secp-outlines-broad-reform-agenda-as-aurangzeb-reviews-investment-capital-market-initiatives' },
                { label: 'SECP — Press release, 17 May 2026', url: 'https://www.secp.gov.pk/wp-content/uploads/2026/05/Press-Release-17-May-.pdf' }
            ]
        },

        'saudi-property-ownership-non-saudis': {
            jurisdiction: 'saudi-arabia',
            topic: 'property',
            date: '2026-11-04',
            title: 'Foreign companies can now own property in Saudi Arabia: how the new rules work',
            description:
                'The law allowing non-Saudis to own real estate took effect in January 2026, and its implementing regulations were approved in June. What foreign-owned companies can buy, where, and how to register.',
            cover: { figure: 'Jan 2026', label: 'Non-Saudi property ownership law in force' },
            services: ['real-estate', 'company-formation', 'licences-registrations'],
            sections: [
                {
                    eyebrow: 'What changed',
                    h: 'A new law, now with its regulations',
                    p: [
                        'The Law of Real Estate Ownership by Non-Saudis, issued by royal decree in July 2025, came into force in January 2026. On 23 June 2026 the Council of Ministers approved its implementing regulations and endorsed the zones in which non-Saudis may own property.',
                        'The Real Estate General Authority (REGA) runs the electronic platform through which non-Saudi owners, and Saudi companies with foreign shareholders, register.'
                    ],
                    cite: [1, 2]
                },
                {
                    eyebrow: 'Who can own what',
                    h: 'Rules differ for individuals and companies',
                    list: [
                        'Non-Saudi individuals and foreign entities may own property within the zones designated by the Council of Ministers.',
                        'Saudi companies with foreign shareholders that are not listed may own property needed for their activity, including outside the designated zones, subject to conditions.',
                        'Makkah and Madinah remain restricted, with only narrow exceptions.',
                        'A foreign company with no presence in the Kingdom must first register with the Ministry of Investment through the Invest Saudi platform to obtain a unified number.'
                    ],
                    cite: [1, 3, 4]
                },
                {
                    eyebrow: 'Costs',
                    h: 'Check fees before you budget',
                    p: [
                        'Purchases attract real estate transaction tax, and the regulations add a fee on transactions involving non-Saudis. Published summaries describe these fees differently, and they can vary by city, so confirm the current rates for your property before you commit.'
                    ],
                    cite: [1, 2]
                },
                {
                    eyebrow: 'How we help',
                    h: 'Where BizPath fits',
                    p: [
                        'We check whether your company and property fall within the rules, complete the MISA and REGA registrations, and coordinate with your lawyers and agents on the purchase — or set up the Saudi company that will hold the property.'
                    ]
                }
            ],
            sources: [
                { label: 'National Law Review — Saudi Arabia publishes implementing regulations to the Foreign Ownership of Real Estate Law', url: 'https://natlawreview.com/article/kingdom-saudi-arabia-publishes-implementing-regulations-foreign-ownership-real' },
                { label: 'Al Tamimi & Company — Saudi Arabia opens its real estate market to foreign ownership', url: 'https://www.tamimi.com/news/saudi-arabia-opens-its-real-estate-market-to-foreign-ownership/' },
                { label: 'Gulf News — Saudi Arabia sets new rules for foreign companies seeking property ownership', url: 'https://gulfnews.com/world/gulf/saudi/saudi-arabia-sets-new-rules-for-foreign-companies-seeking-property-ownership-1.500565382' },
                { label: 'JLL — Saudi Arabia: foreign ownership legislation goes live', url: 'https://www.jll.com/en-sa/insights/saudi-arabia-foreign-ownership-legislation-goes-live' }
            ]
        }
    }
};

export default withPublicationDates(content, 'date', NEWS_PUBLICATION_DATES);
