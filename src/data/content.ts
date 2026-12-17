export interface HeroStat {
  target: number;
  suffix: string;
  label: string;
}

export interface DisciplineCard {
  id: string;
  gcode: string;
  title: string;
  description: string;
  tools: string[];
  accent: 'orange' | 'green' | 'cyan';
  componentIllustration: 'esp32' | 'filament' | 'servo';
}

export interface ProjectItem {
  id: string;
  jobCode: string;
  title: string;
  context: string;
  year?: string;
  badge?: string;
  material: string;
  tools: string;
  status: string;
  summary: string[];
  stack: string[];
  shape: 'arm' | 'bracket' | 'joystick' | 'braille' | 'stylus';
  accent: 'orange' | 'green' | 'cyan';
  /** Optional media: set imageUrl or videoUrl to '/media/your-file.png' */
  imageUrl?: string;
  videoUrl?: string;
  /** Optional repository URL */
  githubUrl?: string;
}

export interface ExperienceItem {
  layerRange: string;
  period: string;
  role: string;
  organization: string;
  details: string;
}

export interface LeadershipItem {
  code: string;
  role: string;
  organization: string;
  details?: string;
}

export interface FilamentSpool {
  id: string;
  category: string;
  materialCode: string;
  colorHex: string;
  temp: string;
  skills: string[];
}

export interface RecognitionItem {
  code: string;
  title: string;
  detail: string;
  category: 'patent' | 'award' | 'certification';
}

export const content = {
  brand: {
    name: 'GOURISANKAR OP',
    shortHandle: 'GOURISANKAR_OP',
    resumeUrl: '#contact', // Replace with '/resume-gourisankar-op.pdf' when your PDF is in /public
    totalPrintLayers: 600,
  },

  hero: {
    gcode: 'G28 ; HOME — WORKBENCH READY',
    name: 'Gourisankar OP',
    tagline: 'I build hardware that helps people, from first sketch to working prototype.',
    subline: 'Control & Instrumentation · Rapid Manufacturing · Assistive Product Design',
    buttons: {
      primary: 'View Projects',
      secondary: 'Download Résumé',
      tertiary: 'Get in Touch',
    },
    stats: [
      { target: 28, suffix: '', label: 'assistive devices fabricated' },
      { target: 2, suffix: '+', label: 'years FDM printing' },
      { target: 1, suffix: '', label: 'patent published' },
      { target: 4, suffix: '', label: 'national/state-level recognitions' },
    ] as HeroStat[],
  },

  about: {
    gcode: 'M104 S215 ; ABOUT',
    comment: '// final-year EEE (Honours) · Mechanical Minor · Christ College of Engineering, Thrissur',
    paragraphs: [
      'Final-year Electrical & Electronics Engineering student (Honours in EEE, Minor in Mechanical) at Christ College of Engineering, Thrissur. I work where electronics, control systems and fabrication meet: sensor feedback loops, embedded firmware, structural and power analysis, and 3D-printed hardware designed for manufacture.',
      "Most of my work is assistive technology. I led the prototyping of 28 low-tech devices for special-school children under a Government of Kerala innovation project, and I'm currently researching control of a flexible-link robotic manipulator at NIT Calicut.",
    ],
    callouts: [
      { label: 'DEGREE', value: 'B.Tech EEE (Hons) · Mech Minor' },
      { label: 'LAB_NODE', value: 'Christ College of Engineering · NIT Calicut' },
      { label: 'FOCUS', value: 'Feedback Loops · DFM · Assistive Tech' },
    ],
  },

  whatIDo: {
    gcode: 'G29 ; BED_LEVEL — CAPABILITIES',
    cards: [
      {
        id: 'control',
        gcode: 'SYS_01 // PID & SENSORS',
        title: 'Control Systems & Instrumentation',
        description:
          'Closed-loop control, sensor fusion (IMU, ADC, potentiometer), calibration, signal conditioning. MATLAB/Simulink, ROS2.',
        tools: ['MATLAB/Simulink', 'ROS2', 'IMU / ADC', 'Potentiometer Calibration'],
        accent: 'cyan',
        componentIllustration: 'esp32',
      },
      {
        id: 'manufacturing',
        gcode: 'SYS_02 // FDM & DFM',
        title: 'Rapid Manufacturing',
        description:
          '2+ years of FDM print management and optimisation on BambuLab; slicer-based production planning and cost estimation.',
        tools: ['BambuLab FDM', 'Slicer Planning', 'Cost Estimation', 'DFM'],
        accent: 'orange',
        componentIllustration: 'filament',
      },
      {
        id: 'product',
        gcode: 'SYS_03 // ASSISTIVE CAD',
        title: 'Inclusive Product Design',
        description:
          'User-centred assistive devices from requirements to deployable prototypes. Fusion 360, SolidWorks.',
        tools: ['Fusion 360', 'SolidWorks', 'Human Factors', 'Deployable Prototypes'],
        accent: 'green',
        componentIllustration: 'servo',
      },
    ] as DisciplineCard[],
  },

  projects: {
    gcode: 'G1 X10 Y20 ; PROJECTS',
    subtitle: '// active & deployed hardware builds — hover spec cards for exploded assembly layers',
    items: [
      {
        id: 'flexible-link-manipulator',
        jobCode: 'JOB_01 // RESEARCH',
        title: 'Flexible-Link Manipulator: Dynamic Control Optimisation',
        context: 'NIT Calicut',
        year: '2026',
        badge: 'Research',
        material: 'TPU Flexible Link · 3-DOF Frame',
        tools: 'ESP32 · MATLAB · ROS2 Humble · OpenCV',
        status: 'ACTIVE // VISION & VIBRATION CTRL',
        summary: [
          '3-DOF ESP32-driven manipulator with a 3D-printed TPU flexible link',
          'Calibrated servo position using potentiometer feedback and MATLAB sent-angle vs physical-angle analysis',
          'Modelled the link with Euler–Bernoulli beam theory (torque, tip deflection, natural frequency); resized the cross-section after finding an inadequate safety factor',
          'Designed the voltage regulation chain (XL4016, LM2596HV, MP1584) from a component-level power budget',
          'Now implementing OpenCV vision-guided pick-and-place and active vibration correction on ROS2 Humble',
        ],
        stack: ['ESP32', 'MPU6050 x2', 'ADS1115', 'MATLAB', 'ROS2', 'OpenCV'],
        shape: 'arm',
        accent: 'orange',
        imageUrl: '',
        videoUrl: '',
        githubUrl: '',
      },
      {
        id: 'project-stride',
        jobCode: 'JOB_02 // DEPLOYED',
        title: 'Project STRIDE: Assistive Devices for Special-School Children',
        context: 'KDISC, Govt. of Kerala',
        year: '2026',
        badge: '28 Devices Deployed',
        material: 'PLA / PETG / TPU Custom Enclosures',
        tools: 'BambuLab FDM · Fusion 360 · KSUM Testing',
        status: 'DELIVERED // 4 MAR 2026',
        summary: [
          'Led prototyping and FDM fabrication of 28 assistive devices, tested with KSUM support',
          'Distributed to children at KDISC Innovation Day, 4 March 2026',
          'Translated inclusive-design requirements from cross-functional teams into deployable hardware',
        ],
        stack: ['FDM Manufacturing', 'BambuLab', 'Fusion 360', 'Inclusive Design', 'DFM'],
        shape: 'bracket',
        accent: 'green',
        imageUrl: '',
        videoUrl: '',
        githubUrl: '',
      },
      {
        id: 'scribe-assist',
        jobCode: 'JOB_03 // HID',
        title: 'Scribe Assist: HID Mouse for Motor-Impaired Users',
        context: 'STRIDE Designathon',
        badge: 'Top 35 of 600+ teams',
        material: 'Ergonomic 3D-Printed Shell',
        tools: 'ESP32-S3 · Joystick Module · USB HID',
        status: 'SHORTLISTED // TOP 35 / 600+',
        summary: [
          'ESP32-S3 joystick-based gesture-input HID device',
        ],
        stack: ['ESP32-S3', 'USB HID', 'Joystick Sensing', 'Ergonomic CAD'],
        shape: 'joystick',
        accent: 'cyan',
        imageUrl: '',
        videoUrl: '',
        githubUrl: '',
      },
      {
        id: 'refreshable-braille',
        jobCode: 'JOB_04 // TACTILE',
        title: 'Modular Refreshable Braille Teaching Device',
        context: 'Assistive Hardware',
        badge: 'Two-Line Modular',
        material: 'Precision 3D-Printed Pin Array',
        tools: 'Solenoid Actuation · HID Interface',
        status: 'PROTOTYPE // TACTILE DISPLAY',
        summary: [
          'Two-line modular braille display with solenoid actuation and HID capability, for braille learners',
        ],
        stack: ['Solenoids', 'HID Capability', 'Modular Mechanics', 'Braille Actuation'],
        shape: 'braille',
        accent: 'orange',
        imageUrl: '',
        videoUrl: '',
        githubUrl: '',
      },
      {
        id: 'handwriting-monitoring',
        jobCode: 'JOB_05 // PATENT',
        title: 'Real-Time Handwriting Monitoring System with Feedback',
        context: 'Assistive Diagnostics',
        badge: 'Patent Published',
        material: 'Custom Sensor Grip & Housing',
        tools: 'ESP32-S3 · Real-Time Feedback Pipeline',
        status: 'PATENT PUBLISHED',
        summary: [
          'ESP32-S3-based system giving real-time handwriting feedback',
        ],
        stack: ['ESP32-S3', 'Real-Time Feedback', 'Embedded Instrumentation', 'Patent'],
        shape: 'stylus',
        accent: 'green',
        imageUrl: '',
        videoUrl: '',
        githubUrl: '',
      },
    ] as ProjectItem[],
  },

  experience: {
    gcode: 'M117 ; PRINT_TIMELINE — EXPERIENCE',
    items: [
      {
        layerRange: 'L520–L600',
        period: 'Jun 2026 – Present',
        role: 'Research Intern',
        organization: 'NIT Calicut',
        details:
          'Owns system architecture, mechanical design, control optimisation and integration (guide: Dr. Ranjith Ravindranathan Nair)',
      },
      {
        layerRange: 'L390–L520',
        period: 'Jan 2026 – Present',
        role: 'Prototyping Lead',
        organization: 'Project STRIDE (KDISC, Govt. of Kerala)',
        details:
          'Led prototyping, print planning, and fabrication of 28 assistive devices for special-school children.',
      },
      {
        layerRange: 'L210–L390',
        period: '2025',
        role: 'Drive-By-Wire Team',
        organization: 'SAE India BAJA Autonomous Vehicle Challenge',
        details: 'Drive-by-wire design, electronics, actuator integration',
      },
      {
        layerRange: 'L001–L210',
        period: '1.5 months',
        role: 'Industry Study Intern',
        organization: 'TCS BFSI Garage, Trivandrum',
        details:
          'Built low-tech assistive devices via FDM; produced print-time and filament-cost estimates for 15 products',
      },
    ] as ExperienceItem[],
  },

  leadership: {
    gcode: 'M420 ; LEADERSHIP & COMMUNITY',
    items: [
      {
        code: 'NODE_01',
        role: "Chairman, Students' Union",
        organization: 'Christ College of Engineering (2026–present; General Secretary 2025–26)',
      },
      {
        code: 'NODE_02',
        role: 'Assistive Technology Coordinator',
        organization: 'IEEE ATIIG Kerala Section (Execom)',
        details:
          'Coordinating assistive-tech initiatives across student chapters; part of the Tech4Good team serving tribal communities near Chemoni, Thrissur (IEEE HTB grant of US$9,756)',
      },
      {
        code: 'NODE_03',
        role: 'Secretary, IEEE SB CCE; Forming Chair, IEEE RAS Student Chapter',
        organization: 'IEEE Student Branch & Robotics and Automation Society',
      },
    ] as LeadershipItem[],
  },

  skills: {
    gcode: 'T0–T3 ; FILAMENT_RACK — SKILLS',
    subtitle: '// hover or tap any spool to unroll tooling & engineering stack',
    spools: [
      {
        id: 'design-mfg',
        category: 'Design & Manufacturing',
        materialCode: 'PLA-CF / PETG // SPOOL 01',
        colorHex: '#FF6B1A',
        temp: '220°C',
        skills: [
          'FDM printing & slicer optimisation (BambuLab)',
          'Fusion 360',
          'SolidWorks',
          'Design for manufacture',
          'SMD/TH soldering',
        ],
      },
      {
        id: 'control-inst',
        category: 'Control & Instrumentation',
        materialCode: 'TPU-95A // SPOOL 02',
        colorHex: '#2CC5FF',
        temp: '215°C',
        skills: [
          'Closed-loop control',
          'Sensor fusion',
          'Signal conditioning',
          'MATLAB/Simulink',
          'ROS2',
        ],
      },
      {
        id: 'embedded-elec',
        category: 'Embedded & Electronics',
        materialCode: 'FR4-CU // SPOOL 03',
        colorHex: '#2BD97C',
        temp: '245°C',
        skills: [
          'ESP32',
          'STM32',
          'Arduino',
          'Raspberry Pi',
          'KiCad',
          'EasyEDA',
          'LTspice',
          'PCB design',
        ],
      },
      {
        id: 'analysis-prog',
        category: 'Analysis & Programming',
        materialCode: 'PA12-CF // SPOOL 04',
        colorHex: '#F5B82E',
        temp: '260°C',
        skills: ['Ansys (Workbench, Maxwell)', 'Python', 'C++'],
      },
    ] as FilamentSpool[],
  },

  recognition: {
    gcode: 'M503 ; RECOGNITION & CERTIFICATIONS',
    items: [
      {
        code: 'PATENT',
        title: 'Patent published: Real-Time Handwriting Monitoring System with Feedback',
        detail: 'Published intellectual property — assistive hardware diagnostics',
        category: 'patent',
      },
      {
        code: 'AWARD_01',
        title: 'Winner, Grand Tech Arena National Hackathon (₹25,000)',
        detail: 'National-level engineering & product prototyping winner',
        category: 'award',
      },
      {
        code: 'AWARD_02',
        title: 'Best Campus Ambassador, STRIDE Designathon (₹5,000)',
        detail: 'Recognised for driving assistive-design participation',
        category: 'award',
      },
      {
        code: 'NPTEL',
        title: 'NPTEL Certifications (IIT Kanpur, IIT Roorkee, IIT Delhi)',
        detail:
          'Rapid Manufacturing (Silver Elite, IIT Kanpur); Fundamentals of Manufacturing Processes (IIT Roorkee); Embedded System Design (IIT Delhi); Electronic Systems Design & PCB (Silver Elite, IIT Delhi)',
        category: 'certification',
      },
      {
        code: 'TRAINING',
        title: 'Specialized EV, MATLAB & Embedded Programs',
        detail:
          'DIYGuru Advanced EV Program; MATLAB EV Design Training; Power Electronics & Embedded Systems (NIT Calicut)',
        category: 'certification',
      },
    ] as RecognitionItem[],
  },

  contact: {
    gcode: 'M140 S60 ; CONTACT_TERMINAL',
    promptNote:
      'Open to internships and collaborations in control systems, robotics and assistive technology.',
    email: 'gourisankaropeee@gmail.com',
    linkedin: 'https://linkedin.com/in/gourisankarop',
    linkedinLabel: 'linkedin.com/in/gourisankarop',
    github: 'https://github.com/Gouriop',
    githubLabel: 'github.com/Gouriop',
    location: 'Thrissur, Kerala',
  },
};

