
"use client";

import { useEffect, useRef } from 'react';
import QRCode from 'qrcode';

interface QRCodeGeneratorProps {
  url: string;
}

export function QRCodeGenerator({ url }: QRCodeGeneratorProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (canvasRef.current && url) {
      QRCode.toCanvas(canvasRef.current, url, { width: 220, margin: 2 }, (error) => {
        if (error) console.error('Failed to generate QR Code:', error);
      });
    }
  }, [url]);

  return <canvas ref={canvasRef} />;
}
