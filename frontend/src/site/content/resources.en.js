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
            title: 'Zakat, corporate tax and VAT: how companies are taxed in Saudi Arabia',
            description: 'An overview of zakat, corporate income tax, VAT, withholding tax and e-invoicing for companies in Saudi Arabia, and how ownership decides which applies.',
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
        }
    }
};
