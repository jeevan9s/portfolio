import { notFound } from "next/navigation";
import HardwarePage from "@/app/components/work/hwPage";
import FirmwarePage from "@/app/components/work/fwPage";
import { ADS131M04Flowchart, LSM6DSMFlowchart, PenguinFlowchart, TMAG5273Flowchart } from "@/app/components/work/firmwareFlowcharts";

const projects = {
  "proj-1": {
    type: "systems" as const,
    title: "Penguin",
    description:
      "Hybrid wheel-legged rover for intelligent robotics, computer vision, and embodied AI.",
    details:
      "Penguin stands for Perception-Enabled Navigation and General Utility Intelligence. I built it to explore robotics, vision, autonomy, and embedded AI from the ground up.\n\nI designed its 4-layer controller PCB in KiCad around an ESP32-S3. The 7.4V battery input includes overcurrent, transient, and reverse-polarity protection, filtering, and cell monitoring. A buck converter and LDO generate the 5V and 3.3V rails, with ideal-diode ORing for USB power. MOSFET switching controls motor power; a DRV8833 drives the encoder-equipped N20 wheel motors, while PWM signals control the hip servos. The board also interfaces with an OV2640 camera, IMU, and Penguin's I²C perception shield, with local decoupling and dedicated camera supply rails. I designed the compact chassis and tri-bar leg assembly in CAD for hybrid wheel-legged locomotion.\n\nThe C++ firmware separates hardware drivers, control, behaviour, and networking, with a scheduler coordinating sensor updates and control loops. PID controllers use encoder feedback for balance and velocity, while a state machine manages motion modes. Robot state and telemetry are shared with a Next.js dashboard over HTTP and WebSockets, and a camera-based vision pipeline is being tuned for autonomous navigation.",
    category: "Robotics",
    mcu: "ESP32-S3-WROOM-1U",
    power: "3V3, 5V, 7.4V",
    layers: 4,
    size: "62 × 90mm",
    peripherals: "LSM6DSM IMU, OV2640 camera, DRV8833 driver, servos, ToFs.",
    repository: "https://github.com/jeevan9s/penguin-bot",
    kicaddownload: "/projs/downloads/kicad/penguin_kicad.zip",
    modelsdownload: "/projs/models/penguin_models.zip",
    models: [
      {
        path: "/projs/models/penguin_controller-final-draco.glb",
        label: "Controller",
        cameraPosition: [0, 0.25, -5] as [number, number, number],
        cameraTarget: [0, 0, 0] as [number, number, number],
      },
      {
        path: "/projs/models/penguin_body-final-draco.glb",
        label: "Chassis",
        cameraPosition: [0, -5, 0.25] as [number, number, number],
        cameraTarget: [0, 0, 0] as [number, number, number],
      },
    ],
    images: [
      { path: "/projs/imgs/penguin_pcb.png", label: "Controller PCB" },
      { path: "/projs/imgs/penguin_pcb_real.jpg", label: "Board" },
      { path: "/projs/imgs/sens_shield_pcb.png", label: "Perception Shield PCB" },
    ],
    media: [{ label: "firmware architecture", content: <PenguinFlowchart /> }],
  },
  "proj-2": {
    type: "hardware" as const,
    title: "Avionics Sensor & Control Modules",
    description:
      "Custom avionics hardware for propulsion control, sensing, and communications.",
    details:
      "The upper and lower control modules, Pegasus and Hydra, were designed for QRET Avionics to control and monitor the rocket's propulsion system.\n\n Together, they handle solenoid actuation, pressure and temperature sensing, peripheral power switching, and CAN communication across the propulsion stack. Both are powered through the stack's backplane via a PCIe x1 edge connector and use 4-layer PCBs with dedicated ground planes and protected power domains. Hydra runs an STM32F1, while Pegasus runs an ESP32-S3 with Wi-Fi for launch-control communications. Power to the pressure transducers can also be switched independently to reduce consumption during low-power states.\n\n The two boards share a lot of the same circuitry, so we used KiCad's schematic sharing to keep things consistent without letting the designs drift apart. Pegasus acts as the CAN leader and forwards system data to launch control, while Hydra runs as a follower over a six-wire connection carrying power and CAN.\n\n Designed alongside Tristan Alderson, who I worked closely with throughout the development and bring-up of both boards.",
    category: "Avionics",
    mcu: "STM32F1, ESP32-S3-WROOM",
    power: "3V3, 5V, 24V",
    layers: 4,
    size: "70 × 62mm",
    peripherals:
      "Solenoids, Pressure Transducers, Thermocouples, Hall-Effect Sensors,",
    repository: "https://github.com/Queens-Rocket-Engineering-Team/av-prop",
    models: [
      {
        path: "/projs/models/lower_board-final-draco.glb",
        label: "Lower Valve Bay Control Module",
        cameraPosition: [0, 0.25, -5] as [number, number, number],
        cameraTarget: [0, 0, 0] as [number, number, number],
      },
      {
        path: "/projs/models/upper_board-final-draco.glb",
        label: "Upper Valve Bay Control Module",
        cameraPosition: [0, 0.25, -5] as [number, number, number],
        cameraTarget: [0, 0, 0] as [number, number, number],
      },
    ],
    images: [
      { path: "/projs/imgs/hydra_pcb.png", label: "Lower Module PCB" },
      { path: "/projs/imgs/pegasus_pcb.png", label: "Upper Module PCB" },
      { path: "/projs/imgs/modules_pcb_real.jpg", label: "Module Boards" },
    ],
  },
  "proj-7": {
    type: "hardware" as const,
    title: "USB Charge",
    description:
      "Compact USB-C power bank with bidirectional USB-PD charging.",
    details:
      "I'd never owned a power bank, so I designed one for quick charges where wall power isn't available, then turned it into a compact device I could gift to friends and family.\n\nThe board is built around a TI BQ25798 buck-boost charger and a TPS25751D USB-PD controller that negotiates power over the USB-C connector. The same path charges the 1S LiPo pack in sink mode and boosts it back out to VBUS in source mode, targeting about 20 W output and a theoretical phone charge of roughly 86% from a 5000 mAh pack.\n\nThe battery input has a one-time fuse, a TVS diode, a PMOS reverse-polarity stage, and bulk decoupling, with a MAX17048 fuel gauge on I²C. Two TPS6303x buck-boost converters derive the 3.3 V and 5 V rails from the charger's system output. An STM32C031 monitors the system over I²C, with an LSM6DS3 IMU and an addressable RGB LED for motion-based status indication.\n\nThe PCB is currently in fabrication, and firmware (STM32 HAL on PlatformIO) and an acrylic enclosure are in development.",
    category: "Power Electronics",
    mcu: "STM32C031F4P",
    power: "VBATT 3.0-4.2V, 3V3, 5V",
    layers: 4,
    size: "60 × 72mm",
    peripherals:
      "BQ25798 charger, TPS25751D USB-PD controller, MAX17048 fuel gauge, LSM6DS3 IMU, WS2812B RGB LED.",
    repository: "https://github.com/jeevan9s/usb-charge",
    models: [
      {
        path: "/projs/models/usb-powerdrive_black.glb",
        label: "USB Charge 3D Model",
        cameraPosition: [0, 5, 0.01] as [number, number, number],
        cameraTarget: [0, 0, 0] as [number, number, number],
        cameraUp: [1, 0, 0] as [number, number, number],
      },
    ],
    images: [{ path: "/projs/imgs/charge-pcb.png", label: "USB Charge PCB" }],
  },
  "proj-3": {
    type: "hardware" as const,
    title: "Homectrl",
    description:
      "Home automation controller for streamlining routine household tasks.",
    details:
      "I built Homectrl because I wanted to automate my first apartment, turning routine tasks like plant irrigation and window-blind control into something I could manage automatically.\n\n Homectrl is centered around an ESP32-S3 and a custom 4-layer controller PCB with integrated power management, low-side pump switching, soil-moisture and ambient-light sensing, reservoir-level monitoring, and stepper-motor control. A TMC2209 drives a NEMA 17 motor for the blinds, while the firmware communicates with peripherals over ADC, I²C, GPIO, and UART. Wi-Fi provides connectivity to a Next.js dashboard for remote control, telemetry, and system monitoring. The system also integrates Alexa voice control through SinricPro and MQTT, tying physical automation into a single software interface.\n\n I'm in the process of tuning the gearbox for blind-control so additional models will be added soon.",
    category: "embedded systems",
    mcu: "ESP32-S3-WROOM",
    power: "3V3, 5V, 12V",
    layers: 4,
    size: "Ø60mm",
    peripherals:
      "TMC2209 driver, pumps, float switches, moisture/light sensors.",
    repository: "https://github.com/jeevan9s/penguin-bot",
    kicaddownload: "/projs/downloads/kicad/homectrl_kicad.zip",
    models: [
      {
        path: "/projs/models/homectrl_controller-final-draco.glb",
        label: "Controller",
        cameraPosition: [0, 0.25, -5] as [number, number, number],
        cameraTarget: [0, 0, 0] as [number, number, number],
      },
    ],
    images: [
      { path: "/projs/imgs/homectrl_pcb.png", label: "Controller PCB" },
      { path: "/projs/imgs/homectrl_pcb_real.jpg", label: "Board" },
    ],
  },
  "proj-6": {
    type: "hardware" as const,
    title: "Sensing Modules",
    description:
      "Sensor boards for smart home automation and robotic perception.",
    details:
      "I designed two sensor boards for smart home and robotics applications, working with Johann Samuel Nana on schematic capture for the Hall-FX module.\n\nPenguin's perception shield brings together VL53L0CXV time-of-flight, VEML6030 ambient light, and AHT20 temperature and humidity sensors on I²C. A 7-pin Molex Nano-Fit connector links it to the controller, and a 4-pin header connects an I²C display. The connectors have local TVS-array ESD protection and bulk decoupling, with local decoupling capacitors at the sensors.\n\nHall-FX combines an ESP32-S3 and a TMAG5273 3-axis Hall-effect sensor for Wi-Fi-capable, door-based smart home automations. The board also includes USB-C, battery and power-management circuitry, status LEDs, pushbuttons, and ESD protection.",
    category: "Hardware",
    mcu: "ESP32-S3",
    layers: 2,
    size: "varies",
    specs: [
      { label: "Shield sensors", value: "VL53L0CXV, VEML6030, AHT20" },
      { label: "Hall-FX MCU", value: "ESP32-S3" },
      { label: "Hall sensor", value: "TMAG5273" },
      { label: "Layers", value: 2 },
    ],
    repository: "https://github.com/jeevan9s/sensing-boards",
    models: [
      {
        path: "/projs/models/sensor-shield_black.glb",
        label: "Perception Shield",
        cameraPosition: [0, 5, 0.01] as [number, number, number],
        cameraTarget: [0, 0, 0] as [number, number, number],
        cameraUp: [0, 0, -1] as [number, number, number],
      },
      {
        path: "/projs/models/HALL_module_black.glb",
        label: "Hall-FX Module",
        cameraPosition: [0, 5, 0.01] as [number, number, number],
        cameraTarget: [0, 0, 0] as [number, number, number],
        cameraUp: [0, 0, -1] as [number, number, number],
      },
    ],
    images: [
      { path: "/projs/imgs/sens_shield_pcb.png", label: "Perception Shield PCB" },
      { path: "/projs/imgs/hallfx_pcb.png", label: "Hall-FX PCB" },
    ],
    links: [
      { label: "Repository", href: "https://github.com/jeevan9s/sensing-boards" },
      { label: "Penguin repository", href: "https://github.com/jeevan9s/penguin-bot" },
      { label: "Johann Samuel Nana · LinkedIn", href: "https://www.linkedin.com/in/johann-s-nana/" },
      { label: "Johann Samuel Nana · GitHub", href: "https://github.com/sam93502" },
    ],
  },
  "proj-4": {
    type: "firmware" as const,
    title: "Avionics Libraries",
    description:
      "I built these libraries to make the sensor and control hardware on QRET's avionics systems easier to interface with and reuse.\n\nThe libraries provide C++ drivers for the TMAG5273 3-axis Hall-effect sensor and ADS131M04 24-bit ADC, handling I2C and SPI communication, data conversion, averaging, synchronization, and device status checks. They were used across the Hydra and Pegasus sensor and control modules to interface with magnetic sensing for solenoid state detection and precision analog acquisition hardware.",
    language: "C++",
    framework: "Arduino",
    protocol: "I2C, SPI",
    repository:
      "https://github.com/Queens-Rocket-Engineering-Team/av-prop/tree/main/Firmware/libraries",
    build: "PlatformIO",
    version: "QRET Avionics 25/26",
    code: `TMAG5273 sensor;
ADS131M04 adc(CS_PIN, DRDY_PIN, &SPI);

sensor.init(0x35, Wire);
adc.init();

float flux[3];
int32_t readings[4];
float volts[4];

sensor.getAllFlux(flux);
adc.readChannels(readings);
adc.computeVoltages(readings, volts);`,
    consoleOutput: `X: 12.43 mT | Y: -4.21 mT | Z: 8.76 mT
Temp: 24.38 C

CH0: 8388607 raw | 1.234567 V
CH1: 4194304 raw | 0.617284 V
CH2: -2097152 raw | -0.308642 V
CH3: 1048576 raw | 0.154321 V`,
    media: [
      { label: "TMAG5273 init flow", content: <TMAG5273Flowchart /> },
      { label: "ADS131M04 read flow", content: <ADS131M04Flowchart /> },
    ],
    specs: [
      { label: "ADC", value: "ADS131M04 · 24-bit · 4-channel" },
      { label: "Hall Sensor", value: "TMAG5273 · 3-axis · ±80 mT" },
      { label: "Platforms", value: "ESP32, STM32" },
      { label: "Interfaces", value: "SPI, I2C" },
      { label: "Language", value: "C++" },
      { label: "Framework", value: "Arduino" },
      { label: "Protocol", value: "I2C, SPI" },
      { label: "Build", value: "PlatformIO" },
      { label: "Version", value: "QRET Avionics 25/26" },
    ],
  },
  "proj-5": {
    type: "firmware" as const,
    title: "Device Libraries",
    description:
      "A collection of reusable embedded C++ libraries I've written for interfacing with sensors and peripheral devices.\n\nThe collection includes drivers for the LSM6DSM IMU, ADS131M04 ADC, TMAG5273 magnetic sensor, CCS811 air quality sensor, HDC1080 temperature and humidity sensor, and INA219 power monitor. They use I2C and SPI to interface with devices across robotics, avionics, and other embedded projects.\n\nSeveral of the libraries were developed for GEKO, a rover I worked on for a school design project, and share an I2C bus hardware abstraction. The LSM6DSM library was written for Penguin.",
    language: "C++",
    framework: "Arduino",
    protocol: "I2C, SPI",
    repository: "https://github.com/jeevan9s/device-libs",
    build: "PlatformIO",
    version: "2026",
    code: `LSM6DSM imu;

if (imu.init(0x6A, Wire)) {
    if (imu.dataReady()) {
        imu.readAll();

        float ax = imu.accX();
        float ay = imu.accY();
        float az = imu.accZ();

        float gx = imu.gyX();
        float gy = imu.gyY();
        float gz = imu.gyZ();
    }
}`,
    media: [{ label: "LSM6DSM read loop example", content: <LSM6DSMFlowchart /> }],
    specs: [
      { label: "Motion", value: "LSM6DSM" },
      { label: "ADC", value: "ADS131M04" },
      { label: "Magnetic", value: "TMAG5273" },
      { label: "Environment", value: "CCS811, HDC1080" },
      { label: "Power", value: "INA219" },
      { label: "Platform", value: "ESP32" },
    ],
  },
};

type ProjectId = keyof typeof projects;

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = projects[id as ProjectId];
  if (!project) notFound();

  return project.type === "firmware" ? (
    <FirmwarePage project={project} />
  ) : (
    <HardwarePage project={project} />
  );
}