"use client";

import "./page.css";
import { useState, useRef } from "react";

export default function Dashboard() {
  const [logs, setLogs] = useState<string[]>([]);

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const addLog = (message: string) => {
    setLogs((prevLogs) => [...prevLogs, message]);
  };

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
      });

      streamRef.current = stream;

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }

      addLog("Button Start Clicked");
    } catch (error) {
      addLog("Camera Access Denied");
      console.error(error);
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => {
        track.stop();
      });

      if (videoRef.current) {
        videoRef.current.srcObject = null;
      }

      streamRef.current = null;
    }

    addLog("Button Stop Clicked");
  };

  const captureImage = () => {
    if (!streamRef.current) {
      addLog("Start camera first");
      return;
    }

    const video = videoRef.current;
    const canvas = canvasRef.current;

    if (!video || !canvas) return;

    const context = canvas.getContext("2d");

    if (!context) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    context.drawImage(
      video,
      0,
      0,
      canvas.width,
      canvas.height
    );

    addLog("Button Capture Clicked");
  };

  return (
    <div className="dashboard-container">
      <div className="main-content">
        <h1>Webcam Dashboard</h1>

        <div className="video-container">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            className="video-player"
          />
        </div>

        <div className="controls">
          <button
            onClick={startCamera}
            className="start-btn"
          >
            Start
          </button>

          <button
            onClick={stopCamera}
            className="stop-btn"
          >
            Stop
          </button>

          <button
            onClick={captureImage}
            className="capture-btn"
          >
            Capture
          </button>
        </div>

        <div className="capture-section">
          <h2>Captured Image</h2>

          <canvas
            ref={canvasRef}
            className="capture-canvas"
          />
        </div>
      </div>

      <div className="sidebar">
        <h2>Event Log</h2>

        <select
          size={20}
          className="log-box"
        >
          {logs.map((log, index) => (
            <option key={index}>
              {log}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}