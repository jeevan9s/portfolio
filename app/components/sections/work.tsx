"use client";

import { useEffect, useRef, useLayoutEffect, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGLTF } from "@react-three/drei";
import HardwareCard from "../work/hwCard";
import FirmwareCard from "../work/fwCard";

gsap.registerPlugin(ScrollTrigger);

useGLTF.setDecoderPath("/draco/");

export type specification = {
  label: string;
  value: string;
}

const avLib: specification[] = [];
const deviceLib: specification[] = [];
type Project =
  | { type: "hardware"; id: string; title: string; description: string; mcu: string; layers: number; size: string; image?: string; modelPath?: string; secondModelPath?: string; frontFacing?: boolean; modelRotation?: [number, number, number]; }
  | { type: "firmware"; id: string; title: string; description: string; image?: string; language: string; framework: string; protocol?: string; apis?: string; specs: specification[] }

const projects: Project[] = [
  { type: "hardware", id: "proj-1", title: "Penguin", description: "Hybrid wheel-legged rover for intelligent robotics, computer vision, and embodied AI.", mcu: "ESP32-S3", layers: 4, size: "62 × 90mm", modelPath: "/projs/models/penguin_controller-final-draco.glb" },
  { type: "hardware", id: "proj-2", title: "Avionics Sensor & Control Modules", description: "Custom avionics hardware for propulsion control, sensing, and communications.", mcu: "STM32F1", layers: 4, size: "70 x 62mm", modelPath: "/projs/models/lower_board-final-draco.glb", secondModelPath: "/projs/models/upper_board-final-draco.glb", frontFacing: true },
  { type: "hardware", id: "proj-7", title: "USB Charge", description: "Compact USB-C power bank with bidirectional USB-PD charging.", mcu: "STM32C031F4P", layers: 4, size: "60 × 72mm", image: "/projs/imgs/charge-pcb.png", modelPath: "/projs/models/usb-powerdrive_black-preview.glb", modelRotation: [-Math.PI / 2, -Math.PI / 2, 0] },
  { type: "hardware", id: "proj-3", title: "Homectrl", description: "Home automation controller for streamlining routine household tasks.", mcu: "ESP32-S3-1U", layers: 4, size: "Ø60mm", modelPath: "/projs/models/homectrl_controller-final-draco.glb" },
  { type: "hardware", id: "proj-6", title: "Sensing Modules", description: "Sensor boards for smart home automation and robotic perception.", mcu: "ESP32-S3", layers: 2, size: "varies", modelPath: "/projs/models/sensor-shield_black-preview.glb", secondModelPath: "/projs/models/HALL_module_black-preview.glb" },
  { type: "firmware", id: "proj-5", title: "Device Libraries", description: "Reusable embedded libraries for sensors and peripheral devices.", language: "C++", framework: "PlatformIO", protocol: "I2C, SPI", specs: deviceLib },
  { type: "firmware", id: "proj-4", title: "Avionics Libraries", description: "Reusable embedded drivers and peripheral libraries for avionics systems.", language: "C++", framework: "PlatformIO", protocol: "SPI, I2C", specs: avLib },
];

export function preloadHardwareModels() {
  projects.forEach((project) => {
    if (project.type === "hardware") {
      if (project.modelPath) useGLTF.preload(project.modelPath, true, true);
      if (project.secondModelPath) useGLTF.preload(project.secondModelPath, true, true);
    }
  });
}

export default function Work() {
  const [isDesktop, setIsDesktop] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollHostRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 768px) and (pointer: fine)");
    const update = () => setIsDesktop(mediaQuery.matches);
    update();
    mediaQuery.addEventListener("change", update);
    return () => mediaQuery.removeEventListener("change", update);
  }, []);

  useLayoutEffect(() => {
    if (!isDesktop) return;

    const container = containerRef.current;
    const host = scrollHostRef.current;
    const track = trackRef.current;
    if (!container || !host || !track) return;

    const ctx = gsap.context(() => {
      const getDistance = () => Math.max(0, track.scrollWidth - host.clientWidth);

      const syncHeight = () => {
        container.style.height = `calc(100vh + ${getDistance()}px)`;
      };
      syncHeight();

      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: container,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          invalidateOnRefresh: true,
        },
      });

      const ro = new ResizeObserver(() => {
        syncHeight();
        ScrollTrigger.refresh();
      });
      ro.observe(track);
      ro.observe(host);

      return () => {
        ro.disconnect();
        tween.kill();
        container.style.height = "";
      };
    }, container);

    return () => ctx.revert();
  }, [isDesktop]);

  return (
    <div
      ref={containerRef}
      className={`relative min-h-0 w-full bg-transparent ${isDesktop ? "md:min-h-screen" : ""}`}
    >
      <div
        className={`flex flex-col justify-start p-6 pt-8 md:p-0 md:px-12 md:pt-20 md:pb-20 lg:px-16 lg:pt-22 lg:pb-20 xl:px-20 xl:pt-24 xl:pb-22 2xl:px-24 2xl:pt-24 2xl:pb-22 3xl:px-28 3xl:pt-28 3xl:pb-24 ${
          isDesktop ? "md:sticky md:top-0 md:h-screen md:justify-center md:overflow-hidden" : ""
        }`}
      >
        <div className="flex flex-col gap-y-2 max-w-[100rem] mb-3 md:mb-4 2xl:mb-5 shrink-0">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            <h1 className="text-[2.25rem] text-[#1E1E1E] md:text-[3.25rem] lg:text-[4rem] 2xl:text-[4.75rem] 3xl:text-[5.5rem] montserrat leading-tight">selected works</h1>
            <h3 className="text-[1rem] text-[#878787] md:text-[1.2rem] lg:text-[1.4rem] 2xl:text-[1.65rem] 3xl:text-[1.9rem] inter font-light">
              an index of builds
            </h3>
          </motion.div>
        </div>

        <div
          ref={scrollHostRef}
          className={`work-scrollbar w-full snap-x snap-proximity overflow-x-auto touch-auto overscroll-x-contain overflow-y-visible shrink-0 ${
            isDesktop ? "md:overflow-hidden md:snap-none" : ""
          }`}
        >
          <div
            ref={trackRef}
            className="flex w-max flex-row items-start gap-x-4 py-1 will-change-transform md:gap-x-12 lg:gap-x-14 xl:gap-x-16 3xl:gap-x-20 4xl:gap-x-24"
          >
            {projects.map((project) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                className="work-card shrink-0 snap-start will-change-transform"
              >
                {project.type === "hardware" ? (
                  <HardwareCard {...project} />
                ) : (
                  <FirmwareCard {...project} />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}