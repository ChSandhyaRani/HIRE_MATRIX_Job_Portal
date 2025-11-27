import { Company } from '../types';

export const companies: Company[] = [
  {
    id: 'tcs',
    name: 'Tata Consultancy Services',
    content: (
      <div className="space-y-6">
        <h3 className="text-2xl font-bold">✅ Tata Consultancy Services</h3>
        
        <section>
          <h5 className="text-xl font-semibold mb-4">1. Overview of Tata Consultancy Services (TCS)</h5>
          <ul className="space-y-2">
            <li><strong>Company Type:</strong> Indian multinational technology company specializing in IT services and consulting.</li>
            <li><strong>Headquarters:</strong> Mumbai, India.</li>
            <li><strong>Parent Company:</strong> Part of the Tata Group.</li>
            <li><strong>Global Reach:</strong> Operations in 150 locations across 46 countries.</li>
            <li><strong>Market Position:</strong> As of 2024, TCS is ranked seventh on the Fortune India 500 list.</li>
          </ul>
        </section>
        
        <section>
          <h5 className="text-xl font-semibold mb-4">2. Historical Milestones</h5>
          <ul className="space-y-2">
            <li><strong>2020 – Present:</strong></li>
            <li><strong>October 2020:</strong> Surpassed Accenture in market capitalization, becoming the world's most valuable IT company at over $144 billion.</li>
            <li><strong>January 2021:</strong> Briefly reclaimed the title of the world’s most valuable IT company with a market cap of $170 billion.</li>
            <li><strong>India's Most Valuable Company:</strong> TCS surpassed Reliance Industries to become the most valuable company in India.</li>
          </ul>
        </section>

        <section>
          <h5 className="text-xl font-semibold mb-4">3. Key Collaborations and Projects</h5>
          <ul className="space-y-2">
            <li><strong>Aadhaar Project:</strong> In May 2021, TCS, in partnership with Neurotechnology, was selected by the Unique Identification Authority of India (UIDAI) to provide biometric technology for the Aadhaar digital ID program.</li>
            <li><strong>Cloud & SaaS Platforms:</strong> TCS's platforms and products, including its SaaS-based solutions, were valued at approximately $3 billion in 2021.</li>
          </ul>
        </section>

        <section>
          <h5 className="text-xl font-semibold mb-4">4. Company Rebranding and Growth</h5>
          <ul className="space-y-2">
            <li><strong>Rebranding:</strong> In 2021, TCS underwent a millennial rebranding, changing its tagline from "Experience Certainty" to "Building on Belief".</li>
            <li><strong>Employee Growth:</strong> In the first half of fiscal year 2021–22, TCS hired 43,000 new employees.</li>
          </ul>
        </section>

        <section>
          <h5 className="text-xl font-semibold mb-4">5. Employee Statistics</h5>
          <ul className="space-y-2">
            <li><strong>One of India’s Largest Employers:</strong> TCS is one of the largest private-sector employers in India, ranking as the fourth-largest overall.</li>
            <li><strong>Global Workforce:</strong> As of July 2022, TCS had over 600,000 employees, with 7.7% of them being non-Indian nationals.</li>
            <li><strong>H-1B Visa Recipients:</strong> In 2008, TCS was the fifth-largest recipient of H-1B visas in the United States. It became the second-largest recipient in 2012.</li>
          </ul>
        </section>

        <section>
          <h5 className="text-xl font-semibold mb-4">6. Leadership and CEOs</h5>
          <ul className="space-y-2">
            <li>F. C. Kohli: Co-founder and first CEO & MD of TCS from 1968 to 1996, often referred to as the "Father of the Indian IT Industry".</li>
            <li><strong>Subramaniam Ramadorai:</strong> CEO & MD from 1996 to 2009, Vice-Chairman until 2014.</li>
            <li><strong>Natarajan Chandrasekaran:</strong> CEO from 2009 to 2017, now the Chairman of Tata Sons.</li>
            <li><strong>Rajesh Gopinathan:</strong> CEO & MD from 2017 to May 2023.</li>
            <li><strong>K. Krithivasan:</strong> CEO & MD of TCS since June 2023.</li>
          </ul>
        </section>

        <section>
          <h5 className="text-xl font-semibold mb-4">Do you want to know more about TCS?</h5>
          <a href="https://en.wikipedia.org/wiki/Tata_Consultancy_Services">Click Here</a>
        </section>
        {/* Add other sections similarly */}
      </div>
    ),
    wikiLink: 'https://en.wikipedia.org/wiki/Tata_Consultancy_Services'
  },    
  
    {
      id: 'aditya-birla',
      name: 'Aditya Birla Group',
      content: (
        <div className="space-y-6">
          <h3 className="text-2xl font-bold">✅ Aditya Birla Group</h3>
  
          <section>
            <h5 className="text-xl font-semibold mb-4">1. Introduction</h5>
            <ul className="space-y-2">
              <li>Indian multinational conglomerate headquartered in Mumbai.</li>
              <li>Business interests: metals, cement, fashion & retail, financial services, renewables, textiles, chemicals, real estate, trading, mining, and entertainment.</li>
              <li>Presence in 36 countries.</li>
              <li>Annual revenue: $62 billion (over 50% from overseas operations).</li>
              <li>Seven publicly listed companies with a combined market capitalization of over $100 billion (as of March 2024).</li>
              <li>Notable companies: UltraTech Cement, Hindalco, Novelis, Grasim, Aditya Birla Capital, Aditya Birla Fashion & Retail, Vodafone Idea.</li>
            </ul>
          </section>
  
          <section>
            <h5 className="text-xl font-semibold mb-4">2. Areas of Operation</h5>
            <ul className="space-y-2">
              <li><strong>Metals:</strong> Hindalco, founded in 1958. Established India’s first integrated aluminum facility at Renukoot. Acquired Novelis Inc. (USA) in 2007 for $6 billion.</li>
              <li><strong>Cement:</strong> Largest cement producer in India. Operates under the UltraTech Cement brand.</li>
              <li><strong>Textiles:</strong> Includes linen, wool, acrylic fiber, and overseas spinning sectors. Manufacturing units in five countries.</li>
              <li><strong>Carbon Black:</strong> Birla Carbon supplies carbon black for tires, plastics, paints, and electronics.</li>
              <li><strong>Chemicals:</strong> Established in 1984. Produces chlor-alkali and caustic soda. Operates 8 units in India and 1 in Thailand.</li>
              <li><strong>Financial Services:</strong> Managed by Aditya Birla Capital. Assets under management (AUM): ₹3.6 trillion.</li>
              <li><strong>Fashion & Retail:</strong> Operates under Aditya Birla Fashion and Retail Ltd. (ABFRL). Acquired major stakes in Pantaloons in 2012 and rebranded in 2015.</li>
              <li><strong>Insulators:</strong> Aditya Birla Insulators: India's largest and world’s third-largest insulator manufacturer.</li>
              <li><strong>Renewables:</strong> Aditya Birla Renewables Limited (ABRL) founded in 2011. Provides solar, wind, and hybrid power solutions.</li>
              <li><strong>Mining:</strong> Operates through subsidiary Essel Mining Industries Ltd.</li>
              <li><strong>Telecom:</strong> Presence through Vodafone Idea joint venture.</li>
            </ul>
          </section>
  
          <section>
            <h5 className="text-xl font-semibold mb-4">3. Philanthropy & Corporate Social Responsibility (CSR)</h5>
            <ul className="space-y-2">
              <li>Managed by the Aditya Birla Centre for Community Initiatives & Rural Development.</li>
              <li>Chaired by Rajashree Birla.</li>
              <li>Focus areas: healthcare, education, sustainable livelihoods, infrastructure, and social reforms.</li>
              <li>Operates 24 hospitals and conducts 6,000 medical camps across India.</li>
              <li>Kumar Mangalam Birla family ranked 4th on EdelGive Hurun India Philanthropy List (2021 & 2022).</li>
              <li>Donations: ₹377 crore (2021), ₹242 crore (2022).</li>
              <li>Contributed ₹500 crore to PM CARES Fund in 2020.</li>
              <li>Established a £15 million scholarship at London Business School in 2019.</li>
              <li>Works under multiple government schemes, including Sarva Shiksha Abhiyan, MGNREGA, Pradhan Mantri Gram Sadak Yojana, Pradhan Mantri Awas Yojana, National Rural Livelihood Mission (NRLM), Swachh Bharat Mission, National Rural Drinking Water Program, Pradhan Mantri Kaushal Vikas Yojana, Renewable Energy Development Program, Integrated Child Development Services, National TB Elimination Program, Swarnjayanti Gram Swarojgar Yojana.</li>
            </ul>
          </section>
  
          <section>
            <h5 className="text-xl font-semibold mb-4">Do you want to know more about Aditya Birla Group?</h5>
            <a href="https://en.wikipedia.org/wiki/Aditya_Birla_Group">Click Here</a>
          </section>
        </div>
      ),
      wikiLink: 'https://en.wikipedia.org/wiki/Aditya_Birla_Group'
    },
  
    {
      id: 'infosys',
      name: 'Infosys Limited',
      content: (
        <div className="space-y-6">
          <h3 className="text-2xl font-bold">✅ Infosys Limited</h3>
  
          <section>
            <h5 className="text-xl font-semibold mb-4">1. Introduction</h5>
            <ul className="space-y-2">
              <li>Indian multinational technology company.</li>
              <li>Provides business consulting, IT services, and outsourcing solutions.</li>
              <li>Founded in 1981, headquartered in Bengaluru.</li>
              <li>Fourth Indian company to reach a $100 billion market cap (2021).</li>
              <li>Second-largest Indian Big Tech company by revenue & market cap (2024).</li>
              <li>Has faced controversies related to visa & tax fraud in the US and malfunctioning government websites.</li>
            </ul>
          </section>
  
          <section>
            <h5 className="text-xl font-semibold mb-4">2. History</h5>
            <ul className="space-y-2">
              <li><strong>1981:</strong> Founded in Pune by seven engineers with $250 capital.</li>
              <li><strong>1983:</strong> Relocated to Bangalore.</li>
              <li><strong>2010:</strong> British PM David Cameron visited Infosys headquarters.</li>
              <li><strong>2011:</strong> Renamed to Infosys Limited.</li>
              <li><strong>2012:</strong> Opened a Milwaukee office to serve Harley-Davidson; expanded U.S. workforce.</li>
              <li><strong>2014:</strong> Launched EdgeVerve Systems for enterprise software.</li>
              <li><strong>2015:</strong> Transferred Finacle assets to EdgeVerve.</li>
              <li><strong>2024:</strong> Launched "Aster," an AI-powered marketing platform.</li>
            </ul>
          </section>
  
          <section>
            <h5 className="text-xl font-semibold mb-4">3. Services & Products</h5>
            <ul className="space-y-2">
              <li><strong>Core Services:</strong> Software development, maintenance, and independent validation.</li>
              <li><strong>Industries served:</strong> Finance, insurance, manufacturing, etc.</li>
              <li><strong>Subsidiaries & Specialties:</strong> Infosys Consulting: Digital experience, cloud, AI, engineering, sustainability. Infosys BPM: Outsourcing for finance, procurement, customer service, HR.</li>
            </ul>
          </section>
  
          <section>
            <h5 className="text-xl font-semibold mb-4">4. Listing & Shareholding (as of March 2024)</h5>
            <ul className="space-y-2">
              <li><strong>Domestic Institutional Investors (DII):</strong> 37.59%</li>
              <li><strong>Foreign Institutional Investors (FII):</strong> 32.74%</li>
              <li><strong>Public:</strong> 14.81%</li>
              <li><strong>Promoter Group:</strong> 14.61%</li>
              <li><strong>Others:</strong> 0.25%</li>
            </ul>
          </section>
  
          <section>
            <h5 className="text-xl font-semibold mb-4">5. Employees</h5>
            <ul className="space-y-2">
              <li><strong>Total Workforce:</strong> 343,234 employees ("Infoscions").</li>
              <li><strong>Gender Diversity:</strong> 40.1% women.</li>
              <li><strong>Breakdown:</strong> 302,850 software professionals. 40,384 in support & sales roles.</li>
              <li><strong>Geographical Distribution:</strong> 85% of employees based in India (2023).</li>
            </ul>
          </section>
  
          <section>
            <h5 className="text-xl font-semibold mb-4">6. List of CEOs</h5>
            <ul className="space-y-2">
              <li><strong>N. R. Narayana Murthy:</strong> 1981 – March 2002</li>
              <li><strong>Nandan Nilekani:</strong> March 2002 – April 2007</li>
              <li><strong>Kris Gopalakrishnan:</strong> April 2007 – August 2011</li>
              <li><strong>S. D. Shibulal:</strong> August 2011 – July 2014</li>
              <li><strong>Vishal Sikka:</strong> August 2014 – August 2017</li>
              <li><strong>U. B. Pravin Rao (interim):</strong> August 2017 – December 2017</li>
              <li><strong>Salil Parekh:</strong> January 2018 – Present</li>
            </ul>
          </section>
  
          <section>
            <h5 className="text-xl font-semibold mb-4">7. Malfunctioning Government Portals</h5>
            <ul className="space-y-2">
              <li><strong>2013:</strong> Issues with MCA21 portal after Infosys took over from TCS.</li>
              <li><strong>2016:</strong> Further glitches after system migration & update.</li>
              <li><strong>2020:</strong> Finance Ministry flagged issues with GSTN portal; Infosys executives summoned.</li>
              <li><strong>2021:</strong> Newly launched Income Tax portal faced multiple glitches, forcing tax filing extensions.</li>
              <li><strong>2022:</strong> Ongoing complaints on the first anniversary of the tax portal launch.</li>
            </ul>
          </section>
  
          <section>
            <h5 className="text-xl font-semibold mb-4">Do you want to know more about Infosys?</h5>
            <a href="https://en.wikipedia.org/wiki/Infosys">Click Here</a>
          </section>
        </div>
      ),
      wikiLink: 'https://en.wikipedia.org/wiki/Infosys'
    },
  
    {
      id: 'hcltech',
      name: 'HCL Technologies',
      content: (
        <div className="space-y-6">
          <h3 className="text-2xl font-bold">✅ HCL Technologies</h3>
  
          <section>
            <h5 className="text-xl font-semibold mb-4">1. Introduction</h5>
            <ul className="space-y-2">
              <li><strong>Full Name:</strong> HCL Technologies Limited (d/b/a HCLTech).</li>
              <li><strong>Industry:</strong> IT consulting and services.</li>
              <li><strong>Headquarters:</strong> Noida, India.</li>
              <li><strong>Founded:</strong> 1991 (as a spin-off from HCL Enterprise).</li>
              <li><strong>Founder:</strong> Shiv Nadar.</li>
              <li><strong>Global Presence:</strong> Operates in 59 countries.</li>
              <li><strong>Employees:</strong> Over 220,000.</li>
            </ul>
          </section>
  
          <section>
            <h5 className="text-xl font-semibold mb-4">2. History</h5>
            <ul className="space-y-2">
              <li><strong>1976:</strong> Originally founded as Microcomp Limited.</li>
              <li><strong>Renamed:</strong> Hindustan Computers Limited (HCL) on 11 August 1976.</li>
              <li><strong>Key Innovations:</strong> Developed India’s first indigenous microcomputer (1978). Created an RDBMS, networking OS, and client-server architecture (1983).</li>
              <li><strong>1991:</strong> HCL Technologies was spun out as the software services division of HCL Enterprise.</li>
            </ul>
          </section>
  
          <section>
            <h5 className="text-xl font-semibold mb-4">3. IPO & Expansion</h5>
            <ul className="space-y-2">
              <li><strong>2001:</strong> Formed a joint venture with Deutsche Bank (Deutsche Software, later DSL Software). Acquired the remaining 49% stake in DSL Software in 2004.</li>
              <li><strong>2003:</strong> Won a contract for Airbus A340 flight warning system. Sold its stake in HCL Perot Systems for $105 million.</li>
              <li><strong>2005:</strong> Expanded operations in Northern Ireland.</li>
              <li><strong>2008:</strong> Acquired UK-based Axon Group for £440 million.</li>
              <li><strong>2017:</strong> IBM and HCL entered a strategic partnership (HCL took over development of IBM Lotus Software tools).</li>
              <li><strong>2018:</strong> Acquired US-based Actian for $330 million.</li>
              <li><strong>2019:</strong> Acquired IBM software products including AppScan, BigFix, Commerce, and Unica.</li>
              <li><strong>2021:</strong> Reached $10 billion in annual revenue.</li>
              <li><strong>2022:</strong> Rebranded as HCLTech.</li>
              <li><strong>2024:</strong> Acquired select assets of Hewlett Packard Enterprise’s (HPE) Communications Technology Group for $225 million.</li>
            </ul>
          </section>
  
          <section>
            <h5 className="text-xl font-semibold mb-4">4. HCLSoftware</h5>
            <p>The software division of HCLTech, focusing on enterprise solutions, cloud, security, and AI-driven services.</p>
          </section>
  
          <section>
            <h5 className="text-xl font-semibold mb-4">5. Leadership (CEOs Over Time)</h5>
            <ul className="space-y-2">
              <li><strong>Shiv Nadar:</strong> 1976 – 2007</li>
              <li><strong>Vineet Nayar:</strong> 2007 – 2013</li>
              <li><strong>Anant Gupta:</strong> 2013 – 2016</li>
              <li><strong>C. Vijayakumar:</strong> 2016 – Present</li>
            </ul>
          </section>
  
          <section>
            <h5 className="text-xl font-semibold mb-4">6. HCL Group & Other Ventures</h5>
            <ul className="space-y-2">
              <li><strong>HCLTech:</strong> The flagship company of the HCL Group.</li>
              <li><strong>HCL Infosystems:</strong> Founded in 1976 for calculator production; later became a leading PC and laptop manufacturer in India but lost market share and shut down its manufacturing division.</li>
              <li><strong>HCL Healthcare (launched 2014):</strong> Provides corporate health services.</li>
              <li><strong>HCL TalentCare:</strong> A skilling and staffing services venture.</li>
            </ul>
          </section>
  
          <section>
            <h5 className="text-xl font-semibold mb-4">Do you want to know more about HCL Technologies?</h5>
            <a href="https://en.wikipedia.org/wiki/HCLTech">Click Here</a>
          </section>
        </div>
      ),
      wikiLink: 'https://en.wikipedia.org/wiki/HCLTech'
    },
  
    {
      id: 'wipro',
      name: 'Wipro Limited',
      content: (
        <div className="space-y-6">
          <h3 className="text-2xl font-bold">✅ Wipro Limited</h3>
  
          <section>
            <h5 className="text-xl font-semibold mb-4">1. Introduction</h5>
            <ul className="space-y-2">
              <li><strong>Full Name:</strong> Wipro Limited (stylized as "wipro").</li>
              <li><strong>Industry:</strong> IT services, consulting, and business process outsourcing (BPO).</li>
              <li><strong>Headquarters:</strong> Bengaluru, India.</li>
              <li><strong>Founded:</strong> 1945 (originally as Western India Vegetable Products Limited).</li>
              <li><strong>Founder:</strong> M.H. Hasham Premji.</li>
              <li><strong>Global Presence:</strong> Operates in 167 countries.</li>
              <li><strong>Employees:</strong> 234,054 (as of March 2024).</li>
              <li><strong>Stock Listings:</strong> BSE, NSE (India), NYSE (U.S.).</li>
            </ul>
          </section>
  
          <section>
            <h5 className="text-xl font-semibold mb-4">2. History</h5>
            <ul className="space-y-2">
              <li><strong>1945:</strong> Incorporated in Amalner as a cooking oil manufacturer.</li>
              <li><strong>1966:</strong> Azim Premji took over leadership after his father’s death.</li>
              <li><strong>1977:</strong> Renamed Wipro Products Limited.</li>
              <li><strong>1982:</strong> Renamed Wipro Limited.</li>
              <li><strong>Shift to IT (1980s–2000s):</strong></li>
              <li><strong>1981:</strong> Developed India’s first minicomputer based on the Intel 8086 chip.</li>
              <li><strong>1984:</strong> Started software division.</li>
              <li><strong>1990:</strong> Shifted focus to offshore software development.</li>
              <li><strong>1998:</strong> Became India’s second-largest software exporter.</li>
              <li><strong>2004:</strong> Became the second Indian IT company to report $1 billion in annual revenue.</li>
              <li><strong>2007:</strong> Launched Wipro Supernova supercomputers.</li>
              <li><strong>2011:</strong> Co-developed India’s fastest supercomputer (SAGA-220) with ISRO.</li>
              <li><strong>2012:</strong> Demerged non-IT businesses into Wipro Enterprises.</li>
              <li><strong>Key Acquisitions:</strong></li>
              <li><strong>2016:</strong> Acquired cloud services company Appirio ($500 million).</li>
              <li><strong>2021:</strong> Acquired tech consultancy Capco ($1.45 billion).</li>
              <li><strong>2022:</strong> Acquired SAP consulting firm Rizing Intermediate Holdings ($540 million).</li>
            </ul>
          </section>
  
          <section>
            <h5 className="text-xl font-semibold mb-4">3. Operations</h5>
            <ul className="space-y-2">
              <li><strong>IT Services:</strong> Software development, system integration, and IT consulting.</li>
              <li><strong>Business Process Services:</strong> Customer service, finance, accounting, and HR outsourcing.</li>
              <li><strong>Consulting:</strong> Business strategy, technology solutions, and digital transformation.</li>
              <li><strong>Engineering Services:</strong> Product development, R&D, and technical support.</li>
              <li><strong>Cloud Services:</strong> Cloud migration, management, and infrastructure solutions.</li>
            </ul>
          </section>
  
          <section>
            <h5 className="text-xl font-semibold mb-4">4. Listing & Shareholding</h5>
            <ul className="space-y-2">
              <li><strong>Listed on:</strong></li>
              <li>Bombay Stock Exchange (since 1946).</li>
              <li>National Stock Exchange of India (NIFTY 50 constituent).</li>
              <li>New York Stock Exchange (since 2000).</li>
              <li><strong>Shareholding Pattern (March 2024):</strong></li>
              <li><strong>Promoters (Azim Premji & Group):</strong> 72.88%</li>
              <li><strong>Foreign Institutional Investors (FIIs):</strong> 9.36%</li>
              <li><strong>Retail Investors:</strong> 8.39%</li>
              <li><strong>Insurance Companies:</strong> 4.60%</li>
              <li><strong>Mutual Funds:</strong> 3.53%</li>
              <li><strong>Others:</strong> 1.24%</li>
              <li><strong>Total:</strong> 100%</li>
            </ul>
          </section>
  
          <section>
            <h5 className="text-xl font-semibold mb-4">5. Workforce</h5>
            <ul className="space-y-2">
              <li><strong>Total Employees (March 2024):</strong> 234,054</li>
              <li><strong>Women Employees:</strong> 36.6%</li>
              <li><strong>Employee Count Over the Years:</strong></li>
              <li>2024: 234,054</li>
              <li>2023: 248,813</li>
              <li>2022: 236,204</li>
              <li>2021: 201,665</li>
              <li>2020: 182,886</li>
            </ul>
          </section>
  
          <section>
            <h5 className="text-xl font-semibold mb-4">6. Leadership (CEOs Over Time)</h5>
            <ul className="space-y-2">
              <li><strong>Ashok Narasimhan:</strong> 1981–1988</li>
              <li><strong>Ashok Soota:</strong> 1991–1999</li>
              <li><strong>Vivek Paul:</strong> 1999–2005</li>
              <li><strong>Girish Paranjpe & Suresh Vaswani:</strong> 2008–2011</li>
              <li><strong>T.K. Kurien:</strong> 2011–2016</li>
              <li><strong>Abidali Neemuchwala:</strong> 2016–2020</li>
              <li><strong>Thierry Delaporte:</strong> 2020–2024</li>
              <li><strong>Srini Pallia:</strong> 2024–present</li>
            </ul>
          </section>
  
          <section>
            <h5 className="text-xl font-semibold mb-4">Do you want to know more about Wipro?</h5>
            <a href="https://en.wikipedia.org/wiki/Wipro">Click Here</a>
          </section>
        </div>
      ),
      wikiLink: 'https://en.wikipedia.org/wiki/Wipro'
    }
  
    // Add other companies similarly
  ];
  
  // Add other companies similarly
