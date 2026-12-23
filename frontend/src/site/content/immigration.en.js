// Immigration guides (English): the hub page sections and an in-depth guide per destination.
// Loaded only on /immigration pages (see ../lazyContent.js). Fees, thresholds and processing times
// are left out on purpose: they change often, and each guide links to the official source instead.
export default {
    labels: {
        overview: 'Overview',
        facts: 'At a glance',
        routesEyebrow: 'Routes',
        routesTitle: 'The main immigration routes',
        routesLead: 'The routes people most often explore. Which ones apply depends on your circumstances, and an authorised adviser can confirm your eligibility.',
        stepsEyebrow: 'Process',
        stepsTitle: 'How the process usually works',
        documents: 'Documents usually requested',
        documentsNote: 'Exact requirements depend on the route and your nationality. Your adviser will confirm the final list.',
        considerations: 'Points to plan for',
        businessEyebrow: 'Moving with your business',
        relatedLinks: 'Related BizPath pages',
        sourcesNote: 'Rules, fees and processing times change. Check the official source before you apply.',
        others: 'Other destinations',
        types: {
            work: 'Work',
            business: 'Business & investment',
            family: 'Family',
            study: 'Study',
            permanent: 'Long-term residence',
            residence: 'Residence',
            visit: 'Visit'
        }
    },
    hub: {
        audiencesEyebrow: 'Who we help',
        audiencesTitle: 'Support for every kind of *move*',
        audiences: [
            { title: 'Professionals and specialists', text: 'Plan a move for a new role abroad, understand which work routes fit your occupation and prepare the evidence an employer or adviser will ask for.' },
            { title: 'Founders and investors', text: 'Align your company setup with the immigration route, from intracompany transfers and treaty investor visas to Saudi Premium Residency and Turkish work permits.' },
            { title: 'Employers relocating teams', text: 'Coordinate entity setup, sponsor duties, payroll and documents when you transfer staff to a new country or hire internationally.' },
            { title: 'Families', text: 'Understand how partners and children can join the main applicant, which documents to prepare and how the move affects your longer-term plans.' }
        ],
        routesEyebrow: 'Route types',
        routesTitle: 'Immigration routes, *explained*',
        routesLead: 'Every country names its visas differently, but most routes fall into a few families. Knowing which one fits your plans makes the first conversation with an adviser far more productive.',
        routes: [
            { type: 'work', text: 'For a job offer or an assignment abroad. Most work routes need an employer that sponsors or petitions for the worker, and many set skill or salary requirements.' },
            { type: 'business', text: 'For founders, investors and staff moving within a company group. These routes often depend on how the business is owned, funded and structured.' },
            { type: 'family', text: 'For partners, children and other relatives joining a citizen or resident. The sponsor usually needs to meet relationship, income and accommodation requirements.' },
            { type: 'study', text: 'For enrolment at a recognised school, college or university. Work rights are usually limited and tied to the course.' },
            { type: 'permanent', text: 'For settling long term through permanent residence, settlement or long-duration permits, usually after a qualifying period or against set criteria.' },
            { type: 'visit', text: 'For tourism, family visits and short business trips such as meetings and conferences. Visitor status does not normally allow paid work.' }
        ],
        stepsEyebrow: 'How it works',
        stepsTitle: 'From first conversation to *arrival*',
        steps: [
            { title: 'Tell us your plans', text: 'Share the destination, the purpose of your move, who is relocating and your target dates.' },
            { title: 'Review the options', text: 'We map the routes worth exploring and connect you with authorised immigration professionals where available.' },
            { title: 'Prepare the groundwork', text: 'We organise the company setup, corporate records, attestation and translations that an application may rely on.' },
            { title: 'Apply and settle in', text: 'Your adviser files the application and the authorities decide. We support the business side once you arrive.' }
        ],
        noteTitle: 'Regulated advice, from authorised professionals',
        note: 'Immigration advice is regulated in each of these countries. BizPath does not act as your immigration lawyer or decide eligibility. We coordinate the business side of a move and work alongside authorised professionals, who give regulated advice, while the relevant government authority makes the final decision.'
    },
    countries: {
        'united-states': {
            overview: [
                'The United States offers temporary (nonimmigrant) visas and permanent (immigrant) routes, each tied to a specific purpose: visiting, studying, working for a sponsoring employer, transferring within a company, investing or joining family. Most work routes need a US employer or petitioner, and several have annual limits or strict eligibility criteria.',
                'Three federal bodies are usually involved. US Citizenship and Immigration Services (USCIS) decides most petitions filed in the United States, the Department of State issues visas through embassies and consulates abroad, and US Customs and Border Protection (CBP) decides admission at the border. For business owners, the right route often depends on how the US company is set up and owned.'
            ],
            facts: [
                { label: 'Main authorities', value: 'USCIS, the Department of State and CBP' },
                { label: 'Temporary or permanent', value: 'Nonimmigrant visas for a set purpose; immigrant visas or a green card for permanent residence' },
                { label: 'Typical first step', value: 'Identify whether an employer, relative or investment will support the petition' },
                { label: 'Who can advise', value: 'US-licensed attorneys and accredited representatives of recognised organisations' }
            ],
            routes: [
                { type: 'work', name: 'Specialty occupation workers (H-1B)', text: 'For roles that normally require at least a bachelor’s degree, or its equivalent, in a specific field. The US employer files the petition, and most new petitions are subject to an annual cap and an electronic registration process.', points: ['Employer-sponsored', 'Annual cap and registration for most new petitions', 'Dependants can usually accompany the worker'] },
                { type: 'business', name: 'Intracompany transferees (L-1A and L-1B)', text: 'For managers and executives (L-1A) and employees with specialised knowledge (L-1B) moving from an overseas company to a related US company. Applicants generally need one continuous year with the overseas company within the three years before the petition.', points: ['Requires a qualifying corporate relationship', 'Option for employees sent to open a new US office', 'Can support a later green card for some managers'] },
                { type: 'business', name: 'Treaty traders and investors (E-1 and E-2)', text: 'Available only to nationals of countries that have a qualifying treaty with the United States. E-2 involves a substantial investment in a US business the applicant will develop and direct; E-1 is based on substantial trade between the US and the treaty country.', points: ['Depends on nationality', 'Ownership and nationality rules apply to the business', 'Usually applied for at a US consulate'] },
                { type: 'work', name: 'Individuals of extraordinary ability (O-1)', text: 'For people who can show sustained national or international acclaim in the sciences, arts, education, business or athletics, or a record of extraordinary achievement in film or television. A US employer or agent files the petition.', points: ['Evidence-based route', 'Requires a US employer or agent'] },
                { type: 'permanent', name: 'Employment-based green cards (EB-1 to EB-5)', text: 'Permanent residence for priority workers, professionals with advanced degrees or exceptional ability, skilled and other workers, and immigrant investors. Many cases need a job offer and labour certification, while EB-2 national interest waivers and some EB-1 categories allow self-petitioning.', points: ['Labour certification (PERM) for many EB-2 and EB-3 cases', 'Waiting times depend on category and country of birth', 'EB-5 requires a qualifying investment that creates jobs'] },
                { type: 'family', name: 'Family-based immigration', text: 'US citizens and lawful permanent residents can petition for certain relatives. Immediate relatives of US citizens are not subject to annual numerical limits; other family categories are, so waiting times vary widely.', points: ['Sponsor files the petition', 'Financial support obligations apply', 'Waiting times differ by category'] },
                { type: 'study', name: 'Students (F-1 and M-1)', text: 'For full-time study at a school certified by the Student and Exchange Visitor Program. Work rights are limited and tied to the programme.', points: ['School-issued Form I-20', 'Limited, programme-linked work options'] },
                { type: 'visit', name: 'Visitors (B-1/B-2) and the Visa Waiver Program', text: 'B-1 covers business activities such as meetings, negotiations and conferences; B-2 covers tourism and family visits. Nationals of Visa Waiver Program countries may instead travel for short stays with an approved ESTA.', points: ['No employment in the US', 'ESTA only for eligible nationalities'] }
            ],
            steps: [
                { title: 'Define the purpose and timing', text: 'Clarify whether the move is temporary or permanent, who is relocating and when the role or business activity needs to start.' },
                { title: 'Confirm the route with an adviser', text: 'An immigration attorney reviews eligibility, the evidence available and any caps or waiting times that affect timing.' },
                { title: 'Prepare the petition and evidence', text: 'The employer, investor or relative gathers company, financial, educational and relationship documents and files with USCIS where a petition is required.' },
                { title: 'Apply for the visa or adjust status', text: 'Applicants abroad usually complete the visa application and attend a consular interview; some applicants already in the US can apply to adjust status.' },
                { title: 'Enter and stay compliant', text: 'CBP decides admission at the port of entry. After arrival, keep to the conditions of your status and plan extensions or changes well before expiry.' }
            ],
            documents: [
                'Valid passport and any previous US visas or immigration records',
                'Educational certificates and evidence of work experience',
                'Company documents, such as incorporation records, ownership details and financial statements',
                'Evidence of the job offer, role or business plan',
                'Civil documents for family members, such as marriage and birth certificates',
                'Certified English translations of documents in other languages'
            ],
            business: {
                title: 'Moving to the US with your *company*',
                text: 'Several US routes depend on how your business is structured. An L-1 transfer needs a qualifying relationship between the overseas and US companies, and an E-2 depends on ownership and nationality. BizPath can set up and maintain the US entity, open banking and prepare corporate documents, so your attorney has the records the petition needs.',
                links: ['jurisdictions/united-states', 'services/company-formation', 'services/banking-payments', 'services/document-attestation']
            },
            considerations: [
                'Forming a US company does not by itself give anyone the right to live or work in the United States.',
                'Annual caps, registration windows and country-specific waiting times can shape the timeline more than the paperwork.',
                'Keep company records, payroll and ownership consistent with what the petition describes, as they may be reviewed again at renewal.',
                'Overstays and unauthorised work can affect future applications, so plan extensions and changes of status early.'
            ]
        },
        'united-kingdom': {
            overview: [
                'The UK runs a points-based immigration system. Most work routes need a job offer from an employer that holds a Home Office sponsor licence, while talent and founder routes rely on endorsement from an approved body. Visitors from many visa-free countries now need an electronic travel authorisation (ETA) before they travel.',
                'UK Visas and Immigration, part of the Home Office, decides applications, and immigration status is now held digitally as an eVisa rather than a physical card. For businesses expanding into the UK, the Global Business Mobility routes let overseas employers send staff to set up or work in a UK branch or group company.'
            ],
            facts: [
                { label: 'Main authority', value: 'UK Visas and Immigration (Home Office)' },
                { label: 'Work routes', value: 'Usually need a licensed sponsor or an endorsing body' },
                { label: 'Proof of status', value: 'Issued digitally as an eVisa' },
                { label: 'Who can advise', value: 'Solicitors and advisers regulated by the Immigration Advice Authority' }
            ],
            routes: [
                { type: 'work', name: 'Skilled Worker', text: 'For a job offer from a UK employer with a sponsor licence, in an eligible occupation that meets the required skill level and salary. The employer assigns a certificate of sponsorship before the worker applies.', points: ['Licensed sponsor required', 'Skill and salary requirements apply', 'Can lead to settlement for eligible workers'] },
                { type: 'business', name: 'Global Business Mobility', text: 'A family of routes for overseas businesses, including the UK Expansion Worker visa for senior staff sent to set up a UK presence, and the Senior or Specialist Worker visa for assignments to a UK group company.', points: ['For temporary assignments', 'UK Expansion Worker for businesses not yet trading in the UK', 'Does not lead to settlement'] },
                { type: 'business', name: 'Innovator Founder', text: 'For experienced entrepreneurs with an innovative, viable and scalable business idea that an approved endorsing body has endorsed. The founder must be actively involved in running the business.', points: ['Endorsement required', 'Founder runs the business day to day', 'Can lead to settlement'] },
                { type: 'work', name: 'Global Talent', text: 'For leaders and potential leaders in academia and research, arts and culture, or digital technology, usually after endorsement by a recognised body. No job offer is required.', points: ['Endorsement or a qualifying prize', 'Flexible work rights'] },
                { type: 'family', name: 'Family visas', text: 'For partners, children and certain other relatives of British citizens or people settled in the UK. Requirements cover the relationship, finances, accommodation and, in many cases, English language ability.', points: ['Financial requirement for partners', 'English language requirement for many applicants'] },
                { type: 'study', name: 'Student', text: 'For courses with a licensed student sponsor. The rules on bringing dependants are restrictive and depend on the level of study.', points: ['Confirmation of acceptance from the institution', 'Graduate route may follow eligible degrees'] },
                { type: 'permanent', name: 'Settlement (indefinite leave to remain)', text: 'Some routes, including Skilled Worker, Global Talent, Innovator Founder and family routes, can lead to settlement after a qualifying period of continuous residence. Settlement rules are under review, so check the current requirements before relying on a timeline.', points: ['Continuous residence requirement', 'Life in the UK test and English for most applicants'] },
                { type: 'visit', name: 'Standard Visitor and ETA', text: 'Visitors can attend meetings, conferences and some permitted business activities but cannot work. Nationals who do not need a visa generally need an ETA before travelling.', points: ['No employment in the UK', 'ETA for most visa-free nationalities'] }
            ],
            steps: [
                { title: 'Identify the route and sponsor', text: 'Confirm whether the move depends on a UK employer, a group company, an endorsing body or a family relationship.' },
                { title: 'Secure sponsorship or endorsement', text: 'The employer uses its sponsor licence to assign a certificate of sponsorship, or the applicant obtains endorsement for talent and founder routes.' },
                { title: 'Apply online', text: 'Complete the application on GOV.UK, pay the fees and the Immigration Health Surcharge where it applies, and verify your identity.' },
                { title: 'Receive the decision and eVisa', text: 'UK Visas and Immigration decides the application. Successful applicants receive their status digitally as an eVisa linked to their passport.' },
                { title: 'Keep to the conditions', text: 'Sponsors have reporting and record-keeping duties, and visa holders must keep to the conditions of their route and extend or switch in time.' }
            ],
            documents: [
                'Valid passport and travel history',
                'Certificate of sponsorship or endorsement reference, where required',
                'Evidence of English language ability, where required',
                'Evidence of funds, such as bank statements, where required',
                'Tuberculosis test results for applicants from certain countries',
                'Relationship and civil documents for partners and children'
            ],
            business: {
                title: 'Expanding your business into the *UK*',
                text: 'If you plan to transfer staff or hire in the UK, the UK company will usually need a sponsor licence and HR systems that meet Home Office duties. BizPath can form the UK company, register it for tax, open banking and keep corporate records in order, so your sponsor licence application starts from a solid base.',
                links: ['jurisdictions/united-kingdom', 'services/company-formation', 'services/banking-payments', 'services/accounting']
            },
            considerations: [
                'Owning a UK company does not give you permission to live or work in the UK.',
                'Sponsor licence holders must monitor sponsored workers and keep records, and the Home Office can carry out compliance visits.',
                'Salary thresholds and eligible occupation lists change, so confirm them at the time you apply.',
                'Budget for visa fees and the Immigration Health Surcharge as part of the relocation cost.'
            ]
        },
        canada: {
            overview: [
                'Canada separates temporary residence, for visitors, students and workers, from permanent residence, which allows people to live and work anywhere in the country. Economic immigration is managed largely through Express Entry, which ranks candidates for the federal skilled programmes, and through provincial and territorial nominee programmes that target local labour needs.',
                'Immigration, Refugees and Citizenship Canada (IRCC) decides most applications, and the Canada Border Services Agency admits travellers at the border. Quebec runs its own selection process for most economic immigrants. Only authorised representatives may charge a fee for immigration advice.'
            ],
            facts: [
                { label: 'Main authority', value: 'Immigration, Refugees and Citizenship Canada (IRCC)' },
                { label: 'Main economic system', value: 'Express Entry, alongside provincial nominee programmes' },
                { label: 'Quebec', value: 'Selects most of its own economic immigrants' },
                { label: 'Who can advise for a fee', value: 'Lawyers, Quebec notaries and licensed immigration consultants' }
            ],
            routes: [
                { type: 'permanent', name: 'Express Entry', text: 'An online system that manages applications for the Federal Skilled Worker Program, the Canadian Experience Class and the Federal Skilled Trades Program. Candidates are ranked on factors such as age, education, language ability and work experience, and the highest-ranked are invited to apply.', points: ['Language test results required', 'Invitations issued in regular draws', 'Some draws target specific occupations or skills'] },
                { type: 'permanent', name: 'Provincial Nominee Program', text: 'Most provinces and territories can nominate people who meet their labour market or business needs. Some streams are linked to Express Entry, while others use a separate application process.', points: ['Province-specific criteria', 'Some streams for business owners', 'A nomination substantially improves an Express Entry ranking'] },
                { type: 'work', name: 'Employer-specific work permits', text: 'Many work permits need a Labour Market Impact Assessment (LMIA) from Employment and Social Development Canada, showing that hiring a foreign worker is needed. Some roles are exempt under trade agreements or other programmes.', points: ['Job offer from a Canadian employer', 'LMIA or an LMIA exemption', 'Permit tied to the employer'] },
                { type: 'business', name: 'Intra-company transferees', text: 'Executives, senior managers and employees with specialised knowledge can transfer to a Canadian parent, branch, subsidiary or affiliate of their employer, usually without an LMIA. Requirements apply to recent continuous employment and to the Canadian business.', points: ['Qualifying corporate relationship', 'LMIA-exempt in most cases'] },
                { type: 'family', name: 'Family sponsorship', text: 'Canadian citizens and permanent residents can sponsor a spouse, common-law or conjugal partner and dependent children. Parents and grandparents can be sponsored through a separate, limited programme.', points: ['Sponsor takes on financial responsibility', 'Separate intake for parents and grandparents'] },
                { type: 'study', name: 'Study permits', text: 'For programmes at a designated learning institution. Additional requirements, such as provincial attestation letters, apply to many applicants.', points: ['Letter of acceptance required', 'Proof of funds required'] },
                { type: 'visit', name: 'Visitor visas and eTA', text: 'Depending on nationality, visitors need either a visitor visa or an electronic travel authorisation (eTA) to fly to Canada. Business visitors can attend meetings and events but cannot enter the Canadian labour market.', points: ['No employment in Canada', 'eTA for visa-exempt air travellers'] }
            ],
            steps: [
                { title: 'Assess the options', text: 'Review your occupation, work experience, language results, education and any job offer or provincial connection.' },
                { title: 'Take language tests and assess credentials', text: 'Most economic routes need approved language test results, and many need an Educational Credential Assessment for qualifications gained abroad.' },
                { title: 'Create a profile or secure a permit basis', text: 'Enter the Express Entry pool, apply to a provincial stream, or have your employer obtain an LMIA or confirm an exemption.' },
                { title: 'Submit the application', text: 'Apply online to IRCC with supporting documents, then complete biometrics, medical examinations and police certificates when requested.' },
                { title: 'Arrive and settle', text: 'A border services officer confirms admission on arrival. Keep your status valid and plan for renewals or the move to permanent residence.' }
            ],
            documents: [
                'Valid passport',
                'Language test results from an approved provider',
                'Educational Credential Assessment for foreign qualifications, where required',
                'Reference letters detailing past employment',
                'Police certificates and medical examination results, when requested',
                'Proof of funds, unless exempt, and civil documents for family members'
            ],
            business: {
                title: 'Planning a Canadian move with your *business*',
                text: 'Canada is not one of BizPath’s company formation jurisdictions, but we can support the business side of a move: structuring the group, preparing and attesting corporate documents and planning market entry, while an authorised Canadian representative handles the immigration application.',
                links: ['services/market-entry-consulting', 'services/corporate-structuring', 'services/document-attestation']
            },
            considerations: [
                'Express Entry invitations depend on draw rounds and scores, so there is no guaranteed timeline.',
                'Quebec has its own selection requirements, including French language ability for many programmes.',
                'IRCC treats applications the same whether or not you use a representative, but anyone who charges a fee must be authorised.',
                'Permanent residents who later want citizenship must meet physical-presence requirements, currently at least 1,095 days in the five years before applying.'
            ]
        },
        'saudi-arabia': {
            overview: [
                'Most foreign nationals live in Saudi Arabia through employment. A Saudi employer obtains a work visa for the role, the employee enters the Kingdom, and the employer then arranges the work permit and residence permit (iqama). Family members can usually join through family or dependant visas, subject to the main resident’s eligibility.',
                'For people who want residency without an employer sponsor, Premium Residency offers several categories, including options for special talent, investors, entrepreneurs and property owners. Visitors can apply for a tourist eVisa or a business visit visa, depending on nationality and purpose. Several government platforms are involved, including Qiwa, Muqeem, Absher and the Ministry of Foreign Affairs visa platform.'
            ],
            facts: [
                { label: 'Main authorities', value: 'Ministry of Human Resources and Social Development, the General Directorate of Passports (Jawazat) and the Ministry of Foreign Affairs' },
                { label: 'Typical work route', value: 'Employer-sponsored work visa, then a work permit and iqama' },
                { label: 'Sponsor-free option', value: 'Premium Residency, through the Premium Residency Center' },
                { label: 'Key platforms', value: 'Qiwa, Muqeem, Absher and the MOFA visa platform' }
            ],
            routes: [
                { type: 'work', name: 'Employer-sponsored work visa', text: 'The employer requests a visa for the role and nationality, the employee obtains the visa from a Saudi mission or authorised visa centre, and after arrival the employer issues the work permit and iqama. An establishment’s Saudisation (Nitaqat) status can affect the visas it can obtain.', points: ['Employer must be an active Saudi establishment', 'Medical checks and attested qualifications are often required', 'Exit and re-entry visas needed for travel'] },
                { type: 'business', name: 'Investors and company owners', text: 'Foreign investors who set up a Saudi company, usually with a MISA investment licence, can generally obtain residency through that company, which can then sponsor employees.', points: ['Starts with the investment licence and commercial registration', 'Company government accounts must be active'] },
                { type: 'permanent', name: 'Premium Residency', text: 'Residency without an employer sponsor, offered in limited and unlimited duration versions and in categories for special talent, gifted individuals, investors, entrepreneurs and real estate owners. Each category has its own eligibility criteria and fees.', points: ['No employer sponsor needed', 'Can allow holders to sponsor family members', 'Applied for through the Premium Residency Center'] },
                { type: 'family', name: 'Family and dependants', text: 'Residents who meet the eligibility requirements, such as occupation and income, can bring a spouse and children, and in some cases other relatives, on family or dependant visas. Dependant fees may apply.', points: ['Main resident must be eligible to sponsor', 'Attested civil documents required'] },
                { type: 'visit', name: 'Tourist eVisa', text: 'Eligible nationalities can apply online for a tourist eVisa or obtain one on arrival. Tourist visas cover tourism and related activities, not employment.', points: ['Online application for eligible nationalities', 'No employment permitted'] },
                { type: 'business', name: 'Business visit visa', text: 'For meetings, negotiations and other short business activities, often supported by an invitation from a Saudi company. It does not allow employment in the Kingdom.', points: ['Invitation often required', 'No employment permitted'] }
            ],
            steps: [
                { title: 'Set up the employer', text: 'The Saudi company completes its registration and activates its Qiwa, GOSI and Muqeem accounts so it can request visas.' },
                { title: 'Request the visa', text: 'The employer secures the visa for the role and nationality and issues the authorisation to the employee.' },
                { title: 'Prepare and attest documents', text: 'The employee completes the required medical checks, attests qualifications where needed and applies for the visa.' },
                { title: 'Arrive and issue the iqama', text: 'After entry, the employer arranges medical insurance, the work permit and the iqama within the required period.' },
                { title: 'Bring family and stay compliant', text: 'Eligible residents apply for family visas, and the employer renews permits, insurance and the iqama on time.' }
            ],
            documents: [
                'Passport with sufficient remaining validity',
                'Signed employment contract or job offer',
                'Attested educational and professional certificates, where the occupation requires them',
                'Medical examination results from an approved centre',
                'Police clearance certificate, where requested',
                'Attested marriage and birth certificates for family members'
            ],
            business: {
                title: 'Relocating with your *Saudi company*',
                text: 'In Saudi Arabia the company and its people move together: visas, work permits and iqamas all run through the employer’s government accounts. BizPath handles the visa, residency and payroll side alongside your company setup, so your team can start work once the licences are in place.',
                links: ['jurisdictions/saudi-arabia', 'services/work-visas', 'services/premium-residency', 'services/visit-visas', 'services/payroll-hr']
            },
            considerations: [
                'Saudisation (Nitaqat) requirements can limit how many foreign workers an establishment can recruit.',
                'Some professions need accreditation from the relevant professional body before a work permit or iqama is issued.',
                'Residents sponsored by an employer usually need an exit and re-entry visa before travelling abroad.',
                'Premium Residency criteria and fees differ by category, so confirm them before committing to a route.'
            ]
        },
        turkiye: {
            overview: [
                'Foreign nationals who plan to stay in Türkiye beyond the visa-free period or the length of their visa usually need a residence permit from the Presidency of Migration Management. Applications are made online through e-İkamet, followed by an appointment at the provincial migration office.',
                'Working is a separate matter: employment needs a work permit from the Ministry of Labour and Social Security, usually applied for by the employer, and a valid work permit also counts as a residence permit. Company owners can work in Türkiye if they and their company meet the ministry’s criteria, and long-term options include the long-term residence permit and citizenship by investment.'
            ],
            facts: [
                { label: 'Residence permits', value: 'Presidency of Migration Management, through e-İkamet' },
                { label: 'Work permits', value: 'Ministry of Labour and Social Security' },
                { label: 'Work and residence', value: 'A valid work permit also serves as a residence permit' },
                { label: 'Long-term options', value: 'Long-term residence permit, Turquoise Card and citizenship by investment' }
            ],
            routes: [
                { type: 'visit', name: 'Visa and e-Visa', text: 'Many nationalities can visit visa-free or with an e-Visa for tourism or business meetings, within set limits. Longer stays need a residence permit.', points: ['Online e-Visa for eligible nationalities', 'No employment permitted'] },
                { type: 'residence', name: 'Short-term residence permit', text: 'Granted for purposes such as setting up business connections, owning property in Türkiye or tourism. It is issued for a set period and can be renewed if the purpose continues.', points: ['Purpose must be documented', 'Health insurance required'] },
                { type: 'work', name: 'Work permit', text: 'Issued by the Ministry of Labour and Social Security, usually after the employer applies online. The decision considers the role, the employer and labour market factors.', points: ['Employer applies in most cases', 'Also serves as a residence permit'] },
                { type: 'business', name: 'Company owners and investors', text: 'Foreign partners and managers of a Turkish company can apply for a work permit through the company. The ministry assesses criteria such as the company’s capital, turnover or exports, and the number of Turkish employees.', points: ['Company must meet the ministry’s criteria', 'Applied for through the company'] },
                { type: 'family', name: 'Family residence permit', text: 'Spouses, children and dependants of Turkish citizens, or of foreign nationals with certain residence permits, can apply for a family residence permit. The sponsor needs to meet income, accommodation and health insurance requirements.', points: ['Sponsor’s income and housing assessed', 'Attested civil documents required'] },
                { type: 'study', name: 'Student residence permit', text: 'For people enrolled in an associate, undergraduate or postgraduate programme at a Turkish higher-education institution.', points: ['Proof of enrolment required'] },
                { type: 'permanent', name: 'Long-term residence and citizenship', text: 'People with at least eight years’ continuous legal residence can apply for a long-term residence permit, subject to conditions. Highly qualified people may qualify for the Turquoise Card, and Türkiye also grants citizenship to foreign nationals who make a qualifying investment.', points: ['Eight years’ continuous residence for long-term permits', 'Turquoise Card for qualified professionals and investors', 'Investment thresholds set by regulation'] }
            ],
            steps: [
                { title: 'Confirm the purpose of stay', text: 'Decide whether you need a residence permit, a work permit or both, and whether family members will join you.' },
                { title: 'Prepare documents and insurance', text: 'Gather your passport, address details, health insurance and evidence of the purpose of your stay.' },
                { title: 'Apply online', text: 'Submit the residence application through e-İkamet, or have the employer submit the work permit application to the ministry.' },
                { title: 'Attend the appointment', text: 'Bring original documents to the provincial migration office on the appointment date. Approved permit cards are usually sent by post.' },
                { title: 'Renew on time', text: 'Apply for renewal before the permit expires and keep your address registration up to date.' }
            ],
            documents: [
                'Valid passport and biometric photographs',
                'Completed e-İkamet application form',
                'Valid health insurance',
                'Proof of address in Türkiye, such as a rental contract',
                'Evidence of sufficient funds, where required',
                'Documents supporting the purpose of stay, such as an employment contract, enrolment letter or marriage certificate'
            ],
            business: {
                title: 'Moving to Türkiye with your *company*',
                text: 'For company owners, the business and the work permit go hand in hand: the Turkish company usually applies for the owner’s or manager’s work permit and must meet the ministry’s criteria. BizPath can form the company, register it for tax and keep accounts and filings in order, so it is ready to support work permit applications.',
                links: ['jurisdictions/turkiye', 'services/company-formation', 'services/accounting', 'services/document-attestation']
            },
            considerations: [
                'A residence permit alone does not allow you to work; employment needs a work permit.',
                'Some neighbourhoods may be closed to new residence registrations, so check the address before you sign a lease.',
                'Apply for renewal before your current permit expires to keep your stay lawful.',
                'Citizenship-by-investment amounts and conditions are set by regulation and can change.'
            ]
        }
    }
};
