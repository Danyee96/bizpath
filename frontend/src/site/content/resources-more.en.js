import { localResources } from './editorial.js';
import saudiZones from './saudi-zones.en.js';
import { saudiGuides } from './saudi-2027.en.js';

export default localResources({
    ...saudiZones,
    ...saudiGuides,
    'branch-vs-subsidiary-market-entry': {
        title: 'Branch vs. subsidiary: how to choose for a new market',
        description: 'Compare who signs contracts, how the operation is funded and what it costs to run before choosing a branch or subsidiary for international expansion.',
        sourceLabels: ['GOV.UK — registering as an overseas company'],
        keyPoints: [
            'A branch generally operates as part of the parent company. A subsidiary is a separate local entity owned by the parent.',
            'Test both structures against the contracts, staff, licences and financing the operation actually needs.',
            'Compare ongoing reporting and exit costs alongside the initial registration fees.'
        ],
        sections: [
            { h: 'Who will sign the first contract?', p: ['Write down the counterparty your customer expects, the currency and destination of the payment, and who would handle a claim. In a branch structure the parent normally remains the contracting entity. A subsidiary can normally sign in its own name, although a landlord, bank or major customer may still ask for a parent guarantee.'] },
            { h: 'Which structure can carry out the activity?', p: ['Check local rules before treating the two options as equivalent. In the United Kingdom, for example, Companies House has an overseas-company registration route for eligible businesses that establish a place of business. Ask the relevant registry or adviser whether your proposed activity, ownership or licence would change the analysis in your target market.'] },
            { h: 'Compare a year of operation, including an exit', p: ['Price a full operating year for both structures. List registry fees, the cost of maintaining an address, accounting, staffing and any parent-company documents that need to be updated. Add the cost and time of transferring customers or closing the operation if the launch is unsuccessful.'], list: ['Identify who owns assets and intellectual property.', 'Decide whether funding will come from equity, loans or customer receipts.', 'Record which authorisation or approval could delay the first contract.'] }
        ]
    },
    'cross-border-business-bank-account-checklist': {
        title: 'How to prepare a cross-border business bank account application',
        description: 'Build a banking file that explains who owns the company, who can sign, where the funds come from and what transactions the account will handle.',
        keyPoints: [
            'Use the same legal names and ownership information across company records and the application.',
            'Describe expected payments using actual counterparties, currencies and volumes where possible.',
            'Ask each provider about eligibility and document formats before sending sensitive records.'
        ],
        sections: [
            { h: 'Make the ownership chain easy to follow', p: ['Start with the formation record, shareholding records and a chart showing each company in the chain up to the individuals who ultimately own or control it. Mark the jurisdiction and percentage at each step. If records show different spellings or names, document the reason and check whether a correction is needed before sharing them.'] },
            { h: 'Explain what the account will do', p: ['Describe the business in plain language: what it sells, who pays it and where it pays suppliers. If the business has not traded yet, label sales and payment volumes as estimates and explain the assumptions. A genuine contract or invoice can be more useful than a long pitch deck when the provider requests supporting evidence.'], list: ['List expected currencies and payment destinations.', 'Separate founder capital from customer receipts.', 'Identify signatories and the authority each one holds.'] },
            { h: 'Confirm the provider’s requirements before applying', p: ['Ask whether it accepts your company type, activity and ownership profile. Check whether it requests physical attendance, certified copies or recent address evidence. Send identity records through the provider’s secure channel and keep a list of what you shared. A complete pack makes review easier, but approval depends on the provider’s checks.'] }
        ]
    },
    'apostille-or-consular-legalisation': {
        title: 'Apostille vs. consular legalisation for company documents',
        description: 'Find out which authentication route to confirm before ordering corporate certificates, legalising powers of attorney or commissioning translations.',
        sourceLabels: ['HCCH — Apostille Convention overview', 'HCCH — Convention status and competent authorities'],
        keyPoints: [
            'Ask the receiving institution which version of the document it will accept.',
            'Check whether the Apostille Convention applies between the place of issue and the destination.',
            'Confirm the order of notarisation, authentication and translation before paying for any step.'
        ],
        sections: [
            { h: 'What does an apostille do?', p: ['An apostille authenticates the origin of an eligible public document for use abroad under the Hague Apostille Convention. It does not verify the facts inside the document or tell a receiving authority that the document is adequate for a particular application. The receiving institution still decides what evidence it needs.'] },
            { h: 'When might consular legalisation be needed?', p: ['Check the Convention status for the issuing place and the destination, including entry-into-force dates and any relevant objections or territorial notes. If the Convention does not apply, ask the receiving institution or consulate whether another legalisation route or exemption applies. A private power of attorney may need a preliminary notarial step before it can be authenticated.'] },
            { h: 'Build a document-by-document checklist', p: ['Create a table with the document name, issuing authority, receiving authority, acceptable age and authentication method. Ask whether an original, certified copy or electronic version is acceptable. Confirm whether the translation comes before or after authentication, and whether it must be done by an approved translator.'], list: ['Order documents with short validity periods close to the filing window.', 'Check names, dates and registration numbers before submitting.', 'Save the final authenticated copy and translation together.'] }
        ]
    },
    'us-ein-for-founders-outside-the-us': {
        title: 'How to prepare a US EIN application from abroad',
        description: 'A practical guide to Form SS-4, the responsible party and the IRS application routes available when the principal place of business is outside the US.',
        sourceLabels: ['IRS — Employer Identification Number and application routes', 'IRS — Instructions for Form SS-4'],
        keyPoints: [
            'An EIN identifies an entity for US federal tax administration.',
            'Use the principal place of business and the IRS instructions to determine which application route is available.',
            'Match the entity information to the registration records and identify the actual responsible party.'
        ],
        sections: [
            { h: 'How does an international founder apply?', p: ['The IRS directs applicants whose principal place of business is outside the United States to its international telephone route or to Form SS-4 by fax or mail. If you have a US address through a registered agent, determine where the business is actually based before assuming the online route applies. Use the IRS page for the current submission details.'] },
            { h: 'What should be ready before you start?', p: ['Have the formation record, the legal name, the mailing address, the business activity and the responsible party’s details. The person authorised to assist with the filing may be different from the person who ultimately controls the entity. If a taxpayer identification number is unavailable, check the IRS instructions for your facts before completing that field.'], list: ['Use the exact name from the formation record, subject to IRS formatting rules.', 'Keep a copy of the application and delivery or transmission evidence.', 'Avoid submitting a second application simply because a response is pending.'] },
            { h: 'What changes after the EIN is assigned?', p: ['Save the IRS confirmation where your finance team can access it securely. Match the number and legal name when dealing with banks and advisers. Ask what tax returns, state registrations or licences still apply. The EIN is an identifier, so it does not settle the entity’s tax classification or guarantee bank approval.'] }
        ]
    },
    'turkiye-company-formation-mersis-checklist': {
        title: 'Company formation in Türkiye: what to prepare for MERSİS',
        description: 'Prepare shareholder records, company details and signing documents for a Turkish trade registry application before starting work in MERSİS.',
        sourceLabels: ['Invest in Türkiye — establishing a business', 'Türkiye Ministry of Trade — MERSİS portal'],
        keyPoints: [
            'MERSİS is the electronic system used for trade registry transactions in Türkiye.',
            'The document pack depends on the company form and whether a shareholder is an individual or another company.',
            'Check the registry’s instructions on foreign documents and signatures before booking appointments.'
        ],
        sections: [
            { h: 'What goes into the application?', p: ['Start with the proposed name, registered office, business activity, capital and share allocation. Choose who can sign for the company and how those powers will be exercised. Compare the governance and funding requirements of a limited company and a joint stock company before preparing the articles.'] },
            { h: 'How do foreign shareholder documents differ?', p: ['An individual should confirm which identity documents and translations the registry accepts. For a corporate shareholder, ask what proof of status and signing authority the registry expects, and whether it needs a resolution approving the investment. Plan authentication and official translation together so the supporting documents keep the same names and dates throughout.'] },
            { h: 'What should happen after the registry application?', p: ['Save the registration evidence and check the handover to the accountant, bank and anyone responsible for employment. Give each person the confirmed address, authorised signatories and description of the business. A launch plan should also identify any separate sector licence or operating approval that needs to be in place before trading.'] }
        ]
    },
    'first-90-days-international-company-checklist': {
        title: 'Your first 90 days after incorporating abroad',
        description: 'Turn incorporation into an operating plan with a schedule for company records, banking, invoicing, staffing and recurring filings.',
        keyPoints: [
            'Create a compliance calendar tied to your company’s facts and actual deadlines.',
            'Put bank approvals, invoice setup and bookkeeping in place before money starts moving.',
            'Assign one owner to each task and record how completion will be verified.'
        ],
        sections: [
            { h: 'Days 1–15: secure company records and confirm permissions', p: ['Collect the accepted registration documents, governing records, shareholder information and signing authorities in one controlled location. Write down what the company plans to do in its first month and check that any relevant permission is already in place. Turn unresolved items into dated tasks with a named owner.'] },
            { h: 'Days 16–45: prepare to receive and spend money', p: ['Complete the banking pack, set approval limits and agree how opening capital and reimbursements will be recorded. Ask the accountant to review a sample invoice and test how a receipt will be reconciled. If you plan to hire, check the local setup required for payroll and work authorisation before the start date.'] },
            { h: 'Days 46–90: test the first reporting cycle', p: ['Review the first month’s transactions against bank statements and check that supporting documents are easy to find. For each filing, record the period covered, due date, responsible person and where proof of submission will be stored. Escalate tasks that depend on an external provider early.'], note: 'The 90-day schedule is a planning template. Statutory deadlines or requirements can fall earlier and take priority.' }
        ]
    },
    'uk-confirmation-statement-checklist': {
        title: 'UK confirmation statement checklist for company directors',
        description: 'Check your review period, company register and identity verification requirements before filing a Companies House confirmation statement.',
        sourceLabels: ['GOV.UK — confirmation statement guidance', 'Companies House — when to verify your identity', 'Companies House — April 2028 accounts filing changes'],
        keyPoints: ['Check your company’s own filing deadline on the Companies House register.', 'Review the company record before confirming it, even if it is dormant.', 'Keep separate reminders for accounts, tax returns and any identity verification steps.'],
        sections: [
            { h: 'What does a confirmation statement do?', p: ['It confirms that the information Companies House holds about your company is correct. Companies House requires a review and filing at least once every 12 months, including for dormant companies. Check the dates on the company register because filing early can start a new review period.'] },
            { h: 'Which records should you verify?', p: ['Compare the registered office, directors, share capital, shareholders, people with significant control and activity classification with your internal records. Identify which changes require a separate filing before you confirm the record. Check the current identity verification requirements for each person and route any personal codes through a secure channel.'] },
            { h: 'What should you keep after filing?', p: ['Save the accepted confirmation statement and receipt. Record the next deadline and give your accountant or company secretary access to the documents they need. The statement has a different purpose from annual accounts and tax returns, so give each filing its own calendar entry.', 'The planned requirement to use commercial software from 1 April 2028 applies to filing annual accounts. Follow the separate Companies House guidance when submitting your confirmation statement.'], cite: [1, 3] }
        ]
    },
    'pakistan-ezfile-company-formation-checklist': {
        title: 'Pakistan company formation: an SECP eZfile preparation checklist',
        description: 'Prepare the company name, founder details and incorporation documents before filing through Pakistan’s SECP eZfile portal.',
        sourceLabels: ['SECP — company registration and eZfile guidance'],
        keyPoints: ['Choose the entity type before drafting the application.', 'SECP offers separate name reservation and a combined reservation-and-incorporation route.', 'Set aside time for operating steps after the company is registered.'],
        sections: [
            { h: 'Choose the structure and name together', p: ['Confirm who will own the company and how the founders will share authority. SECP distinguishes a private company with one member from other company types. Pick suitable alternative names and check the official guidance before commissioning a brand or ordering documents under your preferred name.'] },
            { h: 'Prepare the information the filing will rely on', p: ['Assemble the registered office, main business activity, founder and director details and the proposed share allocation. Match names across identity documents and drafted forms. Use eZfile’s current options to decide whether to reserve the name separately or combine it with incorporation. If a shareholder is overseas, confirm supporting document requirements before sending the application.'] },
            { h: 'Hand over the file after approval', p: ['Keep the incorporation certificate, submitted documents and payment records together. Establish who will handle tax registration, banking and any sector approvals. Share only the required records through secure channels and keep the first reporting and renewal dates accessible to the people responsible.'] }
        ]
    },
    'bvi-company-registry-records-checklist': {
        title: 'BVI company records: what to request for due diligence',
        description: 'Decide whether a BVI registry search, certificate of good standing or specific certified document will answer your transaction or onboarding question.',
        sourceLabels: ['BVI FSC — registry searches and available company records', 'BVI FSC — amended annual financial return orders', 'BVI FSC — guidance on completing the revised returns'],
        keyPoints: ['Start with the company name and registered number to identify the right entity.', 'Use a registry search for core status details and ask the recipient whether it needs a certificate or certified copy.', 'Confirm document age and authentication requirements before ordering.'],
        sections: [
            { h: 'What does a registry search tell you?', p: ['The BVI Financial Services Commission lists information available through registry searches, including the company number, status, registered agent and registered office. A search can help resolve a name or status discrepancy before a transaction. Decide which fact you need to verify before choosing what to order.'] },
            { h: 'When might a certificate or copy be needed?', p: ['A bank, buyer or adviser may need a certificate of good standing or a certified copy of a specific filing. Ask for the exact document, required age and accepted certification format. A status certificate alone is unlikely to answer who has authority to sign a contract, so confirm what additional evidence is acceptable.'] },
            { h: 'Create a repeatable due diligence file', p: ['Record the date, issuing authority and recipient for every document. Match the company number across the registry report, contracts and internal records. If an item conflicts with your records, ask the registered agent what could explain it before relying on the file. Limit access to sensitive ownership or identity material.'] },
            { h: 'What if the requester needs financial filing evidence?', p: ['Ask the company and its registered agent what evidence it can provide. Entities in scope submit annual financial returns to their registered agents. The revised forms apply to returns due from 2027, so check which form applies to the financial period you are reviewing.'], cite: [2, 3] }
        ]
    }
});
