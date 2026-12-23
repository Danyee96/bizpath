// English copy for the BizPath website. `*word*` renders in the brand accent style.
// Regulatory references are deliberately general: requirements change, and each case is
// confirmed with the client before work starts (see the disclaimer page).

import servicesMore from './services-more.en.js';
import { immigrationCopy } from './immigration.js';
import { growthCopy } from './growth.js';
import { complianceCopy } from './compliance.js';
import { pageFaqCopy } from './page-faqs.js';

const services = {
    'company-formation': {
        title: 'International company formation',
        short: 'The right entity, in the right place — set up properly from day one.',
        meta: {
            title: 'International company formation services',
            description:
                'Set up a company in Saudi Arabia, the US, the UK, Türkiye, Pakistan or the BVI. We compare jurisdictions and structures, then coordinate filings to handover.'
        },
        hero: {
            title: 'Your company, *established* where it belongs.',
            lead: 'We help you choose the jurisdiction and legal structure that fit your plans — then prepare the documents and coordinate filings with your authorised representatives or licensed local providers.'
        },
        overview: [
            'Where you incorporate shapes almost everything that follows: who can own the company, how it is taxed, which banks will work with it and how easily it can raise capital or expand. Getting the foundations right is far cheaper than fixing them later.',
            'BizPath compares the options with you, explains the trade-offs in plain language, and manages formation from document preparation to handover. Your authorised representatives or local providers submit filings and respond to registry queries.'
        ],
        idealFor: [
            'Founders launching their first company abroad',
            'Businesses opening a subsidiary, branch or regional office',
            'Investors setting up holding or special-purpose vehicles'
        ],
        includes: [
            { title: 'Jurisdiction and entity selection', text: 'A side-by-side view of the options against your activity, ownership, tax position and growth plans.' },
            { title: 'Name and constitutional documents', text: 'Name checks and reservation, articles or memorandum of association, resolutions and shareholder records.' },
            { title: 'Filing and registration', text: 'Submissions to the relevant registry or authority, with every query and follow-up handled for you.' },
            { title: 'Registered office and agent', text: 'Arranged through licensed providers wherever a jurisdiction requires a local address or registered agent.' },
            { title: 'Corporate records', text: 'Certificates, registers and constitutional documents organised and delivered in one place.' },
            { title: 'Post-formation handover', text: 'A clear list of the filings, renewals and deadlines your company will need to meet.' }
        ],
        steps: [
            { title: 'Consultation', text: 'Your activity, owners, markets and timing.' },
            { title: 'Recommendation', text: 'Jurisdiction, structure and a written scope.' },
            { title: 'Documents and checks', text: 'Identity, corporate documents and any certification.' },
            { title: 'Filing', text: 'Submission, registry queries and approvals.' },
            { title: 'Handover', text: 'Records, next steps and your compliance calendar.' }
        ],
        notes: [
            'Timelines depend on the jurisdiction, the activity and how quickly documents are ready. We give you a realistic estimate once we have reviewed your case.',
            'Some jurisdictions and activities require in-person steps, certified or apostilled documents, or a minimum capital. We tell you before you commit.'
        ],
        faqs: [
            { q: 'Do I need to travel to set up my company?', a: 'Often not. Many steps can be completed remotely, but some registrations and bank onboarding processes require an in-person visit or a video verification. We confirm this for your jurisdiction at the start.' },
            { q: 'Can I own 100% of the company as a foreign national?', a: 'In many jurisdictions and activities, yes. Some activities restrict foreign ownership or require additional approvals. We check your specific activity before recommending a structure.' },
            { q: 'What documents will I need?', a: 'Typically passport copies and proof of address for each shareholder and director, plus a short description of the business. Corporate shareholders also need their own corporate documents, sometimes certified or apostilled.' },
            { q: 'How long does formation take?', a: 'It varies by jurisdiction, activity and document readiness. After reviewing your case we give you a realistic timeline and keep you updated at every stage.' },
            { q: 'Should I set up a subsidiary or a branch?', a: 'A subsidiary is a separate company, so its liabilities generally stay within it. A branch is an extension of your existing company, which remains responsible for its obligations. They differ in tax treatment, registration and banking, and we compare them for your plans.' },
            { q: 'What happens after my company is registered?', a: 'Usually tax registrations, any licences your activity needs, a bank account and the first annual obligations. At handover you receive your corporate records and a compliance calendar, and we can coordinate the next steps.' }
        ],
        related: ['licences-registrations', 'banking-payments', 'corporate-structuring']
    },

    'licences-registrations': {
        title: 'Licences, registrations and tax numbers',
        short: 'Every licence, registration and tax number your business needs to trade lawfully.',
        meta: {
            title: 'Business licences, registrations & tax numbers',
            description:
                'Get the licences, investor and commercial registrations, tax numbers and employer accounts your company needs to trade, mapped and tracked by BizPath.'
        },
        hero: {
            title: 'Licensed, registered and *ready* to trade.',
            lead: 'A registered company is not yet an operating one. We identify the licences, registrations and tax numbers your activity requires and coordinate the applications in the right order.'
        },
        overview: [
            'Each jurisdiction layers its own requirements on top of incorporation: investment and commercial licences, tax and VAT registrations, sector permits and employer accounts. Missing one can delay banking, contracts or your first invoice.',
            'We map what applies to your activity, prepare the applications and track renewals. Your authorised representatives or licensed local providers submit applications and follow up with authorities.'
        ],
        idealFor: [
            'New companies preparing to start trading',
            'Existing companies adding activities or locations',
            'Businesses hiring their first employees in a new market'
        ],
        includes: [
            { title: 'Activity and licence mapping', text: 'A clear list of the licences and registrations your specific activity needs, in the order they are needed.' },
            { title: 'Investor and commercial registrations', text: 'For example, MISA investor registration and commercial registration in Saudi Arabia.' },
            { title: 'Tax registrations', text: 'Such as an EIN in the United States, Corporation Tax and VAT with HMRC in the UK, or an NTN in Pakistan.' },
            { title: 'Sector-specific permits', text: 'Coordinated with the relevant regulator where your activity requires additional approval.' },
            { title: 'Employer registrations', text: 'Payroll, social insurance and labour registrations when you are ready to hire.' },
            { title: 'Renewals calendar', text: 'Expiry dates and annual obligations tracked, with reminders well ahead of each deadline.' }
        ],
        steps: [
            { title: 'Activity review', text: 'What you will do, where and with whom.' },
            { title: 'Requirements map', text: 'Licences, registrations and their sequence.' },
            { title: 'Applications', text: 'Prepared, submitted and followed up.' },
            { title: 'Approvals', text: 'Certificates and numbers issued and filed.' },
            { title: 'Renewals', text: 'Ongoing tracking so nothing lapses.' }
        ],
        notes: [
            'Licensing requirements depend on your exact activity. We confirm the current requirements with the relevant authority for your case.',
            'Where a regulated activity needs a licensed professional or local representative, we coordinate with qualified partners.'
        ],
        faqs: [
            { q: 'Which tax registrations will my company need?', a: 'It depends on the jurisdiction, your activity and your turnover. Most companies need a corporate tax registration; many also need VAT or sales tax registration once they reach a threshold or sell certain goods or services. We map this with you.' },
            { q: 'Can you add licences to a company that already exists?', a: 'Yes. We regularly help existing companies add activities, update licences or complete registrations that were missed at formation.' },
            { q: 'Do you handle renewals?', a: 'Yes. We can track renewal dates and annual obligations and coordinate filings with your authorised representatives or a licensed local provider.' },
            { q: 'What is the difference between company registration and a business licence?', a: 'Registration creates the company as a legal entity. Licences and permits authorise specific activities, and tax registrations let you invoice and pay tax. Most companies need all three before they can trade.' },
            { q: 'What happens if a licence or registration lapses?', a: 'A lapsed licence can lead to fines, blocked government services and questions from banks and customers. We track expiry dates and annual obligations so renewals are prepared well before each deadline.' }
        ],
        related: ['company-formation', 'banking-payments', 'legal-support']
    },

    'banking-payments': {
        title: 'Business banking and payments',
        short: 'Bank accounts and payment setup that let you get paid from day one.',
        meta: {
            title: 'Business bank account opening support',
            description:
                'Prepare a strong business bank account application, find suitable banks and payment providers, and set up payment gateways and multi-currency tools.'
        },
        hero: {
            title: 'Bank accounts and payments, *properly* prepared.',
            lead: 'Opening a business account abroad is often the slowest step. We prepare you thoroughly, present your company clearly and help you set up the tools to get paid.'
        },
        overview: [
            'Banks assess every new business carefully: who owns it, where its money comes from, what it does and where it trades. Incomplete or unclear applications are the most common reason for delays.',
            'We help you assemble a complete, consistent application, introduce you to suitable banking and payment options, and support you through onboarding. Approval always remains the bank’s decision — our job is to make your application as strong and clear as it can be.'
        ],
        idealFor: [
            'Newly formed companies opening their first account',
            'Non-resident owners banking in a new jurisdiction',
            'Online businesses that need payment gateways and multi-currency accounts'
        ],
        includes: [
            { title: 'Banking readiness review', text: 'Ownership, business model, source of funds and documents checked before any application is made.' },
            { title: 'Bank and provider options', text: 'Traditional banks and regulated payment providers that suit your jurisdiction, activity and currencies.' },
            { title: 'Application support', text: 'Forms, business descriptions and supporting documents prepared consistently and completely.' },
            { title: 'Payment setup', text: 'Card acceptance, online checkout and merchant accounts for the markets you sell into.' },
            { title: 'Multi-currency tools', text: 'Options for receiving, holding and paying in the currencies your business uses.' },
            { title: 'Ongoing KYC updates', text: 'Help responding to periodic reviews and information requests from your providers.' }
        ],
        steps: [
            { title: 'Readiness review', text: 'Documents, ownership and source of funds.' },
            { title: 'Options', text: 'Banks and providers that fit your profile.' },
            { title: 'Application', text: 'Prepared, submitted and supported.' },
            { title: 'Onboarding', text: 'Verification, interviews and follow-ups.' },
            { title: 'Payments live', text: 'Gateways and tools connected.' }
        ],
        notes: [
            'No adviser can guarantee a bank account. Banks make independent decisions based on their own risk policies.',
            'Some banks require an in-person meeting or a local director, and timelines vary widely between institutions.'
        ],
        faqs: [
            { q: 'Can you guarantee that my account will be opened?', a: 'No — and you should be cautious of anyone who does. Account decisions rest with each bank. We maximise your chances by preparing a complete, accurate application and approaching providers that suit your profile.' },
            { q: 'Can I open an account without visiting the country?', a: 'Sometimes. Some banks and payment providers offer remote onboarding; others require an in-person visit. We explain the options available for your jurisdiction and profile.' },
            { q: 'Do you help with online payment gateways?', a: 'Yes. We help you choose and set up card payments, online checkout and merchant accounts appropriate to your markets and business model.' },
            { q: 'What documents do banks ask for when opening a business account?', a: 'Usually the company’s registration documents, an ownership chart, identification and proof of address for owners, directors and signatories, a description of the business, the source of funds and the expected transactions. Some banks also ask for contracts or invoices.' },
            { q: 'Can I use a payment provider instead of a bank?', a: 'Often, yes. Regulated payment and e-money providers can be quicker to open and offer multi-currency features, but they may not offer every banking service. Many businesses use a provider alongside a traditional bank account.' }
        ],
        related: ['company-formation', 'licences-registrations', 'corporate-structuring']
    },

    'corporate-structuring': {
        title: 'Corporate structuring and shareholder agreements',
        short: 'Structures and agreements that protect founders, partners and investors.',
        meta: {
            title: 'Corporate structuring & shareholder agreements',
            description:
                'Holding structures, share classes, joint ventures and shareholder agreements that protect founders, partners and investors across six jurisdictions.'
        },
        hero: {
            title: 'Structures that *protect* what you build.',
            lead: 'The right structure makes ownership clear, decisions predictable and growth easier. We help design it around your goals and coordinate the documentation with licensed local counsel.'
        },
        overview: [
            'As soon as there is more than one owner, more than one company or more than one country involved, structure matters. It determines control, how value flows, how risk is contained and how easily you can bring in investors or exit.',
            'We help you design group, holding and ownership structures and brief licensed local counsel on the agreements that will govern them.'
        ],
        idealFor: [
            'Co-founders formalising their partnership',
            'Groups adding holding companies or new subsidiaries',
            'Investors and partners entering a joint venture'
        ],
        includes: [
            { title: 'Group and holding structures', text: 'How your companies should relate to each other across jurisdictions, and why.' },
            { title: 'Shareholder agreements', text: 'Rights, decision-making, transfers, vesting, deadlock, exit and dispute provisions.' },
            { title: 'Share classes and cap tables', text: 'Ordinary, preference and other share rights designed and recorded clearly.' },
            { title: 'Joint ventures', text: 'Structures and agreements for partnerships between companies or investors.' },
            { title: 'Restructuring', text: 'Share transfers, reorganisations and moving companies within or between groups.' },
            { title: 'Governance', text: 'Board composition, reserved matters and the resolutions that keep decisions valid.' }
        ],
        steps: [
            { title: 'Objectives', text: 'Ownership, control, investment and exit goals.' },
            { title: 'Design', text: 'Structure options and their trade-offs.' },
            { title: 'Documentation', text: 'Agreements and constitutional changes drafted.' },
            { title: 'Implementation', text: 'Filings, transfers and registers updated.' },
            { title: 'Review', text: 'Kept current as your business evolves.' }
        ],
        notes: [
            'Structures often have tax consequences. Where they do, we work alongside qualified tax advisers so the design holds up.',
            'Agreements are drafted to your instructions and should be reviewed by every party before signing.'
        ],
        faqs: [
            { q: 'When do I need a shareholder agreement?', a: 'As soon as a company has more than one shareholder. It sets out how decisions are made, what happens if someone wants to leave, and how disputes are resolved — before those questions become urgent.' },
            { q: 'Why would I need a holding company?', a: 'A holding company can separate ownership from operations, simplify bringing in investors and make it easier to hold several businesses or expand into new markets. Whether it makes sense depends on your plans.' },
            { q: 'Do you provide tax advice?', a: 'Where a structure has tax implications, we work with qualified tax advisers in the relevant jurisdictions and coordinate their input with the structure we design.' },
            { q: 'What is the difference between ordinary and preference shares?', a: 'Ordinary shares usually carry voting rights and a share of profits. Preference shares give priority on dividends or on a sale or liquidation and are often used for investors. The right mix depends on how you want to share control and value.' },
            { q: 'Can you restructure an existing group?', a: 'Yes. We help with new holding companies, share transfers, converting a branch into a subsidiary and simplifying group structures, working with qualified counsel and tax advisers.' }
        ],
        related: ['legal-support', 'company-formation', 'process-ipo-readiness']
    },

    'process-ipo-readiness': {
        title: 'Business process development and IPO readiness',
        short: 'Systems, governance and reporting that get you ready to scale — or to list.',
        meta: {
            title: 'Business process development & IPO readiness',
            description:
                'Process design, governance, internal controls and IPO readiness assessments that prepare your company to scale, raise capital or list on an exchange.'
        },
        hero: {
            title: 'Ready to *scale*. Ready to list.',
            lead: 'Growth exposes every weak process. We help you build the operations, governance and reporting discipline that investors, auditors and markets expect.'
        },
        overview: [
            'Companies rarely fail to scale for lack of ambition. More often, processes that worked for ten people break at fifty, decisions lack a clear owner, and reporting can’t keep pace with the business.',
            'We document and improve how your company runs, put governance and policies in place, and — if a listing is on your horizon — assess your readiness and coordinate the preparation alongside the licensed advisers a listing requires.'
        ],
        idealFor: [
            'Fast-growing companies formalising how they operate',
            'Businesses preparing for investment or due diligence',
            'Companies considering a public listing'
        ],
        includes: [
            { title: 'Process mapping and SOPs', text: 'Core processes documented, simplified and turned into standard operating procedures.' },
            { title: 'Governance framework', text: 'Board structure, committees, delegations of authority and decision rights.' },
            { title: 'Policies and controls', text: 'Internal policies and control frameworks that scale with the business.' },
            { title: 'Reporting readiness', text: 'Management and financial reporting prepared for investors and auditors, with your accountants.' },
            { title: 'IPO readiness assessment', text: 'A gap analysis against listing expectations, with a prioritised plan to close the gaps.' },
            { title: 'Data room preparation', text: 'Corporate, legal and operational documents organised for investors or advisers.' }
        ],
        steps: [
            { title: 'Diagnostic', text: 'How the business runs today.' },
            { title: 'Gap analysis', text: 'Against your goals or listing expectations.' },
            { title: 'Roadmap', text: 'Prioritised actions and owners.' },
            { title: 'Implementation', text: 'Processes, policies and governance in place.' },
            { title: 'Readiness review', text: 'Checked before investors or advisers arrive.' }
        ],
        notes: [
            'A listing involves licensed advisers such as auditors, legal counsel and financial advisers. We prepare your company and coordinate with them; we do not replace them.',
            'Listing requirements differ by exchange and change over time. Your readiness plan is built around the current rules of your target market.'
        ],
        faqs: [
            { q: 'How early should we think about IPO readiness?', a: 'Earlier than most companies do. Governance, reporting and controls take time to embed, and investors look for a track record. Starting the work well ahead of a listing makes the process smoother.' },
            { q: 'Do you work with our existing advisers?', a: 'Yes. We work alongside your accountants, auditors and legal counsel and coordinate the workstreams so nothing falls between them.' },
            { q: 'We are not planning to list. Is this still relevant?', a: 'Yes. The same discipline makes a company easier to run, easier to invest in and more valuable on a sale.' },
            { q: 'What does an IPO readiness assessment cover?', a: 'Governance and the board, financial reporting and audit history, internal controls, legal housekeeping, policies and data room readiness, measured against the requirements of your target exchange. You receive a gap list and a plan to close it.' },
            { q: 'Which stock exchanges can you help us prepare for?', a: 'We build the plan around the rules of your target exchange, for example the Saudi Exchange’s Main Market or its Nomu Parallel Market, and work alongside the licensed advisers that exchange requires.' }
        ],
        related: ['corporate-structuring', 'legal-support', 'licences-registrations']
    },

    'legal-support': {
        title: 'Legal due diligence and corporate legal support',
        short: 'Clear-eyed diligence and dependable legal support for every stage.',
        meta: {
            title: 'Legal due diligence & company secretarial support',
            description:
                'Legal due diligence, corporate secretarial support, contract review and transaction support, delivered with qualified local counsel in six jurisdictions.'
        },
        hero: {
            title: 'Know what you are signing. *Before* you sign.',
            lead: 'Whether you are investing, partnering or simply running your company, we help you see the risks clearly and keep your corporate affairs in order.'
        },
        overview: [
            'Every investment, partnership and contract carries legal risk. Due diligence brings that risk into view before you commit; good corporate housekeeping keeps your own company defensible when others look at it.',
            'We scope the review, organise records and coordinate the work. Licensed local counsel handles legal due diligence, contract drafting, legal opinions and other reserved legal work.'
        ],
        idealFor: [
            'Investors evaluating a company or partner',
            'Companies entering significant contracts or transactions',
            'Groups that need reliable corporate secretarial support'
        ],
        includes: [
            { title: 'Legal due diligence', text: 'Corporate, contractual and compliance review of targets, partners and investments, with clear findings.' },
            { title: 'Corporate secretarial', text: 'Board and shareholder minutes, statutory registers and annual filings kept current.' },
            { title: 'Contract review and drafting', text: 'Licensed local counsel reviews or drafts commercial agreements, NDAs and standard terms.' },
            { title: 'Transaction support', text: 'Share transfers, capital changes and closing documents coordinated end to end.' },
            { title: 'Compliance calendar', text: 'Statutory deadlines across your companies tracked in one place.' },
            { title: 'Local counsel coordination', text: 'Qualified lawyers engaged and managed where a matter requires local licensing.' }
        ],
        steps: [
            { title: 'Scope', text: 'What needs to be reviewed or supported.' },
            { title: 'Information', text: 'Documents gathered and organised.' },
            { title: 'Review', text: 'Issues identified and assessed.' },
            { title: 'Findings', text: 'Clear report and recommended actions.' },
            { title: 'Support', text: 'Negotiation, closing and follow-through.' }
        ],
        notes: [
            'BizPath provides corporate services. Matters requiring a licensed lawyer in a given jurisdiction are handled with qualified local counsel.',
            'Due diligence relies on the information made available. We set out the scope and its limits clearly in every report.'
        ],
        faqs: [
            { q: 'Are you a law firm?', a: 'No. BizPath is a US corporate consultancy. Contract drafting, legal opinions and other reserved legal work are delivered by qualified lawyers licensed in the relevant country; we scope the work and coordinate counsel.' },
            { q: 'What does a due diligence report cover?', a: 'Typically corporate status and ownership, material contracts, licences and permits, compliance, disputes and other liabilities — scoped to the size and nature of the transaction.' },
            { q: 'Can you act as our company secretary?', a: 'We can provide corporate secretarial support: minutes, registers, resolutions and statutory filings. Formal appointment requirements vary by jurisdiction, and we will explain the options.' },
            { q: 'When should we carry out due diligence?', a: 'Before you sign a binding agreement for an acquisition, an investment, a joint venture or a major contract. Early diligence gives you time to renegotiate, ask for protections or walk away.' },
            { q: 'What does corporate secretarial support include?', a: 'Keeping statutory registers, minutes and resolutions up to date, preparing filings for changes to directors, shareholders or share capital, and tracking annual returns and deadlines.' }
        ],
        related: ['corporate-structuring', 'process-ipo-readiness', 'company-formation']
    }
};

const jurisdictions = {
    'saudi-arabia': {
        marketEntry: {
            eyebrow: 'Saudi market entry',
            title: 'Plan your first steps in *Saudi Arabia*.',
            lead: 'Whether you’re opening your first company in the Kingdom or expanding an existing group, start with the work the Saudi entity will actually do.',
            text: 'Tell us what you’ll sell, who will own the business and whether you’ll hire locally. We’ll help you compare a Saudi company and a branch, map the documents and approvals involved, and plan for banking and the first months of operation.',
            cta: 'Discuss your Saudi setup',
            guide: 'Explore Saudi company formation',
            eligibility: 'Check your MISA eligibility',
            reviewTitle: 'What we review with you',
            review: [
                { title: 'Activity and ownership', text: 'Which activities you want to register, who will hold shares and whether an activity needs a separate approval.' },
                { title: 'Company and shareholder documents', text: 'Which corporate records to gather and whether they need translation, certification or attestation.' },
                { title: 'Operating requirements', text: 'What to prepare for banking, tax registrations and, if you plan to hire, employer registrations.' }
            ]
        },
        name: 'Saudi Arabia',
        city: 'Riyadh',
        chosenFor: 'A fast-transforming market at the heart of the Gulf, opening to foreign investment under Vision 2030.',
        meta: {
            title: 'Saudi Arabia company formation & business setup',
            description:
                'Set up a company in Saudi Arabia with BizPath: MISA investor registration, commercial registration, ZATCA, GOSI and banking, with licensed local partners.'
        },
        hero: {
            title: 'Build in *Saudi Arabia*.',
            lead: 'The Kingdom is reshaping its economy and actively welcoming foreign investors. We guide you through licensing, registration and everything that follows.'
        },
        overview: [
            'Saudi Arabia is the largest economy in the Gulf and is in the middle of an ambitious diversification programme under Vision 2030. Sectors from technology and tourism to logistics, manufacturing and entertainment are opening up, and the government has made it easier for foreign companies to invest and operate.',
            'Setup begins with MISA investor registration, followed by commercial registration and the tax, labour and residency steps that apply to your company. We coordinate the sequence with your team and licensed local partners.'
        ],
        reasons: [
            { title: 'A market in transformation', text: 'Large-scale investment and reform under Vision 2030 are creating opportunities across many sectors.' },
            { title: 'Open to foreign ownership', text: 'Many activities allow full foreign ownership after MISA investor registration, subject to activity-specific rules and any required approvals.' },
            { title: 'Regional reach', text: 'A base for serving customers across the Gulf and the wider Middle East.' }
        ],
        structures: [
            { name: 'Limited liability company (LLC)', text: 'The most common vehicle for foreign investors. Ownership rules, capital and licensing depend on the activity.' },
            { name: 'Branch of a foreign company', text: 'Lets an existing company operate in the Kingdom without creating a separate legal entity.' },
            { name: 'Regional headquarters (RHQ)', text: 'For multinational groups managing their regional operations from Saudi Arabia, under a dedicated programme.' },
            { name: 'Joint stock company', text: 'Suited to larger ventures and companies with capital-markets ambitions.' },
            { name: 'Simplified joint stock company (SJSC)', text: 'A newer, more flexible form introduced by the Companies Law that took effect in 2023, often suited to startups and companies planning to bring in investors.' },
            { name: 'Professional company', text: 'For licensed professional activities such as engineering, accounting or legal services, where the partners generally need the relevant professional licence.' }
        ],
        authorities: [
            { name: 'Ministry of Investment (MISA)', role: 'Investor registration for foreign investors' },
            { name: 'Ministry of Commerce', role: 'Commercial registration and company matters' },
            { name: 'Saudi Business Center', role: 'A single access point for many company registration services' },
            { name: 'Zakat, Tax and Customs Authority (ZATCA)', role: 'Zakat, tax and VAT registration and e-invoicing' },
            { name: 'Ministry of Human Resources and Social Development', role: 'Labour, work permits and Saudization requirements' },
            { name: 'Qiwa', role: 'Labour services platform for work permits, contracts and Saudization' },
            { name: 'General Organization for Social Insurance (GOSI)', role: 'Social insurance registration for employers' },
            { name: 'Muqeem', role: 'Residency (iqama) services for expatriate staff' },
            { name: 'Saudi Post (SPL)', role: 'National Address registration for the company' }
        ],
        considerations: [
            'Your activity determines the type of licence, whether full foreign ownership is permitted and any capital requirements.',
            'Employers must meet Saudization (Nitaqat) requirements, which vary by sector and company size.',
            'Corporate documents from abroad usually need to be certified or apostilled, and some must be translated into Arabic.',
            'After commercial registration, the company is usually set up on several government platforms, such as the National Address, ZATCA, GOSI, Qiwa and Muqeem, before it can fully operate.',
            'Foreign employees who will be based in the Kingdom need work visas and residency permits (iqama), which are linked to the company’s labour file and Saudization status.',
            'Special economic zones and the Regional Headquarters programme offer additional incentives to qualifying companies, each with its own conditions.',
            'Bank account opening generally follows commercial registration and may involve an in-person visit.'
        ],
        faqs: [
            { q: 'Can a foreign investor own 100% of a Saudi company?', a: 'In many activities, yes. Foreign investors register their investment with the Ministry of Investment (MISA). Some activities are excluded or restricted for foreign investors, and some need approval from a sector regulator. We confirm the position for your activity before you commit.' },
            { q: 'Do I need to be in Saudi Arabia to set up?', a: 'Many steps can be handled on your behalf, but some — such as bank onboarding or certain registrations — may require a visit. We plan the process so any travel is kept to a minimum.' },
            { q: 'What happens after commercial registration?', a: 'After commercial registration, the company’s authorised representatives or licensed local partners complete the registrations it needs to operate. These may include National Address, ZATCA, GOSI, Qiwa, Muqeem, Balady and the Chamber of Commerce. We also coordinate bank account applications.' },
            { q: 'Can profits be transferred out of Saudi Arabia?', a: 'Generally, yes. Saudi Arabia does not restrict transferring profits or capital abroad. Payments to non-resident shareholders can be subject to withholding tax, and banks will expect the company’s filings and records to be in order. We explain what applies to your structure.' },
            { q: 'What is the Regional Headquarters programme?', a: 'A programme for multinational companies that run their regional operations from Saudi Arabia. It has its own eligibility criteria and obligations, which we can walk you through.' },
            { q: 'What are Saudization (Nitaqat) requirements?', a: 'Saudi employers must employ a proportion of Saudi nationals that depends on their sector and size. A company’s Nitaqat status affects how many work visas it can obtain and which government services it can use, so it is worth planning your hiring from the start.' }
        ]
    },

    'united-states': {
        name: 'United States',
        city: 'Sheridan, Wyoming',
        chosenFor: 'The world’s largest economy, with flexible entities and access to global customers, platforms and capital.',
        meta: {
            title: 'US LLC & corporation formation for non-residents',
            description:
                'Form a US LLC or C corporation from anywhere: state selection, registered agent, EIN, bank account support and annual compliance for foreign owners.'
        },
        hero: {
            title: 'Launch in the *United States*.',
            lead: 'A US company opens doors to customers, payment platforms and investors around the world. We help you choose the right state and structure — and keep it compliant.'
        },
        overview: [
            'The United States offers flexible company structures, a deep pool of customers and investors, and access to the payment and commerce platforms that global businesses rely on. Companies are formed at state level, and each state has its own fees, filing rules and annual obligations.',
            'We help you choose between an LLC and a corporation, select the state that suits your plans, and manage the formation, federal tax registration, registered agent and banking — together with the ongoing filings foreign-owned companies need to keep up with.'
        ],
        reasons: [
            { title: 'Market and platforms', text: 'Access to US customers and the payment, marketplace and software platforms built around them.' },
            { title: 'Flexible structures', text: 'LLCs for simplicity and flexibility; corporations for issuing shares and raising capital.' },
            { title: 'Investor familiarity', text: 'US corporations are a familiar, well-understood vehicle for venture and institutional investors.' }
        ],
        structures: [
            { name: 'Limited liability company (LLC)', text: 'Flexible ownership and management. Tax treatment depends on the number of members and any elections made.' },
            { name: 'C corporation', text: 'The usual choice for companies planning to raise venture capital, issue stock options or eventually list.' },
            { name: 'State selection', text: 'Wyoming and Delaware are common choices, for different reasons. The right state depends on where and how you operate.' }
        ],
        authorities: [
            { name: 'Secretary of State (state level)', role: 'Company formation, annual reports and good standing' },
            { name: 'Internal Revenue Service (IRS)', role: 'Employer Identification Number (EIN) and federal tax' },
            { name: 'Registered agent', role: 'A required in-state address for official notices' },
            { name: 'State tax authorities', role: 'Sales tax and state-level tax registrations where applicable' }
        ],
        considerations: [
            'Every company needs a registered agent in its state of formation, and most states require annual reports or franchise taxes.',
            'Foreign-owned US companies can have federal reporting obligations even when they have no US income.',
            'Federal beneficial ownership reporting rules have changed recently. We confirm what applies to your company at the time of filing.',
            'Non-resident owners may need additional documentation to open US bank accounts.'
        ],
        faqs: [
            { q: 'Should I form an LLC or a corporation?', a: 'An LLC is often simpler for owner-operated businesses. A C corporation is usually preferred if you plan to raise venture capital, issue stock options or list. We explain the tax and practical implications for your situation.' },
            { q: 'Which state should I choose?', a: 'It depends on where you will operate, how you plan to raise money and your budget for annual fees. Wyoming and Delaware are popular, but they suit different needs. We recommend a state after understanding your plans.' },
            { q: 'Can a non-US resident own a US company?', a: 'Yes. There is no US citizenship or residency requirement to own an LLC or corporation, although non-residents should plan for banking and tax-reporting requirements.' },
            { q: 'Can a foreign owner get an EIN without a Social Security Number?', a: 'Yes. Foreign-owned US companies can obtain an Employer Identification Number from the IRS without an SSN or ITIN by applying on Form SS-4. Processing can take longer than the online application available to US applicants.' },
            { q: 'What annual obligations does a US company have?', a: 'Most states require an annual report, a franchise tax or both, and every company must keep a registered agent. Federal tax returns are also due, including information returns for many foreign-owned companies, such as Form 5472 for foreign-owned single-member LLCs.' }
        ]
    },

    'united-kingdom': {
        name: 'United Kingdom',
        city: 'London',
        chosenFor: 'A trusted legal system, efficient incorporation and a respected base for international business.',
        meta: {
            title: 'UK company formation for non-residents',
            description:
                'Register a UK limited company with BizPath: Companies House incorporation, registered office, HMRC registrations, banking support and ongoing compliance.'
        },
        hero: {
            title: 'Establish in the *United Kingdom*.',
            lead: 'The UK combines a respected legal system with an efficient, largely digital incorporation process. We set your company up properly and keep it in good standing.'
        },
        overview: [
            'A UK company carries credibility with customers, partners and investors worldwide. Incorporation through Companies House is efficient, English law is widely used in international contracts, and London remains one of the world’s leading financial centres.',
            'We coordinate incorporation, the registered office, HMRC registration and ongoing filings. Your authorised representatives or licensed local providers complete the regulated steps.'
        ],
        reasons: [
            { title: 'Credibility', text: 'A familiar, respected jurisdiction for customers, partners and investors.' },
            { title: 'Efficient incorporation', text: 'A clear, largely online process through Companies House.' },
            { title: 'Legal certainty', text: 'English law and courts are widely chosen for international commercial agreements.' }
        ],
        structures: [
            { name: 'Private company limited by shares (Ltd)', text: 'The standard vehicle for most businesses, with liability limited to the shares held.' },
            { name: 'Limited liability partnership (LLP)', text: 'Often used by professional firms and partnerships that want flexibility with limited liability.' },
            { name: 'UK establishment of an overseas company', text: 'Registers a foreign company’s presence in the UK without forming a new subsidiary.' },
            { name: 'Public limited company (PLC)', text: 'For companies that intend to offer shares to the public.' }
        ],
        authorities: [
            { name: 'Companies House', role: 'Incorporation, confirmation statements, accounts and the public register' },
            { name: 'HM Revenue & Customs (HMRC)', role: 'Corporation Tax, VAT and payroll (PAYE)' },
            { name: 'Registered office', role: 'A required UK address for official correspondence' }
        ],
        considerations: [
            'Every UK company needs a registered office address in the UK.',
            'Companies must keep a register of people with significant control and file annual accounts and a confirmation statement.',
            'New identity verification requirements for directors and people with significant control are being phased in.',
            'VAT registration becomes mandatory above a turnover threshold, and voluntary registration can sometimes help.'
        ],
        faqs: [
            { q: 'Can a non-resident set up a UK company?', a: 'Yes. Directors and shareholders do not need to live in the UK, but the company needs a UK registered office address and its officers must meet identity verification requirements.' },
            { q: 'What ongoing filings does a UK company have?', a: 'At a minimum, annual accounts and a confirmation statement with Companies House, and a Corporation Tax return with HMRC. Other filings depend on VAT registration and whether you employ staff.' },
            { q: 'Is it difficult to open a UK bank account as a non-resident?', a: 'It can take longer, and some banks require UK-resident directors. Regulated payment and e-money providers can be an alternative. We help you find a suitable option.' },
            { q: 'How long does it take to register a UK company?', a: 'Companies House usually registers complete online applications within about a day. Identity verification for directors and people with significant control, and opening a bank account, can take longer, so it is worth preparing them early.' },
            { q: 'Is there a minimum share capital for a UK limited company?', a: 'No. A private limited company has no minimum share capital, and many start with a nominal amount. Banks and partners may still expect the company to be adequately funded for its activity.' }
        ]
    },

    turkiye: {
        name: 'Türkiye',
        city: 'Istanbul',
        chosenFor: 'A large, diversified economy bridging Europe and Asia, with a customs union with the EU and a strong manufacturing base.',
        meta: {
            title: 'Company formation in Türkiye (Turkey)',
            description:
                'Set up a limited or joint stock company in Türkiye as a foreign investor: trade registry, tax number, sworn translations, banking and ongoing compliance.'
        },
        hero: {
            title: 'Expand into *Türkiye*.',
            lead: 'Türkiye links Europe, the Middle East and Central Asia, and treats foreign investors the same as local ones. We take you through registration, tax and banking — and keep your company compliant.'
        },
        overview: [
            'With more than 85 million people, a customs union with the European Union for industrial goods and a deep manufacturing and services base, Türkiye is both a sizeable market and a regional hub. Istanbul is its commercial centre, with direct flights across Europe, the Gulf and Central Asia.',
            'Under the Foreign Direct Investment Law, foreign investors can set up and fully own companies on the same terms as Turkish investors. Companies are registered with the trade registry through the Ministry of Trade’s MERSİS system, then with the tax office and the Social Security Institution. We coordinate each step and the documents behind it.'
        ],
        reasons: [
            { title: 'A bridge between regions', text: 'A base for serving customers across Europe, the Middle East, the Caucasus and Central Asia.' },
            { title: 'Equal treatment for investors', text: 'Full foreign ownership in most sectors, with the same rights as Turkish-owned companies.' },
            { title: 'Industry and talent', text: 'A strong manufacturing base and a large, skilled and young workforce.' }
        ],
        structures: [
            { name: 'Limited company (Ltd. Şti.)', text: 'The most common vehicle for small and medium-sized businesses. It can have a single shareholder, and liability is limited to the capital committed.' },
            { name: 'Joint stock company (A.Ş.)', text: 'Suited to larger ventures, companies bringing in investors and regulated sectors that require it. Shares are freely transferable.' },
            { name: 'Branch of a foreign company', text: 'Lets a foreign company trade in Türkiye without forming a new company; the parent remains liable for its obligations.' },
            { name: 'Liaison office', text: 'For market research and representation only. It cannot carry out commercial activity and needs approval from the Ministry of Industry and Technology.' }
        ],
        authorities: [
            { name: 'Ministry of Trade (MERSİS)', role: 'Company registration system and trade registry matters' },
            { name: 'Trade registry offices', role: 'Company registration and publication in the Trade Registry Gazette' },
            { name: 'Revenue Administration (GİB)', role: 'Tax number, VAT, corporate tax and e-invoicing' },
            { name: 'Social Security Institution (SGK)', role: 'Employer registration and social security contributions' },
            { name: 'Ministry of Labour and Social Security', role: 'Work permits for foreign employees' },
            { name: 'Investment Office of the Presidency', role: 'Information and support for foreign investors' }
        ],
        considerations: [
            'Foreign shareholders and directors need a Turkish tax number, and documents issued abroad must be apostilled or legalised, translated into Turkish by a sworn translator and usually notarised.',
            'Minimum capital requirements apply to limited and joint stock companies and were raised recently. We confirm the current amounts for your structure.',
            'Companies keep statutory books, file VAT and corporate tax returns with the Revenue Administration, and move to e-invoicing and e-ledgers once they meet the thresholds.',
            'Foreign employees need a work permit from the Ministry of Labour and Social Security, subject to conditions such as the company’s capital, turnover and Turkish employment.',
            'Opening a bank account usually requires the tax number, the registration documents and an in-person visit by an authorised signatory.'
        ],
        faqs: [
            { q: 'Can a foreigner own 100% of a Turkish company?', a: 'In most sectors, yes. The Foreign Direct Investment Law gives foreign investors the same rights as Turkish investors, and a company can have a single foreign shareholder. Some sectors, such as broadcasting, aviation and certain property matters, have specific rules.' },
            { q: 'Do I need to travel to Türkiye to set up?', a: 'Not always. Registration can usually be handled through a power of attorney signed at a Turkish consulate or apostilled abroad. Bank account opening and some notarial steps may still require a visit.' },
            { q: 'Limited company or joint stock company?', a: 'A limited company is simpler and suits most owner-run businesses. A joint stock company suits larger projects, outside investors or a future listing, and some regulated activities require it. We compare them for your plans.' },
            { q: 'What documents are needed to register a company in Türkiye?', a: 'Typically passports and Turkish tax numbers for shareholders and managers, the articles of association and signature declarations. Foreign corporate shareholders also need their corporate documents apostilled or legalised, translated into Turkish by a sworn translator and usually notarised.' },
            { q: 'Can a Turkish company have a foreign manager?', a: 'Yes. Managers do not need to be Turkish citizens or residents, but they need a Turkish tax number, and a work permit if they will work in Türkiye.' }
        ]
    },

    pakistan: {
        name: 'Pakistan',
        city: 'Islamabad',
        chosenFor: 'A large, young market with deep talent and a growing technology and services sector.',
        meta: {
            title: 'Company registration in Pakistan for foreigners',
            description:
                'Register a company in Pakistan with BizPath: SECP incorporation, NTN and tax registration, branch or liaison office approvals, banking and compliance.'
        },
        hero: {
            title: 'Grow in *Pakistan*.',
            lead: 'Pakistan offers a large, young market and a deep pool of talent. We take you through incorporation, tax registration and the approvals foreign investors need.'
        },
        overview: [
            'With one of the world’s largest and youngest populations, Pakistan offers a substantial consumer market and a fast-growing base of technology, IT and services talent. Its location connects South Asia, Central Asia and the Middle East.',
            'Company registration runs through the Securities and Exchange Commission of Pakistan, followed by tax registration and, for foreign companies opening branches or liaison offices, approval from the Board of Investment. We coordinate each step.'
        ],
        reasons: [
            { title: 'Talent', text: 'A large, skilled workforce, particularly in technology, IT services and engineering.' },
            { title: 'Market size', text: 'One of the world’s most populous countries, with a young and increasingly digital population.' },
            { title: 'Strategic location', text: 'A bridge between South Asia, Central Asia, China and the Gulf.' }
        ],
        structures: [
            { name: 'Private limited company', text: 'The most common structure, registered with the SECP, with limited liability for shareholders.' },
            { name: 'Single member company (SMC)', text: 'A private company with one shareholder, suited to sole founders.' },
            { name: 'Branch or liaison office', text: 'Allows a foreign company to operate or represent itself in Pakistan, subject to Board of Investment approval.' },
            { name: 'Public company', text: 'For larger enterprises and companies planning to raise capital publicly.' }
        ],
        authorities: [
            { name: 'Securities and Exchange Commission of Pakistan (SECP)', role: 'Company incorporation and corporate compliance' },
            { name: 'Federal Board of Revenue (FBR)', role: 'National Tax Number (NTN) and federal taxes' },
            { name: 'Board of Investment (BOI)', role: 'Approvals for branch and liaison offices of foreign companies' },
            { name: 'Provincial revenue authorities', role: 'Sales tax on services, depending on the province' }
        ],
        considerations: [
            'Foreign directors and shareholders may be subject to security clearance as part of the registration process.',
            'Sales tax on services is administered at provincial level, so obligations depend on where you operate.',
            'Foreign investment and the repatriation of profits are subject to State Bank of Pakistan regulations.',
            'Documents issued abroad usually need to be attested or apostilled.'
        ],
        faqs: [
            { q: 'Can a foreign national own a company in Pakistan?', a: 'In most sectors, yes. Foreign shareholders and directors may need security clearance, and some sectors have specific rules. We confirm the requirements for your activity.' },
            { q: 'What is the difference between a branch and a subsidiary?', a: 'A subsidiary is a separate Pakistani company owned by your business. A branch or liaison office is an extension of your foreign company and requires Board of Investment approval. Each has different tax, liability and activity implications.' },
            { q: 'What tax registrations are needed?', a: 'Most companies need a National Tax Number from the FBR. Depending on your activity and location, you may also need sales tax registration at federal or provincial level.' },
            { q: 'How is a company registered in Pakistan?', a: 'Registration runs online through the SECP: name reservation, submission of the incorporation documents and issue of the certificate of incorporation. The company then registers for a National Tax Number with the FBR and opens a bank account. Foreign shareholders and directors may need security clearance.' },
            { q: 'Can profits be repatriated from Pakistan?', a: 'Generally yes. Dividends and profits can be sent abroad through the banking system under State Bank of Pakistan foreign exchange regulations, after applicable taxes. Recording the foreign investment properly when it comes in makes repatriation smoother later.' }
        ]
    },

    'british-virgin-islands': {
        name: 'British Virgin Islands',
        city: 'Road Town',
        chosenFor: 'An established international business centre for holding companies, joint ventures and investment structures.',
        meta: {
            title: 'BVI company formation: Business Company setup',
            description:
                'Form a BVI Business Company for holding, joint venture or investment structures, with a licensed registered agent, substance guidance and banking support.'
        },
        hero: {
            title: 'Structure through the *BVI*.',
            lead: 'The British Virgin Islands is a long-established centre for international holding and investment structures. We set up and maintain your BVI company properly.'
        },
        overview: [
            'The BVI Business Company is one of the world’s most widely used vehicles for international holding companies, joint ventures and investment structures. Its legal system is based on English common law, its corporate law is flexible, and the jurisdiction is tax-neutral.',
            'Every BVI company must work through a licensed registered agent and meet the territory’s transparency and economic substance rules. We coordinate the formation with licensed providers and help you understand and meet your ongoing obligations.'
        ],
        reasons: [
            { title: 'Flexible corporate law', text: 'Straightforward company administration and flexible share structures.' },
            { title: 'Tax neutrality', text: 'A neutral base for international holding and investment structures.' },
            { title: 'Familiar legal system', text: 'Based on English common law, with a well-developed commercial court.' }
        ],
        structures: [
            { name: 'BVI Business Company (BC)', text: 'The standard company limited by shares, used for holding, trading and investment purposes.' },
            { name: 'Holding and special-purpose vehicles', text: 'BCs used to hold shares, assets or intellectual property, or to ring-fence a project.' },
            { name: 'Limited partnership', text: 'Used for some investment fund and partnership structures.' }
        ],
        authorities: [
            { name: 'BVI Financial Services Commission (FSC)', role: 'Regulator of financial services, including registered agents' },
            { name: 'Registry of Corporate Affairs', role: 'Company incorporation and the corporate register' },
            { name: 'Licensed registered agent', role: 'Required by law for every BVI company' }
        ],
        considerations: [
            'Every BVI company must have a licensed registered agent and a registered office in the BVI.',
            'Companies carrying on certain relevant activities must meet economic substance requirements.',
            'Beneficial ownership information is held through the registered agent, and annual filings apply.',
            'Bank accounts for BVI companies are often opened outside the BVI, depending on where the business operates.'
        ],
        faqs: [
            { q: 'What is a BVI company typically used for?', a: 'Most often as a holding company, a joint-venture vehicle or part of an investment structure, because of its flexible corporate law and tax-neutral status.' },
            { q: 'What are economic substance requirements?', a: 'BVI companies carrying on certain “relevant activities” must show adequate substance — such as management, employees or premises — in the BVI. Whether they apply depends on what your company does.' },
            { q: 'Is a BVI company suitable for trading with customers?', a: 'It can be, but many businesses use a BVI company as a holding vehicle above operating companies in the markets where they trade. We help you decide which structure fits your plans.' },
            { q: 'How many directors and shareholders does a BVI company need?', a: 'At least one director and one shareholder, who can be the same person. They can be individuals or companies of any nationality, and they do not need to live in the BVI.' },
            { q: 'Do BVI companies pay tax?', a: 'The BVI does not levy corporate income tax on BVI Business Companies, which pay annual government fees instead. Owners may still be taxed in the countries where they live or operate, so take tax advice on your structure.' }
        ]
    }
};

export default {
    immigration: immigrationCopy('en'),
    growth: growthCopy('en'),
    compliance: complianceCopy('en'),
    pageFaqs: pageFaqCopy('en'),
    meta: {
        tagline: 'Your path to global business',
        description:
            'BizPath is a US business-setup and corporate consultancy. We plan and coordinate company formation, licensing, banking and corporate support across six jurisdictions through licensed local partners.',
        ogImageAlt: 'BizPath logo'
    },

    ui: {
        skip: 'Skip to content',
        mainNav: 'Main navigation',
        footerNav: 'Footer navigation',
        homeLabel: 'BizPath home',
        openMenu: 'Open menu',
        closeMenu: 'Close menu',
        menu: 'Menu',
        language: 'Language',
        breadcrumb: 'Breadcrumb',
        home: 'Home',
        localTime: 'Local time',
        explore: 'Explore',
        serviceLabel: 'Service',
        of: 'of',
        scroll: 'Scroll',
        whatsappFab: 'Chat with us on WhatsApp',
        whatsappMessage: 'Hello BizPath, I would like to talk about setting up a business.',
        relatedServices: 'Related services',
        otherJurisdictions: 'Other jurisdictions',
        idealFor: 'Ideal for',
        included: 'What’s included',
        howItWorks: 'How it works',
        goodToKnow: 'Good to know',
        availableIn: 'Available in',
        commonQuestions: 'Common questions',
        overview: 'Overview',
        why: 'Why',
        structures: 'Common structures',
        structuresTitle: 'Choose the right *vehicle*.',
        authorities: 'Authorities you may deal with',
        authoritiesNote: 'BizPath is independent and is not affiliated with any government authority.',
        considerations: 'Things to consider',
        whatWeHandle: 'How we support you here',
        disclaimerShort: 'General information only — not legal or tax advice. Requirements change and depend on your circumstances; we confirm the current position for your case.',
        readDisclaimer: 'Read our disclaimer',
        globeLabel: 'Globe showing BizPath’s six jurisdictions: Saudi Arabia, the United States, the United Kingdom, Türkiye, Pakistan and the British Virgin Islands.',
        dragHint: 'Drag to rotate',
        pageNotFound: 'Page not found',
        soon: 'Soon',
        comingSoon: 'Coming soon'
    },

    nav: {
        services: 'Services',
        jurisdictions: 'Jurisdictions',
        'why-bizpath': 'Why BizPath',
        about: 'About',
        faq: 'FAQ',
        news: 'News',
        contact: 'Contact',
        login: 'Client login',
        allServices: 'All services',
        allJurisdictions: 'All jurisdictions',
        servicesIntro: 'Twenty-two services across four disciplines — establish, operate, people and finance.',
        resources: 'Articles',
        allResources: 'All articles',
        browseArticles: 'Browse all {count} articles',
        saudiGuides: 'Saudi setup guides',
        eligibility: 'MISA eligibility check',
        formation: 'Company formation',
        licences: 'Licences',
        'why-saudi': 'Why Saudi',
        immigration: 'Immigration',

        // Mega menu and mobile menu (layout/navMenus.js).
        formationIntro: 'Set up in Saudi Arabia, the United States, the United Kingdom, Türkiye, Pakistan or the British Virgin Islands, in the structure that fits your plans.',
        licencesIntro: 'Commercial, industrial and specialised licences for doing business in Saudi Arabia.',
        whySaudiIntro: 'A large Gulf market with investment opportunities in non-oil sectors under Vision 2030.',
        formationService: 'Our formation service',
        licencesService: 'Our licensing service',
        menuLabels: {
            disciplines: 'By discipline',
            jurisdictions: 'By jurisdiction',
            companyTypes: 'Saudi company types',
            planSetup: 'Plan your setup',
            licences: 'Saudi licences',
            beforeApplying: 'Before you apply',
            relatedServices: 'Services that help',
            opportunity: 'The opportunity',
            investing: 'Investing as a foreigner',
            programmes: 'Programmes and zones'
        },
        menuItems: {
            // Company formation: jurisdictions (named from `jurisdictions`) and Saudi company types.
            'saudi-arabia': { text: 'A fast-changing market, opening to foreign investors.' },
            'united-states': { text: 'Flexible entities and access to global capital.' },
            'united-kingdom': { text: 'A trusted legal system and efficient incorporation.' },
            turkiye: { text: 'A bridge between Europe and Asia, open to investors.' },
            pakistan: { text: 'A large, young market with deep talent.' },
            'british-virgin-islands': { text: 'Holding companies and investment structures.' },
            llc: { title: 'Limited liability company (LLC)' },
            'branch-office': { title: 'Branch of a foreign company' },
            'simplified-joint-stock-company': { title: 'Simplified joint stock company' },
            'joint-stock-company': { title: 'Joint stock company' },
            'professional-company': { title: 'Professional company' },
            'regional-headquarters': { title: 'Regional headquarters (RHQ)' },
            // Licences
            'services-licence': { title: 'Services licence', text: 'Consulting, technology and other services.' },
            'trading-licence': { title: 'Trading licence', text: 'Import, distribution, retail and e-commerce.' },
            'misa-licence': { title: 'MISA investor registration', text: 'The first step for foreign investors.' },
            'manufacturing-licence': { title: 'Manufacturing licence', text: 'Factories, production lines and industrial sites.' },
            'agricultural-licence': { title: 'Agricultural licence', text: 'Farming, livestock, aquaculture and agri-tech.' },
            'commercial-registration': { title: 'Commercial registration', text: 'The company’s legal identity, and what it unlocks.' },
            // Why Saudi
            overview: { title: 'Saudi Arabia overview', text: 'The market, structures and authorities.' },
            'vision-2030': { title: 'Vision 2030', text: 'The national programme opening new sectors.' },
            'expo-2030': { title: 'Expo 2030 Riyadh', text: 'What the world expo means for business.' },
            'world-cup-2034': { title: 'FIFA World Cup 2034', text: 'Projects and supply chains ahead of 2034.' },
            'foreign-ownership': { title: 'Foreign ownership', text: 'Where full foreign ownership is possible.' },
            'setup-costs': { title: 'Setup costs', text: 'What to budget for MISA registration and setup.' },
            saudization: { title: 'Saudization and Nitaqat', text: 'Local hiring quotas, before you hire.' },
            tax: { title: 'Zakat, tax and VAT', text: 'How companies are taxed in the Kingdom.' },
            'free-zones': { title: 'Special economic zones', text: 'Zones with tax, customs and hiring incentives.' },
            incubators: { title: 'Business incubators', text: 'Soft-landing support for start-ups.' },
            'premium-residency': { title: 'Premium Residency', text: 'Residency without an employer sponsor.' }
        },
        panelTitle: 'Not sure where to start?',
        panelText: 'Tell us what you are planning. We’ll recommend the path.',
        consultCta: 'Book a consultation',
        guidesCta: 'Browse the guides'
    },

    cta: {
        book: 'Free consultation',
        whatsapp: 'Chat on WhatsApp',
        exploreServices: 'Explore services',
        call: 'Call us'
    },

    authoritiesPage: {
        eyebrow: 'Authorities and registries',
        title: 'Authorities and registries you may *work with*.',
        lead: 'BizPath helps you prepare for applications, registrations and filings. Your authorised representatives or licensed local partners submit them where required.',
        filterLabel: 'Filter by jurisdiction',
        all: 'All',
        note: 'Names are shown for identification only. BizPath is independent and is not affiliated with any government authority.',
        items: [
            { mark: 'MISA', name: 'Ministry of Investment', code: 'KSA', role: 'Investor registration for foreign investors' },
            { mark: 'MC', name: 'Ministry of Commerce', code: 'KSA', role: 'Commercial registration and company matters' },
            { mark: 'SBC', name: 'Saudi Business Center', code: 'KSA', role: 'Single access point for company registration' },
            { mark: 'ZATCA', name: 'Zakat, Tax and Customs Authority', code: 'KSA', role: 'Zakat, tax and VAT registration, e-invoicing' },
            { mark: 'HRSD', name: 'Ministry of Human Resources and Social Development', code: 'KSA', role: 'Labour, work permits and Saudization' },
            { mark: 'Qiwa', name: 'Labour services platform', code: 'KSA', role: 'Work permits and employment contracts' },
            { mark: 'GOSI', name: 'General Organization for Social Insurance', code: 'KSA', role: 'Social insurance registration for employers' },
            { mark: 'Muqeem', name: 'Residency services platform', code: 'KSA', role: 'Iqama services for expatriate staff' },
            { mark: 'SPL', name: 'Saudi Post · National Address', code: 'KSA', role: 'National Address registration for the company' },
            { mark: 'IRS', name: 'Internal Revenue Service', code: 'USA', role: 'Employer Identification Number (EIN) and federal tax' },
            { mark: 'Secretary of State', name: 'State company filings', code: 'USA', role: 'Formation, annual reports and good standing' },
            { mark: 'FinCEN', name: 'Financial Crimes Enforcement Network', code: 'USA', role: 'Beneficial ownership reporting, where it applies' },
            { mark: 'Companies House', name: 'UK company registry', code: 'UK', role: 'Incorporation, confirmation statements and accounts' },
            { mark: 'HMRC', name: 'HM Revenue & Customs', code: 'UK', role: 'Corporation Tax, VAT and payroll (PAYE)' },
            { mark: 'MERSİS', name: 'Ministry of Trade', code: 'TUR', role: 'Company registration and trade registry matters' },
            { mark: 'GİB', name: 'Revenue Administration', code: 'TUR', role: 'Tax number, VAT and corporate tax' },
            { mark: 'SGK', name: 'Social Security Institution', code: 'TUR', role: 'Employer registration and contributions' },
            { mark: 'ÇSGB', name: 'Ministry of Labour and Social Security', code: 'TUR', role: 'Work permits for foreign employees' },
            { mark: 'SECP', name: 'Securities and Exchange Commission of Pakistan', code: 'PAK', role: 'Company incorporation and corporate compliance' },
            { mark: 'FBR', name: 'Federal Board of Revenue', code: 'PAK', role: 'National Tax Number (NTN) and federal taxes' },
            { mark: 'BOI', name: 'Board of Investment', code: 'PAK', role: 'Approvals for branch and liaison offices' },
            { mark: 'SBP', name: 'State Bank of Pakistan', code: 'PAK', role: 'Banking and foreign exchange regulation' },
            { mark: 'FSC', name: 'BVI Financial Services Commission', code: 'BVI', role: 'Regulator of registered agents and financial services' },
            { mark: 'ROCA', name: 'Registry of Corporate Affairs', code: 'BVI', role: 'Company incorporation and the corporate register' }
        ]
    },

    home: {
        // Country home pages (/ksa/en/, /us/en/...). {country} is the jurisdiction's name; {intro} is its
        // one-line summary (nav.menuItems). The rest of the home page is shared with /en/.
        market: {
            metaTitle: 'Business setup & corporate services in {country}',
            metaDescription: 'BizPath helps form and license your company in {country} and coordinates business banking applications through licensed providers.',
            eyebrow: 'Business formation in {country}',
            title: 'The clear path to a business in *{country}*.',
            // {country} mid-sentence, where the name needs "the".
            countryNames: { 'united-states': 'the United States', 'united-kingdom': 'the United Kingdom', 'british-virgin-islands': 'the British Virgin Islands' }
        },
        meta: {
            title: 'Business setup & company formation abroad',
            description:
                'Set up your company in Saudi Arabia, the US, the UK, Türkiye, Pakistan or the BVI, with one team for formation, licences, banking, visas and compliance.'
        },
        hero: {
            eyebrow: 'International business and immigration',
            title: 'Set up, connect and *grow* internationally.',
            lead: 'One team for company formation, market entry and ongoing operations. Plan cross-border moves for founders, families and teams with BizPath.',
            explore: 'Explore business paths',
            // Alt text for each hero photograph.
            sceneAlts: {
                'saudi-arabia': 'The Kingdom Centre tower and the Riyadh skyline at dusk',
                'united-states': 'One World Trade Center and the Lower Manhattan skyline, New York, at dusk',
                'united-kingdom': 'The Shard and the City of London skyline at night',
                turkiye: 'Galata Tower and the Istanbul skyline at blue hour',
                pakistan: 'The Faisal Mosque in Islamabad, lit at blue hour',
                'british-virgin-islands': 'Hillside homes above a beach on Tortola, British Virgin Islands, at golden hour'
            },
            markets: 'Browse markets',
            previousMarket: 'Previous market: {country}',
            nextMarket: 'Next market: {country}'
        },
        // Government agencies strip under the hero. It follows the jurisdiction the hero is showing.
        agencies: {
            note: 'No government affiliation.',
            more: 'All authorities',
            sets: {
                'saudi-arabia': {
                    title: 'We work with all Saudi government agencies',
                    items: [
                        { key: 'MISA', name: 'Ministry of Investment (MISA)' },
                        { key: 'MC', name: 'Ministry of Commerce' },
                        { key: 'SBC', name: 'Saudi Business Center' },
                        { key: 'ZATCA', name: 'Zakat, Tax and Customs Authority (ZATCA)' },
                        { key: 'HRSD', name: 'Ministry of Human Resources and Social Development (HRSD)' },
                        { key: 'Qiwa', name: 'Qiwa' },
                        { key: 'GOSI', name: 'General Organization for Social Insurance (GOSI)' },
                        { key: 'Muqeem', name: 'Muqeem' },
                        { key: 'SPL', name: 'Saudi Post (SPL)' }
                    ]
                },
                'united-states': {
                    title: 'We work with US federal and state agencies',
                    items: [
                        { key: 'IRS', name: 'Internal Revenue Service (IRS)' },
                        { key: 'WYSOS', name: 'Wyoming Secretary of State', caption: 'Wyoming Secretary of State' },
                        { key: 'FinCEN', name: 'Financial Crimes Enforcement Network (FinCEN)', caption: 'FinCEN' },
                        { key: 'DEDOC', name: 'Delaware Division of Corporations', caption: 'Delaware Division of Corporations' },
                        { key: 'USCIS', name: 'U.S. Citizenship and Immigration Services (USCIS)' }
                    ]
                },
                'united-kingdom': {
                    title: 'We work with UK government agencies',
                    items: [
                        { key: 'CH', name: 'Companies House', caption: 'Companies House' },
                        { key: 'HMRC', name: 'HM Revenue & Customs (HMRC)' },
                        { key: 'ICO', name: 'Information Commissioner’s Office (ICO)' },
                        { key: 'FCA', name: 'Financial Conduct Authority (FCA)' }
                    ]
                },
                turkiye: {
                    title: 'We work with Turkish government agencies',
                    items: [
                        { key: 'MERSIS', name: 'Ministry of Trade (MERSİS)', caption: 'Ministry of Trade · MERSİS' },
                        { key: 'GIB', name: 'Revenue Administration (GİB)', caption: 'Revenue Administration' },
                        { key: 'SGK', name: 'Social Security Institution (SGK)', caption: 'Social Security Institution' },
                        { key: 'CSGB', name: 'Ministry of Labour and Social Security', caption: 'Ministry of Labour and Social Security' },
                        { key: 'YO', name: 'Investment Office of the Presidency' },
                        { key: 'GOC', name: 'Presidency of Migration Management', caption: 'Presidency of Migration Management' }
                    ]
                },
                pakistan: {
                    title: 'We work with Pakistan’s government agencies',
                    items: [
                        { key: 'SECP', name: 'Securities and Exchange Commission of Pakistan (SECP)', caption: 'SECP' },
                        { key: 'FBR', name: 'Federal Board of Revenue (FBR)' },
                        { key: 'BOI', name: 'Board of Investment (BOI)' },
                        { key: 'SBP', name: 'State Bank of Pakistan (SBP)', caption: 'State Bank of Pakistan' },
                        { key: 'TDAP', name: 'Trade Development Authority of Pakistan (TDAP)', caption: 'Trade Development Authority' }
                    ]
                },
                'british-virgin-islands': {
                    title: 'We work with BVI government agencies',
                    items: [
                        { key: 'FSC', name: 'BVI Financial Services Commission (FSC)', caption: 'Financial Services Commission' },
                        { key: 'ROCA', name: 'Registry of Corporate Affairs (ROCA)', caption: 'Registry of Corporate Affairs' },
                        { key: 'GVI', name: 'Government of the Virgin Islands', caption: 'Government of the Virgin Islands' }
                    ]
                }
            }
        },
        services: {
            eyebrow: 'What we do',
            title: 'Set up, operate and *grow*.',
            lead: 'Choose the service you need, or work with one team from company formation through ongoing operations.',
            all: 'View all services',
            featuredLead: 'Choose a jurisdiction and legal structure that fit your plans. We prepare your documents and coordinate filings with authorised representatives or licensed local providers.',
            featuredCta: 'Explore formation',
            start: 'Start here',
            allTitle: 'All services',
            allText: '{n} more across formation, operations, people and finance — from attestation and visas to free zones and IPO readiness.',
            marketText: 'See the full list of services available in this market.'
        },
        jurisdictions: {
            eyebrow: 'Where we work',
            title: 'Six jurisdictions. *One* standard of care.',
            lead: 'Each market has its own rules, registries and rhythms. We know how they work — and how to make them work together.',
            cardCta: 'Explore',
            previous: 'Previous country',
            next: 'Next country',
            helpTitle: 'Not sure where to set up?',
            helpText: 'We’ll compare the options with you — ownership rules, banking, tax position and the markets you want to reach.',
            helpCta: 'Get a recommendation'
        },
        process: {
            eyebrow: 'How it works',
            title: 'From idea to *operational*.',
            lead: 'A clear sequence, one point of contact, and no surprises about what comes next.',
            stepLabel: 'Step',
            prev: 'Previous steps',
            next: 'Next steps',
            steps: [
                { title: 'Conversation', text: 'We start by understanding your business, where you want to operate, who owns it and what success looks like.' },
                { title: 'Your path', text: 'We recommend the jurisdiction, structure and sequence of steps, and set out the scope, documents and fees before you commit.' },
                { title: 'Preparation', text: 'We prepare your documents, coordinate any certification or attestation, and complete identity checks with you.' },
                { title: 'Registration', text: 'We coordinate the applications your activity requires. Authorised representatives or licensed providers submit them to the relevant authorities.' },
                { title: 'Banking', text: 'We prepare your banking application and help set up the accounts and payment tools you need to trade.' },
                { title: 'Operational — and beyond', text: 'You receive a complete handover. We stay on for compliance, structuring, governance and growth.' }
            ]
        },
        audiences: {
            title: 'What’s your *next business move*?',
            lead: 'Choose the option that fits your business today. We’ll help you plan the next steps in your chosen market.',
            pathLabel: 'Services for this path',
            cta: 'Discuss this path',
            helpText: 'Still deciding where to start?',
            helpCta: 'Talk through your options',
            tabs: [
                {
                    key: 'formation',
                    label: 'Form a company',
                    summary: 'For founders setting up a new business.',
                    title: 'Plan your company setup.',
                    text: 'We help you choose a jurisdiction and legal structure, identify the documents you’ll need, and coordinate registration, licensing and bank account applications with the relevant providers.',
                    services: ['company-formation', 'licences-registrations', 'banking-payments']
                },
                {
                    key: 'expansion',
                    label: 'Enter a new market',
                    summary: 'For companies and investors expanding abroad.',
                    title: 'Choose how to enter your next market.',
                    text: 'We help you compare a branch, subsidiary or other local structure and plan how it will fit with your existing operations.',
                    services: ['market-entry-consulting', 'company-formation', 'corporate-structuring']
                },
                {
                    key: 'operations',
                    label: 'Run and grow',
                    summary: 'For businesses that are already operating.',
                    title: 'Get support after launch.',
                    text: 'We help organise your ongoing accounting, filings and corporate records, and coordinate with licensed local partners when you need specialist support.',
                    services: ['accounting', 'legal-support', 'process-ipo-readiness']
                }
            ]
        },
        principles: {
            eyebrow: 'Our approach',
            title: 'What you can expect from *us*.',
            lead: 'One team, a clear plan, and support long after setup.',
            stats: { jurisdictions: 'Jurisdictions', services: 'Services', contact: 'Point of contact' },
            items: [
                { title: 'One team, start to finish', text: 'A dedicated team that knows your file — not a chain of hand-offs between agents, banks and advisers.' },
                { title: 'Clarity before commitment', text: 'You see the recommended path, the documents involved and the scope of work before anything is filed.' },
                { title: 'Built around your plan', text: 'We recommend the structure that suits your activity, ownership and goals — not a package that suits us.' },
                { title: 'Here after day one', text: 'Formation is the beginning. Compliance, governance and growth support keep your business on track.' }
            ]
        },
        guides: {
            eyebrow: 'Planning guides',
            title: 'What to prepare before you *set up*.',
            lead: 'Use these starting points to prepare for the decisions that come up before and after registration.',
            library: 'Browse the resource library',
            items: {
                'company-formation': {
                    title: 'Compare entity options',
                    text: 'Write down who will own the entity, where your customers are and whether the new business needs to sign contracts, hire or raise capital. That gives you a basis for comparing a branch, subsidiary or standalone company.',
                    cta: 'Explore formation options'
                },
                'banking-payments': {
                    title: 'Prepare for business banking',
                    text: 'Gather your ownership records and be ready to explain where your funding comes from, what customers pay you for and which currencies you use. If you sell online, include how you plan to take payments.',
                    cta: 'Explore banking support'
                },
                'legal-support': {
                    title: 'Plan your first year of compliance',
                    text: 'Decide who will maintain company records and track filing and renewal dates. Keep your certificates, registers and resolutions together so your team can find them when a bank, adviser or authority asks.',
                    cta: 'Explore compliance support'
                }
            }
        },
        faq: {
            eyebrow: 'FAQ',
            title: 'Questions, *answered*.',
            lead: 'The questions we hear most often. If yours isn’t here, ask us directly.',
            all: 'See all questions'
        }
    },

    services: { ...services, ...servicesMore },
    delivery: {
        model: {
            eyebrow: 'How we work',
            title: 'A US consultancy with licensed local partners.',
            text: 'BizPath is a business-setup and corporate consultancy operated by RGV Technologies LLC in the United States. We advise you, plan your project and manage it from start to finish. Independent, licensed local partners handle regulated services such as government filings, visa processing, certified translation, legal opinions, tax filings and registered-agent services. Where your own authorised representatives can submit applications, we coordinate with them. BizPath remains your single point of contact.'
        },
        label: 'Delivered by',
        services: {
            'company-formation': 'Your authorised representatives or local providers submit registry filings. Licensed local partners provide registered-agent services where required. BizPath coordinates the process.',
            'licences-registrations': 'Government applications are submitted by the company’s authorised representatives or by licensed local providers where required. BizPath maps, prepares and coordinates each filing.',
            'banking-payments': 'Banks and payment providers make their own decisions and run their own checks.',
            'corporate-structuring': 'Legal documents and legal opinions are delivered by qualified lawyers licensed in the relevant country. BizPath develops the commercial brief and coordinates counsel.',
            'process-ipo-readiness': 'IPO advisory, underwriting and legal opinions are provided by licensed financial advisers and law firms. We support readiness and coordination.',
            'legal-support': 'Contract drafting and any legal opinion are delivered by qualified lawyers licensed in the relevant country. BizPath scopes the work, manages counsel and coordinates the transaction.',
            'saudi-partners': 'We do not provide nominee shareholders or nominee directors.',
            'free-zones': 'Applications are submitted by the client’s authorised representatives or through licensed local providers where required. BizPath prepares and coordinates the process.',
            'gro-pro-services': 'Government relations work in Saudi Arabia is carried out by licensed government-services partners under the client’s authorisation.',
            'document-attestation': 'Attestation and apostille are issued by the competent authorities. We prepare, submit through authorised channels and track the documents.',
            'legal-translation': 'Certified translations are issued by licensed translation offices accepted by the receiving authority.',
            'iso-certification': 'We prepare organisations for certification. Certificates are issued only by accredited certification bodies.',
            'real-estate': 'Property transactions are handled by licensed real-estate brokers, and leases are registered on Ejar where required.',
            'work-visas': 'Applications are submitted through the employer’s own Qiwa and Muqeem accounts or by a licensed government-services provider. BizPath prepares the file and manages each step.',
            'visit-visas': 'Applications are submitted by the applicant or the inviting company on the official platforms, with our guidance.',
            'premium-residency': 'Applications are submitted on the Premium Residency Center’s official platform in the applicant’s name.',
            'payroll-hr': 'Payroll is run on the company’s own GOSI and Mudad accounts, by the company or a licensed payroll partner.',
            'job-applications': 'We help individuals prepare CVs, profiles and applications. We are not a recruitment agency and do not place workers.',
            accounting: 'Bookkeeping is delivered by qualified accountants. Statutory audits are performed only by licensed audit firms.',
            'zakat-tax': 'Returns are prepared from your records and filed by your company or a tax agent appointed on ZATCA’s portal. Audited financial statements are prepared by a licensed auditor.'
        }
    },
    serviceGroups: {
        establish: { title: 'Establish', lead: 'Plan your entry, form the company, license it and open its accounts.' },
        operate: { title: 'Operate', lead: 'Government transactions, documents, suppliers, standards and premises.' },
        people: { title: 'People and residency', lead: 'Visas, residency and payroll for owners, staff and visitors.' },
        finance: { title: 'Finance, legal and growth', lead: 'Accounts, tax, structure, legal support and readiness to scale.' }
    },
    saudiHub: {
        eyebrow: 'Saudi setup guides',
        title: 'Go deeper on *Saudi* setup.',
        lead: 'Entity types, licences and programmes explained in plain language.',
        checkTitle: 'Do you qualify for a MISA licence?',
        checkText: 'Answer six quick questions for a first view of your position. It takes about three minutes and needs no account.',
        checkCta: 'Start the eligibility check'
    },
    servicesPage: {
        marketFilter: 'Show services for',
        allMarkets: 'All markets',
        meta: {
            title: 'Business setup & corporate services',
            description:
                'Explore 22 business services: company formation, licences, bank account support, visas, GRO/PRO, accounting, zakat and tax, and corporate structuring.'
        },
        hero: {
            eyebrow: 'Services',
            title: 'Every service you need. *One* team.',
            lead: 'Each service stands on its own. Together they cover the full journey — from choosing where to incorporate to running a company that is ready to grow.'
        },
        engage: {
            eyebrow: 'Working with us',
            title: 'Simple to *start*.',
            steps: [
                { title: 'Talk to us', text: 'A consultation to understand your plans and answer your first questions.' },
                { title: 'Receive a proposal', text: 'A recommended path with the scope, documents and fees set out in writing.' },
                { title: 'We get to work', text: 'Your dedicated team takes it from there and keeps you updated at every step.' }
            ]
        }
    },

    jurisdictions,
    jurisdictionsPage: {
        meta: {
            title: 'Compare countries for company formation',
            description:
                'Compare company formation in Saudi Arabia, the US, the UK, Türkiye, Pakistan and the BVI: structures, registries, ownership rules and what each suits.'
        },
        hero: {
            eyebrow: 'Jurisdictions',
            title: 'Six jurisdictions, *one* team.',
            lead: 'Different markets, different rules. We help you choose where to establish your business — and make every jurisdiction in your structure work together.'
        },
        glance: {
            eyebrow: 'At a glance',
            title: 'Compare the *options*.',
            columns: ['Jurisdiction', 'Commonly used structures', 'Main registry or authority', 'Often chosen for'],
            rows: {
                'saudi-arabia': ['LLC, branch, regional HQ', 'Ministry of Investment and Ministry of Commerce', 'Access to a large Gulf market and opportunities in non-oil sectors'],
                'united-states': ['LLC, C corporation', 'Secretary of State of the chosen state; IRS', 'US customers, platforms and investors'],
                'united-kingdom': ['Private limited company, LLP', 'Companies House; HMRC', 'Credibility and legal certainty'],
                turkiye: ['Limited company, joint stock company, branch', 'Ministry of Trade (MERSİS); trade registry; GİB', 'A bridge to Europe, the Middle East and Central Asia'],
                pakistan: ['Private limited company, SMC, branch', 'SECP; FBR; Board of Investment', 'Talent and a large, young market'],
                'british-virgin-islands': ['BVI Business Company', 'Registry of Corporate Affairs; licensed agent', 'Holding and investment structures']
            }
        },
        choose: {
            eyebrow: 'Choosing well',
            title: 'What decides the *right* jurisdiction.',
            factors: [
                { title: 'Where your customers are', text: 'Some markets require — or reward — a local entity.' },
                { title: 'Who owns the business', text: 'Ownership rules, nationality and residency all shape the options.' },
                { title: 'How you will bank', text: 'Banking and payment access can matter as much as the registration itself.' },
                { title: 'Your tax position', text: 'Where the company and its owners are taxed, coordinated with tax advisers.' },
                { title: 'Your plans for capital', text: 'Investors, listing ambitions and exits all favour certain structures.' },
                { title: 'Substance and operations', text: 'Where decisions are made and people work has legal and tax consequences.' }
            ],
            cta: 'Get a recommendation'
        }
    },

    about: {
        meta: {
            title: 'About us: business setup consultancy',
            description:
                'BizPath is a US business setup consultancy that helps founders, companies and investors establish and grow in six jurisdictions, with one dedicated team.'
        },
        hero: {
            eyebrow: 'About BizPath',
            title: 'We make the complex feel *clear*.',
            lead: 'BizPath exists for one reason: setting up a business abroad should not feel like solving a puzzle in a language you don’t speak.'
        },
        story: {
            eyebrow: 'Our story',
            title: 'One team instead of *ten* conversations.',
            paragraphs: [
                'Expanding internationally usually means working with many parties at once — registries, agents, banks, accountants, lawyers and translators — each with their own process and timeline. Information gets lost between them, and the business owner becomes the project manager.',
                'BizPath brings all of it together. We give you one dedicated team that plans the path, coordinates every party and keeps you informed, so you can make good decisions and get on with building your business.'
            ]
        },
        model: {
            eyebrow: 'How we work',
            title: 'You talk to us. We *coordinate* the rest.',
            lead: 'Your dedicated BizPath team sits at the centre of your project and works with the specialists each step requires.',
            you: 'You',
            team: 'Your BizPath team',
            nodes: ['Registries and authorities', 'Registered agents', 'Banks and payment providers', 'Local counsel', 'Tax advisers and accountants', 'Translators and notaries']
        },
        values: {
            eyebrow: 'What guides us',
            title: 'Principles we *work* by.',
            items: [
                { title: 'Straight answers', text: 'We tell you what a jurisdiction really requires — including the parts that are slow, costly or uncertain.' },
                { title: 'Ownership', text: 'Your project has a dedicated team that is accountable for moving it forward.' },
                { title: 'Discretion', text: 'Your information is handled carefully and shared only with the parties your case needs.' },
                { title: 'The long view', text: 'We design for where your business is going, not just for the first filing.' }
            ]
        },
        company: {
            eyebrow: 'The company',
            title: '*BizPath*.',
            text: 'We serve clients establishing and growing businesses in Saudi Arabia, the United States, the United Kingdom, Türkiye, Pakistan and the British Virgin Islands.',
            addressLabel: 'Address'
        }
    },

    why: {
        meta: {
            title: 'Why choose BizPath for business setup',
            description:
                'One accountable team, a written scope before work starts, licensed local partners and support long after setup. See what working with BizPath is like.'
        },
        hero: {
            eyebrow: 'Why BizPath',
            title: 'One team. One *clear* path.',
            lead: 'Setting up a business abroad shouldn’t mean managing every registry, bank and adviser yourself. Here’s what changes when BizPath walks the path with you.'
        },
        statement: {
            eyebrow: 'Our promise',
            text: 'Expanding abroad means new laws, new licences, new banks and new paperwork. BizPath turns all of it into one clear path — and walks it with you, from first idea to fully operational.',
            facts: [
                { value: '1', label: 'dedicated team for your whole journey' },
                { value: '6', label: 'jurisdictions across three continents' }
            ]
        }
    },

    contact: {
        meta: {
            title: 'Contact us: free business setup consultation',
            description:
                'Book a free, no-obligation consultation on company formation, licences, banking, visas or structuring. Call or WhatsApp +1 (229) 536-0928.'
        },
        hero: {
            eyebrow: 'Contact',
            title: 'Start with a *conversation*.',
            lead: 'Tell us what you are planning. We’ll come back to you to arrange a consultation and talk through the path.'
        },
        side: {
            title: 'Prefer to talk now?',
            text: 'Call or message us on WhatsApp.',
            phone: 'Phone and WhatsApp',
            email: 'Email',
            hours: 'Office hours',
            address: 'Address',
            reassure: ['Free, with no obligation', 'A specialist who knows your market', 'Your details stay confidential'],
            office: 'Office',
            openMaps: 'Open in Maps',
            nextTitle: 'What happens next',
            next: ['Tell us what you need and how to reach you.', 'Pick a time that suits you — or we contact you to arrange one.', 'Meet a specialist and receive a recommended path and a written proposal.']
        },
        form: {
            title: 'Request your free consultation',
            intro: 'Fields marked * are required.',
            servicesLabel: 'What do you need help with?',
            jurisdictionsLabel: 'Where are you looking to establish?',
            notSure: 'Not sure yet',
            name: 'Full name',
            email: 'Email',
            phone: 'Phone or WhatsApp',
            phoneHint: 'Include your country code',
            company: 'Company name',
            optional: 'optional',
            country: 'Country of residence',
            countryPlaceholder: 'Select a country',
            timeline: 'When would you like to start?',
            timelineOptions: [
                { value: 'asap', label: 'As soon as possible' },
                { value: '1-3-months', label: 'Within 1–3 months' },
                { value: '3-6-months', label: 'Within 3–6 months' },
                { value: 'exploring', label: 'Just exploring' }
            ],
            contactMethod: 'How should we contact you?',
            methods: [
                { value: 'email', label: 'Email' },
                { value: 'phone', label: 'Phone call' },
                { value: 'whatsapp', label: 'WhatsApp' }
            ],
            message: 'Tell us about your plans',
            messagePlaceholder: 'Your business, the activity you plan to carry out, and anything else we should know.',
            consent: 'I agree that BizPath may use these details to respond to my enquiry, as described in the',
            privacy: 'Privacy Policy',
            submit: 'Send request',
            // Steps (BpInquiryForm). The third, booking, only shows when a Cal.com link is configured.
            steps: ['Your needs', 'Your details', 'Book a time'],
            servicesShort: 'Services',
            servicesFor: 'Services available in {country}',
            servicesForMany: 'Services available in your chosen countries',
            showAll: 'Show all {n} services',
            showFewer: 'Show fewer services',
            edit: 'Edit',
            noneSelected: 'Nothing chosen yet — we’ll cover it on the call',
            stepOf: 'Step {n} of {total}',
            step1Title: 'What can we help with?',
            step1Intro: 'Choose any that apply — it helps us bring the right specialist to the call. Not sure yet? Just continue.',
            step2Title: 'How can we reach you?',
            step3Title: 'Choose a time for your free consultation',
            step3Intro: 'A video call with a BizPath specialist. Your details are already filled in — pick a time that suits you.',
            next: 'Continue',
            back: 'Back',
            toBooking: 'Continue to booking',
            saved: 'Your request is saved.',
            skipBooking: 'Skip — contact me to arrange a time',
            bookingLoading: 'Loading available times…',
            bookingFallback: 'The booking calendar didn’t load here.',
            bookingOpen: 'Open the booking page',
            bookedTitle: 'Your consultation is booked.',
            bookedWhen: 'When',
            bookedText: 'A calendar invitation with the video link is on its way to {email}.',
            sending: 'Sending…',
            errors: {
                required: 'This field is required.',
                email: 'Enter a valid email address.',
                phone: 'Enter a valid phone number, including the country code.',
                consent: 'Please confirm you agree so we can respond.',
                summary: 'Please check the highlighted fields.',
                network: 'We couldn’t send your request just now. Please try again, or message us on WhatsApp.',
                rate: 'Too many attempts in a short time. Please wait a minute and try again.'
            },
            success: {
                title: 'Thank you — your request has been sent.',
                text: 'We’ll be in touch to arrange your consultation.',
                reference: 'Your reference',
                whatsapp: 'Continue on WhatsApp',
                again: 'Send another request'
            }
        }
    },

    faqPage: {
        meta: {
            title: 'Company formation FAQs: ownership, banking, fees',
            description:
                'Straight answers on international company formation: foreign ownership, documents, timelines, bank accounts, Saudi setup, fees and working with BizPath.'
        },
        hero: {
            eyebrow: 'FAQ',
            title: 'Questions, *answered*.',
            lead: 'Clear answers to what our clients ask most. If yours isn’t here, we’re happy to help directly.'
        },
        groups: [
            {
                title: 'Getting started',
                items: [
                    { q: 'Which jurisdiction is right for my business?', a: 'It depends on where your customers are, who owns the business, how you will bank, your tax position and your plans for raising capital. In a consultation we compare the options and recommend a path.' },
                    { q: 'What do you need from me to begin?', a: 'A short description of your business and plans, the details of the owners and directors, and an idea of your timeline. We tell you exactly which documents are needed once we recommend a path.' },
                    { q: 'Can you help if my company already exists?', a: 'Yes. Many clients come to us for licences, banking, restructuring, corporate secretarial support or IPO readiness for companies that are already operating.' },
                    { q: 'Do you work with clients from any country?', a: 'Our clients come from many countries. Our services focus on establishing and supporting businesses in Saudi Arabia, the United States, the United Kingdom, Türkiye, Pakistan and the British Virgin Islands.' }
                ]
            },
            {
                title: 'Formation and ownership',
                items: [
                    { q: 'Can I own 100% of my company as a foreigner?', a: 'In many jurisdictions and activities, yes. Some activities restrict foreign ownership or require additional approvals. We check your specific activity before recommending a structure.' },
                    { q: 'Do I need to travel?', a: 'Often not, but some registrations and bank onboarding processes require an in-person visit or video verification. We tell you at the start and plan to keep travel to a minimum.' },
                    { q: 'How long does it take?', a: 'Timelines vary by jurisdiction, activity and how quickly documents are ready. We give you a realistic estimate after reviewing your case, and keep you updated throughout.' },
                    { q: 'Will my documents need to be certified or translated?', a: 'Frequently. Many authorities require certified, notarised or apostilled copies, and some require translations. We tell you exactly what is needed and can coordinate it.' }
                ]
            },
            {
                title: 'Banking',
                items: [
                    { q: 'Can you guarantee a bank account?', a: 'No one can guarantee a bank account — decisions rest with each bank. We prepare a complete, accurate application and approach providers that suit your profile, which gives you the best chance.' },
                    { q: 'Can I bank remotely?', a: 'Some banks and regulated payment providers offer remote onboarding; others require a visit. We explain the realistic options for your jurisdiction and profile.' }
                ]
            },
            {
                title: 'Saudi Arabia',
                items: [
                    { q: 'Do I need a Saudi partner or sponsor?', a: 'Often not. Where an activity is open to foreign investment, a foreign investor can own the company outright after MISA investor registration. Where a Saudi partner is required or useful, we help find and vet one. Every structure reflects the true ownership. Nominee arrangements (tasattur) are prohibited in Saudi Arabia and we do not facilitate them.' },
                    { q: 'Can profits be transferred out of Saudi Arabia?', a: 'Generally, yes. Saudi Arabia does not restrict transferring profits or capital abroad. Payments to non-resident shareholders can be subject to withholding tax, and banks will expect the company’s filings and records to be in order.' },
                    { q: 'Can you help with visas and residency for our team?', a: 'Yes. We plan and coordinate work visas, work permits, iqamas, family visas, visit visas and Premium Residency applications. Employers submit work and residency applications through their own accounts or through licensed Saudi providers. Visit visas and Premium Residency use the relevant official platforms. The authorities make the final decisions.' },
                    { q: 'Do you handle accounting, zakat and tax after setup?', a: 'We coordinate bookkeeping, payroll and GOSI, VAT, zakat and income tax compliance, and government relations. Regulated work is delivered by licensed partners in the Kingdom.' }
                ]
            },
            {
                title: 'Working with BizPath',
                items: [
                    { q: 'How much do your services cost?', a: 'Fees depend on the jurisdiction, the structure and the scope of work. After a consultation we send a written proposal, so you know what is included before you commit.' },
                    { q: 'Do you provide legal or tax advice?', a: 'BizPath provides business and corporate consultancy. Licensed local lawyers and tax advisers provide legal and tax advice. We coordinate their work.' },
                    { q: 'Is my information kept confidential?', a: 'Yes. We use your information to deliver our services and share it only with the parties your case requires — such as registries, registered agents, banks or local counsel — as described in our Privacy Policy.' },
                    { q: 'How will we communicate?', a: 'By video call, phone, email or WhatsApp — whichever suits you. Your dedicated team keeps you updated at every stage.' }
                ]
            }
        ]
    },

    legal: {
        updatedLabel: 'Last updated',
        updated: '2 December 2026',
        contents: 'On this page',
        docs: {
            privacy: {
                title: 'Privacy Policy',
                description: 'How BizPath, a brand of RGV Technologies LLC, collects, uses and protects personal information.',
                intro: 'This policy explains how BizPath, a brand of RGV Technologies LLC (“BizPath”, “we”, “us”), collects, uses, shares and protects personal information when you visit our website or contact us.',
                sections: [
                    { h: 'Who we are', p: ['BizPath is operated by RGV Technologies LLC, 30 N Gould St, Ste N, Sheridan, WY 82801, USA. RGV Technologies LLC is responsible for the personal information described in this policy.'] },
                    { h: 'Information we collect', p: ['Information you give us: when you submit an enquiry or contact us, we collect the details you provide, such as your name, email address, phone number, company name, country of residence, the services and jurisdictions you are interested in, and your message.', 'Information collected automatically: our servers record technical information needed to operate and secure the website, such as your IP address, browser type and the pages requested. We store your language preference in your browser so the website opens in the language you chose.', 'Information from your project: if you become a client, we collect the information needed to deliver our services, such as identity documents, corporate documents and information about owners and directors.'] },
                    { h: 'How we use information', p: ['We use personal information to respond to enquiries and arrange consultations; to deliver and administer our services; to meet legal, regulatory and know-your-customer obligations; to keep our website and systems secure; and to improve our services.', 'We do not sell personal information, and we do not use it for automated decision-making that has legal effects on you.'] },
                    { h: 'Legal bases', p: ['Where data protection laws require a legal basis, we rely on: taking steps at your request before entering into a contract, and performing that contract; complying with legal obligations; our legitimate interests in running and securing our business, balanced against your rights; and your consent, where we ask for it. You may withdraw consent at any time.'] },
                    { h: 'Sharing information', p: ['We share personal information only where it is needed: with registries, government authorities, registered agents, banks, payment providers, local counsel, tax advisers, translators and notaries involved in your case; with service providers that host our website, systems and communications under appropriate confidentiality obligations, including Cal.com, which handles consultation bookings when you choose a time; and where required by law or to protect our rights.', 'If you contact us through WhatsApp, your messages are also processed by WhatsApp under its own terms and privacy policy.'] },
                    { h: 'International transfers', p: ['Because we work across several jurisdictions, your information may be transferred to and processed in countries other than your own, including the United States. Where required, we use appropriate safeguards for these transfers.'] },
                    { h: 'Retention', p: ['We keep enquiry information for as long as needed to respond and to follow up on your enquiry, and client information for as long as needed to provide our services and meet legal and regulatory record-keeping obligations. We then delete or anonymise it.'] },
                    { h: 'Security', p: ['We use technical and organisational measures to protect personal information, including encrypted connections and access controls. No method of transmission or storage is completely secure, but we work to protect your information and to respond promptly to any incident.'] },
                    { h: 'Your rights', p: ['Depending on where you live, you may have the right to access, correct or delete your personal information, to object to or restrict certain processing, to data portability, and to withdraw consent. You may also have the right to complain to a data protection authority. To exercise your rights, contact us using the details below.'] },
                    { h: 'Cookies, analytics and local storage', p: ['Our website does not use advertising cookies. We store your language preference and analytics choice in your browser’s local storage. If analytics is configured, it remains off until you accept it through the privacy choices shown on the website. You can change that choice at any time.'] },
                    { h: 'Changes to this policy', p: ['We may update this policy from time to time. The “last updated” date shows when it last changed.'] },
                    { h: 'Contact', p: ['For privacy questions or requests, email hello@bizpath.org, contact us at +1 (229) 536-0928 (phone or WhatsApp), or write to RGV Technologies LLC, 30 N Gould St, Ste N, Sheridan, WY 82801, USA.'] }
                ]
            },
            terms: {
                title: 'Terms of Use',
                description: 'The terms that apply to your use of the BizPath website.',
                intro: 'These terms apply to your use of the BizPath website, operated by RGV Technologies LLC. By using the website, you agree to them. Our services are provided under separate written engagement terms.',
                sections: [
                    { h: 'About this website', p: ['The website provides general information about BizPath and its services. It does not create a client relationship. A client relationship begins only when we agree an engagement with you in writing.'] },
                    { h: 'No professional advice', p: ['Content on the website is general information and is not legal, tax, financial or other professional advice. Do not act on it without advice that takes your circumstances into account. See our Disclaimer for more detail.'] },
                    { h: 'Use of the website', p: ['You agree to use the website lawfully and not to misuse it — for example by attempting to gain unauthorised access, interfering with its operation, submitting false information or sending unsolicited or automated messages through its forms.'] },
                    { h: 'Intellectual property', p: ['The website and its content, including text, graphics, logos and design, belong to RGV Technologies LLC or its licensors. You may view and print pages for your own reference, but you may not reproduce, distribute or modify them for commercial purposes without our written permission.'] },
                    { h: 'Third-party links and services', p: ['The website may link to third-party websites and services, such as WhatsApp or map services. We are not responsible for their content, availability or privacy practices.'] },
                    { h: 'Availability', p: ['We aim to keep the website available and accurate, but we do not guarantee that it will be uninterrupted, error-free or always up to date, and we may change or withdraw content at any time.'] },
                    { h: 'Limitation of liability', p: ['To the extent permitted by law, RGV Technologies LLC is not liable for any loss arising from your use of, or reliance on, the website or its content. Nothing in these terms limits liability that cannot be limited by law.'] },
                    { h: 'Governing law', p: ['These terms are governed by the laws of the State of Wyoming, United States, without regard to its conflict of law rules, and disputes relating to them are subject to the courts of that state, unless mandatory law where you live provides otherwise.'] },
                    { h: 'Language', p: ['These terms are published in English, Arabic and Turkish. If the versions differ, the English version prevails.'] },
                    { h: 'Changes', p: ['We may update these terms from time to time. Continued use of the website after a change means you accept the updated terms.'] },
                    { h: 'Contact', p: ['Questions about these terms can be emailed to hello@bizpath.org, sent to RGV Technologies LLC, 30 N Gould St, Ste N, Sheridan, WY 82801, USA, or raised by phone or WhatsApp at +1 (229) 536-0928.'] }
                ]
            },
            disclaimer: {
                title: 'Disclaimer',
                description: 'Important information about the general nature of the content on the BizPath website.',
                intro: 'Please read this disclaimer before relying on any information on the BizPath website.',
                sections: [
                    { h: 'General information only', p: ['Information about jurisdictions, company structures, licences, tax registrations, banking and regulation on this website is provided for general guidance. It is not legal, tax, financial or investment advice and is not a substitute for advice on your specific circumstances.'] },
                    { h: 'Requirements change', p: ['Laws, regulations, fees and administrative practices change frequently and differ by activity, nationality, residency and structure. While we take care to keep the website accurate, information may not reflect the latest position. We confirm the current requirements for your case before you commit.'] },
                    { h: 'No guarantees of outcomes', p: ['Decisions by registries, government authorities, banks, payment providers and other third parties are made independently. BizPath does not guarantee approvals, timelines, account openings or any other outcome that depends on a third party.'] },
                    { h: 'Professional services', p: ['BizPath provides corporate services. Where a matter requires a licensed lawyer, tax adviser, auditor or other regulated professional in a particular jurisdiction, we work with qualified professionals, who remain responsible for their own advice.'] },
                    { h: 'Third-party names', p: ['Names of government bodies, programmes and other organisations are used for identification only. BizPath is independent and is not affiliated with or endorsed by any government authority.'] }
                ]
            }
        }
    },

    analyticsConsent: {
        title: 'Your privacy choices',
        text: 'With your permission, we use analytics to understand how the website is used and improve it. Analytics remains off unless you accept.',
        privacy: 'Read our Privacy Policy.',
        accept: 'Accept analytics',
        decline: 'Decline',
        settings: 'Privacy choices'
    },

    footer: {
        statement: 'One clear path to a global business.',
        regulatory: 'BizPath is a brand of RGV Technologies LLC, 30 N Gould St, Ste N, Sheridan, WY 82801, USA. BizPath is not a law firm, accounting firm, bank or government agency, and is not affiliated with any government authority. Regulated services are delivered through licensed partners.',
        servicesTitle: 'Services',
        jurisdictionsTitle: 'Jurisdictions',
        companyTitle: 'Company',
        contactTitle: 'Contact',
        legalTitle: 'Legal',
        privacy: 'Privacy Policy',
        terms: 'Terms of Use',
        disclaimer: 'Disclaimer',
        rights: 'All rights reserved.',
        backToTop: 'Back to top',
        social: {
            linkedin: 'BizPath on LinkedIn',
            x: 'BizPath on X',
            instagram: 'BizPath on Instagram',
            facebook: 'BizPath on Facebook',
            youtube: 'BizPath on YouTube',
            tiktok: 'BizPath on TikTok'
        }
    },

    notFound: {
        meta: { title: 'Page not found', description: 'The page you were looking for could not be found.' },
        eyebrow: '404',
        title: 'This path doesn’t lead *anywhere* — yet.',
        text: 'The page you were looking for has moved or no longer exists. These links will get you back on track.',
        home: 'Back to home',
        services: 'Our services',
        contact: 'Contact us'
    }
};
