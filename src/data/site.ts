export interface Office {
  city: string;
  address?: string;
  phone?: string;
  phoneHref?: string;
  altPhone?: string;
  altPhoneHref?: string;
  email: string;
  note?: string;
  sansree?: boolean;
}

export interface BrandPartner {
  slug: string;
  name: string;
  catalogName: string;
  origin: string;
  website: string;
  intro: string;
  logo: string;
}

export interface ServiceItem {
  slug: string;
  title: string;
  short: string;
  image: string;
  imageFit?: 'cover' | 'contain';
  body: string[];
  challenges: string[];
  related: string[];
}

export interface IndustryItem {
  slug: string;
  name: string;
  image?: string;
  text: string;
}

export interface EventArticle {
  slug: string;
  title: string;
  eyebrow: string;
  tagline: string;
  summary: string;
  cover: string;
  intro: string[];
  callout?: { lines: string[]; signature?: string };
  stats?: { value: string; label: string }[];
  featuresTitle: string;
  features: { title: string; text: string; image?: string }[];
  gallery: string[];
  listTitle?: string;
  listIntro?: string;
  list?: string[];
  closing: string[];
}

export interface JourneyMilestone {
  year: string;
  title: string;
  text: string;
}

export interface JobOpening {
  title: string;
  department: string;
  location: string;
  experience: string;
  employmentType?: string;
  education: string;
  positions?: number;
  description: string;
  sections?: { heading: string; items: string[] }[];
  notes?: string[];
}

export const SITE = {
  name: 'Digital Instruments & Control Systems',
  short: 'DICS',
  founded: 1996,
  tagline: 'Empowering Industries… Through Automation',
  phones: [
    { label: '+91-80-23235465', href: 'tel:+918023235465' },
    { label: '+91-80-23232773', href: 'tel:+918023232773' },
  ],
  email: 'Enquiry@dicsglobal.com',
  hrEmail: 'hr@dicsglobal.com',
  whatsappNumber: '918310445374',
  whatsappText:
    'Hi DICS Global, I would like to know more about your industrial automation products and services.',
  address:
    'B-261, 6th Main, 2nd Stage, Peenya Industrial Estate, Bangalore, Karnataka 560058',
  mapUrl:
    'https://maps.google.com/?q=Digital+Instruments+%26+Control+Systems,+B-261,+6th+Main+Rd,+Peenya,+Bengaluru+560058',
  socials: [
    {
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/company/digital-instruments-&-control-systems',
    },
    { name: 'Facebook', href: 'https://www.facebook.com/dicsglobal' },
    { name: 'Instagram', href: 'https://www.instagram.com/dics_global/' },
    { name: 'YouTube', href: 'https://www.youtube.com/@DICS_GLOBAL' },
    { name: 'X', href: 'https://x.com/dicsglobal' },
  ],
} as const;

export const SITE_MEDIA = {
  logoMark: '/assets/site/dics-logo-mark-hloygtzD.png',
  logoFull: '/assets/site/dics-logo-BEqcDtqC.png',
  heroPlant: '/assets/site/hero-plant-Dz9hL3F2.jpg',
  controlPanel: '/assets/site/control-panel-CxcYhvQg.jpg',
  fujiInverterRange: '/assets/site/fuji-inverter-range.jpg',
  elevatorCtrlMain: '/assets/site/elevator-ctrl-main.jpg',
  elevatorCtrlSlim: '/assets/site/elevator-ctrl-slim.jpg',
  elevatorCtrlSmall: '/assets/site/elevator-ctrl-small.jpg',
  elevatorLobby: '/assets/site/elevator-lobby.jpg',
  elevatorMachineRoom: '/assets/site/elevator-machine-room.jpg',
  elevatorEngineer: '/assets/site/elevator-engineer.jpg',
  elevatorApsonEco: '/assets/site/elevator-apson-eco.jpg',
  elevatorApsonZero: '/assets/site/elevator-apson-zero.jpg',
  elevatorApsonInner: '/assets/site/elevator-apson-inner.jpg',
  elevatorFixtures: '/assets/site/elevator-fixtures.jpg',
  elevatorCop: '/assets/site/elevator-cop.jpg',
} as const;

export const HERO_SLIDES = [
  { src: '/assets/site/hero-plant-Dz9hL3F2.jpg', label: 'Factory automation & robotics' },
  { src: '/assets/site/automation-control.jpg', label: 'PLC & control systems' },
  { src: '/assets/site/drives-motion.jpg', label: 'AC drives & motion control' },
  { src: '/assets/site/industry-1.jpg', label: 'Robotic production lines' },
  { src: '/assets/site/plc-hmi-scada.jpg', label: 'HMI & SCADA' },
  {
    src: '/assets/site/dics-manufacturing-bangalore.jpg',
    label: 'Panel engineering · Bangalore',
  },
  {
    src: '/assets/site/system-integration.jpg',
    label: 'System integration & commissioning',
  },
];

export const OFFICES: Office[] = [
  {
    city: 'Bangalore (Head Office)',
    address:
      'B-261, 6th Main, 2nd Stage, Peenya Industrial Estate, Bangalore, Karnataka 560058',
    phone: '+91-80-23235465 / 23232773',
    phoneHref: 'tel:+918023235465',
    email: 'Enquiry@dicsglobal.com',
  },
  {
    city: 'Chennai',
    address:
      'A4/3, Krishna Tower, III Phase, Thiru-vi-ka Industrial Estate, Guindy, Chennai, Tamil Nadu 600032',
    phone: '+91-44-22501141 / 22501142',
    phoneHref: 'tel:+914422501141',
    email: 'chennai@dicsglobal.com',
  },
  {
    city: 'Coimbatore',
    address:
      'No. 1054, Ground Floor, Gowtham Centre Annexe, Near Anna Statue, Avinashi Road, Coimbatore, Tamil Nadu 641018',
    phone: '+91-422-2236446',
    phoneHref: 'tel:+914222236446',
    email: 'coimbatore@dicsglobal.com',
  },
  {
    city: 'Noida',
    address:
      'C-130, Ground Floor, Sector-65, Gautam Buddha Nagar, Noida, Uttar Pradesh 201301',
    phone: '+91-120-4137674',
    phoneHref: 'tel:+911204137674',
    email: 'noida@dicsglobal.com',
  },
  {
    city: 'Lucknow',
    address:
      'Shop No. UGF-4, Parijat Palace, Near Ishwarpuri Colony, Sector-12, Indira Nagar, Lucknow, Uttar Pradesh 226016',
    phone: '+91-522-4624154',
    phoneHref: 'tel:+915224624154',
    altPhone: '+91-91510 36375',
    altPhoneHref: 'tel:+919151036375',
    email: 'lucknow@dicsglobal.com',
  },
  {
    city: 'Belagavi',
    address:
      'Plot No. 77, 1st Floor, 2nd Stage, Rani Chennamma Nagar, Belagavi, Karnataka 590006',
    phone: '+91-95358 74333',
    phoneHref: 'tel:+919535874333',
    email: 'belagavi@dicsglobal.com',
  },
  {
    city: 'Mysore',
    address:
      '1065/11, F-49/1, Sewage Farm Road, Vidyaranyapuram, 1st Main Road, Mysore, Karnataka 570008',
    phone: '+91-90081 01101',
    phoneHref: 'tel:+919008101101',
    email: 'mysore@dicsglobal.com',
  },
  {
    city: 'Penukonda',
    address:
      'D. No. 1-99/9D, GIC Colony, Sri Sathya Sai District, Penukonda, Andhra Pradesh 515110',
    phone: '+91-81973 54053',
    phoneHref: 'tel:+918197354053',
    email: 'rahim@dicsglobal.com',
  },
  {
    city: 'Mangalore',
    address:
      '6-150/61, 2nd Cross, JB Lobo Road, Kottara Chowki, Bangrakuloor, Mangalore, Karnataka 575006',
    phone: '+91-99897 44611',
    phoneHref: 'tel:+919989744611',
    email: 'mangalore@dicsglobal.com',
  },
  {
    city: 'Hosur',
    address:
      'Plot No. 744, 13th Cross, Srimanjunatha Township, Achettipalli, Hosur, Tamil Nadu 635110',
    phone: '+91-96069 89442',
    phoneHref: 'tel:+919606989442',
    email: 'hosur@dicsglobal.com',
  },
  {
    city: 'Puducherry',
    phone: '+91-95001 30703',
    phoneHref: 'tel:+919500130703',
    email: 'pondy@dicsglobal.com',
  },
  {
    city: 'Hyderabad',
    address:
      'Plot No. 16/1/25, 1st Floor, Road No. 7, IDA Nacharam, Hyderabad, Telangana 500076',
    phone: '+91-40-27179400',
    phoneHref: 'tel:+914027179400',
    email: 'hyderabad@sansree.com',
    sansree: true,
  },
  {
    city: 'Navi Mumbai',
    address:
      '101, Mayuresh Chambers, Plot No. 60, Sector 11, CBD Belapur, Navi Mumbai, Maharashtra 400614',
    phone: '+91-22-27562007',
    phoneHref: 'tel:+912227562007',
    email: 'mumbai@sansree.com',
    sansree: true,
  },
  {
    city: 'Pune',
    address:
      'Plot No. 165, 1/14, 3rd Floor, T Block, MIDC Chowk, Bhosari, Pune, Maharashtra 411026',
    phone: '+91-20-29982001',
    phoneHref: 'tel:+912029982001',
    email: 'pune@sansree.com',
    sansree: true,
  },
  {
    city: 'Visakhapatnam',
    address:
      'D. No. 27-1-77, Ground Floor, Plot No. 16, Vidyanagar, Sri Nagar, Gajuwaka, Visakhapatnam, Andhra Pradesh 530026',
    phone: '+91-99897 44811',
    phoneHref: 'tel:+919989744811',
    altPhone: '+91-92814 15997',
    altPhoneHref: 'tel:+919281415997',
    email: 'vizag@sansree.com',
    sansree: true,
  },
];

export const BRANDS: BrandPartner[] = [
  {
    slug: 'fuji-electric',
    name: 'Fuji Electric',
    catalogName: 'Fuji Electric',
    origin: 'Japan',
    website: 'https://www.fujielectric.com/',
    intro:
      'Fuji Electric manufactures power electronics and automation equipment including inverters, servo systems, PLCs, HMIs, temperature controllers and UPS systems. DICS lists Fuji Electric drives, controllers, HMIs and power products in its catalogue.',
    logo: '/assets/site/fuji-electric.png',
  },
  {
    slug: 'omron',
    name: 'OMRON',
    catalogName: 'OMRON',
    origin: 'Japan',
    website: 'https://industrial.omron.in/',
    intro:
      'OMRON Industrial Automation develops controllers, sensors, safety devices, motion and robotics products used across discrete and process manufacturing. The DICS catalogue includes OMRON PLCs, safety PLCs, temperature controllers, timers, sensors, vision systems, servo systems and robots.',
    logo: '/assets/site/omron.svg',
  },
  {
    slug: 'pro-face',
    name: 'Pro-face',
    catalogName: 'Pro-face',
    origin: 'Japan',
    website: 'https://www.proface.com/',
    intro:
      'Pro-face, a Schneider Electric brand, specialises in HMI operator interfaces and industrial PCs that give operators clear visibility and control of machines and processes.',
    logo: '/assets/site/pro-face.png',
  },
  {
    slug: 'autonics',
    name: 'Autonics',
    catalogName: 'Autonics',
    origin: 'South Korea',
    website: 'https://www.autonics.com/',
    intro:
      'Autonics produces sensors, controllers and motion devices — including photoelectric and proximity sensors, rotary encoders, counters, timers, panel meters and stepper motor systems.',
    logo: '/assets/site/autonics.svg',
  },
  {
    slug: 'ckd',
    name: 'CKD',
    catalogName: 'CKD',
    origin: 'Japan',
    website: 'https://www.ckd.co.jp/english/',
    intro:
      'CKD Corporation manufactures pneumatic and fluid control components and automation devices, including actuators, pressure and flow sensors and related tools.',
    logo: '/assets/site/ckd-logo.png',
  },
  {
    slug: 'wohner',
    name: 'Wöhner',
    catalogName: 'Wöhner',
    origin: 'Germany',
    website: 'https://www.woehner.com/',
    intro:
      'Wöhner develops busbar systems and power distribution components for control panels, helping panel builders create compact and safe energy distribution.',
    logo: '/assets/site/wohner.svg',
  },
  {
    slug: 'idec',
    name: 'IDEC',
    catalogName: 'IDEC',
    origin: 'Japan',
    website: 'https://us.idec.com/',
    intro:
      'IDEC designs human-machine interface components and safety products, including pushbuttons, pilot lights, emergency stop and interlock switches and control boxes.',
    logo: '/assets/site/idec.png',
  },
  {
    slug: 'patlite',
    name: 'PATLITE',
    catalogName: 'PATLITE',
    origin: 'Japan',
    website: 'https://www.patlite.com/',
    intro:
      'PATLITE manufactures visual and audible signalling devices — signal towers, beacons, LED lighting, audible alarms and networked signalling products for factory status indication.',
    logo: '/assets/site/patlite.svg',
  },
  {
    slug: 'crouzet',
    name: 'Crouzet',
    catalogName: 'Crouzet',
    origin: 'France',
    website: 'https://www.crouzet.com/',
    intro:
      'Crouzet designs automation and control components for machines and equipment. The DICS catalogue includes Crouzet programmable logic relays, timers, control relays and limit switches.',
    logo: '/assets/site/crouzet-logo.png',
  },
  {
    slug: 'sensata',
    name: 'Sensata Technologies',
    catalogName: 'Crydom',
    origin: 'USA',
    website: 'https://www.sensata.com/',
    intro:
      'Sensata Technologies develops sensors and electrical protection products. Its Crydom brand supplies solid-state relays for reliable industrial switching, which DICS lists in its catalogue.',
    logo: '/assets/site/sensata-logo.png',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    slug: 'plc-services',
    title: 'PLC Services',
    short: 'PLC programming, retrofits and troubleshooting for machines and process lines.',
    image: '/assets/site/automation-control.jpg',
    imageFit: 'cover',
    body: [
      'DICS engineers design, program and commission PLC-based control architectures for individual machines and complete process lines.',
      'Work covers new application programming, migration of obsolete controllers, I/O expansion, communication networking and fault diagnosis on running systems.',
    ],
    challenges: [
      'Ageing or unsupported controllers',
      'Unplanned downtime caused by logic faults',
      'Integrating new equipment into existing lines',
    ],
    related: ['plc', 'safety-components', 'automation-systems'],
  },
  {
    slug: 'hmi-services',
    title: 'HMI Services',
    short: 'Operator panel design, screen development and HMI replacement.',
    image: '/assets/site/plc-hmi-scada.jpg',
    imageFit: 'cover',
    body: [
      'We develop clear operator screens, alarm handling and recipe management so operators can run machines confidently.',
      'Services include HMI application development, replacement of failed or obsolete panels, and connection to PLCs and drives.',
    ],
    challenges: [
      'Unclear or cluttered operator screens',
      'Failed panels with no backup program',
      'Poor visibility of alarms and production data',
    ],
    related: ['hmi-ipc'],
  },
  {
    slug: 'vfd-services',
    title: 'VFD & AC Drive Services',
    short: 'Selection, parameterisation, commissioning and repair of variable frequency drives.',
    image: '/assets/site/drives-motion.jpg',
    imageFit: 'cover',
    body: [
      'DICS supports variable frequency drive applications from motor and drive selection through parameter setup, commissioning and repair.',
      'Correct drive configuration helps control motor speed, reduce mechanical stress and support energy-efficient operation.',
    ],
    challenges: [
      'Motor speed control and soft starting',
      'Drive trips and parameter errors',
      'Replacing failed drives on critical equipment',
    ],
    related: ['variable-frequency-drives', 'ac-drives'],
  },
  {
    slug: 'servo-drive-services',
    title: 'Servo AC/DC Drive Services',
    short: 'Servo system tuning, commissioning and service for precise motion.',
    image: '/assets/site/omron-1s-servo.jpg',
    imageFit: 'contain',
    body: [
      'Our team configures and tunes servo motors and drives for positioning, indexing and synchronised motion applications.',
      'We also support motion controllers, stepper systems and linear and rotary actuators.',
    ],
    challenges: [
      'Positioning accuracy and repeatability',
      'Vibration and tuning problems',
      'Multi-axis coordination',
    ],
    related: ['servos', 'motion-controllers', 'stepper-motors'],
  },
  {
    slug: 'factory-automation',
    title: 'Factory Automation & System Integration',
    short: 'Turnkey automation: electrical design, panels, software and commissioning.',
    image: '/assets/site/system-integration.jpg',
    imageFit: 'cover',
    body: [
      'From system retrofits to greenfield deployments, DICS provides end-to-end project execution — electrical design, panel fabrication, software development, field commissioning and lifecycle support.',
      'Solutions combine PLC, HMI, SCADA, motion control, sensors and instrumentation into one working system.',
    ],
    challenges: [
      'Connecting islands of automation',
      'Limited in-house engineering bandwidth',
      'Delivering upgrades within tight shutdown windows',
    ],
    related: ['automation-systems', 'scada', 'busbar'],
  },
  {
    slug: 'robotics',
    title: 'Robotics',
    short: 'Robot application support for handling, assembly and inspection.',
    image: '/assets/site/industry-1.jpg',
    imageFit: 'cover',
    body: [
      'DICS supports robotics deployment including articulated, SCARA, collaborative and mobile robots, together with machine vision for inspection and guidance.',
      'We help define the application, integrate the robot with machine controls and commission the cell.',
    ],
    challenges: [
      'Repetitive manual handling',
      'Consistent quality inspection',
      'Flexible production changeovers',
    ],
    related: ['robotics', 'vision-sensors-machine-vision-systems'],
  },
  {
    slug: 'smps-services',
    title: 'SMPS Services',
    short: 'Diagnosis and service of switch-mode power supplies.',
    image: 'https://dicsglobal.com/wp-content/uploads/2022/09/Power-module-1.jpg',
    imageFit: 'contain',
    body: [
      'Switch-mode power supplies keep controllers, sensors and HMIs running. DICS diagnoses power supply faults and supports repair or replacement.',
      'Our test facility in Bangalore supports investigation of product-related issues.',
    ],
    challenges: [
      'Intermittent control-system resets',
      'Failed power supplies in panels',
      'Electrical noise and voltage issues',
    ],
    related: ['control-components'],
  },
  {
    slug: 'operator-panel-services',
    title: 'Operator Panel Services',
    short: 'Repair, replacement and upgrade of operator panels and interfaces.',
    image: 'https://dicsglobal.com/wp-content/uploads/2023/10/LB-LBW-500X500.jpg',
    imageFit: 'contain',
    body: [
      'We support operator panels, pushbutton stations and signalling devices that operators rely on every shift.',
      'This includes replacement of obsolete panels, emergency stop and interlock devices, and visual signalling.',
    ],
    challenges: [
      'Worn or damaged operator stations',
      'Safety device upgrades',
      'Unclear machine status indication',
    ],
    related: ['switches', 'patlite'],
  },
];

export const INDUSTRIES: IndustryItem[] = [
  {
    slug: 'automobile',
    name: 'Automobile',
    image: '/assets/site/ind-auto-GohmcDbb.jpg',
    text: 'Body shop, assembly and test lines that depend on PLCs, servo motion, robotics and reliable sensing.',
  },
  {
    slug: 'food-pharma',
    name: 'Food & Pharma',
    image: '/assets/site/ind-pharma-NLyfyGVF.jpg',
    text: 'Hygienic processing and packaging lines requiring accurate temperature control, vision inspection and traceability.',
  },
  {
    slug: 'printing-packaging',
    name: 'Printing & Packaging',
    image: '/assets/site/ind-food-CS9EcJgN.jpg',
    text: 'High-speed machines needing synchronised motion, registration sensing and dependable drives.',
  },
  {
    slug: 'power-solar',
    name: 'Power & Solar',
    image: '/assets/site/ind-water-BdMwQKju.jpg',
    text: 'Instrumentation, power distribution and monitoring for generation and utility installations.',
  },
  {
    slug: 'material-handling',
    name: 'Material Handling',
    image: '/assets/site/hero-plant-Dz9hL3F2.jpg',
    text: 'Conveyors and logistics systems using VFDs, encoders, proximity sensors and safety components.',
  },
  {
    slug: 'hoist-crane',
    name: 'Hoist & Crane',
    image: '/assets/site/drives-motion.jpg',
    text: 'Vector AC drives, limit switches, brake control and signalling for safe lifting operations.',
  },
  {
    slug: 'textile',
    name: 'Textile',
    image: '/assets/site/automation-control.jpg',
    text: 'Speed, tension and temperature control across spinning, weaving and processing machines.',
  },
  {
    slug: 'steel',
    name: 'Steel',
    image: '/assets/site/industry-3.jpg',
    text: 'Rugged instrumentation, high-power drives and controls for demanding plant environments.',
  },
  {
    slug: 'semiconductor',
    name: 'Semiconductor',
    image: '/assets/site/plc-hmi-scada.jpg',
    text: 'Precision servo motion, displacement measurement and clean signalling for sensitive processes.',
  },
  {
    slug: 'elevator',
    name: 'Elevator',
    image: '/assets/site/elevator-lobby.jpg',
    text: 'Integrated STEP controllers, APSON gearless traction machines, fixtures and Fuji Electric lift drives for vertical transportation.',
  },
];

export const EVENTS: EventArticle[] = [
  {
    slug: '30-years-of-engineering-progress',
    title: '30 Years of Engineering Progress',
    eyebrow: 'Since 1996',
    tagline: 'Building the Future of Industrial Automation',
    summary:
      'Three decades of engineering, innovation and customer trust — celebrating 30 years of DICS Global.',
    cover: '/assets/site/dics-30-years.jpg',
    intro: [
      'For three decades, our journey has been driven by a passion for engineering, a commitment to innovation, and the trust of our customers. Since 1996, we have continuously evolved alongside the changing industrial landscape, delivering reliable automation technologies, industrial control systems, and engineering solutions that help businesses move forward.',
      'From simplifying complex industrial processes to supporting smarter, more efficient operations, our focus has always been on combining proven technology with practical engineering expertise. Every project, partnership, and milestone has strengthened our commitment to quality, reliability, and customer satisfaction.',
      'Over the years, we have built lasting relationships with customers, technology partners, and industry professionals who share our vision for progress. Their trust and collaboration remain at the heart of everything we do.',
      'As we celebrate this remarkable milestone, we look back with pride on the journey that has shaped us and look ahead with renewed ambition to embrace new technologies, explore new possibilities, and contribute to the future of industrial automation.',
    ],
    callout: {
      lines: [
        '30 Years of Innovation.',
        '30 Years of Trust.',
        '30 Years of Progress.',
      ],
      signature: 'DICS Global',
    },
    featuresTitle: 'What we do',
    features: [
      {
        title: 'Industrial Automation & Control',
        text: 'Control architectures and automation solutions designed to support efficient, reliable manufacturing operations.',
        image: '/assets/site/automation-control.jpg',
      },
      {
        title: 'PLC, HMI & SCADA Systems',
        text: 'Monitoring, machine control and process visualisation solutions for industrial applications.',
        image: '/assets/site/plc-hmi-scada.jpg',
      },
      {
        title: 'Drives & Motion Control',
        text: 'Drive and motion technologies that support machine performance and precise control.',
        image: '/assets/site/drives-motion.jpg',
      },
      {
        title: 'Engineering & System Integration',
        text: 'Engineering, control panel solutions, commissioning and technical support for industrial automation projects.',
        image: '/assets/site/system-integration.jpg',
      },
    ],
    gallery: [
      '/assets/site/industry-1.jpg',
      '/assets/site/industry-2.jpg',
      '/assets/site/industry-3.jpg',
    ],
    listTitle: 'Supporting diverse industrial applications',
    listIntro:
      'Our industrial automation solutions serve a broad range of applications across manufacturing and process industries, including:',
    list: [
      'Automotive and discrete manufacturing',
      'Food, beverage and pharmaceutical processing',
      'Steel, metal and textile industries',
      'Printing, packaging and material handling',
      'Power, solar and energy applications',
      'Water treatment and process industries',
      'Hoist, crane and elevator applications',
    ],
    closing: [
      'We focus on understanding each application’s requirements and delivering suitable products, engineering expertise and technical support.',
    ],
  },
  {
    slug: 'automation-expo-south-dics-chennai',
    title: 'Automation Expo South – Chennai',
    eyebrow: 'Exhibition · Chennai Trade Centre',
    tagline: 'DICS Showcases Industrial Automation Excellence at Automation Expo South',
    summary:
      'DICS showcased PLC, SCADA and DCS integrations, Industrial IoT, custom control panels and turnkey projects at the Chennai Trade Centre.',
    cover: '/assets/site/automation-expo-chennai-4.jpg',
    intro: [
      'Digital Instruments & Control Systems (DICS) proudly marked its presence at the prestigious Automation Expo South, held at the Chennai Trade Centre — an event that brought together innovators, solution providers, and industry leaders from across the automation and process control landscape.',
      'As a frontrunner in industrial automation and control system integration, DICS utilized this platform to showcase its latest innovations, engage with industry stakeholders, and demonstrate its commitment to driving intelligent automation across core industrial sectors.',
    ],
    stats: [
      { value: '100%', label: 'Quality Service' },
      { value: '100%', label: 'Plan Execution' },
      { value: '100%', label: 'Service Commitment' },
    ],
    featuresTitle: 'Highlighting next-gen automation capabilities',
    features: [
      {
        title: 'Advanced PLC, SCADA & DCS Integrations',
        text: 'Visitors experienced real-time demos of our scalable control architectures designed for seamless plant automation and supervisory control, ensuring operational transparency, safety, and precision.',
      },
      {
        title: 'Industrial IoT Solutions',
        text: 'We presented our capabilities in sensor-based data acquisition, predictive maintenance, and cloud-integrated monitoring systems, aligning with Industry 4.0 and smart factory initiatives.',
      },
      {
        title: 'Custom Control Panels & Engineering Excellence',
        text: 'Attendees explored our precision-engineered MCCs, PCCs, and automation panels, all built to international standards and deployed across critical infrastructure projects nationwide.',
      },
      {
        title: 'Turnkey Project Execution',
        text: 'Our team shared case studies highlighting successful implementations of end-to-end automation projects, underscoring our strength in system design, installation, commissioning, and lifecycle support.',
      },
    ],
    gallery: [
      '/assets/site/automation-expo-chennai-1.jpg',
      '/assets/site/automation-expo-chennai-2.jpg',
      '/assets/site/automation-expo-chennai-3.jpg',
      '/assets/site/automation-expo-chennai-5.jpg',
    ],
    listTitle: 'Engaging with industry leaders',
    listIntro:
      'Our booth attracted professionals from sectors including manufacturing, energy, infrastructure, water treatment, pharmaceuticals, and oil & gas. The event provided an exceptional opportunity for DICS to connect with technology partners, industrial clients, and fellow innovators through detailed technical discussions, live demonstrations, and one-on-one consultations.',
    closing: [
      'From discussions around energy optimization and digital twins, to exploring the future of AI-powered control systems, Automation Expo South was not just an exhibition — it was a platform for shaping the future of automation together.',
      'Participation in Automation Expo South was a key milestone that validated our mission to empower industries through intelligent, integrated, and future-ready automation solutions. We extend our sincere thanks to all visitors, collaborators, and the organizers of Automation Expo South for making this event a success.',
      'Stay connected with Digital Instruments & Control Systems as we continue to transform industrial landscapes — one intelligent system at a time.',
    ],
  },
];

export function getEventBySlug(slug: string): EventArticle | undefined {
  return EVENTS.find((e) => e.slug === slug);
}

export const HOME_CATEGORY_SLUGS = [
  'automation-systems',
  'ac-drives',
  'busbar',
  'control-components',
  'instrumentation',
  'motion-controller',
  'robotics',
  'sensors-switches',
  'ups-servo-stabilizers',
  'patlite',
  'switches',
];

export const MEGA_MENU_GROUPS = [
  {
    title: 'Control & Automation',
    slugs: ['automation-systems', 'control-components', 'motion-controller', 'robotics'],
  },
  {
    title: 'Drives & Power',
    slugs: ['ac-drives', 'busbar', 'ups-servo-stabilizers'],
  },
  {
    title: 'Sensing & Signalling',
    slugs: ['sensors-switches', 'instrumentation', 'patlite', 'switches'],
  },
];

export const MEGA_MENU_DESCRIPTIONS: Record<string, string> = {
  'automation-systems': 'PLCs, HMIs, SCADA and safety components for machines and plants',
  'control-components': 'Timers, counters, relays and temperature controllers for panels',
  'motion-controller': 'Servo systems, motion controllers and linear actuators',
  robotics: 'OMRON robots for automated handling and assembly',
  'ac-drives': 'Inverters for precise, energy-saving motor speed control',
  busbar: 'Busbar systems and accessories for safe panel power distribution',
  'ups-servo-stabilizers': 'Fuji Electric UPS and stabilizers to protect critical equipment',
  'sensors-switches': 'Photoelectric, proximity, vision and RFID sensing for every line',
  instrumentation: 'Transmitters, flowmeters, analyzers and recorders for process plants',
  patlite: 'Signal towers, beacons and alarms for clear machine status',
  switches: 'IDEC switches, pilot lights and emergency stops for operator panels',
};

export const DRIVE_FAMILIES = [
  {
    key: 'general',
    title: 'General-purpose inverters',
    text: 'From simple, compact drives to high-performance vector control for demanding machines.',
  },
  {
    key: 'fan-pump',
    title: 'Fan & pump inverters',
    text: 'Dedicated drives for HVAC, water and fluid applications, with built-in PID and energy-saving functions.',
  },
  {
    key: 'lift',
    title: 'Lift & elevator inverters',
    text: 'Drives designed for lifts and hoisting, with brake control, rescue operation and functional safety.',
  },
];

export const DRIVE_SERIES_META: Record<
  string,
  { family: 'general' | 'fan-pump' | 'lift'; level?: number; type: string; ratings?: string[] }
> = {
  'fuji-fvr-new-micro': {
    family: 'general',
    level: 1,
    type: 'Compact simple drive',
    ratings: ['3-phase 400 V: 0.4–3.7 kW', '1-phase 200 V: 0.4–2.2 kW'],
  },
  'fuji-frenic-mini': {
    family: 'general',
    level: 2,
    type: 'Compact drive · C2 series',
    ratings: ['3-phase 400 V: 0.4–15 kW', '1-phase 200 V: 0.1–2.2 kW'],
  },
  'omron-multi-function-compact-inverter-3g3mx2-v1': {
    family: 'general',
    level: 3,
    type: 'Multi-function compact inverter',
  },
  'fuji-franic-ace': {
    family: 'general',
    level: 3,
    type: 'Standard next-generation drive',
    ratings: ['3-phase 400 V: 0.4–22 kW', '3-phase 200 V: 0.1–22 kW'],
  },
  'omron-high-function-general-purpose-inverters-3g3rx-v1': {
    family: 'general',
    level: 4,
    type: 'High-function general-purpose inverter',
  },
  'omron-high-function-general-purpose-inverters-3g3rx2': {
    family: 'general',
    level: 4,
    type: 'High-function general-purpose inverter',
  },
  'fuji-franic-mega': {
    family: 'general',
    level: 4,
    type: 'High-performance drive',
  },
  'fuji-frenic-mega-g2': {
    family: 'general',
    level: 5,
    type: 'High-performance drive · G2 series',
    ratings: ['3-phase 400 V: 0.4–630 kW', '3-phase 200 V: 0.4–90 kW'],
  },
  'fuji-frenic-hvac-aqua': {
    family: 'fan-pump',
    type: 'HVAC, fan & pump drive',
    ratings: ['3-phase 400 V: 0.75–710 kW'],
  },
  'fuji-frenic-ehvac-specialized-application-inverters-fanpump-inverter': {
    family: 'fan-pump',
    type: 'Fan & pump drive with multi-pump control',
    ratings: ['3-phase 400 V: 0.75–280 kW'],
  },
  'fuji-frenic-ace-galm3x': {
    family: 'lift',
    type: 'Lift drive for geared motors',
  },
  'fuji-frenic-mini-lift': {
    family: 'lift',
    type: 'Compact lift drive',
    ratings: ['3.7–7.5 kW'],
  },
  'fuji-frenic-lift-lm1s': {
    family: 'lift',
    type: 'Lift drive for induction & PM motors',
    ratings: ['4–22 kW', 'Lift speed up to 4 m/s'],
  },
};

export const DRIVE_APPLICATIONS = [
  {
    title: 'Fluid machines',
    examples: 'Fans, pumps, blowers, compressors',
    series: [
      'fuji-frenic-hvac-aqua',
      'fuji-frenic-ehvac-specialized-application-inverters-fanpump-inverter',
      'fuji-franic-ace',
      'fuji-frenic-mini',
    ],
  },
  {
    title: 'Conveyors & material handling',
    examples: 'Belt and chain conveyors, transfer lines',
    series: [
      'fuji-frenic-mini',
      'fuji-franic-ace',
      'omron-multi-function-compact-inverter-3g3mx2-v1',
    ],
  },
  {
    title: 'Lifts, cranes & hoists',
    examples: 'Elevators, hoist cranes, stage installations',
    series: [
      'fuji-frenic-lift-lm1s',
      'fuji-frenic-mini-lift',
      'fuji-frenic-ace-galm3x',
      'fuji-franic-mega',
    ],
  },
  {
    title: 'Machine tools & precision machines',
    examples: 'Machining centres, grinding, winders',
    series: [
      'fuji-frenic-mega-g2',
      'fuji-franic-mega',
      'omron-high-function-general-purpose-inverters-3g3rx2',
    ],
  },
  {
    title: 'Packaging, printing & food machines',
    examples: 'Wrapping, labelling, printing, mixers',
    series: [
      'fuji-franic-ace',
      'omron-multi-function-compact-inverter-3g3mx2-v1',
      'fuji-fvr-new-micro',
    ],
  },
];

export const DRIVE_SUPPORT_PILLARS = [
  {
    title: 'Selection & sizing',
    text: 'Our engineers match the drive, rating and options to your motor, load and duty cycle.',
  },
  {
    title: 'Panel integration',
    text: 'Drives built into tested control panels at our own manufacturing facilities.',
  },
  {
    title: 'Commissioning & tuning',
    text: 'On-site start-up, parameter setting, PID and communication set-up.',
  },
  {
    title: 'Service across India',
    text: 'Support from our head office in Bangalore and branch offices across the country.',
  },
];

export const JOURNEY_STATS = [
  { value: '300+', label: 'Employees' },
  { value: '60+', label: 'Support engineers' },
  { value: '9', label: 'Independent offices' },
  { value: '3', label: 'Manufacturing facilities' },
];

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    year: '1996',
    title: 'The beginning',
    text: 'Started as an automation firm and joined hands with Toshiba.',
  },
  { year: '2000', title: 'Chennai wing', text: 'Expanded our presence to Chennai.' },
  {
    year: '2004',
    title: 'OMRON & panel integration',
    text: 'Joined hands with OMRON and established a control panel integration facility in Bangalore.',
  },
  { year: '2006', title: 'Pro-face', text: 'Joined hands with Pro-face.' },
  { year: '2007', title: 'Crouzet & Crydom', text: 'Joined hands with Crouzet and Crydom.' },
  { year: '2008', title: 'Autonics', text: 'Joined hands with Autonics.' },
  { year: '2009', title: 'Fuji Electric', text: 'Joined hands with Fuji Electric.' },
  {
    year: '2010',
    title: 'Hyderabad & manufacturing',
    text: 'Opened our Hyderabad wing and moved to a larger manufacturing facility in Bangalore.',
  },
  { year: '2011', title: 'Mumbai wing', text: 'Expanded our presence to Mumbai.' },
  { year: '2014', title: 'Coimbatore wing', text: 'Expanded our presence to Coimbatore.' },
  {
    year: '2017',
    title: 'Our own Bangalore facility',
    text: 'Moved to our own larger facility in Bangalore.',
  },
  {
    year: '2018',
    title: 'Our own Mumbai facility',
    text: 'Moved to our own facility in Mumbai.',
  },
  {
    year: '2020',
    title: 'CKD & Noida',
    text: 'Joined hands with CKD and started our Noida office.',
  },
  {
    year: '2022',
    title: 'A new chapter of growth',
    text: 'Joined hands with IDEC and Wöhner, moved to our own larger facility in Chennai and started our Lucknow office.',
  },
  {
    year: '2023',
    title: 'Vizag, Pune & PATLITE',
    text: 'Started our Vizag office, moved to a larger office in Pune and joined hands with PATLITE.',
  },
  {
    year: '2024',
    title: 'Continued growth',
    text: 'Grew our team, customer base and support network across India.',
  },
  {
    year: '2025',
    title: 'Stronger together',
    text: 'Strengthened our engineering, manufacturing and service support for customers nationwide.',
  },
  {
    year: '2026',
    title: '30 years · 300+ employees',
    text: 'Celebrating 30 years of DICS with a team of more than 300 employees.',
  },
];

export const TEAM_ROLES = [
  {
    title: 'Managers',
    detail: '20 years’ average experience',
    text: 'Leadership and operational expertise',
  },
  {
    title: 'Application engineers',
    detail: '12 years’ average experience',
    text: 'Technical guidance and application support',
  },
  {
    title: 'Sales engineers',
    detail: '15 years’ average experience',
    text: 'Product knowledge and customer relationships',
  },
  {
    title: 'Technicians & support staff',
    detail: 'Shop-floor expertise',
    text: 'Manufacturing and day-to-day support',
  },
];

export const JOURNEY_INDUSTRY_TAGS = [
  'Machine Tool',
  'SPM',
  'Automobile',
  'Material Handling',
  'Elevator',
  'Printing & Packaging',
  'Pharma',
  'Hoist & Crane',
  'Solar',
  'Power',
  'HVAC',
];

export const FACILITY_MEDIA = {
  bangaloreConferenceHall: '/assets/site/bangalore-conference-hall.jpg',
  bangaloreHeadOfficeBuilding: '/assets/site/bangalore-head-office-building.jpg',
  bangaloreManufacturingFloor: '/assets/site/bangalore-manufacturing-floor.jpg',
  bangaloreManufacturingUnitExterior:
    '/assets/site/bangalore-manufacturing-unit-exterior.jpg',
  bangaloreOffice: '/assets/site/bangalore-office.jpg',
  bangaloreStore: '/assets/site/bangalore-store.jpg',
  chennaiBoardRoom: '/assets/site/chennai-board-room.jpg',
  chennaiManufacturing1: '/assets/site/chennai-manufacturing-1.jpg',
  chennaiManufacturing2: '/assets/site/chennai-manufacturing-2.jpg',
  chennaiManufacturing3: '/assets/site/chennai-manufacturing-3.jpg',
  chennaiOfficeBuilding: '/assets/site/chennai-office-building.jpg',
  chennaiOfficeCorridor: '/assets/site/chennai-office-corridor.jpg',
  chennaiOffice: '/assets/site/chennai-office.jpg',
  chennaiReception: '/assets/site/chennai-reception.jpg',
  coimbatoreOffice1: '/assets/site/coimbatore-office-1.jpg',
  coimbatoreOffice2: '/assets/site/coimbatore-office-2.jpg',
  hyderabadBoardRoom: '/assets/site/hyderabad-board-room.jpg',
  hyderabadOfficeBuilding: '/assets/site/hyderabad-office-building.jpg',
  hyderabadOffice: '/assets/site/hyderabad-office.jpg',
  mumbaiBoardRoom: '/assets/site/mumbai-board-room.jpg',
  mumbaiEntrance: '/assets/site/mumbai-entrance.jpg',
  mumbaiManufacturing1: '/assets/site/mumbai-manufacturing-1.jpg',
  mumbaiManufacturing2: '/assets/site/mumbai-manufacturing-2.jpg',
  mumbaiOffice: '/assets/site/mumbai-office.jpg',
  mumbaiReception: '/assets/site/mumbai-reception.jpg',
  noidaBoardRoom: '/assets/site/noida-board-room.jpg',
  noidaEntrance: '/assets/site/noida-entrance.jpg',
  puneOfficeBuilding: '/assets/site/pune-office-building.jpg',
  puneOffice: '/assets/site/pune-office.jpg',
  puneStore: '/assets/site/pune-store.jpg',
  visakhapatnamOffice: '/assets/site/visakhapatnam-office.jpg',
  visakhapatnamStore: '/assets/site/visakhapatnam-store.jpg',
};

export const MANUFACTURING_GALLERIES = [
  {
    city: 'Bangalore',
    address: 'A-321, 7th Main, 2nd Stage, Peenya Industrial Area, Bangalore 560058',
    photos: [
      FACILITY_MEDIA.bangaloreManufacturingUnitExterior,
      FACILITY_MEDIA.bangaloreManufacturingFloor,
    ],
  },
  {
    city: 'Chennai',
    address:
      'A4/3, Krishna Tower, III Phase, Thiru-vi-ka Industrial Estate, Guindy, Chennai 600032',
    photos: [
      FACILITY_MEDIA.chennaiManufacturing1,
      FACILITY_MEDIA.chennaiManufacturing2,
      FACILITY_MEDIA.chennaiManufacturing3,
    ],
  },
  {
    city: 'Mumbai',
    address: '101, Mayuresh Chambers, Sector 11, CBD Belapur, Navi Mumbai 400614',
    photos: [
      FACILITY_MEDIA.mumbaiManufacturing1,
      FACILITY_MEDIA.mumbaiManufacturing2,
    ],
  },
];

export const OFFICE_GALLERIES = [
  {
    city: 'Bangalore (Head Office)',
    label: 'Bangalore · Head Office',
    photos: [
      FACILITY_MEDIA.bangaloreHeadOfficeBuilding,
      FACILITY_MEDIA.bangaloreConferenceHall,
      FACILITY_MEDIA.bangaloreOffice,
      FACILITY_MEDIA.bangaloreStore,
    ],
  },
  {
    city: 'Chennai',
    label: 'Chennai',
    photos: [
      FACILITY_MEDIA.chennaiOfficeBuilding,
      FACILITY_MEDIA.chennaiReception,
      FACILITY_MEDIA.chennaiOffice,
      FACILITY_MEDIA.chennaiBoardRoom,
    ],
  },
  {
    city: 'Navi Mumbai',
    label: 'Mumbai',
    photos: [
      FACILITY_MEDIA.mumbaiEntrance,
      FACILITY_MEDIA.mumbaiReception,
      FACILITY_MEDIA.mumbaiOffice,
      FACILITY_MEDIA.mumbaiBoardRoom,
    ],
  },
  {
    city: 'Coimbatore',
    label: 'Coimbatore',
    photos: [FACILITY_MEDIA.coimbatoreOffice1, FACILITY_MEDIA.coimbatoreOffice2],
  },
  {
    city: 'Hyderabad',
    label: 'Hyderabad',
    photos: [
      FACILITY_MEDIA.hyderabadOfficeBuilding,
      FACILITY_MEDIA.hyderabadOffice,
      FACILITY_MEDIA.hyderabadBoardRoom,
    ],
  },
  {
    city: 'Noida',
    label: 'Noida',
    photos: [FACILITY_MEDIA.noidaEntrance, FACILITY_MEDIA.noidaBoardRoom],
  },
  {
    city: 'Pune',
    label: 'Pune',
    photos: [
      FACILITY_MEDIA.puneOfficeBuilding,
      FACILITY_MEDIA.puneOffice,
      FACILITY_MEDIA.puneStore,
    ],
  },
  {
    city: 'Visakhapatnam',
    label: 'Visakhapatnam',
    photos: [
      FACILITY_MEDIA.visakhapatnamOffice,
      FACILITY_MEDIA.visakhapatnamStore,
    ],
  },
];

const resumeNote = (role: string) =>
  `Email your updated résumé to hr@dicsglobal.com with the subject "Application – ${role}".`;

export const JOBS: JobOpening[] = [
  {
    title: 'Senior Logistics Executive – Supply Chain',
    department: 'Supply Chain',
    location: 'Peenya, Bengaluru, Karnataka',
    experience: '5+ years',
    employmentType: 'Full time',
    education:
      'Minimum 5 years of experience in logistics, supply chain management or transportation operations.',
    description:
      'DICS Global is looking for an experienced Senior Logistics Executive to manage end-to-end logistics, transportation, dispatch and supply chain operations — ensuring timely material movement, efficient logistics and lower transportation costs.',
    sections: [
      {
        heading: 'Logistics & transportation management',
        items: [
          'Manage end-to-end inbound and outbound logistics operations.',
          'Coordinate transportation activities and ensure timely movement of materials.',
          'Plan, schedule and monitor material dispatches and deliveries.',
          'Track shipments and resolve transportation-related issues.',
          'Ensure smooth coordination between internal teams and logistics partners.',
        ],
      },
      {
        heading: 'Vendor & transporter management',
        items: [
          'Develop and maintain relationships with transporters and logistics vendors.',
          'Negotiate freight rates and transportation charges.',
          'Monitor transporter performance, service levels and delivery commitments.',
          'Evaluate vendor performance and ensure compliance with agreed requirements.',
        ],
      },
      {
        heading: 'Dispatch & supply chain coordination',
        items: [
          'Coordinate with purchase, stores, sales and project teams for material movement.',
          'Plan and monitor large-scale material dispatches.',
          'Ensure proper documentation for dispatches and deliveries.',
          'Maintain accurate shipment tracking and dispatch records.',
          'Follow up on deliveries and resolve delays.',
        ],
      },
      {
        heading: 'Cost optimisation & process improvement',
        items: [
          'Identify opportunities to reduce freight and transportation costs.',
          'Optimise transportation routes and logistics operations.',
          'Monitor logistics expenses and maintain cost records.',
          'Improve operational efficiency and delivery turnaround time.',
        ],
      },
      {
        heading: 'Reporting & documentation',
        items: [
          'Maintain logistics, dispatch and shipment tracking reports.',
          'Prepare reports on freight costs and transporter performance.',
          'Use MS Excel and ERP/logistics systems for operational tracking.',
          'Maintain accurate logistics documentation and records.',
        ],
      },
      {
        heading: 'Required skills & qualifications',
        items: [
          'Minimum 5 years of experience in logistics, supply chain management or transportation operations.',
          'Strong knowledge of inbound and outbound logistics.',
          'Hands-on experience in dispatch planning and shipment tracking.',
          'Experience in transporter and vendor management.',
          'Good understanding of freight negotiation and cost optimisation.',
          'Proficiency in MS Excel.',
          'Familiarity with ERP systems and logistics management software.',
          'Strong coordination, communication and problem-solving skills.',
        ],
      },
    ],
    notes: [
      resumeNote('Senior Logistics Executive – Supply Chain'),
      'Please mention your current CTC, expected CTC and notice period.',
    ],
  },
  {
    title: 'Manager – Electrical Design & Estimation',
    department: 'Electrical Design',
    location: 'Bengaluru, Karnataka',
    experience:
      '8–12 years in electrical design, industrial automation, estimation and costing',
    employmentType: 'Full time',
    education: 'B.E./B.Tech – Electrical & Electronics Engineering.',
    description:
      'Lead electrical design, estimation, costing and technical proposal activities while ensuring engineering quality, technical compliance, timely quotations and project profitability.',
    sections: [
      {
        heading: 'Electrical design & engineering',
        items: [
          'Lead electrical design activities for industrial automation and electrical projects.',
          'Prepare and review electrical drawings, SLDs, wiring diagrams, control schematics and panel layouts.',
          'Review load calculations, cable sizing, breaker selection and protection schemes.',
          'Ensure compliance with applicable IEC and IS standards.',
        ],
      },
      {
        heading: 'Estimation & costing',
        items: [
          'Manage estimation and costing for electrical panels, automation systems and turnkey projects.',
          'Prepare BOQ, BOM and detailed cost sheets.',
          'Estimate material, labour, engineering, manufacturing, installation and commissioning costs.',
          'Coordinate with vendors and suppliers for pricing and negotiations.',
          'Ensure competitive quotations and project profitability.',
        ],
      },
      {
        heading: 'Team management',
        items: [
          'Lead, guide and develop the electrical design and estimation team.',
          'Allocate responsibilities and monitor team performance.',
          'Conduct technical reviews and improve engineering processes.',
          'Establish standard templates and estimation procedures.',
        ],
      },
      {
        heading: 'Sales & customer coordination',
        items: [
          'Coordinate with the sales team to understand customer requirements.',
          'Participate in technical discussions, tendering and negotiations.',
          'Prepare technical and commercial proposals.',
          'Support enquiry-to-order conversion and timely quotation submission.',
        ],
      },
      {
        heading: 'Project coordination',
        items: [
          'Coordinate with purchase, projects, production and service teams.',
          'Ensure smooth handover of confirmed orders.',
          'Review technical specifications, deviations and design changes.',
          'Resolve technical and commercial issues.',
        ],
      },
      {
        heading: 'Required technical skills',
        items: [
          'Electrical engineering and industrial automation.',
          'Electrical panel design and engineering.',
          'PLC, HMI, servo and VFD systems.',
          'SLDs, wiring diagrams and control schematics.',
          'AutoCAD Electrical and/or EPLAN.',
          'BOQ, BOM, estimation and project costing.',
          'MCC, PCC, switchgear and control panels.',
          'Component selection, sizing and IEC/IS standards.',
        ],
      },
      {
        heading: 'Desired competencies',
        items: [
          'Leadership and team management.',
          'Analytical and problem-solving skills.',
          'Commercial awareness and cost control.',
          'Effective communication and coordination.',
          'Project management and deadline handling.',
          'Ownership and a customer-focused approach.',
        ],
      },
    ],
    notes: [resumeNote('Manager – Electrical Design & Estimation')],
  },
  {
    title: 'Store Executive',
    department: 'Stores',
    location: 'Hyderabad',
    experience: '1–2 years',
    employmentType: 'Full time',
    education: 'Any degree.',
    positions: 1,
    description:
      'We are seeking a proactive Store Executive with 1–2 years of experience and strong communication skills to oversee daily store operations, manage inventory and ensure customer satisfaction. The ideal candidate will maintain an organised and efficient store environment while working closely with the team to meet sales and service goals.',
    sections: [
      {
        heading: 'Key responsibilities',
        items: [
          'Inventory management: track, manage and maintain stock levels, reorder items as needed and organise store displays.',
          'Sales and customer service: assist customers with product enquiries, recommend products and provide excellent service.',
          'Cash handling: process transactions accurately, handle cash and maintain accurate records of sales.',
          'Store maintenance: ensure the store is clean, organised and meets safety standards.',
          'Reporting: generate daily and weekly sales and inventory reports for management review.',
          'Team coordination: work with other store staff and the manager to ensure smooth store operations.',
        ],
      },
      {
        heading: 'Skills required',
        items: [
          'Excellent communication and interpersonal skills; candidates should know both English and Telugu.',
          'Basic knowledge of inventory management and POS systems.',
          'Ability to multitask and work effectively in a team environment.',
        ],
      },
    ],
  },
  {
    title: 'Front Desk Receptionist',
    department: 'Front Desk',
    location: 'Bangalore and Hyderabad',
    experience: '1–2 years',
    employmentType: 'Full time',
    education: 'Any degree (except B.Com).',
    positions: 2,
    description:
      'Be the first point of contact for visitors and callers at our Bangalore and Hyderabad offices.',
    sections: [
      {
        heading: 'Key responsibilities',
        items: [
          'Greeting visitors',
          'Phone management',
          'Appointment scheduling',
          'Clerical support',
          'Mail handling',
          'Customer service',
        ],
      },
      {
        heading: 'Skills required',
        items: [
          'Excellent verbal and written communication skills.',
          'Strong organisational and multitasking abilities.',
          'Basic knowledge of office equipment (e.g. photocopiers, fax machines).',
          'Proficiency in MS Office (Word, Excel, Outlook).',
        ],
      },
    ],
  },
  {
    title: 'Electrical Design Engineer',
    department: 'Electrical Design',
    location: 'Bangalore',
    experience: '4+ years',
    employmentType: 'Full time (permanent)',
    education:
      'B.E. (Electrical & Electronics / Electronics & Communication).',
    description:
      'Design electrical control panels for automation projects — from circuit diagrams and BOMs to equipment selection, PLC sizing and troubleshooting.',
    sections: [
      {
        heading: 'Requirements',
        items: [
          'Preparation of electrical circuit diagrams.',
          'Good knowledge of preparing BOMs.',
          'Preparation of layouts.',
          'Good knowledge of panel wiring and testing.',
          'Designing the electrical control panel for the project.',
          'Equipment selection, load calculation or total machine power consumption calculation, and selection of input power and power cables.',
          'Selection of equipment to manufacture the control panel by studying technical data sheets.',
          'Selection of PLCs based on the number of inputs and outputs and AD/DA modules for proposed projects.',
          'Selection of suitable equipment within the proposed project budget.',
          'Clearing assembly issues regarding releases and circuit diagrams.',
          'Troubleshooting and resolving PLC-related problems.',
          'Technical problem solving and troubleshooting.',
          'Good knowledge of control circuit troubleshooting.',
        ],
      },
    ],
  },
  {
    title: 'Sales Engineer – Hyderabad',
    department: 'Sales',
    location: 'Hyderabad',
    experience: '1–4 years',
    employmentType: 'Full time',
    education: 'B.E./B.Tech (Electrical & Electronics).',
    positions: 6,
    description:
      'Sales Engineer for direct sales to customers in the automation segment (SPM / Process / OEM / HVAC / Projects) and the pharmaceutical segment.',
    sections: [
      {
        heading: 'Job responsibilities',
        items: [
          'Identify opportunities for introducing products and coordinate with the sales team.',
          'Sale of automation products and projects.',
          'Provide sales support to customers.',
          'Conduct technical demos for customer applications and resolve any issues.',
        ],
      },
      {
        heading: 'Requirements',
        items: [
          'Bachelor’s degree in Engineering.',
          '1–4 years of experience in the automation industry.',
          'Good market exposure.',
          'Keen to learn new things and highly adaptable to a changing environment.',
        ],
      },
    ],
  },
  {
    title: 'Service Engineer – Hyderabad',
    department: 'Service',
    location: 'Hyderabad',
    experience: 'Fresher',
    employmentType: 'Full time',
    education: 'B.E./Diploma (Electrical & Electronics).',
    positions: 2,
    description:
      'We are seeking a motivated and detail-oriented Service Engineer to join our team. This entry-level role involves providing technical support, troubleshooting and maintenance services for our automation systems at client sites. The ideal candidate should have a basic understanding of automation technologies, excellent problem-solving skills and a strong customer-oriented approach.',
    sections: [
      {
        heading: 'Qualifications',
        items: [
          'Bachelor’s degree/Diploma in Electrical & Electronics, Automation or related fields.',
          'Basic knowledge of automation systems (PLCs, SCADA, sensors, etc.).',
          'Strong analytical and problem-solving skills.',
          'Excellent communication skills and the ability to work independently.',
          'Willingness to travel to client sites when required.',
        ],
      },
    ],
    notes: [
      'CTC: ₹1.8 LPA.',
      'Training is provided, along with a three-month paid probation period.',
    ],
  },
  {
    title: 'Sales Engineer',
    department: 'Sales',
    location: 'Visakhapatnam and Hyderabad',
    experience: '2–6 years',
    employmentType: 'Full time',
    education: 'Bachelor’s degree in Engineering.',
    description:
      'We are looking for Sales Engineers for multiple locations, for direct sales to customers in the automation segment (SPM / Process / OEM / HVAC / Projects).',
    sections: [
      {
        heading: 'Job responsibilities',
        items: [
          'Identify opportunities for introducing products and coordinate with the sales team.',
          'Sale of automation products and projects.',
          'Provide sales support to customers.',
          'Conduct technical demos for customer applications and resolve any issues.',
        ],
      },
      {
        heading: 'Requirements',
        items: [
          'Bachelor’s degree in Engineering.',
          '2–3 years of experience in the automation industry.',
          'Good market exposure.',
          'Keen to learn new things and highly adaptable to a changing environment.',
        ],
      },
    ],
  },
  {
    title: 'PLC Programmer / Application Engineer / Technical Support Engineer',
    department: 'Industrial Automation',
    location:
      'Bangalore, Coimbatore, Chennai, Mumbai, Hyderabad, Pune and Noida',
    experience: '1–5 years',
    education:
      'Diploma or B.E. in Electrical & Electronics, Electronics & Communication, or a related field.',
    description:
      'Engineering roles focused on industrial automation programming, application engineering and technical support.',
  },
];
