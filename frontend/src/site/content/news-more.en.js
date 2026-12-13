import { localNews } from './editorial.js';
import { saudiNews } from './saudi-2027.en.js';
import outlook2027 from './news-2027.en.js';
import december2026 from './news-december-2026.en.js';

export default localNews({
    ...december2026,
    ...saudiNews,
    ...outlook2027,
    'turkiye-january-2026-trade-figures': {
        title: 'Türkiye reports $20.3 billion in exports for January 2026',
        description: 'Türkiye’s Ministry of Trade reported a 3.9% annual drop in January exports and a 3.7% increase over the preceding 12 months. Here is how to read both measures.',
        cover: { figure: '$20.3bn', label: 'January 2026 goods exports' },
        sourceLabels: ['Türkiye Ministry of Trade — January 2026 foreign trade figures'],
        sections: [
            { h: 'What the Ministry of Trade reported', p: ['In its 2 February release, the ministry put goods exports for January at $20.328 billion, down 3.9% from January 2025. Imports were $28.681 billion, essentially flat year over year. Total goods trade was $49.009 billion.'], cite: [1] },
            { h: 'Why the monthly and annual figures differ', p: ['The same release shows $272.529 billion of exports over the 12 months through January, up 3.7% from the comparable period. The monthly and rolling figures answer different questions: one shows how January compared with a year earlier, while the other smooths out month-to-month variation. Neither measures demand for a particular product.'], cite: [1] },
            { h: 'What to check before entering the market', p: ['Use the national figures as context. For a launch decision, check the data for your product and destination, speak to buyers, and build a cost estimate that includes freight, duties, payment terms and exchange-rate exposure.'], list: ['Confirm who will act as importer and handle customs documentation.', 'Compare distributor pricing with direct sales before committing to a local entity.'] }
        ]
    },
    'uk-companies-house-fees-february-2026': {
        title: 'UK Companies House changes incorporation and filing fees',
        description: 'From 1 February 2026, digital incorporation costs £100, the digital confirmation statement fee is £50, and digital voluntary strike-off costs £13.',
        cover: { figure: '£100', label: 'Digital incorporation fee from 1 February' },
        sourceLabels: ['Companies House — February 2026 fee change announcement', 'Companies House — full fee schedule'],
        sections: [
            { h: 'The three digital fees founders are most likely to check', p: ['The 1 February 2026 changes include a £100 fee for incorporating digitally, a £50 fee for filing the first digital confirmation statement in a 12-month payment period, and a £13 fee for digital voluntary strike-off. Check the schedule for the channel you will use because paper and software options may be priced differently.'], cite: [1, 2] },
            { h: 'What the £100 payment covers', p: ['It is the Companies House filing fee. A formation quote may also include an address, document preparation or advisory work. Ask for registry fees and service fees to be shown separately, and check which charges recur after incorporation.'] },
            { h: 'Update the first-year budget', p: ['Keep a line for the confirmation statement and separate lines for accounts, tax and professional support where applicable. If you plan to close a company, check whether it qualifies for voluntary strike-off before relying on the £13 figure. The filing fee alone says nothing about eligibility.'], cite: [2] }
        ]
    },
    'us-irs-2026-individual-filing-season': {
        title: 'The IRS opens the 2026 individual tax filing season',
        description: 'The IRS began accepting 2025 federal individual income tax returns on 26 January 2026. Founders should separate their personal filing plan from their company’s obligations.',
        cover: { figure: '26 Jan', label: 'Opening of the 2026 individual filing season' },
        sourceLabels: ['IRS — opening of the 2026 filing season'],
        sections: [
            { h: 'What opened on 26 January', p: ['The IRS began accepting and processing federal individual income tax returns for the 2025 tax year on 26 January 2026. Its announcement gives 15 April 2026 as the general federal deadline for individual returns.'], cite: [1] },
            { h: 'Why founders need more than one calendar entry', p: ['The announcement concerns individual returns. A company may have separate federal, state, information or payroll filings, and its US tax treatment may depend on facts that the company name does not show. Ask your preparer to identify the returns required for the owner and the entity separately.'] },
            { h: 'What to bring to your preparer', p: ['Gather your prior returns, year-end accounts, records of owner contributions and withdrawals, and notices received from authorities. Identify any change in ownership, activities or states where the company operates. If you live abroad or have income outside the US, explain that at the start so your preparer can check which deadlines and reporting rules apply to your situation.'] }
        ]
    },
    'bvi-fsc-prudential-return-reminder': {
        title: 'BVI FSC reminds corporate service providers about the prudential return',
        description: 'A January 2026 FSC circular reminded trust and corporate service providers of their 31 January deadline. The prudential return is separate from a BVI company’s financial return.',
        cover: { figure: '31 Jan', label: 'Prudential return deadline for service providers' },
        sourceLabels: ['BVI FSC — Industry Circular No. 1 of 2026', 'BVI FSC — overview of company annual financial returns'],
        sections: [
            { h: 'Who the circular addresses', p: ['The Financial Services Commission’s circular of 23 January addresses trust and corporate service providers. It reminds them of the statutory 31 January deadline for submitting their prudential return to the Commission and points to an updated electronic form.'], cite: [1] },
            { h: 'A company’s annual financial return is a different filing', p: ['The FSC separately describes an annual financial return that BVI business companies submit to their registered agents where the requirement applies. Its timing is tied to the company’s financial year. The date in the January circular should not be copied into a client company’s calendar as its own financial return deadline.'], cite: [1, 2] },
            { h: 'What directors can ask their registered agent', p: ['Ask the agent to confirm which requirements apply to your company, the period to report, the date it needs your records and the accepted template. Keep confirmation of delivery with your compliance records. A calendar with the filing name, recipient and responsible person helps avoid confusing similarly named returns.'] }
        ]
    },
    'saudi-commercial-registrations-q4-2025': {
        title: 'Saudi Arabia reports 123,000 commercial registrations in Q4 2025',
        description: 'The Ministry of Commerce’s Q4 bulletin puts Riyadh first for registrations issued, followed by the Eastern Province and Makkah. Here is what the figures measure.',
        cover: { figure: '123,000', label: 'Commercial registrations issued in Q4 2025' },
        sourceLabels: ['Saudi Ministry of Commerce — Q4 2025 business-sector bulletin, page 22'],
        sections: [
            { h: 'What the quarterly bulletin recorded', p: ['Saudi Arabia’s Ministry of Commerce reported about 123,000 commercial registrations issued in the fourth quarter of 2025. Riyadh recorded 45,623, followed by the Eastern Province with 20,087 and Makkah with 19,218. The ministry puts their combined share at 69%.'], cite: [1] },
            { h: 'Registrations and company types measure different things', p: ['The headline covers commercial registrations issued. The bulletin separately breaks out registrations by company form. For example, it shows 42,850 limited liability company registrations. Read the company-form table when comparing legal structures instead of treating the headline total as a count of new LLCs.'], cite: [1] },
            { h: 'Use registrations alongside local operating evidence', p: ['A high registration count can help you shortlist places to research. Before deciding where to operate, compare where customers and staff are located, what premises your activity needs, and which permits or approvals apply. Those checks say more about the cost and feasibility of your plan than the registration total alone.'] }
        ]
    },
    'pakistan-secp-registrations-first-half-fy2026': {
        title: 'Pakistan registers 21,668 companies in the first half of FY2026',
        description: 'The SECP recorded 21,668 new incorporations in the first six months of Pakistan’s 2025–26 financial year, up 29% from a year earlier.',
        cover: { figure: '21,668', label: 'Companies registered in the first half of FY2026' },
        sourceLabels: ['SECP — first-half incorporation figures, issued 6 January 2026'],
        sections: [
            { h: 'How registrations changed', p: ['The Securities and Exchange Commission of Pakistan (SECP) reported 21,668 new companies for July through December 2025. That compares with 16,839 in the same six months a year earlier. The new companies reported a combined PKR 30.7 billion in paid-up capital.'], cite: [1] },
            { h: 'Where the strongest registration count was recorded', p: ['The SECP listed IT and e-commerce as the largest category by number of new companies, at 4,277. That measures incorporation activity. It does not reveal how many businesses are already trading or how much customer demand they have found.'], cite: [1] },
            { h: 'What to prepare if you intend to incorporate', p: ['Start with the founders’ names and roles, the principal activity, the proposed structure and the registered office. Budget for the work that follows registration, including tax setup, banking and any activity-specific approvals. If a shareholder is based overseas, ask what evidence the registrar will need before preparing foreign documents.'] }
        ]
    }
});
