import Layout from "../components/Layout";
import Link from "next/link";
const Terms = () => {
  const title = "Privacy Policy | D-Raffles";

  return (
    <div className="application">
      <div className="application h-screen overflow-y-scroll">
        <Layout title={title}>
          <div className="w-full flex justify-center text-slate-300 py-5 px-7">
            <div className="w-full sm:w-[80%]">
              <div className="text-3xl sm:text-5xl font-extrabold mt-10 mb-6">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-violet-500">
                  Privacy Policy
                </span>
              </div>
              <div>
                <p className="text-sm mb-4">
                  Thank you for choosing to be part of our community at Huums
                  and Life Gaming Limited, doing business as D-Raffles
                  ("D-Raffles," "we," "us," or "our"). We are committed to
                  protecting your personal information and your right to
                  privacy. If you have any questions or concerns about this
                  privacy notice or our practices with regard to your personal
                  information, please contact us at{" "}
                  <a
                    className="mx-2.5 underline"
                    target="_blank"
                    href="mailto:info@d-raffles.com."
                  >
                    info@d-raffles.com.
                  </a>
                </p>
                <p className="text-sm">
                  This privacy notice describes how we might use your
                  information if you:
                </p>
                <ul className="w-full list-disc pl-10 my-5 text-sm">
                  <li>
                    {" "}
                    Visit our website at{" "}
                    <Link href="/" className="underline">
                      https://www.d-raffles.com
                    </Link>
                  </li>
                  <li>
                    Engage with us in other related ways ― including any sales,
                    marketing, or events
                  </li>
                </ul>

                <p className="text-sm">
                  In this privacy notice, if we refer to:
                </p>
                <ul className="w-full list-disc pl-10 my-5 text-sm">
                  <li>
                    {" "}
                    <strong>"Website,"</strong> we are referring to any website
                    of ours that references or links to this policy
                  </li>
                  <li>
                    {" "}
                    <strong>"Services,"</strong> we are referring to our
                    Website, and other related services, including any sales,
                    marketing, or events
                  </li>
                </ul>
                <p className="text-sm">
                  {" "}
                  The purpose of this privacy notice is to explain to you in the
                  clearest way possible what information we collect, how we use
                  it, and what rights you have in relation to it. If there are
                  any terms in this privacy notice that you do not agree with,
                  please discontinue use of our Services immediately.
                </p>

                <p className="text-sm font-semibold">
                  Please read this privacy notice carefully, as it will help you
                  understand what we do with the information that we collect.
                </p>

                <div className="w-full my-5 flex flex-col space-y-2">
                  <a className="underline" href="#information-we-collect">
                    1. WHAT INFORMATION DO WE COLLECT?
                  </a>
                  <a className="underline" href="#infouse">
                    2. HOW DO WE USE YOUR INFORMATION?
                  </a>
                  <a className="underline" href="#infoshare">
                    3. WILL YOUR INFORMATION BE SHARED WITH ANYONE?
                  </a>
                  <a className="underline" href="#whoshare">
                    4. WHO WILL YOUR INFORMATION BE SHARED WITH?
                  </a>
                  <a className="underline" href="#sociallogins">
                    5. HOW DO WE HANDLE YOUR SOCIAL LOGINS?
                  </a>
                  <a className="underline" href="#inforetain">
                    6. HOW LONG DO WE KEEP YOUR INFORMATION?
                  </a>
                  <a className="underline" href="#infosafe">
                    7. HOW DO WE KEEP YOUR INFORMATION SAFE?
                  </a>
                  <a className="underline" href="#infominior">
                    8. DO WE COLLECT INFORMATION FROM MINORS?
                  </a>
                  <a className="underline" href="#privacyrights">
                    9. WHAT ARE YOUR PRIVACY RIGHTS?
                  </a>
                  <a className="underline" href="#DNT">
                    10. CONTROLS FOR DO-NOT-TRACK FEATURES
                  </a>
                  <a className="underline" href="#carsidents">
                    11. DO CALIFORNIA RESIDENTS HAVE SPECIFIC PRIVACY RIGHTS?
                  </a>
                  <a className="underline" href="#policyupdate">
                    12. DO WE MAKE UPDATES TO THIS NOTICE?
                  </a>
                  <a className="underline" href="#contact">
                    13. HOW CAN YOU CONTACT US ABOUT THIS NOTICE?
                  </a>
                  <a className="underline" href="#request">
                    14. HOW CAN YOU REVIEW, UPDATE OR DELETE THE DATA WE COLLECT
                    FROM YOU?
                  </a>
                </div>

                <div id="information-we-collect">
                  <h3 className="text-lg text-white">
                    1. WHAT INFORMATION DO WE COLLECT?
                  </h3>
                  <div className="space-y-7">
                    <p className="text-white my-4 font-semibold">
                      Personal information you disclose to us
                    </p>
                    <i>
                      In Short: We collect personal information that you provide
                      to us.
                    </i>
                    <p className="text-sm">
                      We collect personal information that you voluntarily
                      provide to us when you register on the Website, express an
                      interest in obtaining information about us or our products
                      and Services, when you participate in activities on the
                      Website or otherwise when you contact us.
                    </p>
                    <p className="text-sm">
                      The personal information that we collect depends on the
                      context of your interactions with us and the Website, the
                      choices you make and the products and features you use.
                      The personal information we collect may include the
                      following:
                    </p>
                    <p className="text-sm">
                      <strong>Personal Information Provided by You.</strong> We
                      collect names; phone numbers; email
                      addresses; usernames; passwords; and other similar
                      information.
                    </p>
                    <p className="text-sm">
                      <strong>Payment Data.</strong> We may collect data
                      necessary to process your payment if you make purchases,
                      such as your payment instrument number (such as a credit
                      card number), and the security code associated with your
                      payment instrument. All payment data is stored by Paystack
                      and Interswitch. You may find their privacy notice link(s)
                      here:{" "}
                      <a
                        className="underline"
                        href="https://paystack.com/terms"
                      >
                        https://paystack.com/terms
                      </a>{" "}
                      and{" "}
                      <a
                        className="underline"
                        href="https://www.interswitchgroup.com/privacy."
                      >
                        https://www.interswitchgroup.com/privacy.
                      </a>
                    </p>
                    <p className="text-sm">
                      <strong>Social Media Login Data.</strong>We may provide
                      you with the option to register with us using your
                      existing social media account details, like your Facebook,
                      Twitter or other social media account. If you choose to
                      register in this way, we will collect the information
                      described in the section called{" "}
                      <a href="#sociallogins" className="underline">
                        "HOW DO WE HANDLE YOUR SOCIAL LOGINS?"
                      </a>{" "}
                      below.
                    </p>
                    <p className="text-sm">
                      All personal information that you provide to us must be
                      true, complete and accurate, and you must notify us of any
                      changes to such personal information.
                    </p>
                  </div>
                </div>
                <div id="infouse" className="mt-7">
                  <h3 className="text-lg text-white">
                    2. HOW DO WE USE YOUR INFORMATION?
                  </h3>
                  <div className="space-y-7 mt-5">
                    <p className="text-sm">
                      <i>
                        <strong>In Short:</strong>  We process your information
                        for purposes based on legitimate business interests, the
                        fulfillment of our contract with you, compliance with
                        our legal obligations, and/or your consent.
                      </i>
                    </p>

                    <p className="text-sm">
                      We use personal information collected via our Website for
                      a variety of business purposes described below. We process
                      your personal information for these purposes in reliance
                      on our legitimate business interests, in order to enter
                      into or perform a contract with you, with your consent,
                      and/or for compliance with our legal obligations. We
                      indicate the specific processing grounds we rely on next
                      to each purpose listed below.
                    </p>
                    <p className="text-sm">
                      We use the information we collect or receive:
                    </p>
                    <ul className="w-full list-disc pl-10 my-5 text-sm space-y-4">
                      <li>
                        {" "}
                        <strong>
                          To facilitate account creation and logon process.
                        </strong>{" "}
                        If you choose to link your account with us to a
                        third-party account (such as your Google or Facebook
                        account), we use the information you allowed us to
                        collect from those third parties to facilitate account
                        creation and logon process for the performance of the
                        contract. See the section below headed{" "}
                        <a href="#sociallogins">
                          "HOW DO WE HANDLE YOUR SOCIAL LOGINS?"
                        </a>{" "}
                        for further information.
                      </li>
                      <li>
                        <strong>To post testimonials.</strong> We post
                        testimonials on our Website that may contain personal
                        information. Prior to posting a testimonial, we will
                        obtain your consent to use your name and the content of
                        the testimonial. If you wish to update, or delete your
                        testimonial, please contact us at privacy@d-raffles.com
                        and be sure to include your name, testimonial location,
                        and contact information.
                      </li>
                      <li>
                        {" "}
                        <strong>Request feedback.</strong> We may use your
                        information to request feedback and to contact you about
                        your use of our Website.
                      </li>
                      <li>
                        <strong>To enable user-to-user communications.</strong>{" "}
                        We may use your information in order to enable
                        user-to-user communications with each user's consent.
                      </li>
                      <li>
                        <strong>To manage user accounts.</strong>  We may use
                        your information for the purposes of managing our
                        account and keeping it in working order.
                      </li>
                      <li>
                        <strong>
                          To send administrative information to you.
                        </strong>{" "}
                         We may use your personal information to send you
                        product, service and new feature information and/or
                        information about changes to our terms, conditions, and
                        policies.
                      </li>
                      <li>
                        <strong> To protect our Services.</strong> We may use
                        your information as part of our efforts to keep our
                        Website safe and secure (for example, for fraud
                        monitoring and prevention).
                      </li>
                      <li>
                        <strong>
                          To enforce our terms, conditions and policies for
                          business purposes, to comply with legal and regulatory
                          requirements or in connection with our contract.
                        </strong>
                      </li>
                      <li>
                        <strong>
                          To respond to legal requests and prevent harm.
                        </strong>
                        If we receive a subpoena or other legal request, we may
                        need to inspect the data we hold to determine how to
                        respond.
                      </li>
                      <li>
                        <strong>Fulfill and manage your orders.</strong> We may
                        use your information to fulfill and manage your orders,
                        payments, returns, and exchanges made through the
                        Website.
                      </li>
                      <li>
                        <strong>
                          {" "}
                          Administer prize draws and competitions.
                        </strong>{" "}
                        We may use your information to administer prize draws
                        and competitions when you elect to participate in our
                        competitions.
                      </li>
                      <li>
                        <strong>
                          To deliver and facilitate delivery of services to the
                          user.
                        </strong>{" "}
                        We may use your information to provide you with the
                        requested service.
                      </li>
                      <li>
                        <strong>
                          To respond to user inquiries/offer support to users.
                        </strong>{" "}
                        We may use your information to respond to your inquiries
                        and solve any potential issues you might have with the
                        use of our Services.
                      </li>
                      <li>
                        <strong>
                          To send you marketing and promotional communications.
                        </strong>
                        We and/or our third-party marketing partners may use the
                        personal information you send to us for our marketing
                        purposes, if this is in accordance with your marketing
                        preferences. For example, when expressing an interest in
                        obtaining information about us or our Website,
                        subscribing to marketing or otherwise contacting us, we
                        will collect personal information from you. You can
                        opt-out of our marketing emails at any time (see the{" "}
                        <a href="#privacyrights">
                          "WHAT ARE YOUR PRIVACY RIGHTS?"
                        </a>{" "}
                        below).
                      </li>
                      <li>
                        <strong>Deliver targeted advertising to you.</strong>
                        We may use your information to develop and display
                        personalized content and advertising (and work with
                        third parties who do so) tailored to your interests
                        and/or location and to measure its effectiveness.
                      </li>
                    </ul>
                  </div>
                </div>
                <div id="infoshare" className="mt-7">
                  <h3 className="text-lg text-white">
                    3. WILL YOUR INFORMATION BE SHARED WITH ANYONE?
                  </h3>
                  <div className="space-y-7 mt-5">
                    <p className="text-sm">
                      <i>
                        <strong>In Short:</strong> We only share information
                        with your consent, to comply with laws, to provide you
                        with services, to protect your rights, or to fulfill
                        business obligations.
                      </i>
                    </p>
                    <p className="text-sm">
                      We may process or share your data that we hold based on
                      the following legal basis:
                    </p>
                    <ul className="w-full list-disc pl-10 my-5 text-sm space-y-4">
                      <li>
                        <strong>Consent:</strong> We may process your data if
                        you have given us specific consent to use your personal
                        information for a specific purpose.
                      </li>
                      <li>
                        <strong>Legitimate Interests:</strong> We may process
                        your data when it is reasonably necessary to achieve our
                        legitimate business interests.
                      </li>
                      <li>
                        <strong> Performance of a Contract:</strong> Where we
                        have entered into a contract with you, we may process
                        your personal information to fulfill the terms of our
                        contract.
                      </li>
                      <li>
                        <strong>Legal Obligations:</strong> We may disclose your
                        information where we are legally required to do so in
                        order to comply with applicable law, governmental
                        requests, a judicial proceeding, court order, or legal
                        process, such as in response to a court order or a
                        subpoena (including in response to public authorities to
                        meet national security or law enforcement requirements).
                      </li>
                      <li>
                        <strong>Vital Interests:</strong> We may disclose your
                        information where we believe it is necessary to
                        investigate, prevent, or take action regarding potential
                        violations of our policies, suspected fraud, situations
                        involving potential threats to the safety of any person
                        and illegal activities, or as evidence in litigation in
                        which we are involved.
                      </li>
                    </ul>
                    <p className="text-sm">
                      More specifically, we may need to process your data or
                      share your personal information in the following
                      situations:
                    </p>
                    <ul className="w-full list-disc pl-10 my-5 text-sm">
                      <li>
                        <strong>Business Transfers.</strong> We may share or
                        transfer your information in connection with, or during
                        negotiations of, any merger, sale of company assets,
                        financing, or acquisition of all or a portion of our
                        business to another company.
                      </li>
                      <li>
                        <strong>
                          Vendors, Consultants and Other Third-Party Service
                          Providers.
                        </strong>{" "}
                        We may share your data with third-party vendors, service
                        providers, contractors or agents who perform services
                        for us or on our behalf and require access to such
                        information to do that work. Examples include: payment
                        processing, data analysis, email delivery, hosting
                        services, customer service and marketing efforts. We may
                        allow selected third parties to use tracking technology
                        on the Website, which will enable them to collect data
                        on our behalf about how you interact with our Website
                        over time. This information may be used to, among other
                        things, analyze and track data, determine the popularity
                        of certain content, pages or features, and better
                        understand online activity. Unless described in this
                        notice, we do not share, sell, rent or trade any of your
                        information with third parties for their promotional
                        purposes.
                      </li>
                    </ul>
                  </div>
                </div>
                <div id="whoshare" className="mt-7">
                  <h3 className="text-lg text-white">
                    4. WHO WILL YOUR INFORMATION BE SHARED WITH?
                  </h3>
                  <div className="space-y-7 mt-5">
                    <p className="text-sm">
                      <i>
                        <strong>In Short:</strong>   We only share information
                        with the following categories of third parties.
                      </i>
                    </p>
                    <p className="text-sm">
                      We only share and disclose your information with the
                      following categories of third parties. If we have
                      processed your data based on your consent and you wish to
                      revoke your consent, please contact us using the contact
                      details provided in the section below titled{" "}
                      <a href="#contact">
                        "HOW CAN YOU CONTACT US ABOUT THIS NOTICE?"
                      </a>{" "}
                    </p>
                    <ul className="w-full list-disc pl-10 my-5 text-sm space-y-4">
                      <li>Communication & Collaboration Tools</li>
                      <li>Data Storage Service Providers</li>
                      <li>Payment Processors</li>
                      <li>
                        User Account Registration & Authentication Services
                      </li>
                    </ul>
                  </div>
                </div>
                <div id="sociallogins" className="mt-7">
                  <h3 className="text-lg text-white">
                    5. HOW DO WE HANDLE YOUR SOCIAL LOGINS?
                  </h3>
                  <div className="space-y-7 mt-5">
                    <p className="text-sm">
                      <i>
                        <strong>In Short:</strong> If you choose to register or
                        log in to our services using a social media account, we
                        may have access to certain information about you.
                      </i>
                    </p>
                    <p className="text-sm">
                      Our Website offers you the ability to register and login
                      using your third-party social media account details (like
                      your Facebook or Twitter logins). Where you choose to do
                      this, we will receive certain profile information about
                      you from your social media provider. The profile
                      information we receive may vary depending on the social
                      media provider concerned, but will often include your
                      name, email address, friends list, profile picture as well
                      as other information you choose to make public on such
                      social media platform.
                    </p>
                    <p className="text-sm">
                      We will use the information we receive only for the
                      purposes that are described in this privacy notice or that
                      are otherwise made clear to you on the relevant Website.
                      Please note that we do not control, and are not
                      responsible for, other uses of your personal information
                      by your third-party social media provider. We recommend
                      that you review their privacy notice to understand how
                      they collect, use and share your personal information, and
                      how you can set your privacy preferences on their sites
                      and apps.
                    </p>
                  </div>
                </div>
                <div id="inforetain" className="mt-7">
                  <h3 className="text-lg text-white">
                    6. HOW LONG DO WE KEEP YOUR INFORMATION?
                  </h3>
                  <div className="space-y-7 mt-5">
                    <p className="text-sm">
                      <i>
                        <strong>In Short:</strong>We keep your information for
                        as long as necessary to fulfill the purposes outlined in
                        this privacy notice unless otherwise required by law.
                      </i>
                    </p>
                    <p className="text-sm">
                      We will only keep your personal information for as long as
                      it is necessary for the purposes set out in this privacy
                      notice, unless a longer retention period is required or
                      permitted by law (such as tax, accounting or other legal
                      requirements). No purpose in this notice will require us
                      keeping your personal information for longer than the
                      period of time in which users have an account with us.
                    </p>
                    <p className="text-sm">
                      When we have no ongoing legitimate business need to
                      process your personal information, we will either delete
                      or anonymize such information, or, if this is not possible
                      (for example, because your personal information has been
                      stored in backup archives), then we will securely store
                      your personal information and isolate it from any further
                      processing until deletion is possible.
                    </p>
                  </div>
                </div>
                <div id="infosafe" className="mt-7">
                  <h3 className="text-lg text-white">
                    7. HOW DO WE KEEP YOUR INFORMATION SAFE?
                  </h3>
                  <div className="space-y-7 mt-5">
                    <p className="text-sm">
                      <i>
                        <strong>In Short:</strong>We aim to protect your
                        personal information through a system of organizational
                        and technical security measures.
                      </i>
                    </p>
                    <p className="text-sm">
                      We have implemented appropriate technical and
                      organizational security measures designed to protect the
                      security of any personal information we process. However,
                      despite our safeguards and efforts to secure your
                      information, no electronic transmission over the Internet
                      or information storage technology can be guaranteed to be
                      100% secure, so we cannot promise or guarantee that
                      hackers, cybercriminals, or other unauthorized third
                      parties will not be able to defeat our security, and
                      improperly collect, access, steal, or modify your
                      information. Although we will do our best to protect your
                      personal information, transmission of personal information
                      to and from our Website is at your own risk. You should
                      only access the Website within a secure environment.
                    </p>
                  </div>
                </div>
                <div id="infominior" className="mt-7">
                  <h3 className="text-lg text-white">
                    8. DO WE COLLECT INFORMATION FROM MINORS?
                  </h3>
                  <div className="space-y-7 mt-5">
                    <p className="text-sm">
                      <i>
                        <strong>In Short:</strong>We do not knowingly collect
                        data from or market to children under 18 years of age.
                      </i>
                    </p>
                    <p className="text-sm">
                      We do not knowingly solicit data from or market to
                      children under 18 years of age. By using the Website, you
                      represent that you are at least 18 or that you are the
                      parent or guardian of such a minor and consent to such
                      minor dependent’s use of the Website. If we learn that
                      personal information from users less than 18 years of age
                      has been collected, we will deactivate the account and
                      take reasonable measures to promptly delete such data from
                      our records. If you become aware of any data we may have
                      collected from children under age 18, please contact us at
                      https://www.d-raffles.com/privacy.
                    </p>
                  </div>
                </div>
                <div id="privacyrights" className="mt-7">
                  <h3 className="text-lg text-white">
                    9. WHAT ARE YOUR PRIVACY RIGHTS?
                  </h3>
                  <div className="space-y-7 mt-5">
                    <p className="text-sm">
                      <i>
                        <strong>In Short:</strong>You may review, change, or
                        terminate your account at any time.
                      </i>
                    </p>

                    <p className="text-sm">
                      If you are a resident in the EEA or UK and you believe we
                      are unlawfully processing your personal information, you
                      also have the right to complain to your local data
                      protection supervisory authority. You can find their
                      contact details here:
                      https://ec.europa.eu/justice/data-protection/bodies/authorities/index_en.htm.
                    </p>
                    <p className="text-sm">
                      If you are a resident in Switzerland, the contact details
                      for the data protection authorities are available here:
                      https://www.edoeb.admin.ch/edoeb/en/home.html.
                    </p>
                    <p className="text-sm">
                      If you have questions or comments about your privacy
                      rights, you may email us at privacy@d-raffles.com.
                    </p>
                    <p className="text-white my-4 font-semibold">
                      Account Information
                    </p>
                    <p className="text-sm">
                      If you would at any time like to review or change the
                      information in your account or terminate your account, you
                      can:
                    </p>

                    <ul className="w-full list-disc pl-10 my-5 text-sm space-y-4">
                      <li>
                        Log in to your account settings and update your user
                        account.
                      </li>
                    </ul>
                    <p className="text-sm">
                      Upon your request to terminate your account, we will
                      deactivate or delete your account and information from our
                      active databases. However, we may retain some information
                      in our files to prevent fraud, troubleshoot problems,
                      assist with any investigations, enforce our Terms of Use
                      and/or comply with applicable legal requirements.
                    </p>
                    <p className="text-sm">
                      <strong className="underline">
                        Opting out of email marketing:
                      </strong>{" "}
                      You can unsubscribe from our marketing email list at any
                      time by clicking on the unsubscribe link in the emails
                      that we send or by contacting us using the details
                      provided below. You will then be removed from the
                      marketing email list — however, we may still communicate
                      with you, for example to send you service-related emails
                      that are necessary for the administration and use of your
                      account, to respond to service requests, or for other
                      non-marketing purposes. To otherwise opt-out, you may:
                    </p>
                    <ul className="w-full list-disc pl-10 my-5 text-sm space-y-4">
                      <li>
                        Access your account settings and update your
                        preferences.
                      </li>
                    </ul>
                  </div>
                </div>
                <div id="DNT" className="mt-7">
                  <h3 className="text-lg text-white">
                    10. CONTROLS FOR DO-NOT-TRACK FEATURES
                  </h3>
                  <div className="space-y-7 mt-5">
                    <p className="text-sm">
                      Most web browsers and some mobile operating systems and
                      mobile applications include a Do-Not-Track ("DNT") feature
                      or setting you can activate to signal your privacy
                      preference not to have data about your online browsing
                      activities monitored and collected. At this stage no
                      uniform technology standard for recognizing and
                      implementing DNT signals has been finalized. As such, we
                      do not currently respond to DNT browser signals or any
                      other mechanism that automatically communicates your
                      choice not to be tracked online. If a standard for online
                      tracking is adopted that we must follow in the future, we
                      will inform you about that practice in a revised version
                      of this privacy notice.
                    </p>
                  </div>
                </div>
                <div id="carsidents" className="mt-7">
                  <h3 className="text-lg text-white">
                    11. DO CALIFORNIA RESIDENTS HAVE SPECIFIC PRIVACY RIGHTS?
                  </h3>
                  <div className="space-y-7 mt-5">
                    <p className="text-sm">
                      <i>
                        <strong>In Short:</strong>Yes, if you are a resident of
                        California, you are granted specific rights regarding
                        access to your personal information.
                      </i>
                    </p>
                    <p className="text-sm">
                      California Civil Code Section 1798.83, also known as the
                      "Shine The Light" law, permits our users who are
                      California residents to request and obtain from us, once a
                      year and free of charge, information about categories of
                      personal information (if any) we disclosed to third
                      parties for direct marketing purposes and the names and
                      addresses of all third parties with which we shared
                      personal information in the immediately preceding calendar
                      year. If you are a California resident and would like to
                      make such a request, please submit your request in writing
                      to us using the contact information provided below.
                    </p>
                    <p className="text-sm">
                      If you are under 18 years of age, reside in California,
                      and have a registered account with the Website, you have
                      the right to request removal of unwanted data that you
                      publicly post on the Website. To request removal of such
                      data, please contact us using the contact information
                      provided below, and include the email address associated
                      with your account and a statement that you reside in
                      California. We will make sure the data is not publicly
                      displayed on the Website, but please be aware that the
                      data may not be completely or comprehensively removed from
                      all our systems (e.g. backups, etc.).
                    </p>
                  </div>
                </div>
                <div id="policyupdate" className="mt-7">
                  <h3 className="text-lg text-white">
                    12. DO WE MAKE UPDATES TO THIS NOTICE?
                  </h3>
                  <div className="space-y-7 mt-5">
                    <p className="text-sm">
                      <i>
                        <strong>In Short:</strong> Yes, we will update this
                        notice as necessary to stay compliant with relevant
                        laws.
                      </i>
                    </p>
                    <p className="text-sm">
                      We may update this privacy notice from time to time. The
                      updated version will be indicated by an updated "Revised"
                      date and the updated version will be effective as soon as
                      it is accessible. If we make material changes to this
                      privacy notice, we may notify you either by prominently
                      posting a notice of such changes or by directly sending
                      you a notification. We encourage you to review this
                      privacy notice frequently to be informed of how we are
                      protecting your information.
                    </p>
                  </div>
                </div>
                <div id="contact" className="mt-7">
                  <h3 className="text-lg text-white">
                    13. HOW CAN YOU CONTACT US ABOUT THIS NOTICE?
                  </h3>
                  <div className="space-y-7 mt-5">
                    <p className="text-sm">
                      If you have questions or comments about this notice, you
                      may email us at https://www.d-raffles.com/privacy or by
                      post to:
                    </p>
                    <ul className="w-full my-5 text-sm space-y-1 font-semibold">
                      <li>Huums and Life Gaming Limited</li>
                      <li>
                        22 Okumagba Ave, Ajamimogha 332104, Warri, Nigeria
                      </li>
                      <li>Warri, Delta 332104</li>
                      <li>Nigeria</li>
                    </ul>
                  </div>
                </div>
                <div id="request" className="mt-7">
                  <h3 className="text-lg text-white">
                    14. HOW CAN YOU REVIEW, UPDATE OR DELETE THE DATA WE COLLECT
                    FROM YOU?
                  </h3>
                  <div className="space-y-7 mt-5">
                    <p className="text-sm">
                      Based on the applicable laws of your country, you may have
                      the right to request access to the personal information we
                      collect from you, change that information, or delete it in
                      some circumstances. To request to review, update, or
                      delete your personal information, please visit:
                      https://www.d-raffles.com/profile
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Layout>
      </div>
    </div>
  );
};

export default Terms;
