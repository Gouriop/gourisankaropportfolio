/**
 * Portfolio Data Configuration
 * Edit this file to customize your name, role, projects, capabilities, and links.
 */
window.PORTFOLIO_DATA = {
  profile: {
    name: 'Your Name',
    email: 'hello@yourdomain.com',
    status: 'SYS // OPEN TO ROBOTICS & INSTRUMENTATION ROLES',
    titleHtml:
      'Precision control for <em class="serif-accent">robotics</em>, 3D printing &amp; instrumentation.',
    summary:
      'Control systems and instrumentation engineer building deterministic motion planners, closed-loop mechatronic actuators, and high-resolution sensor acquisition pipelines.',
    location: 'Your City / Remote',
    footerCoords: 'ROBOTICS · ADDITIVE CONTROL · INSTRUMENTATION',
    meta: [
      { label: 'Focus', value: 'Motion Control, Firmware & DAQ' },
      { label: 'Domains', value: 'Robotics, FFF/SLA Additive, Mechatronics' },
      { label: 'Core Stack', value: 'C/C++, Python, ROS 2, Klipper, STM32' },
    ],
  },

  filters: ['All', 'Robotics', '3D Printing', 'Instrumentation'],

  projects: [
    {
      index: '01',
      category: '3D Printing',
      title: 'Closed-Loop CoreXY Motion & Input Shaping Controller',
      domain: 'ADDITIVE MANUFACTURING · REAL-TIME FIRMWARE',
      summary:
        'High-speed CoreXY kinematic controller pairing STM32H7 motion scheduling with accelerometer-calibrated input shaping and load-cell nozzle probing.',
      tags: ['STM32H7', 'Klipper / C', 'ADXL345', '250 kHz step'],
      specs: [
        { label: 'Control Rate', value: '250 kHz step pulse / 1 kHz PID' },
        { label: 'Repeatability', value: '±8 µm Z-probe repeatability' },
        { label: 'Max Acceleration', value: '22,000 mm/s² (ZV / MZV shaper)' },
        { label: 'Bus Interface', value: 'CAN-FD toolhead @ 5 Mbps' },
      ],
      architecture:
        'Split-architecture motion planner running kinematic look-ahead and pressure advance on a Linux host, streaming time-synchronized cubic step compression frames over CAN-FD to an STM32H7 MCU and TMC5160 stepper drivers.',
      outcomes: [
        'Eliminated ringing artifacts above 350 mm/s travel using automated resonance sweeps.',
        'Replaced inductive bed probes with nozzle strain-gauge sensing, cutting first-layer calibration error below 10 µm across thermal cycles.',
        'Added real-time stall detection and closed-loop stepper encoder verification via magnetic AS5048A sensors.',
      ],
      links: [
        { label: 'GitHub Repository', url: 'https://github.com/' },
        { label: 'Technical Note', url: '#contact' },
      ],
    },
    {
      index: '02',
      category: 'Robotics',
      title: '6-DOF Manipulator Torque Control & EtherCAT Bus',
      domain: 'ROBOTICS · FIELD-ORIENTED CONTROL',
      summary:
        'Deterministic joint-level impedance and torque controller for a lightweight 6-axis arm using custom BLDC FOC drives and ROS 2 ros2_control.',
      tags: ['ROS 2', 'EtherCAT', 'FOC / C++', '1 kHz loop'],
      specs: [
        { label: 'Servo Loop', value: '20 kHz current / 1 kHz impedance' },
        { label: 'Encoder Resolution', value: '18-bit dual magnetic off-axis' },
        { label: 'Fieldbus', value: 'EtherCAT Distributed Clocks' },
        { label: 'Jitter', value: '< 18 µs on PREEMPT_RT Linux' },
      ],
      architecture:
        'Custom dual-encoder actuator nodes running field-oriented current control with anti-cogging feedforward tables, bridged to a PREEMPT_RT Linux controller running Pinocchio inverse dynamics and a ros2_control hardware plugin.',
      outcomes: [
        'Achieved transparent compliant hand-guiding and contact-rich insertion tasks without external wrist F/T sensors.',
        'Reduced joint torque ripple by 64% via per-joint harmonic calibration LUTs.',
        'Built live diagnostic plotting for phase currents, following error, and bus latency.',
      ],
      links: [
        { label: 'GitHub Repository', url: 'https://github.com/' },
      ],
    },
    {
      index: '03',
      category: 'Instrumentation',
      title: 'Multi-Channel Thermal & Extrusion Flow DAQ',
      domain: 'INSTRUMENTATION · PRECISION ANALOG',
      summary:
        'Synchronized 8-channel 24-bit ADC front-end measuring hotend thermal gradients, filament tension, and stepper phase current during print transients.',
      tags: ['24-bit ADC', 'PT1000 RTD', 'KiCad 4-Layer', 'Python / PyQt'],
      specs: [
        { label: 'ADC Resolution', value: '24-bit Σ-Δ @ 4 kSPS/ch' },
        { label: 'Thermal Noise', value: '0.015 °C RMS (4-wire PT1000)' },
        { label: 'Isolation', value: '2.5 kVrms USB & heater isolation' },
        { label: 'Calibration', value: 'NIST-traceable 4-point curve fit' },
      ],
      architecture:
        '4-layer mixed-signal PCB with guarded Kelvin RTD excitation, instrumentation amplifier load-cell bridges, and isolated SPI streaming to an RP2040 DMA buffer and Python telemetry suite.',
      outcomes: [
        'Characterized melt-zone thermal lag across high-flow nozzles, enabling feedforward heater power compensation.',
        'Correlated volumetric flow rate dips directly against extruder motor torque spikes.',
        'Exported deterministic CSV/HDF5 datasets for system identification in SciPy.',
      ],
      links: [
        { label: 'Hardware Schematics', url: 'https://github.com/' },
      ],
    },
    {
      index: '04',
      category: 'Instrumentation',
      title: 'In-Situ Laser Profilometry Layer Inspector',
      domain: 'ADDITIVE QA · OPTICAL METROLOGY',
      summary:
        'Encoder-triggered line-laser scanner mounted to a gantry axis for micron-scale layer height profiling and real-time extrusion defect flagging.',
      tags: ['Optical Metrology', 'OpenCV', 'Quadrature Trigger', 'C++'],
      specs: [
        { label: 'Z Resolution', value: '6 µm vertical profile precision' },
        { label: 'Scan Trigger', value: 'Hardware quadrature sync (25 µm pitch)' },
        { label: 'Processing', value: '1,200 profiles/sec sub-pixel peak' },
        { label: 'Output', value: 'Registered 3D point cloud per layer' },
      ],
      architecture:
        'Global-shutter monochrome CMOS camera paired with a 450 nm line laser at a 35° triangulation angle, hardware-triggered directly from the X-axis linear encoder to guarantee distortion-free spatial registration.',
      outcomes: [
        'Detected under-extrusion, warping, and stringing anomalies within a single layer pass.',
        'Eliminated motion blur and variable-speed stretching via hardware encoder gating.',
      ],
      links: [
        { label: 'Case Study', url: '#contact' },
      ],
    },
  ],

  capabilities: [
    {
      number: '01',
      title: 'Motion & Control Systems',
      description:
        'Deterministic kinematics, trajectory generation, and closed-loop feedback tuned for stiff, low-jitter mechatronic hardware.',
      items: [
        'PID, LQR & Impedance Control',
        'Input Shaping & S-Curve Planners',
        'Field-Oriented Control (FOC)',
        'Klipper / Marlin / Custom RTOS',
        'ROS 2 & PREEMPT_RT Linux',
      ],
    },
    {
      number: '02',
      title: 'Instrumentation & Hardware',
      description:
        'Low-noise analog conditioning, sensor calibration, and robust embedded communication from transducer to host.',
      items: [
        '4-Wire RTD, Thermocouple & Strain Bridges',
        'High-Resolution Σ-Δ ADC / DAC Design',
        'KiCad Multi-Layer PCB Layout',
        'CAN-FD, EtherCAT, SPI, RS-485',
        'Encoder & Laser Metrology Sync',
      ],
    },
    {
      number: '03',
      title: 'Software & System ID',
      description:
        'Tooling to model plant dynamics, automate hardware-in-the-loop validation, and visualize high-rate telemetry.',
      items: [
        'C / C++20 & Embedded Rust',
        'Python (NumPy, SciPy, PyQtGraph)',
        'System Identification & Bode Analysis',
        'HIL Test Fixtures & Automated Cal',
        'Git, CMake & Reproducible Builds',
      ],
    },
  ],

  experience: [
    {
      period: '2024 — PRESENT',
      role: 'Robotics & Control Systems Engineer',
      org: 'Precision Mechatronics Lab / Consulting',
      detail:
        'Architected closed-loop multi-axis motion controllers, custom sensor DAQ boards, and automated calibration rigs for additive manufacturing and robotic tooling.',
    },
    {
      period: '2022 — 2024',
      role: 'Embedded Firmware & Instrumentation Engineer',
      org: 'Additive Hardware Systems',
      detail:
        'Developed STM32-based toolhead boards over CAN-FD, implemented accelerometer-driven resonance compensation, and built 24-bit thermal/load test benches.',
    },
    {
      period: '2018 — 2022',
      role: 'B.S. / B.Tech in Mechatronics & Control Engineering',
      org: 'University Engineering Department',
      detail:
        'Focused on feedback control theory, embedded microcontrollers, mechanical dynamics, and experimental metrology.',
    },
  ],

  contact: {
    copy: 'Available for robotics, additive manufacturing control, and precision instrumentation engineering roles or R&D collaborations.',
    links: [
      { label: 'Email', value: 'hello@yourdomain.com', url: 'mailto:hello@yourdomain.com', copyable: true },
      { label: 'GitHub', value: 'github.com/yourusername', url: 'https://github.com/' },
      { label: 'LinkedIn', value: 'linkedin.com/in/yourusername', url: 'https://www.linkedin.com/' },
      { label: 'Resume / CV', value: 'PDF Specification', url: '#contact' },
    ],
  },
};

