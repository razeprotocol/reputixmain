/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useEffect, useRef, useState } from "react";
import { BrowserQRCodeReader } from "@zxing/browser";

const QRScanner: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const clearVideoRef = useRef<HTMLVideoElement>(null);
  const [result, setResult] = useState<string | null>(null);

  useEffect(() => {
    const reader = new BrowserQRCodeReader();
    let controls: any;

    // capture the element refs at the start of the effect to have stable references for cleanup
    const videoEl = videoRef.current!;
    const clearEl = clearVideoRef.current!;

    const start = async () => {
      try {
        controls = await reader.decodeFromVideoDevice(
          undefined, // let it choose the default camera
          videoEl,
          (res, err, ctrl) => {
            if (res) {
              console.log("=======>res", res.getText());
              setResult(res.getText());
              // stop reader and also clear mirrored video stream
              try {
                ctrl.stop(); // stop after first result
              } catch {
                // ignore
              }
              try {
                if (videoEl && (videoEl as any).srcObject) {
                  (videoEl as any).srcObject = null;
                }
                if (clearEl && (clearEl as any).srcObject) {
                  (clearEl as any).srcObject = null;
                }
              } catch {
                // ignore
              }
            }
            if (err) console.debug(err);
          }
        );

        // mirror the stream from the main video to the clear center video when available
        // decodeFromVideoDevice sets videoEl.srcObject internally — wait until it's set
        const waitForStream = () => {
          const main = videoEl;
          const clear = clearEl || clearVideoRef.current;
          if (main && clear && (main as any).srcObject) {
            try {
              // set the same MediaStream to the clear video so both show the same camera
              (clear as any).srcObject = (main as any).srcObject;
            } catch (err) {
              console.debug("failed to mirror stream to clear video", err);
            }
          } else {
            // retry shortly
            setTimeout(waitForStream, 200);
          }
        };

        waitForStream();
      } catch (err) {
        console.error(err);
      }
    };

    start();

    return () => {
      if (controls) controls.stop();
      // ensure we release streams on the captured elements
      try {
        if (videoEl && (videoEl as any).srcObject) {
          (videoEl as any).srcObject = null;
        }
        if (clearEl && (clearEl as any).srcObject) {
          (clearEl as any).srcObject = null;
        }
      } catch {
        // ignore
      }
    };
  }, []);

  return (
    <div className="relative w-full h-screen">
      {/* blurred background video */}
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover filter blur-sm scale-105"
        autoPlay
        muted
        playsInline
      />

      {/* dim overlay to darken edges */}
      <div className="absolute inset-0 bg-black/40" aria-hidden />

      {/* centered clear square with mirrored video */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="relative w-72 h-72 sm:w-96 sm:h-96 bg-transparent rounded-md overflow-hidden border-2 border-white/30 shadow-xl">
          <video
            ref={clearVideoRef}
            className="absolute inset-0 w-full h-full object-cover"
            autoPlay
            muted
            playsInline
          />

          {/* scanning line */}
          <div className="absolute left-0 right-0 h-0.5 overflow-hidden">
            <div className="scan-line absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-green-400 to-transparent" />
          </div>

          {/* corner guides */}
          <div className="pointer-events-none">
            <div className="absolute top-2 left-2 w-6 h-6 border-t-2 border-l-2 border-white/80" />
            <div className="absolute top-2 right-2 w-6 h-6 border-t-2 border-r-2 border-white/80" />
            <div className="absolute bottom-2 left-2 w-6 h-6 border-b-2 border-l-2 border-white/80" />
            <div className="absolute bottom-2 right-2 w-6 h-6 border-b-2 border-r-2 border-white/80" />
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 w-full text-center text-white z-10">
        {result ? `Scanned: ${result}` : "Align QR code inside frame"}
      </div>

      {/* local styles for scan animation */}
      <style>{`
        .scan-line{ top: -10%; animation: scan 2s linear infinite; }
        @keyframes scan { 0% { transform: translateY(-120%); opacity: 0.2 } 40% { opacity: 0.9 } 100% { transform: translateY(120%); opacity: 0.2 } }
      `}</style>
    </div>
  );
};

export default QRScanner;
