// English copy for the resource library. Loaded on demand (see ../lazyContent.js).
// Articles are general information and stay deliberately careful about figures that change.

import additionalArticles from './resources-more.en.js';
import { makePlaybookArticles } from './playbook-catalog.js';
import playbookFaqs from './playbook-faqs.en.js';
import market from './playbook/market.en.js';
import company from './playbook/company.en.js';
import finance from './playbook/finance.en.js';
import compliance from './playbook/compliance.en.js';
import people from './playbook/people.en.js';
import sales from './playbook/sales.en.js';

export default {
    page: {
        meta: {
            title: 'Article library',
            description:
                'Browse BizPath guides and news on company formation, licensing, finance, and operations across our international markets.'
        },
        hero: {
            eyebrow: 'Articles',
            title: 'Guides and *news*.',
            lead: 'Practical business guides and regulatory news from Saudi Arabia and our other markets.'
        },
        all: 'All articles',
        filterLabel: 'Filter by topic',
        search: 'Search articles',
        loadMore: 'Show more articles',
        empty: 'No articles match your search.',
        results: '{count} articles',
        showAll: 'Show all',
        showFewer: 'Show fewer',
        featured: 'Featured',
        minRead: 'min read',
        updated: 'Updated',
        read: 'Read the article',
        contents: 'On this page',
        keyPoints: 'Key points',
        sources: 'Official references',
        related: 'Services for this topic',
        more: 'More from the library',
        back: 'All resources'
    },

    categories: {
        opportunities: 'Opportunities',
        setup: 'Business setup',
        licensing: 'Licensing',
        tax: 'Tax and zakat',
        compliance: 'Compliance',
        people: 'People and HR'
    },

    types: { guide: 'Guide', explainer: 'Explainer', brief: 'Brief' },

    articles: {
        ...additionalArticles,
        ...makePlaybookArticles({ ...market, ...company, ...finance, ...compliance, ...people, ...sales }, playbookFaqs),
        'foreign-ownership-saudi-arabia': {
            title: '100% foreign ownership in Saudi Arabia: what is possible and what to check',
            description: 'Many activities in Saudi Arabia now allow full foreign ownership. How it works, where the limits are, and what to check before you choose a structure.',
            category: 'setup',
            type: 'explainer',
            updated: '2026-11-30',
            featured: true,
            keyPoints: [
                'Many activities allow full foreign ownership with an investment licence from the Ministry of Investment.',
                'A short list of activities remains closed to foreign investment, and some carry extra conditions.',
                'Arrangements that hide real foreign ownership behind a Saudi name are prohibited.',
                'Ownership affects tax: foreign-owned shares are generally subject to income tax rather than zakat.'
            ],
            sections: [
                {
                    h: 'How foreign ownership works',
                    p: [
                        'For a long time, foreign investors in Saudi Arabia commonly needed a Saudi partner. Successive reforms — accelerated under Vision 2030 — have opened most of the economy to full foreign ownership. Today, the starting point for a foreign investor is an investment licence from the Ministry of Investment (MISA), which records the investor and the activities the Saudi entity will carry out.',
                        'With that licence, a foreign company or individual can own 100% of a Saudi limited liability company, a joint stock company or a simplified joint stock company, or open a branch of a foreign company, across a wide range of activities.'
                    ]
                },
                {
                    h: 'Where the limits are',
                    p: [
                        'The government maintains a list of activities excluded from foreign investment, and it changes from time to time. Other activities are open but carry conditions — for example minimum capital, approval from a sector regulator, a track record, or partnership requirements in certain professions.',
                        'Because the rules attach to the activity, the first practical step is to map what your Saudi entity will actually do to the activity classifications used by the authorities. Two businesses that sound alike can fall into different categories with different rules.'
                    ]
                },
                {
                    h: 'Ownership and tax',
                    p: ['Ownership also shapes how a company is taxed. Broadly, the share of a company owned by Saudi and other GCC shareholders is subject to zakat, while the share owned by other foreign shareholders is subject to corporate income tax. A fully foreign-owned company is therefore generally an income tax payer, and a company with mixed ownership may pay both.']
                },
                {
                    h: 'What to avoid',
                    p: ['Structures in which a Saudi national or company holds a business on paper for a foreign owner — known as commercial concealment, or tasattur — are prohibited and heavily penalised. If an activity genuinely requires Saudi participation, the partnership should be real, documented and reflected in the company’s records.']
                },
                {
                    h: 'What to check before you commit',
                    p: ['A short checklist:'],
                    list: [
                        'Which activity classifications match what your Saudi entity will do',
                        'Whether any of them is restricted or carries extra conditions',
                        'Which legal form suits your plans — LLC, simplified joint stock company, joint stock company or branch',
                        'Which documents the investor will need, and how they will be certified',
                        'How the ownership structure affects zakat and tax'
                    ]
                }
            ],
            services: ['company-formation', 'market-entry-consulting', 'saudi-partners']
        },

        'misa-licence-costs': {
            title: 'MISA licence costs: what to budget for when setting up in Saudi Arabia',
            description: 'The investment licence fee is only one line in a setup budget. The government, operating and professional costs to plan for — and why figures should always be confirmed at the time.',
            category: 'licensing',
            type: 'brief',
            updated: '2026-11-30',
            keyPoints: [
                'Government fees for the investment licence have changed over time, including periods of waivers.',
                'The licence is one of several government costs: registration, memberships, municipal licences and visas add up.',
                'Recurring costs — the expatriate levy, iqama renewals, GOSI and rent — often outweigh one-off fees.',
                'Always confirm current fees before you commit; we set them out in every proposal.'
            ],
            sections: [
                {
                    h: 'Why there is no single number',
                    p: [
                        'Ask what a MISA licence costs and you will find several different answers. That is partly because government fees have been revised over the years — sometimes with temporary waivers for new investors — and partly because the licence is only one of many costs involved in setting up and running a Saudi company.',
                        'A realistic budget separates one-off setup costs from recurring operating costs, and government fees from professional fees.'
                    ]
                },
                {
                    h: 'One-off setup costs',
                    p: ['Typical items include:'],
                    list: [
                        'Investment licence fees and any first-year subscription',
                        'Commercial registration and publication of the articles of association',
                        'Chamber of Commerce membership',
                        'Certification and translation of the investor’s documents',
                        'Municipal and, where relevant, civil defence licences for the premises',
                        'Initial visa and work permit fees for the first employees',
                        'Professional fees for preparing and managing the setup'
                    ]
                },
                {
                    h: 'Recurring costs',
                    p: [
                        'Once the company is operating, recurring costs usually matter more than setup fees. They include annual renewals of licences and memberships, office rent, the monthly expatriate levy for foreign employees and their dependants, iqama and work permit renewals, GOSI contributions, accounting and audit, and zakat or tax.',
                        'Hiring plans drive many of these costs. A company with a small team of expatriate managers has a very different cost profile from one employing dozens of staff.'
                    ]
                },
                {
                    h: 'Capital',
                    p: ['Some activities carry minimum capital requirements, and banks and authorities expect a company to be adequately funded for its plans. Capital is not a fee — it remains the company’s money — but it needs to be planned and, in some cases, evidenced.']
                },
                {
                    h: 'How we approach it',
                    p: ['Before you commit, we prepare a written proposal that sets out the current government fees for your structure, the recurring costs your hiring plan implies and our own fees, so the budget reflects your case rather than a generic figure.']
                }
            ],
            services: ['company-formation', 'market-entry-consulting', 'licences-registrations']
        },

        'commercial-registration-saudi-arabia': {
            title: 'Commercial registration in Saudi Arabia: what it is and what it unlocks',
            description: 'The commercial registration is a company’s legal identity in the Kingdom. How it follows the investment licence, what it unlocks and how to keep it in good order.',
            category: 'licensing',
            type: 'guide',
            updated: '2026-11-30',
            keyPoints: [
                'Commercial registration with the Ministry of Commerce gives the company its legal identity in the Kingdom.',
                'For foreign investors, it follows the investment licence and builds on it.',
                'Banking, tax registration, labour services and visas all depend on it.',
                'Recent reforms changed how the register works, so annual obligations should be checked against current rules.'
            ],
            sections: [
                {
                    h: 'What commercial registration is',
                    p: ['Commercial registration is the entry of a business in the commercial register kept by the Ministry of Commerce. It records the company’s name, legal form, capital, activities, owners and managers, and gives the company a registration number that identifies it in dealings with authorities, banks and customers.']
                },
                {
                    h: 'Where it fits in the setup',
                    p: ['For a foreign-owned company, the sequence usually runs: investment licence from the Ministry of Investment, then commercial registration and publication of the articles of association, then Chamber of Commerce membership. Much of this now happens through integrated platforms such as the Saudi Business Center, but each step still depends on the one before.']
                },
                {
                    h: 'What it unlocks',
                    p: ['Once the registration is issued, the company can move on to:'],
                    list: [
                        'Opening a corporate bank account',
                        'Registering with ZATCA for zakat, tax and VAT',
                        'Registering its National Address',
                        'Setting up accounts on Qiwa, GOSI and Muqeem',
                        'Applying for visas and work permits',
                        'Signing contracts and issuing invoices in its own name'
                    ]
                },
                {
                    h: 'Keeping it in good order',
                    p: [
                        'The register must reflect the company as it really is. Changes to managers, shareholders, capital, activities or address need to be recorded, and the company must keep its details current. Recent reforms to the commercial register — including a single registration covering the whole Kingdom and annual confirmation of a company’s details — changed some long-standing practices, so obligations should be checked against the rules in force.',
                        'Out-of-date records cause practical problems: banks, government platforms and tender portals all check the register.'
                    ]
                }
            ],
            services: ['licences-registrations', 'company-formation', 'gro-pro-services']
        },

        'corporate-bank-account-saudi-arabia': {
            title: 'Opening a corporate bank account in Saudi Arabia',
            description: 'What Saudi banks typically ask for, why opening an account takes time, and how to prepare so your new company is not left waiting.',
            category: 'setup',
            type: 'guide',
            updated: '2026-11-30',
            keyPoints: [
                'A bank account usually comes after commercial registration and the National Address.',
                'Banks want to see the company’s documents, its owners and its signatories — often at least one resident in the Kingdom.',
                'Clear answers on ownership, business model and source of funds avoid most delays.',
                'Approval is always the bank’s decision.'
            ],
            sections: [
                {
                    h: 'When you can apply',
                    p: ['Saudi banks generally open accounts for companies once they have a commercial registration, published articles of association and a registered National Address. In practice, the account is one of the last steps of setup — and one of the most important, because capital, salaries and supplier payments all depend on it.']
                },
                {
                    h: 'What banks typically ask for',
                    p: ['Requirements vary between banks, but expect to provide:'],
                    list: [
                        'The commercial registration and articles of association',
                        'The investment licence, for foreign-owned companies',
                        'Proof of the National Address',
                        'A resolution or authorisation naming the account signatories',
                        'Identity documents for the signatories — banks often expect at least one to be resident in the Kingdom',
                        'Documents identifying the ultimate beneficial owners, and sometimes the parent company’s financial statements',
                        'A description of the business, expected transactions and source of funds'
                    ]
                },
                {
                    h: 'Why it takes time',
                    p: ['Banks carry out know-your-customer and anti-money-laundering checks on the company and the people behind it. For a foreign-owned company, that can mean reviewing a group structure across several countries. Missing documents, unclear ownership, or a signatory who has not yet received residency are the most common causes of delay.']
                },
                {
                    h: 'How to prepare',
                    p: ['Plan the account from the start of the setup: decide who the signatories will be and whether they will be resident, prepare a short, consistent description of the business and its expected flows, and keep group documents certified and up to date. We help assemble the file and support you through the bank’s questions — but the decision always rests with the bank.']
                }
            ],
            services: ['banking-payments', 'company-formation', 'work-visas']
        },

        'gosi-registration-saudi-arabia': {
            title: 'GOSI registration: social insurance for employers in Saudi Arabia',
            description: 'How employer registration with the General Organization for Social Insurance works, who is covered, and how contributions are calculated and paid.',
            category: 'people',
            type: 'explainer',
            updated: '2026-11-30',
            keyPoints: [
                'Every employer must register with GOSI and register its employees.',
                'Contributions differ for Saudi and non-Saudi employees.',
                'Contributions are calculated on wages and paid monthly.',
                'GOSI data links to Qiwa, wage protection and Saudization — keep it consistent.'
            ],
            sections: [
                {
                    h: 'What GOSI is',
                    p: ['The General Organization for Social Insurance (GOSI) runs the Kingdom’s social insurance system for private-sector employees. Employers register with GOSI once they start employing staff, register each employee and pay monthly contributions.']
                },
                {
                    h: 'Who is covered, and how',
                    p: ['Coverage differs by nationality. Saudi employees are covered for pensions, occupational hazards and unemployment insurance, with contributions shared between employer and employee. For non-Saudi employees, the employer pays an occupational hazards contribution. A new Social Insurance Law that took effect in 2024 introduced changes for Saudi employees joining the system, phased in over time, so current rates should always be checked.']
                },
                {
                    h: 'How contributions are calculated',
                    p: ['Contributions are calculated on the employee’s contributory wage — generally basic salary plus housing allowance, within set limits — and paid monthly. The figures held by GOSI should match the employment contract on Qiwa and the salary actually paid through the wage protection system.']
                },
                {
                    h: 'Why consistency matters',
                    p: ['GOSI registrations feed into other systems: Saudization under Nitaqat counts Saudi employees registered with GOSI, government services check that contributions are paid, and many tenders ask for a GOSI certificate. Mismatched data between GOSI, Qiwa and payroll is a common cause of blocked transactions.']
                },
                {
                    h: 'Practical steps',
                    p: ['For a new employer:'],
                    list: [
                        'Register the company with GOSI once it has employees',
                        'Register each employee promptly when they join, and deregister them when they leave',
                        'Pay contributions monthly and reconcile them with payroll',
                        'Keep wages consistent across GOSI, Qiwa and wage protection files'
                    ]
                }
            ],
            services: ['payroll-hr', 'gro-pro-services', 'work-visas']
        },

        'saudization-nitaqat': {
            title: 'Saudization and Nitaqat: what foreign companies need to know before hiring',
            description: 'How the Nitaqat programme measures Saudization, how your band affects visas and government services, and how to plan a compliant hiring strategy.',
            category: 'compliance',
            type: 'guide',
            updated: '2026-11-30',
            keyPoints: [
                'Nitaqat measures the share of Saudi nationals in a company’s workforce.',
                'Required levels vary by activity and company size.',
                'A company’s band affects visas, work permit renewals and other services.',
                'Plan Saudi hiring alongside expatriate hiring from the start.'
            ],
            sections: [
                {
                    h: 'What Saudization is',
                    p: ['Saudization — the localisation of jobs for Saudi nationals — is a long-standing policy to increase private-sector employment of Saudis. Its main tool is Nitaqat, a programme run by the Ministry of Human Resources and Social Development that measures each company’s Saudization rate and places it in a band.']
                },
                {
                    h: 'How Nitaqat works',
                    p: [
                        'Each company is classified by its economic activity and size. For that classification, Nitaqat sets the Saudization rates that correspond to each band, from red at the bottom to platinum at the top, with green bands in between. The rate is calculated from employees registered with GOSI, and some categories of employee may count differently.',
                        'The programme is updated from time to time, and some professions and activities have specific localisation requirements in addition to the overall rate.'
                    ]
                },
                {
                    h: 'Why your band matters',
                    p: ['A company’s band affects what it can do. Companies in higher bands have easier access to services such as new work visas, profession changes and transfers. Companies in the red band can find services restricted, including renewing work permits for existing expatriate staff.']
                },
                {
                    h: 'Planning for a new company',
                    p: [
                        'Very small and newly established companies may be treated differently for a period, but obligations arrive quickly as the team grows. The hiring plan for a new Saudi entity should include Saudi hires from the outset — because it is required, and because Saudi talent in many fields is strong and growing.',
                        'A few practical points:'
                    ],
                    list: [
                        'Know your activity classification and the rate it requires',
                        'Plan Saudi and expatriate hiring together',
                        'Register every employee with GOSI and keep contracts current on Qiwa',
                        'Watch for profession-specific localisation rules in your sector'
                    ]
                }
            ],
            services: ['payroll-hr', 'work-visas', 'gro-pro-services']
        },

        'zakat-tax-saudi-arabia': {
            title: 'Saudi Arabia corporate income tax, zakat and VAT: rates and how they apply',
            description: 'The 20% corporate income tax rate for foreign shareholders, zakat for Saudi and GCC shareholders, 15% VAT, withholding tax and e-invoicing — and how company ownership decides which applies.',
            category: 'tax',
            type: 'explainer',
            updated: '2026-11-30',
            keyPoints: [
                'Ownership decides whether a company pays zakat, corporate income tax or both.',
                'VAT applies to most supplies once a company passes the registration threshold.',
                'Payments to non-residents can be subject to withholding tax.',
                'E-invoicing (Fatoora) is being rolled out to businesses in phases.'
            ],
            sections: [
                {
                    h: 'Zakat or income tax?',
                    p: [
                        'Saudi Arabia taxes companies according to who owns them. Broadly, the share of a company owned by Saudi and other GCC shareholders is subject to zakat, calculated on the company’s zakat base. The share owned by other foreign shareholders is subject to corporate income tax on its profits, at a standard rate of 20%. A company with mixed ownership may pay both, in proportion to its shareholders.',
                        'Rates, bases and rules are set by law and ZATCA regulations, and they can change.'
                    ]
                },
                {
                    h: 'VAT',
                    p: ['VAT applies to most goods and services supplied in the Kingdom, at a standard rate of 15%. Registration is mandatory once taxable supplies pass the registration threshold, and voluntary registration is possible below it. Returns are filed monthly or quarterly, depending on turnover.']
                },
                {
                    h: 'Withholding tax',
                    p: ['Payments from a Saudi company to non-residents — such as service fees, royalties, interest and dividends — can be subject to withholding tax, which the Saudi payer deducts and pays to ZATCA. Rates depend on the type of payment and may be reduced under a tax treaty.']
                },
                {
                    h: 'E-invoicing',
                    p: ['Under ZATCA’s e-invoicing programme, known as Fatoora, businesses must issue electronic invoices in a prescribed format. A later phase requires invoicing systems to be integrated with ZATCA’s platform, rolled out to businesses in waves.']
                },
                {
                    h: 'Annual obligations',
                    p: ['A typical foreign-owned company will:'],
                    list: [
                        'Register with ZATCA for zakat, income tax and VAT, as they apply',
                        'File VAT returns monthly or quarterly',
                        'File the annual zakat and income tax return with audited financial statements',
                        'File withholding tax returns for payments to non-residents',
                        'Keep invoices and records in the required form'
                    ]
                }
            ],
            services: ['zakat-tax', 'accounting', 'corporate-structuring']
        },

        'vendor-registration-saudi-arabia': {
            title: 'Vendor registration with major Saudi buyers: Aramco, SABIC, giga-projects and government',
            description: 'How supplier registration and prequalification work with the Kingdom’s largest buyers, what they look for, and how local content affects your chances.',
            category: 'opportunities',
            type: 'guide',
            updated: '2026-11-30',
            featured: true,
            keyPoints: [
                'Major buyers only invite registered, prequalified suppliers to tender.',
                'Each buyer runs its own registration, often by product or service category.',
                'A Saudi entity, valid certificates and a strong local-content position all help.',
                'Government entities buy through the Etimad platform.'
            ],
            sections: [
                {
                    h: 'Why registration comes first',
                    p: ['The Kingdom’s largest buyers — national companies such as Aramco and SABIC, the giga-projects and government entities — do not usually take bids from unknown suppliers. They keep lists of registered and prequalified vendors and invite those vendors to tender. For a supplier, registration is the door to the opportunity.']
                },
                {
                    h: 'How it typically works',
                    p: ['The details differ by buyer, but the path usually looks like this:'],
                    list: [
                        'Choose the buyers and the product or service categories you want to supply',
                        'Register on each buyer’s supplier portal with your company details and documents',
                        'Complete prequalification for your categories — capabilities, experience, quality, health and safety, and finances',
                        'Respond to clarifications, audits or site visits where required',
                        'Keep your profile, certificates and documents current once approved'
                    ]
                },
                {
                    h: 'What buyers look for',
                    p: ['Expect requests for your commercial registration; zakat, VAT, GOSI and Saudization certificates; financial statements; references for similar work; and quality and safety management systems — often ISO-certified. Many categories effectively require a Saudi entity.']
                },
                {
                    h: 'Local content',
                    p: ['Local content has become a major factor. Programmes such as Aramco’s in-Kingdom total value add (IKTVA) and the national local content and government procurement rules measure how much value a supplier creates in the Kingdom — through Saudi employees, local spending, manufacturing and training — and can influence how bids are evaluated.']
                },
                {
                    h: 'Government procurement',
                    p: ['Government entities publish tenders and award contracts through Etimad, the government procurement platform. Registering there, and keeping your company’s government certificates valid, is the starting point for public-sector work.']
                }
            ],
            services: ['vendor-registration', 'iso-certification', 'company-formation']
        },

        'expo-2030-riyadh': {
            title: 'Expo 2030 Riyadh: what it means for foreign businesses',
            description: 'Riyadh will host World Expo 2030. Why it matters for contractors, suppliers and service providers, and how to position your business early.',
            category: 'opportunities',
            type: 'explainer',
            updated: '2026-11-30',
            featured: true,
            keyPoints: [
                'Riyadh will host World Expo 2030, planned to run from October 2030 to March 2031.',
                'Preparation is driving demand in construction, hospitality, transport, technology and services.',
                'Most opportunities flow through vendor registration and prequalification.',
                'Companies that set up early are better placed to compete.'
            ],
            sections: [
                {
                    h: 'The event',
                    p: ['In November 2023, Riyadh was selected to host World Expo 2030. The six-month event, planned from October 2030 to March 2031, is expected to bring participating countries, organisations and millions of visits to the capital, with a dedicated Expo site and the infrastructure to support it.']
                },
                {
                    h: 'Where the opportunities are',
                    p: ['An event of this scale creates demand across many supply chains, including:'],
                    list: [
                        'Construction, engineering and project management',
                        'Hospitality, food and beverage, and events',
                        'Transport, logistics and mobility',
                        'Technology, security and smart-city services',
                        'Facilities management and maintenance',
                        'Professional, creative and marketing services'
                    ]
                },
                {
                    h: 'How work is awarded',
                    p: ['Opportunities will flow through the Expo organisers, government entities and the developers, contractors and operators working for them. Most will require registration and prequalification, and many will favour suppliers with a Saudi presence and strong local content.']
                },
                {
                    h: 'Positioning early',
                    p: ['Large programmes award early packages years before the event itself. Companies that already have a licensed Saudi entity, valid certificates and supplier registrations can respond when opportunities appear; those that start setting up after a tender is published often find the timeline too short.']
                }
            ],
            services: ['market-entry-consulting', 'vendor-registration', 'company-formation']
        },

        'fifa-world-cup-2034': {
            title: 'The 2034 FIFA World Cup in Saudi Arabia: the case for entering now',
            description: 'Saudi Arabia will host the 2034 FIFA World Cup. What the tournament and its preparation mean for foreign businesses, and why timing matters.',
            category: 'opportunities',
            type: 'explainer',
            updated: '2026-11-30',
            keyPoints: [
                'FIFA confirmed Saudi Arabia as host of the 2034 World Cup in December 2024.',
                'Preparation spans stadiums, transport, hospitality and city infrastructure in several host cities.',
                'Demand will reach construction, services, technology, tourism and sport.',
                'Opportunities favour suppliers already registered and present in the Kingdom.'
            ],
            sections: [
                {
                    h: 'The tournament',
                    p: ['In December 2024, FIFA confirmed Saudi Arabia as host of the 2034 World Cup. Matches are planned across several host cities, including Riyadh and Jeddah, with new and redeveloped stadiums and supporting infrastructure.']
                },
                {
                    h: 'A decade of preparation',
                    p: ['The tournament sits alongside Expo 2030 and the wider Vision 2030 programme, so many investments overlap: airports, transport links, hotels, entertainment venues and city services. For suppliers, that means a long pipeline of work rather than a single peak.']
                },
                {
                    h: 'Sectors to watch',
                    p: ['Demand is likely to be strongest in:'],
                    list: [
                        'Stadium and venue construction, engineering and fit-out',
                        'Hospitality, tourism and event services',
                        'Transport, logistics and crowd management',
                        'Security, technology and broadcasting',
                        'Sports services, training and academies',
                        'Facilities management and sustainability services'
                    ]
                },
                {
                    h: 'Why timing matters',
                    p: ['As with other major programmes, buyers will rely on registered, prequalified suppliers — and the earliest packages are awarded years ahead. A licensed Saudi entity, the right certifications and a local-content plan put you in a position to compete when tenders open.']
                }
            ],
            services: ['market-entry-consulting', 'vendor-registration', 'iso-certification']
        },

        'setup-company-saudi-arabia': {
            title: 'Setting up a company in Saudi Arabia: a step-by-step guide for foreign investors',
            description: 'How to form a Saudi company as a foreign investor — from the investment licence through commercial registration, banking and operating registrations, with what to prepare at each stage.',
            category: 'setup',
            type: 'guide',
            updated: '2026-12-03',
            featured: true,
            keyPoints: [
                'The process starts with an investment licence from the Ministry of Investment (MISA), not commercial registration.',
                'Most foreign investors form a limited liability company; a branch of a foreign company is an alternative for certain structures.',
                'After commercial registration, the company still needs bank accounts, ZATCA registration and labour platform registrations before it can operate.',
                'A complete investor file and clear activity scope give the fastest results; missing or unclear documents are the most common cause of delay.'
            ],
            sections: [
                {
                    h: 'The right starting point',
                    p: ['Company formation in Saudi Arabia has a fixed sequence. A foreign investor cannot go straight to the Ministry of Commerce for a commercial registration — the investment licence from the Ministry of Investment (MISA) comes first. Only once that is in hand does the registration sequence open up. Understanding the order prevents wasted effort and avoids the most common early mistake.']
                },
                {
                    h: 'Step 1 — Investment licence from MISA',
                    p: [
                        'MISA reviews the investor and the proposed activities. The licence records who the investor is, the legal form of the Saudi entity, and what the entity is permitted to do. For a corporate investor, that typically means providing certified and legalised corporate documents, a track record or financial evidence, and a description of the planned activities.',
                        'Activities are classified under a Saudi classification system, and some carry additional conditions — minimum capital, sector regulator approval or a local partner. Mapping your planned business to the right activity codes before applying saves significant time.'
                    ]
                },
                {
                    h: 'Step 2 — Commercial registration',
                    p: ['With the investment licence, the company moves to the Ministry of Commerce to register its commercial registration (CR) and publish its articles of association. The CR records the company name, legal form, capital, registered activities, shareholders and managers. It is the company\'s legal identity in the Kingdom — everything else depends on it. Chamber of Commerce membership follows registration and is required to access a range of government services.']
                },
                {
                    h: 'Step 3 — National Address and corporate bank account',
                    p: [
                        'The company must register a National Address — Saudi Arabia\'s system of standardised addresses — before opening a bank account. Banks then require the CR, the articles of association, the investment licence, the National Address, and information about the ultimate beneficial owners and signatories.',
                        'At least one signatory is typically expected to be resident in Saudi Arabia, and banks conduct know-your-customer checks on the company and the individuals behind it. Plan the account from the start: banking is frequently the step that takes longest.'
                    ]
                },
                {
                    h: 'Step 4 — ZATCA registrations',
                    p: ['Once the CR is issued, the company registers with the Zakat, Tax and Customs Authority (ZATCA) for its applicable obligations. For a fully foreign-owned company that means corporate income tax registration. If taxable supplies are expected to exceed the VAT registration threshold, VAT registration follows. Companies with employees need to understand their withholding tax obligations for payments to non-residents from the start.']
                },
                {
                    h: 'Step 5 — Labour and social insurance platforms',
                    p: ['Operating a company in Saudi Arabia means registering on a cluster of government platforms: Qiwa for employment contracts and work permits; GOSI for social insurance contributions; Muqeem for tracking expatriate employees\' iqama and travel; and Absher for Business for a range of government services. Each platform serves a different function, but they are linked — data inconsistencies between them cause blocked transactions.']
                },
                {
                    h: 'What comes after setup',
                    p: ['Most companies also need a municipal licence for their premises before they can receive staff or clients there. Some activities require a sector regulator licence — such as from the Saudi Food and Drug Authority, the Communications and Space Commission, or a financial regulator. Nitaqat Saudization obligations arrive as the team grows. The setup sequence gets the company legal; these additional steps make it operational.'],
                    list: [
                        'Premises and civil defence licence from the municipality',
                        'Sector-specific licences for regulated activities',
                        'Saudization planning and GOSI registration for all employees',
                        'Wage Protection System (WPS) enrolment once payroll starts'
                    ]
                }
            ],
            services: ['company-formation', 'market-entry-consulting', 'licences-registrations']
        },

        'saudi-arabia-special-economic-zones': {
            title: 'Saudi Arabia special economic zones: what each zone offers and how to enter',
            description: 'Saudi Arabia\'s special economic zones offer reduced tax rates, customs exemptions and flexible rules for qualifying businesses. An overview of KAEC, Jazan, Ras Al-Khair, the cloud computing zone and how they compare to a mainland company.',
            category: 'opportunities',
            type: 'guide',
            updated: '2026-12-03',
            featured: true,
            keyPoints: [
                'Saudi Arabia\'s Special Economic Zones Authority (SEZA) oversees a set of zones with their own tax, customs and operational rules.',
                'Key zones include KAEC, Jazan, Ras Al-Khair and the Cloud Computing SEZ — each targeting different sectors.',
                'SEZ entities typically benefit from a 5% flat corporate income tax rate and customs duty exemptions on imports used in production.',
                'NEOM operates under its own authority and is not a traditional SEZ, though it offers a distinct regulatory environment.'
            ],
            sections: [
                {
                    h: 'What SEZs offer',
                    p: [
                        'Saudi Arabia established its Special Economic Zones Authority (SEZA) to create designated areas with investment conditions different from the mainland. The core benefits for qualifying entities within these zones typically include a 5% flat corporate income tax rate (compared to 20% for foreign shareholders on the mainland), customs duty exemptions on goods imported for use in zone activities, and streamlined licensing.',
                        'As with any zone structure, the benefits attach to the entity inside the zone, and moving goods or services between the zone and the Saudi mainland triggers customs and tax consequences. The right structure depends on what the business actually does and where its customers are.'
                    ]
                },
                {
                    h: 'King Abdullah Economic City (KAEC)',
                    p: ['KAEC, located on the Red Sea coast north of Jeddah, is Saudi Arabia\'s most established special economic zone. It has a functioning industrial valley, a seaport, logistics facilities and a growing residential community. It is best suited to light manufacturing, logistics, distribution and businesses that benefit from port access. The zone has its own Saudi Ports Authority terminal and direct access to global shipping lanes.']
                },
                {
                    h: 'Jazan Special Economic Zone',
                    p: ['The Jazan zone in the southwest focuses on downstream industries — particularly metals, food processing and chemicals. It is linked to the Jazan City for Primary and Downstream Industries and the adjacent power and desalination infrastructure. Companies processing or manufacturing from imported commodities, or serving the regional agri-food market, are the primary target.']
                },
                {
                    h: 'Ras Al-Khair Special Economic Zone',
                    p: ['Ras Al-Khair on the Arabian Gulf coast is focused on mining downstream and maritime industries. It sits adjacent to the Ras Al-Khair Industrial City and benefits from proximity to phosphate and bauxite mining operations and to the King Fahd Industrial Port. It is designed for companies that process minerals or manufacture using them.']
                },
                {
                    h: 'Cloud Computing Special Economic Zone',
                    p: ['Saudi Arabia has established a dedicated SEZ for cloud computing infrastructure, intended to attract global technology companies to build data centres and deliver cloud services inside the Kingdom. This responds to data localisation rules and the digital infrastructure requirements of Saudi Vision 2030. The zone offers an environment designed specifically for hyperscalers and cloud service providers.']
                },
                {
                    h: 'NEOM',
                    p: ['NEOM is not a traditional SEZ. It is a development zone established under its own authority and operating framework, with its own planning, permitting and investment rules. It encompasses several sub-projects — The Line, Oxagon, Trojena, Sindalah and others. For businesses, the main routes in are as a direct investor, as a supplier to NEOM\'s procurement pipeline, or through vendor registration with NEOM\'s contracting entities.']
                },
                {
                    h: 'SEZ or mainland company?',
                    p: ['A mainland company can operate anywhere in the Kingdom and supply both government and private customers without customs complications. An SEZ entity carries lower tax rates and customs advantages but is better suited to businesses with a clear physical footprint inside the zone — manufacturing, logistics, data infrastructure — rather than service businesses whose clients are spread across the country.'],
                    list: [
                        'Who are your customers, and where are they?',
                        'Does your activity benefit from port access, industrial infrastructure or specific zone facilities?',
                        'How much of your production or service delivery happens inside the zone vs. the broader Kingdom?',
                        'What is the tax difference after considering compliance and zone-specific operating costs?'
                    ]
                }
            ],
            services: ['market-entry-consulting', 'company-formation', 'corporate-structuring']
        },

        'vision-2030-investment-sectors': {
            title: 'Vision 2030 investment sectors: where Saudi Arabia is open to foreign business',
            description: 'The sectors Saudi Arabia is developing under Vision 2030, the government programmes behind each one, and what foreign companies need to understand before entering.',
            category: 'opportunities',
            type: 'explainer',
            updated: '2026-12-03',
            featured: true,
            keyPoints: [
                'Vision 2030 is diversifying Saudi Arabia\'s economy away from oil dependency across a broad set of sectors.',
                'Each sector has one or more government programmes, development companies or sector regulators setting the direction.',
                'Foreign companies enter through a combination of a Saudi entity, vendor registration and, in regulated sectors, a sector licence.',
                'The pipeline of projects is long — companies that position early have a structural advantage over late entrants.'
            ],
            sections: [
                {
                    h: 'The context',
                    p: ['Vision 2030 is Saudi Arabia\'s national transformation programme, launched in 2016, to reduce dependence on oil revenues, create private-sector employment for Saudis and improve quality of life in the Kingdom. The practical effect for foreign businesses is a sustained, government-funded opening of sectors that were previously closed, underdeveloped or dominated by state entities. The scale of spending is large: the Saudi government budget runs above SAR 1.3 trillion a year, and many Vision 2030 programmes run on multi-year commitments.']
                },
                {
                    h: 'Tourism and hospitality',
                    p: ['Saudi Arabia is investing heavily to build an international tourism industry from a low base. The major programmes — the Red Sea Project (Amaala and Red Sea resorts), AlUla, Diriyah Gate in Riyadh, and NEOM\'s leisure and sport ambitions — are creating demand for hotels, food and beverage, tour operators, entertainment, transport and related services. The government has set a target of attracting 150 million visits per year by 2030, up from under 20 million a few years ago.']
                },
                {
                    h: 'Entertainment and sport',
                    p: ['The Saudi Entertainment Authority has opened the sector to live events, theme parks, cinemas, gaming and esport. High-profile investments in golf, football, boxing and Formula 1 are part of a broader sports economy build-out that extends to sport academies, fitness facilities and sports technology. This sector has a mix of government-driven demand (mega-events, national teams) and emerging private consumer demand.']
                },
                {
                    h: 'Healthcare and life sciences',
                    p: ['Healthcare is one of the largest government expenditure items, with a parallel push to build local manufacturing, clinical research and digital health capacity. The National Biotechnology Strategy and the ambition to increase local pharmaceutical manufacturing create entry points for companies in medical devices, pharma, digital health and clinical services. The sector is regulated by the Saudi Food and Drug Authority and the Ministry of Health.']
                },
                {
                    h: 'Technology and digital',
                    p: ['Saudi Arabia has launched a National Digital Infrastructure programme, is investing in cloud computing, artificial intelligence and smart city technologies through the Smart Cities Programme and NEOM, and is an active buyer of enterprise software, cybersecurity services and IT infrastructure. The Communications and Space Commission is the primary sector regulator. Data localisation requirements make a Saudi presence increasingly important for technology companies serving Saudi clients.']
                },
                {
                    h: 'Logistics and manufacturing',
                    p: ['Saudi Arabia\'s location between Asia, Africa and Europe makes it a natural logistics hub. King Salman Energy Park (SPARK), the King Abdullah Logistics Zone, Jeddah Islamic Port and King Abdullah Port are part of an integrated logistics strategy. The National Industrial Development and Logistics Programme aims to increase the share of manufacturing in the economy and attract companies to produce in the Kingdom — including for export.']
                },
                {
                    h: 'What to check before entering',
                    p: ['Each sector has its own regulatory authority, its own licence requirements and its own Saudization rules — often more demanding than the baseline Nitaqat rate. A foreign company entering a regulated sector needs both a MISA investment licence and a sector-specific licence, and may face minimum capital or experience requirements specific to that sector. The investment opportunity and the regulatory path should be mapped together before committing.']
                }
            ],
            services: ['market-entry-consulting', 'licences-registrations', 'company-formation']
        },

        'saudi-premium-residency': {
            title: 'Saudi Premium Residency: who qualifies, what it costs and what it allows',
            description: 'The Saudi Premium Residency programme offers eligible foreign nationals the right to live, work and own property in the Kingdom without an employer sponsor. How the two routes work and who they are for.',
            category: 'setup',
            type: 'guide',
            updated: '2026-12-03',
            keyPoints: [
                'Premium Residency lets eligible foreigners live and work in Saudi Arabia without an employer sponsor.',
                'There are two routes: an annual Premium Residency and a permanent (one-time fee) Premium Residency.',
                'Holders can own residential property in Saudi Arabia and sponsor qualifying family members.',
                'The programme is separate from, and additional to, the standard investor visa or work visa routes.'
            ],
            sections: [
                {
                    h: 'What Premium Residency is',
                    p: ['Saudi Premium Residency — also referred to in government communications as the Privileged Iqama — is a residency status that gives eligible foreign nationals the right to live and work in the Kingdom without being tied to a specific employer. Standard employment-based iqama is sponsored by an employer and lapses if employment ends. Premium Residency is not: the holder\'s right to stay is not dependent on any particular job or employer.']
                },
                {
                    h: 'The two routes',
                    p: [
                        'The annual Premium Residency requires payment of an annual fee (the government has set this at SAR 100,000 per year). It can be renewed indefinitely, subject to the holder continuing to meet the conditions.',
                        'The permanent Premium Residency requires a larger one-time fee (the government has set this at SAR 800,000). It is not time-limited in the same way, though holders must still comply with applicable conditions. Both types include the holder\'s spouse and dependent children, subject to the same qualifying conditions.'
                    ]
                },
                {
                    h: 'What holders can do',
                    p: ['A Premium Residency holder can:'],
                    list: [
                        'Live in Saudi Arabia without an employer-sponsored iqama',
                        'Work for any employer without a transfer of sponsorship, or be self-employed',
                        'Own residential property in Saudi Arabia (a right not available to standard iqama holders in most cases)',
                        'Sponsor eligible family members',
                        'Access certain government services on the same terms as Saudi nationals in designated areas'
                    ]
                },
                {
                    h: 'Who qualifies',
                    p: [
                        'The programme targets foreigners with strong ties to the Kingdom or high economic or professional value: experienced professionals with a track record in the Kingdom, investors, wealthy individuals with demonstrated financial capacity, and holders of distinguished scientific or professional qualifications. The government uses a points-based or committee review process rather than a purely automatic qualification.',
                        'Applicants typically need a clean legal record and a period of legal residence or work in the Kingdom. The specific criteria and categories have been updated over time, so current eligibility conditions should be confirmed at the time of application.'
                    ]
                },
                {
                    h: 'Premium Residency and business ownership',
                    p: ['A Premium Residency holder can own and manage a Saudi company without the standard investor visa requirements, and their Saudi entity would not necessarily need a MISA investment licence in all cases — though the specific requirements depend on the activity and the holder\'s circumstances. For founders and senior executives relocating to manage their Saudi operations, the programme can simplify both the residency and the ownership structure.']
                }
            ],
            services: ['work-visas', 'company-formation', 'market-entry-consulting']
        },

        'saudi-arabia-vs-uae-business-setup': {
            title: 'Saudi Arabia vs UAE for business: a practical comparison for companies choosing between them',
            description: 'The two most important markets in the Gulf have different rules on tax, ownership, free zones, talent and cost. A straight comparison for companies deciding where to establish their regional presence.',
            category: 'setup',
            type: 'explainer',
            updated: '2026-12-03',
            featured: true,
            keyPoints: [
                'Saudi Arabia has a larger economy and population; the UAE has more established international business infrastructure.',
                'Both now allow 100% foreign ownership in most mainland activities, though the detail differs.',
                'Saudi VAT is 15%, corporate tax on foreign shareholders is 20%; UAE VAT is 5% and CIT is 9% above AED 375,000.',
                'The two markets are increasingly complementary: a growing number of companies maintain an entity in each.'
            ],
            sections: [
                {
                    h: 'Why the comparison matters',
                    p: ['For the past decade, most multinational companies establishing a Gulf presence chose the UAE, primarily Dubai, as their regional hub. That is changing. Saudi Arabia\'s economy — over twice the size of the UAE\'s — is opening faster than at any point in its history, and the government is actively incentivising companies to move their regional headquarters to Riyadh. The question is no longer whether Saudi Arabia is worth considering; it is how the two markets compare for a specific company\'s needs.']
                },
                {
                    h: 'Market size and opportunity',
                    p: ['Saudi Arabia\'s GDP is approximately USD 1.1 trillion, with a population above 32 million. It is the dominant economy in the GCC. The UAE has a GDP of approximately USD 500 billion and a population of around 10 million — a much smaller domestic market, though one with higher income levels and deep trade connectivity. For companies whose Saudi revenue will be material, the operational and tax cost of a UAE base can outweigh the convenience.']
                },
                {
                    h: 'Tax',
                    p: [
                        'Saudi Arabia applies a 20% corporate income tax on the foreign-owned share of profits. Saudi and GCC shareholders pay zakat (approximately 2.5% on the zakat base) instead. VAT is 15%. Withholding tax applies to payments to non-residents at rates depending on the payment type.',
                        'The UAE introduced a 9% corporate income tax in 2023 on profits above AED 375,000. Free zone entities that meet qualifying conditions may still enjoy a 0% rate. UAE VAT is 5%. The UAE has no equivalent of Saudi zakat.',
                        'Saudi Arabia\'s Regional Headquarters Programme offers a 30-year 0% corporate income tax rate for genuine regional headquarters — which shifts the comparison significantly for the right company.'
                    ]
                },
                {
                    h: 'Ownership and legal structures',
                    p: ['Both countries now allow 100% foreign ownership in most commercial activities. Saudi Arabia requires a MISA investment licence for foreign investors; the UAE requires registration with the relevant authority (mainland or free zone). UAE free zones offer very quick setup — sometimes days — and have been a draw for companies that need a legal entity fast. Saudi mainland setup typically takes four to ten weeks from a complete file.']
                },
                {
                    h: 'Free zones',
                    p: ['The UAE has more than 40 free zones, each with its own rules, fees and sector focus. They offer speed and flexibility but restrict mainland trading. Saudi Arabia\'s Special Economic Zones are fewer but are growing, and the SEZ model is different: Saudi SEZs target specific industries (logistics, manufacturing, cloud computing) rather than offering a general-purpose offshore company option.']
                },
                {
                    h: 'Talent and operating costs',
                    p: ['Both countries rely heavily on expatriate workforces. Saudi Arabia\'s Saudization (Nitaqat) rules require companies to maintain minimum percentages of Saudi employees, which affects hiring flexibility and costs. UAE free zone companies face no equivalent requirement. Saudi Arabia\'s office and labour costs are generally lower than Dubai\'s, particularly outside the major Riyadh towers. Saudi Arabian talent — especially national talent — is a growing competitive advantage in a range of technical and commercial fields.']
                },
                {
                    h: 'The case for both',
                    p: ['A growing number of companies maintain entities in both countries. The UAE entity serves as a regional holding or service hub with well-developed banking, logistics and professional services infrastructure. The Saudi entity serves the Saudi market and, for companies in the RHQ programme, can serve as the regional operating base. The two structures are not mutually exclusive, and the question of one vs the other is increasingly answered by one and the other.']
                }
            ],
            services: ['market-entry-consulting', 'company-formation', 'corporate-structuring']
        },

        'saudi-hq-programme': {
            title: 'Saudi Arabia\'s Regional Headquarters Programme: 30 years at 0% corporate income tax',
            description: 'Multinationals that move their regional headquarters to Saudi Arabia qualify for 0% corporate income tax on their Saudi headquarters activities for 30 years. How the programme works, who qualifies and what the conditions are.',
            category: 'opportunities',
            type: 'guide',
            updated: '2026-12-03',
            featured: true,
            keyPoints: [
                'The RHQ Programme offers a 30-year 0% corporate income tax rate on qualifying headquarters activities.',
                'A MISA RHQ licence is required; the company must maintain a genuine, staffed headquarters in Saudi Arabia.',
                'From 2024, government entities and many large Saudi buyers require their suppliers to have a Saudi regional headquarters.',
                'The 0% rate applies to RHQ activities; other Saudi entities in the group remain taxable at the standard rate.'
            ],
            sections: [
                {
                    h: 'What the programme offers',
                    p: ['Under Saudi Arabia\'s Regional Headquarters Programme, a multinational company that obtains a MISA RHQ licence and establishes a genuine regional headquarters in the Kingdom qualifies for a 0% corporate income tax rate on its headquarters activities for 30 years. This is a significant departure from the standard 20% rate applicable to foreign shareholders, and it makes Saudi Arabia one of the most competitive locations in the world for a multinational\'s regional operating base.']
                },
                {
                    h: 'What an RHQ must do',
                    p: [
                        'The programme requires the entity to function as a genuine headquarters, not a nameplate office. MISA expects the RHQ to have a qualified senior team in Saudi Arabia, to manage and direct operations across the region, and to perform a defined set of headquarters functions — strategic planning, group services, management reporting — from the Kingdom.',
                        'The RHQ licence specifies the activities the entity is authorised to carry out as a headquarters. Income from those activities qualifies for the 0% rate. Other activities the entity carries out in Saudi Arabia, or separate Saudi entities in the group, are taxed under the standard rules.'
                    ]
                },
                {
                    h: 'The procurement pressure',
                    p: ['A key driver of RHQ applications in 2024 and 2025 has been procurement policy. Saudi government entities have been required to prefer suppliers with a Saudi regional headquarters, and major national companies including Aramco have signalled similar preferences. For multinationals actively bidding on Saudi government and national company contracts, the absence of an RHQ has become a commercial disadvantage rather than just a tax question.']
                },
                {
                    h: 'Who should consider it',
                    p: ['The programme is designed for companies that have substantive existing or planned operations across the Middle East and Africa region, with Saudi Arabia as the natural centre of gravity. It suits companies with:', ],
                    list: [
                        'Significant Saudi revenues or a material Saudi pipeline in regulated sectors',
                        'A regional team that can be based or relocated to Riyadh',
                        'A group structure where a genuine regional management function makes commercial sense',
                        'Contracts with Saudi government entities or national companies that prefer Saudi-headquartered suppliers'
                    ]
                },
                {
                    h: 'What to check before applying',
                    p: ['The RHQ application requires MISA to approve the company\'s activities, structure and plans. It is not automatic. Companies need to demonstrate genuine headquarters intent, a qualified team, and a credible plan for their Saudi operations. The tax benefit is real and substantial; the obligation to maintain an active, substantive headquarters is also real.']
                }
            ],
            services: ['market-entry-consulting', 'company-formation', 'zakat-tax']
        },

        'saudi-arabia-work-visa-iqama': {
            title: 'Work visas and iqama in Saudi Arabia: a guide for employers',
            description: 'How to bring expatriate staff to Saudi Arabia — obtaining work visas, the iqama residence permit, profession codes and the government platforms that govern each step.',
            category: 'people',
            type: 'guide',
            updated: '2026-12-03',
            keyPoints: [
                'An employer must hold a valid work visa allocation (block visa or individual permit) before a foreign employee can enter on a work basis.',
                'The iqama is the residence permit that follows the work visa — employees must register it within the first 90 days of arrival.',
                'Profession codes on work visas and iqama must match the employee\'s actual role; mismatches cause problems with Nitaqat and other services.',
                'Qiwa, Muqeem and the Ministry of Human Resources platforms are the main tools for managing the workforce\'s legal status.'
            ],
            sections: [
                {
                    h: 'The two-stage process',
                    p: ['Bringing an expatriate employee to Saudi Arabia has two stages. First, the employer must obtain authorisation to recruit and a work visa for the specific employee. Second, once the employee arrives, they must be registered for a Saudi iqama (residence permit) within 90 days. The two stages are managed through different government platforms, and both are the employer\'s responsibility.']
                },
                {
                    h: 'Block visas and individual work permits',
                    p: ['Most employers obtain work visas through the Ministry of Human Resources as either a block visa (a quota of visas for specific job titles and nationalities) or an individual work permit for a named employee. The employer\'s eligibility to recruit foreign employees is linked to its Nitaqat band — companies in the red band face restrictions on new visas and renewals. The recruitment plan should therefore always be built alongside the Saudization plan.']
                },
                {
                    h: 'Profession codes',
                    p: ['Each work visa is issued for a specific profession code from the Saudi Standard Classification of Occupations. That code carries over to the iqama and feeds into Nitaqat calculations, the wage protection system and other platforms. If an employee\'s registered profession code does not reflect their actual role, the company risks having that employee\'s Nitaqat contribution miscounted and may face compliance problems. Choosing the right profession code at the visa stage matters.']
                },
                {
                    h: 'Iqama registration',
                    p: ['After an employee enters on a work visa, the employer registers their iqama through the Muqeem platform. The iqama is a physical or digital identity document the employee carries; it records their nationality, employer, profession and status. It must be kept valid through annual renewals. Exit and re-entry visas — no longer required for most expatriates but still relevant in some cases — are also managed through Muqeem.']
                },
                {
                    h: 'Transfer of sponsorship',
                    p: ['An expatriate employee whose iqama is sponsored by one employer can transfer to another employer without leaving the country. The conditions and waiting periods for transfers have changed over successive reforms; the current rules, including the period after which a transfer can be made without the original employer\'s consent, should be checked on Qiwa. For companies recruiting experienced staff already in the Kingdom, understanding the transfer rules is important.']
                },
                {
                    h: 'Key platforms',
                    p: ['Employers in Saudi Arabia manage their workforce through several interconnected government platforms:'],
                    list: [
                        'Qiwa — employment contracts, work permits, Saudization management, transfer requests',
                        'Muqeem — iqama registration, renewals, exit documentation for expatriate employees',
                        'GOSI — social insurance contributions for all employees',
                        'Absher for Business — a range of government services, including some visa types'
                    ]
                }
            ],
            services: ['work-visas', 'payroll-hr', 'gro-pro-services']
        },

        'wage-protection-system-saudi-arabia': {
            title: 'The Wage Protection System (WPS) in Saudi Arabia: what every employer must know',
            description: 'Saudi Arabia\'s WPS requires private-sector employers to pay wages through approved channels and report them to the Ministry of Human Resources. How it works, what it covers and what happens if a payment is late.',
            category: 'compliance',
            type: 'explainer',
            updated: '2026-12-03',
            keyPoints: [
                'The WPS requires employers to pay wages electronically through approved channels and report each payment to the government.',
                'Payments must be made by the tenth day of the following month, or as specified in the employment contract if earlier.',
                'Late or missing WPS payments trigger a warning and can result in service suspensions, Nitaqat penalties and fines.',
                'The Mudad platform is the main government interface for WPS compliance.'
            ],
            sections: [
                {
                    h: 'What the WPS requires',
                    p: ['The Wage Protection System, introduced under the Ministry of Human Resources and Social Development, requires private-sector employers to pay employees\' wages through one of a list of approved financial institutions and to report each payment electronically. The government receives a data file confirming that wages were paid, to whom, in what amount and on what date. The system covers all employees registered on the employer\'s Qiwa file, Saudi and non-Saudi.']
                },
                {
                    h: 'The payment deadline',
                    p: ['Wages must be paid by the tenth day of the following month. If an employment contract specifies an earlier date, that date applies. The deadline runs from the end of the wage period — typically the end of the calendar month. For employers processing payroll across multiple banks or in multiple currencies, planning the payroll cycle to clear before the tenth is a practical necessity.']
                },
                {
                    h: 'What goes wrong and what it costs',
                    p: [
                        'Late WPS reporting — which follows late payment — triggers a yellow warning on the employer\'s Mudad dashboard. Persistent late payment escalates to a red status, which can result in suspension of government services including new work visa applications, transfer requests and commercial registration renewals. Fines can also apply.',
                        'Discrepancies between the salary recorded on the employment contract (on Qiwa), the GOSI contributory wage and the salary actually paid through WPS are among the most common compliance problems. Each platform holds a wage figure and they should agree.'
                    ]
                },
                {
                    h: 'WPS and payroll setup for a new company',
                    p: ['A new Saudi company needs to enrol in WPS as part of its payroll setup. Steps include opening a corporate bank account with an approved WPS provider, enrolling through the Mudad platform, and ensuring that the payroll system produces WPS-compatible files. For companies using an overseas payroll system, the Saudi payroll run needs to generate Saudi WPS data in the required format and submit it on time each month.'],
                    list: [
                        'Open a bank account with an approved WPS financial institution',
                        'Enrol the company on Mudad and link it to the bank account',
                        'Configure payroll to generate WPS data files in the required format',
                        'Set an internal deadline at least three to four days before the tenth to allow for bank processing'
                    ]
                }
            ],
            services: ['payroll-hr', 'gro-pro-services', 'accounting']
        },

        'neom-business-investment': {
            title: 'NEOM: what foreign companies need to know about investment and supply chains',
            description: 'NEOM is Saudi Arabia\'s most ambitious giga-project. What it is, how it is structured, where the supply chain opportunities are and how foreign companies access them.',
            category: 'opportunities',
            type: 'guide',
            updated: '2026-12-03',
            featured: true,
            keyPoints: [
                'NEOM is a development zone in northwest Saudi Arabia, governed by its own authority and operating under a distinct regulatory framework.',
                'It comprises several sub-projects including The Line, Oxagon (industrial and port), Trojena (mountain and ski), and Sindalah (island resort).',
                'Most supply chain access runs through NEOM\'s procurement and vendor registration system, not through the standard Aramco or government routes.',
                'Companies targeting NEOM work benefit from having a licensed Saudi entity, relevant certifications and an established local-content position.'
            ],
            sections: [
                {
                    h: 'What NEOM is',
                    p: ['NEOM is a development zone covering approximately 26,500 square kilometres in the Tabuk region of northwest Saudi Arabia, on the Red Sea coast. It is owned by the Saudi government through the NEOM Company and is not governed as a standard special economic zone — it has its own authority, planning and permitting structures. It encompasses multiple sub-projects at different stages of development, united by an ambition to demonstrate new models of urban design, sustainability and technology.']
                },
                {
                    h: 'The main sub-projects',
                    p: ['The sub-projects at the most advanced stages of development include:'],
                    list: [
                        'The Line — a planned linear urban development designed to house up to nine million people without traditional roads',
                        'Oxagon — a floating industrial and logistics complex on the Red Sea, the manufacturing and port hub of NEOM',
                        'Trojena — a mountain resort and year-round outdoor leisure destination in the Hisma mountains',
                        'Sindalah — a yacht and leisure island in the Red Sea, among the first sub-projects to reach development',
                        'Magna — a planned coastal city along the Gulf of Aqaba'
                    ]
                },
                {
                    h: 'Where the supply chain opportunities are',
                    p: ['NEOM\'s procurement pipeline spans construction, engineering, infrastructure, technology, facilities management, hospitality and professional services. The scale of spending is substantial and multi-year. As with other Saudi giga-projects, most opportunities flow through the vendor registration and prequalification system maintained by NEOM\'s procurement team, not through open tenders. Getting registered with NEOM\'s procurement system is a precondition for being invited to bid.']
                },
                {
                    h: 'How to position for NEOM work',
                    p: [
                        'Companies already registered as vendors with other Saudi buyers — Aramco, SABIC, government entities — are better placed to pass NEOM\'s prequalification checks, because many of the requirements overlap. A licensed Saudi entity, ISO certifications, GOSI and Saudization certificates, and financial statements are baseline requirements.',
                        'NEOM places particular emphasis on technology, innovation and sustainability credentials. Companies that can demonstrate capability in smart building, digital infrastructure, clean energy or sustainable construction are well positioned for the project\'s stated priorities.'
                    ]
                },
                {
                    h: 'What NEOM\'s regulatory environment means for investors',
                    p: ['NEOM has indicated that entities operating inside the zone will benefit from a distinct regulatory environment, with the NEOM Authority acting as a one-stop regulator. The specific details of the NEOM legal and commercial framework — company law, employment rules, dispute resolution — are being developed in stages and should be confirmed with current sources for any investment decision. For most foreign companies, the initial entry point is as a supplier to NEOM\'s procurement pipeline, not as a direct investor in NEOM itself.']
                }
            ],
            services: ['vendor-registration', 'market-entry-consulting', 'company-formation']
        },

        'saudi-arabia-tax-treaties': {
            title: 'Saudi Arabia double tax treaties: withholding tax and relief for foreign companies',
            description: 'Saudi Arabia has tax treaties with over 50 countries. How they affect withholding tax on dividends, interest, royalties and service fees, and how to claim treaty relief through ZATCA.',
            category: 'tax',
            type: 'guide',
            updated: '2026-12-03',
            keyPoints: [
                'Saudi Arabia has concluded double tax treaties with more than 50 countries, including the UK, France, Germany, Japan, Korea, China and India.',
                'Without a treaty, withholding tax applies at standard rates: 5% on dividends, 5% on interest, 15% on royalties, and varying rates on services.',
                'Treaty rates are usually lower; to claim them, the paying Saudi company must obtain a residency certificate from the recipient\'s tax authority.',
                'ZATCA requires withholding tax returns to be filed for each payment to a non-resident, whether or not treaty relief applies.'
            ],
            sections: [
                {
                    h: 'Why tax treaties matter for Saudi operations',
                    p: ['A Saudi company paying fees, royalties, interest or dividends to a related or unrelated party outside the Kingdom is typically required to deduct withholding tax and remit it to ZATCA. The rate depends on the type of payment and whether a tax treaty exists between Saudi Arabia and the recipient\'s country. For multinational groups with significant intercompany flows — management fees, licence fees, group loans, dividends — the treaty position can make a material difference to the effective cost of repatriating value from the Kingdom.']
                },
                {
                    h: 'Standard withholding tax rates (without a treaty)',
                    p: ['Under Saudi domestic rules, the standard withholding tax rates for payments to non-residents are:'],
                    list: [
                        'Dividends — 5% (from Saudi entities to foreign shareholders)',
                        'Royalties and payments for the use of intellectual property — 15%',
                        'Interest on loans — 5%',
                        'Technical and consulting service fees — 5% for most services, higher for some categories',
                        'Air and sea transport services — 5%'
                    ]
                },
                {
                    h: 'What treaties typically change',
                    p: ['A tax treaty between Saudi Arabia and the recipient\'s country may reduce or eliminate the standard withholding tax rate. Royalty rates, in particular, are often reduced significantly. The treaty also allocates taxing rights over business profits — generally meaning that the foreign company is not taxed in Saudi Arabia on profits from services performed entirely outside the Kingdom, unless it has a permanent establishment in the Kingdom.']
                },
                {
                    h: 'How to claim treaty relief',
                    p: [
                        'The Saudi paying company is responsible for applying the correct withholding rate. To claim a reduced treaty rate, it must obtain a valid tax residency certificate from the recipient — a document from the tax authority of the recipient\'s country confirming that the recipient is tax resident there. ZATCA requires this certificate to be provided before the reduced rate is applied.',
                        'Withholding tax returns must be filed with ZATCA for each payment period in which a payment to a non-resident is made, whether or not tax was withheld. Missing filings create compliance exposure even when the treaty means no tax was due.'
                    ]
                },
                {
                    h: 'Countries with which Saudi Arabia has concluded treaties',
                    p: ['Saudi Arabia\'s treaty network covers major trading and investment partner countries including the UK, France, Germany, Spain, Italy, Japan, South Korea, China, India, Pakistan, Turkey, South Africa, Singapore and many others. The network is growing. For a specific country, the treaty should always be checked against the ZATCA treaty register, which is authoritative; treaty status and rates change.']
                }
            ],
            services: ['zakat-tax', 'accounting', 'corporate-structuring']
        }
    }
};
