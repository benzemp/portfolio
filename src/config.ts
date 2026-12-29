export const siteConfig = {
  name: "Ben Campbell",
  title: "BS Electrical Engineering @ Georgia Tech",
  description: "Portfolio website of Ben Campbell",
  accentColor: "#9834eb",
  backgroundColor: "#1d1c1f",
  textColor: "#5c586b",
  buttonColor: "#a6a4b0",
  social: {
    email: "bcampbell72@gatech.edu",
    linkedin: "https://www.linkedin.com/in/benzemp",
    github: "https://github.com/benzemp",
  },
  aboutMe:
    "Hi, I’m Ben. I’m an undergrad at Georgia Tech studying electrical engineering. I’m in love with everything related to robotics and low-level programming. I've dipped my toes in on just about everything from optimal control to PCB design. I love robotics because it’s all about building elegant systems, and high-level design is where I excel.\n\nCurrently I’m working on building robust hardware and software to control guided high-power rockets with the GNC club at Georgia Tech.",
  skills: ["C/C++", "Python", "STM32 MCUs", "RF/Mixed-signal PCB design", "Linux", "Altium Designer", "KiCad", "Git", "Docker"],
  projects: [
    { id: "avl_rx2",
      name: "Satellite Signal Acqusition Receiver",
      description:
        "Designed an L-band superheterodyne receiver and wrote embedded firmware implementing DSP algorithms to identify satellite beacon signals and report acquisition/pointing quality metrics.",
      skills: ["RF/Mixed Signal PCB Design", "Embedded C", "DSP"],
      p1: "I developed this receiver module while interning at AvL Technologies to replace the existing primary signal source on the antenna control units (ACUs). During my previous internship at AvL I had been exposed to some of the shortcomings of the existing module and fresh off a year of school learning about e-mag and signal processing I came back with an idea for alternative solution that utilized a low-cost signal processing oriented MCU to acquire the satellite beacon signals digitally through the built-in ADCs and utilize DSP algorithms to provide more detailed signal metrics. The project taught me new skills in RF/mixed signal PCB design practices, and developing embedded firmware for signal processing applications. I pitched this alternative architecture and after getting approval began prototyping.\n\nThe largest barrier to the project was achieving high enough sample rates to have sufficient bandwidth without resorting to expensive external ADCs and an FPGA to process the data. Initially I developed a solution that interleaved several ADCs sampling out of phase to achieve higher effective rates but due to drawbacks in the implementation decided to sacrifice memory and processing speed to utilize an MCU with faster ADCs. This shifted the burden to developing firmware that could cope with the strict memory/processing limitations through careful memory management, reuse of buffers, and optimization of ISRs and DMA transfers. After demonstrating the expanded capabilities of the prototype and verifying real-world performance I proceeded with the production design. I developed a new module conforming to the existing form factor to enable backwards compatibility with existing systems. The PCB layout was challenging to integrate several switch-mode regulators, an RF frontend, and digital circuitry in a small board area while maintaining good signal integrity design practices. My final solution was a similar cost, more compact, and featured expanded capabilities compared to the existing module.",
      image1: "/portfolio/avl_rx2.png",
    },
    { id: "mfc",
      name: "Modular Flight Computer",
      description:
        "The Modular Flight Computer (MFC) is a compact STM32H7 based flight computer for actively controlled rockets. The MFC is designed to serve as the core component of the GNC Modular Avionics System or as a standalone flight recorder and recovery deployment system. The MFC features a set of basic sensors for state estimation and a wide host of communication interfaces to facilitate expansion of the system.",
      skills: ["Alitum Designer", "PCB Layout", "System Design"],
      p1: "I designed the Modular Flight Computer (MFC) for the Georgia Tech Guidance Navigation and Control (GNC) rocketry club. As the electrical lead, my primary goal in developing a new avionics system was making a system that doesn’t get in the way of us flying rockets. The goal was to move away from the large, complex, and bespoke flight computers we had built for individual rockets in the past and make something modular, compact, cheap, and easy to develop software on.\n\nThe MFC is approximately the size of a credit card, features a high-performance STM32H7 MCU, a minimal set of sensors for state estimation, flash memory for data logging, and a wide variety of communication buses. The flight computer can serve as a standalone flight recorder and recovery deployment system with the integrated IMU, barometer, and high current pyro ignition channels. The CAN FD bus, I2C, UART, SPI, ADC, and GPIO interfaces allow just about anything to be connected to the flight computer so we can add complexity only where its needed. The CAN FD bus is the backbone of the modular avionics system, allowing any components in the system with an MCU to communicate. The CAN FD protocol offers a good balance of simplicity and low cost hardware while still being highly robust and offering high data rates. In order to support our missions with more stringent state-estimation requirements, the MFC features a connector for attaching a daughter card with more sensors. This allows the addition of a higher precision IMU, magnetometer, and RTK GPS to enable cm level positioning and sub-microsecond precision global time. The MFC supports code deployment, flash memory access, and serial communication over the USB-C port, but also includes a SWD interface for more serious debugging sessions.\n\nThe first avionics bay designed around the MFC and new avionics system was over 75% smaller than the previous system and our software team expressed that it was far quicker and easier to integrate and debug.",
      image1: "/portfolio/mfc.jpg",
    },
    {
      id: "traj-opt",
      name: "Double Jointed Arm Traj-Opt",
      description:
        "How do you fix a robotic arm that's slow and fragile? Fix it in code! Using CASAdi and a physics model I generated time-optimal trajectories for a double jointed robotic arm",
      skills: ["CASAdi", "Numerical Optimization", "Physics Sim"],
      p1: "Our 2023 FRC robot was built around a large double jointed arm. The arm was fragile, a little underpowered, and had some non-trivial keep-out zones. To make matters worse we didn’t finish fabrication until shortly before our first competition. To deal with these challenges I implemented a physics simulation of the arm to develop control algorithms and test control logic on. The model for the physics simulation also did double duty as a feed-forward controller with good enough accuracy to perform open loop movements with only a few inches of error.\n\nMy initial approach for controlling the arm was trapezoidal velocity profiles manually strung together to avoid keep out zones. These trajectories were slow and didn’t effectively utilize the available power of the motors. To fix this I used CASAdi, a numerical optimization problem solver with the physics model to generate time-optimal trajectories that obeyed the current limits of the motor and avoided the keep out zones. The optimization solver exploited the inertia of the arm to keep the motors applying full power for larger portions of the trajectory and led to significantly faster and smoother movements of the arm. Due to the heavy computational requirements of generating the trajectories, the trajectories were computed offline and stored as json files on the robot.",
      image1: "/portfolio/traj_opt.gif",
    },
    {
      id: "led-alarm-clock",
      name: "Fixing My Sleep With LEDS (for free)",
      description:
        "Using my roommate's extra LED strip, free parts from the makerspace, and scraps from an E-waste bin, I made an improvised LED driver/alarm clock",
      skills: ["Embedded C", "Electronic Design", "Art of the Bodge"],
      p1: "My sleep schedule is less than optimal. When my roommate had a left over strip of LED lights I figured maybe I could trick my brain into a better sleep schedule by making the LED strip into a sort of alarm clock that would display blue light with gradually increasing brightness before the time I wanted to wake up. In the spirit of keeping it frugal I decided to make my alarm clock with nothing but free parts from the campus makerspace and scraps out of the IEEE Club e-waste bin.\n\nThe makerspace had an astounding total of zero mosfets. Undeterred, I grabbed a few SN754410 H-bridge drivers for controlling brushed DC motors and made do. By tying the direction pins to the appropriate logic level and driving the enable pin with a PWM signal I could use the motor drivers as low side switches for the LED strip. I found an ESP32 and buck converter in the e-waste bin alongside a 24 volt dc power supply. After wiring everything up on some perfboard I had a working (incredibly janky) LED driver without spending a dime.\n\nThe driver is controlled through the bluetooth interface on the ESP32. Commands can be sent from a phone or computer to set the color, turn the strip on and off, and set the alarm schedule. While less efficient than a correctly designed LED driver would be, the motor driver ICs made a good substitute with only a few tens of milliamps of idle current consumption and good dimming performance owing to the fast switching speed of the H-bridge.",
      image1: "/portfolio/led_alarm_clock.png",
    },
    {
      id: "game-of-life",
      name: "Conway's Game of Life",
      description:
        "Conway's Game of Life is a simple cellular automata. In this project I implemented the game in python as an exercise in learning GUI programming and game engine design paradigms",
      skills: ["Python", "tkinter", "numpy"],
      p1: "I created this project as an exercise in learning GUI programming. The simulation is Conway’s Game Of Life (fun fact: he hated that this is what he was known for), a simple cellular automata. My implementation separates the game logic and rendering into two separate threads. This separation keeps the UI responsive even if the game logic bogs down under really high cell counts.\n\nThere are two game logic backends, one with a fixed size grid and another with a dynamic list of living cells. For small patterns the fixed grid implementation runs faster than the dynamic list approach due to the lower overhead of checking for neighboring cells in the matrix instead of searching the list. The dynamic list approach allows an infinite game board and avoids the chrome levels of memory hogging a large fixed grid brings. The code is almost entirely native python with numpy as the only dependency.",
      image1: "/portfolio/game_of_life.gif",
    },
      ],
  experience: [
    {
      company: "AvL Technologies",
      title: "Hardware/Software Engineering Intern",
      dateRange: "May 2026- Aug 2026",
      bullets: [
        "Proposed, prototyped, and designed an L-band superhetrodyne receiver implementing DSP on an embedded software for satellite signal acqusition",
	"Wrote embedded firmware for signal processing on a memory constrained platform and designed schematic and mixed-signal PCB layout",
	"Solution preserved backwards compatability with existing products with a similar form factor and price point",
      ],
    },

    {
      company: "AvL Technologies",
      title: "Hardware/Software Engineering Intern",
      dateRange: "May 2025- Jul 2025",
      bullets: [
        "Prototyped a differential GPS based AHRS system with higher accuracy and faster heading acquisition times than commericial options for 80% cheaper",
        "Designed a POE ethernet switch as a drop in replacement for existing systems",
        "Created four scripts and utility programs to eliminate manual data collection and accelerate development cycles",
      ],
    },
    {
      company: "Mu Nirvana",
      title: "Cloud Engineering Intern",
      dateRange: "Jul 2021 - Aug 2024",
      bullets: [
        "Developed solutions for clients in regulated industries such as JP Morgan Chase and the US Air Force",
        "Used a variety of tools including Terraform, Docker, Kubernetes, and AWS to provision cloud infrastructure using declarative patterns to promote maintainability",
        "Improved CI/CD workflows to increase efficiency by as much as 10x",
      ],
    },
  ],
  education: [
    {
      school: "Georgia Institue of Technology",
      degree: "Bachelor of Science in Electrical Engineering",
      dateRange: "Aug 2024 - Dec 2027",
      achievements: [
        "Senior by credit hours w/ 4.0 GPA",
	"Guidance Navigation and Control Club Electrical Lead",
      ],
    },
  ],
};
