/**
 * The three legal documents, as data.
 *
 * Copy comes straight from the Figma file. `**like this**` marks the runs the
 * design sets in the darker ink colour; everything else is the body grey.
 *
 * Blocks: { h } heading, { p } paragraph, { ul } bullet list,
 * { gap: true } for the blank line the design leaves between sections.
 *
 * `type` carries the per-document type scale. The file is not perfectly
 * consistent — the Privacy Policy sets tighter leading than the other two —
 * so each document keeps its own numbers rather than being averaged.
 */

const EMAIL = `africamedicaltourism@gmail.com`

/** Desktop: 18/30 body, 27px headings. Privacy runs tighter, as drawn. */
const DESKTOP_LOOSE = { intro: 30, heading: 36, spacer: 30 }
const DESKTOP_TIGHT = { intro: 24, heading: 24, spacer: 24 }
/** Mobile is one scale across all three pages. */
const MOBILE = { intro: 26, heading: 28, spacer: 24 }

export const LEGAL_DOCS = [
  {
    slug: 'privacy',
    path: '/privacy',
    tab: `Privacy Policy`,
    title: `Privacy Policy`,
    description: `What Medcor collects, why, who it is shared with, and the rights you have over it.`,
    bulletGap: 8,
    desktop: DESKTOP_TIGHT,
    mobile: MOBILE,
    intro: [
      `What **Medcor** collects, why, who it is shared with, and the rights you have over it.`,
      `Effective date: 13 August 2026 · Last updated: 13 August 2026`,
      `**Medcor Health Network** ("Medcor", "we", "us" or "our") respects your privacy and is committed to protecting your personal information. This Privacy Policy explains what information we collect, why we collect it, how it may be used and shared, and the rights you have in relation to your information.`,
      `We process personal data in accordance with the Data Protection Act, 2012 (Act 843) of Ghana and other applicable laws.`,
    ],
    body: [
      { h: `1. Information We Collect` },
      { p: `Depending on how you use **Medcor**, we may collect:` },
      {
        ul: [
          `Identity and contact information, including your name, age/date of birth, sex, telephone number, email address and other information required to identify or contact you.`,
          `Healthcare-related information that you voluntarily provide when searching for, requesting or arranging healthcare services, including symptoms, healthcare needs, appointment information and information necessary to connect you with an appropriate healthcare provider.`,
          `Location information, where you permit us to use your location to identify nearby healthcare facilities, emergency services or other relevant services.`,
          `Booking and transaction information, including appointments, service requests, payment status and transaction references. Where payments are handled by an authorised payment provider, **Medcor** will not intentionally store complete payment-card details unless this is specifically required and lawfully implemented.`,
          `Technical information, such as device, browser, IP address, login and security information and records of how the platform is used.`,
          `Communications, including enquiries, complaints, feedback and communications with **Medcor**.`,
        ],
      },
      { p: `We will only collect information that is reasonably necessary for the services being provided.` },
      { gap: true },

      { h: `2. How We Use Your Information` },
      { p: `We may use your information to:` },
      {
        ul: [
          `create and manage your account;`,
          `identify and display healthcare services relevant to your request;`,
          `facilitate bookings and communication with healthcare providers;`,
          `provide location-based and emergency-service functionality;`,
          `process or confirm transactions;`,
          `send booking confirmations, reminders and important service communications;`,
          `provide customer support and resolve complaints;`,
          `maintain the security and reliability of **Medcor**;`,
          `improve the platform using appropriately protected or anonymized information; and`,
          `comply with legal and regulatory obligations.`,
        ],
      },
      { p: `**Medcor** will not sell your personal or health information to advertisers or other third parties.` },
      { gap: true },

      { h: `3. Health Information` },
      { p: `Information concerning your health is particularly sensitive. We will only process health-related information where there is a lawful basis to do so and where it is necessary for the service requested.` },
      { p: `Where information needs to be provided to a healthcare provider to fulfil your request, only information reasonably necessary for that purpose should be shared.` },
      { p: `**Medcor** is principally a platform for connecting users with healthcare providers and related services. Healthcare providers remain responsible for the professional care they provide and for their own legal obligations concerning patient information and medical records.` },
      { gap: true },

      { h: `4. Sharing Your Information` },
      { p: `We may share relevant information with:` },
      {
        ul: [
          `healthcare providers or facilities selected by or providing services to you;`,
          `technology, communications, hosting, mapping and payment providers necessary to operate **Medcor**;`,
          `authorised **Medcor** personnel who require access to perform their duties; and`,
          `regulators, law-enforcement agencies or other authorities where disclosure is required or permitted by law.`,
        ],
      },
      { p: `Third-party service providers processing personal data on our behalf must be subject to appropriate confidentiality, data-protection and security requirements.` },
      { p: `We will not disclose identifiable health information merely for advertising or promotional purposes.` },

      { h: `5. Security and Storage` },
      { p: `We will implement reasonable technical and organizational safeguards designed to protect personal information against unauthorized access, alteration, disclosure, loss or destruction.` },
      { p: `Access to sensitive information will be restricted to persons who require it for an authorized purpose.` },
      { p: `We will retain personal information only for as long as reasonably necessary for the purposes for which it was collected, including applicable legal, regulatory, healthcare, accounting and dispute-resolution requirements. Information that is no longer required will be securely deleted or anonymized where appropriate.` },
      { gap: true },

      { h: `6. Your Rights` },
      { p: `Subject to applicable Ghanaian law, you may have the right to:` },
      {
        ul: [
          `know whether and how we process your personal information;`,
          `request access to personal information we hold about you;`,
          `request correction of inaccurate or incomplete information;`,
          `object to certain processing of your information;`,
          `withdraw consent where processing is based on consent; and`,
          `object to the use of your personal information for direct marketing.`,
        ],
      },
      { p: `Requests concerning these rights may be submitted using the contact details below.` },
      { gap: true },

      { h: `7. Location, Cookies and Similar Technologies` },
      { p: `Where **Medcor** requests access to your device location, this will be used for functions such as identifying nearby healthcare services or supporting location-dependent services. Device permissions may be changed through your device or browser settings.` },
      { p: `**Medcor** may use cookies or similar technologies where necessary for security, authentication, platform functionality, analytics and user preferences. Where legally required, users will be given appropriate choices concerning non-essential technologies.` },
      { gap: true },

      { h: `8. Children` },
      { p: `Where **Medcor** processes information relating to a child, appropriate safeguards will be applied and information should ordinarily be provided by, or with the involvement of, a parent, legal guardian or other person authorised by law, except where applicable law permits otherwise.` },
      { gap: true },

      { h: `9. Changes to this Policy` },
      { p: `We may update this Privacy Policy when **Medcor's** services, technology or legal obligations change. The current version will be published on the **Medcor** platform with its effective date.` },
      { gap: true },

      { h: `10. Contact and Complaints` },
      { p: `**Medcor's** data controller/operator is:` },
      { p: `Send us an email: **` + EMAIL + `**` },
    ],
  },

  {
    slug: 'terms',
    path: '/terms',
    tab: `Terms of Service`,
    title: `Terms of Service`,
    description: `The terms you agree to by using Medcor, and what the platform does and does not promise.`,
    bulletGap: 0,
    desktop: DESKTOP_LOOSE,
    mobile: MOBILE,
    intro: [
      `The terms you agree to by using **Medcor**, and what the platform does and does not promise.`,
      `Effective date: 13 August 2026 · Last updated: 13 August 2026`,
      `These Terms of Service ("Terms") govern your access to and use of the **Medcor** website, application and related services ("**Medcor**" or the "Platform"). By using **Medcor**, you agree to these Terms.`,
    ],
    body: [
      { h: `1. About Medcor` },
      { p: `**Medcor** is a healthcare-access platform designed to help users discover, compare, contact and, where available, request or book services from participating healthcare providers and related service providers.` },
      { p: `**Medcor** is operated by:` },
      { p: `Africa Medical Tourism Council` },
      { p: `Address: 6 Avela Lane, Awoshie, Accra` },
      { p: `Unless expressly stated otherwise for a particular service, **Medcor** does not itself provide medical diagnosis, treatment or clinical care. Healthcare services are provided by the relevant independent healthcare professionals, facilities or service providers.` },
      { gap: true },

      { h: `2. Medical and Emergency Use` },
      { p: `Information displayed through **Medcor** is intended to assist users in locating and accessing appropriate healthcare services. It is not a substitute for professional medical assessment, diagnosis or treatment.` },
      { p: `Where **Medcor** provides emergency-search or emergency-access functionality, the Platform assists users in identifying or contacting potentially appropriate services. **Medcor** does not guarantee ambulance availability, hospital capacity, specialist availability, response times or a particular clinical outcome.` },
      { p: `Users experiencing a medical emergency should seek appropriate emergency assistance without delaying necessary care in order to use the Platform.` },
      { gap: true },

      { h: `3. Healthcare Providers` },
      { p: `Healthcare providers are responsible for the accuracy of information they provide to **Medcor** and for the healthcare services they deliver.` },
      { p: `**Medcor** may take reasonable steps to verify participating providers, but inclusion on the Platform does not constitute a guarantee of the quality or outcome of any treatment.` },
      { p: `Clinical decisions remain the responsibility of appropriately qualified healthcare professionals.` },
      { gap: true },

      { h: `4. User Responsibilities` },
      { p: `Users must:` },
      {
        ul: [
          `provide accurate information when using the Platform;`,
          `use **Medcor** only for lawful purposes;`,
          `not impersonate another person or submit deliberately false information;`,
          `not interfere with the operation or security of the Platform; and`,
          `provide health or booking information relating to another person only where they are authorised to do so.`,
        ],
      },
      { gap: true },

      { h: `5. Bookings, Availability and Payments` },
      { p: `Services, prices, appointment availability and response times may be determined by individual providers and may change.` },
      { p: `A request submitted through **Medcor** does not guarantee that a healthcare provider has accepted the booking unless confirmation is provided.` },
      { p: `Where payment functionality is offered, applicable charges and payment conditions should be displayed before payment is completed. Third-party payment providers may also apply their own terms.` },
      { gap: true },

      { h: `6. Privacy and Personal Data` },
      { p: `Use of **Medcor** is subject to our Privacy Policy and Data Protection Statement.` },
      { p: `Personal information, including health-related information where necessary, will be processed in accordance with applicable Ghanaian data-protection law, including the Data Protection Act, 2012 (Act 843).` },
      { gap: true },

      { h: `7. Platform Availability` },
      { p: `We aim to keep **Medcor** reliable and available but cannot guarantee uninterrupted or error-free access. Services may occasionally be unavailable because of maintenance, connectivity failures, provider systems or circumstances outside our reasonable control.` },
      { gap: true },

      { h: `8. Liability` },
      { p: `Nothing in these Terms excludes or limits liability where doing so would be unlawful.` },
      { p: `To the extent permitted by law, **Medcor** is not responsible for independent clinical decisions, acts or omissions of healthcare providers or other independent third-party service providers.` },
      { p: `**Medcor** remains responsible for obligations imposed directly upon it by applicable law.` },
      { gap: true },

      { h: `9. Intellectual Property` },
      { p: `The **Medcor** name, platform design, software, branding and original content are protected by applicable intellectual-property laws. They may not be copied, modified, distributed or commercially exploited without appropriate permission.` },
      { gap: true },

      { h: `10. Suspension or Termination` },
      { p: `We may restrict or suspend access where reasonably necessary to protect users, healthcare providers, the Platform or its security, or where these Terms or applicable law have been materially breached.` },
      { gap: true },

      { h: `11. Changes to These Terms` },
      { p: `We may update these Terms where our services, legal requirements or Platform functionality change. The current version and effective date will be published on **Medcor**.` },
      { gap: true },

      { h: `12. Governing Law and Contact` },
      { p: `These Terms are governed by the laws of the Republic of Ghana.` },
      { p: `Questions concerning these Terms should be directed to:` },
      { p: `Send us an email: **` + EMAIL + `**` },
    ],
  },

  {
    slug: 'data-protection',
    path: '/data-protection',
    tab: `Data Protection`,
    title: `Data Protection Statement`,
    description: `The commitments Medcor makes when handling personal and health information.`,
    bulletGap: 0,
    desktop: DESKTOP_LOOSE,
    mobile: MOBILE,
    intro: [
      `The commitments **Medcor** makes when handling personal and health information.`,
      `**Medcor** recognises that healthcare information is sensitive and that users must be able to trust us with their personal information.`,
      `We are committed to processing personal data responsibly and in accordance with the Data Protection Act, 2012 (Act 843) of Ghana and other applicable data-protection requirements.`,
    ],
    body: [
      { h: `Our commitments` },
      { p: `In operating **Medcor**, we will:` },
      {
        ul: [
          `collect personal information only where it is necessary for a defined and legitimate purpose;`,
          `clearly explain why information is being collected and how it will be used;`,
          `apply appropriate safeguards when processing health and other sensitive personal information;`,
          `limit access to personal information to authorised persons and service providers who require it for legitimate purposes;`,
          `use reasonable technical and organisational security measures to protect information against loss, unauthorised access, disclosure, alteration or destruction;`,
          `retain personal information only for as long as reasonably necessary or legally required;`,
          `not sell users' personal or health information;`,
          `not use identifiable health information for advertising without an appropriate lawful basis;`,
          `require organisations processing personal information on our behalf to apply appropriate confidentiality and data-protection safeguards; and`,
          `respect applicable rights of individuals to access, correct and object to certain uses of their personal information.`,
        ],
      },
      { p: `Where personal information is required to facilitate a healthcare request, **Medcor** will seek to disclose only information reasonably necessary for that purpose.` },
      { p: `Users can obtain further information about what we collect, why we collect it, who we may share it with and their rights by reading the **Medcor** Privacy Policy.` },
      { gap: true },

      { h: `Contact` },
      { p: `Data-protection enquiries or requests should be directed to:` },
      { p: `Send us an email: **` + EMAIL + `**` },
    ],
  },
]

/** The document served at a path, or undefined for the landing page. */
export const findLegalDoc = (path) => LEGAL_DOCS.find((doc) => doc.path === path)
