import { Metadata } from "next";
import React from "react";
import { Schibsted_Grotesk, Martian_Mono } from "next/font/google";
import LightRays from "@/components/LightRays";
import "./globals.css";
import Navbar from "@/components/Navbar";

const schibsted_Grotesk = Schibsted_Grotesk({
  variable: "--font-schibsted-grotesk",
  subsets: ["latin"],
});

const martian_Mono = Martian_Mono({
  variable: "--font-martian-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DevEvent",
  description: "The Hub for Every Dev Event You Mustn't Miss",
};

const RootLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <html lang="en">
      <body
        className={`${schibsted_Grotesk.variable} ${martian_Mono.variable} min-h-screen antialiased`}
      >
        <Navbar />
        <div className="absolute inset-0 top-0 z-[-1] min-h-screen ">
          <LightRays
            raysOrigin="top-center-offset"
            raysColor="#5dfeca"
            raysSpeed={1}
            lightSpread={0.5}
            rayLength={1.4}
            // glow={0.6}
            // haze={0.25}
            followMouse
            mouseInfluence={0.02}
            // rayDensity={1}
            // tilt={0}
            // raySharpness={0.35}
            // atmosphere={1}
            // intensity={1}
            fadeDistance={1}
            saturation={1}
            noiseAmount={0}
            distortion={0.01}
            pulsating={false}
            // cursorShadow
            // clickPulse
            // intro
            // lightMode={false}
          />
        </div>
        <main>{children}</main>
      </body>
    </html>
  );
};

export default RootLayout;
