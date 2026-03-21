"use client";

import { useMemo, useRef, useEffect, useState } from "react";
import { Smartphone, Tablet, Monitor } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ExtractedColor, MockupView, MockupDevice } from "@/types/palette";
import MockupDashboard from "./MockupDashboard";
import MockupLanding from "./MockupLanding";
import MockupCards from "./MockupCards";

interface MockupPreviewProps {
  colors: ExtractedColor[];
  mockupView: MockupView;
  mockupDevice: MockupDevice;
  onViewChange: (view: MockupView) => void;
  onDeviceChange: (device: MockupDevice) => void;
}

const ROLE_DEFAULTS: Record<string, string> = {
  primary: "#2563EB",
  secondary: "#7C3AED",
  accent: "#F59E0B",
  background: "#F8FAFC",
  surface: "#FFFFFF",
  text: "#0F172A",
  muted: "#94A3B8",
  neutral: "#E2E8F0",
};

const VIEWS: { value: MockupView; label: string }[] = [
  { value: "dashboard", label: "Dashboard" },
  { value: "landing", label: "Landing Page" },
  { value: "cards", label: "Card UI" },
];

const DEVICES: { value: MockupDevice; icon: typeof Smartphone; label: string }[] = [
  { value: "mobile", icon: Smartphone, label: "Mobile" },
  { value: "tablet", icon: Tablet, label: "Tablet" },
  { value: "desktop", icon: Monitor, label: "Desktop" },
];

const DEVICE_WIDTHS: Record<MockupDevice, number | null> = {
  mobile: 375,
  tablet: 768,
  desktop: null,
};

export default function MockupPreview({
  colors,
  mockupView,
  mockupDevice,
  onViewChange,
  onDeviceChange,
}: MockupPreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(0);

  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setContainerWidth(entry.contentRect.width);
      }
    });
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  const cssVars = useMemo(() => {
    const vars: Record<string, string> = {};
    for (const [role, fallback] of Object.entries(ROLE_DEFAULTS)) {
      const found = colors.find((c) => c.role === role);
      vars[`--preview-${role}`] = found ? found.hex : fallback;
    }
    return vars;
  }, [colors]);

  const deviceWidth = DEVICE_WIDTHS[mockupDevice];
  const needsScale = deviceWidth !== null && containerWidth > 0 && containerWidth < deviceWidth;
  const scale = needsScale ? containerWidth / deviceWidth : 1;

  if (colors.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-[400px] rounded-xl border border-dashed border-muted-foreground/30">
        <p className="text-sm text-muted-foreground">
          Extract colors from an image to see them in action
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {/* Controls */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        {/* View Tabs */}
        <div className="flex gap-1">
          {VIEWS.map((view) => (
            <Button
              key={view.value}
              variant={mockupView === view.value ? "default" : "ghost"}
              size="sm"
              onClick={() => onViewChange(view.value)}
              className="text-xs h-8"
            >
              {view.label}
            </Button>
          ))}
        </div>

        {/* Device Toggle */}
        <div className="flex gap-1">
          {DEVICES.map((device) => (
            <Button
              key={device.value}
              variant={mockupDevice === device.value ? "default" : "ghost"}
              size="sm"
              onClick={() => onDeviceChange(device.value)}
              className="h-8 px-2"
            >
              <device.icon className="h-4 w-4" />
            </Button>
          ))}
        </div>
      </div>

      {/* Mockup Container */}
      <div ref={containerRef} className="w-full">
        <div
          className="mx-auto overflow-hidden rounded-xl border min-h-[400px]"
          style={{
            ...cssVars,
            width: deviceWidth ? `${deviceWidth}px` : "100%",
            transform: scale < 1 ? `scale(${scale})` : undefined,
            transformOrigin: "top left",
            height: scale < 1 ? `${400 * scale}px` : undefined,
          }}
        >
          <div
            style={{
              width: deviceWidth ? `${deviceWidth}px` : "100%",
              minHeight: 400,
            }}
          >
            {mockupView === "dashboard" && <MockupDashboard />}
            {mockupView === "landing" && <MockupLanding />}
            {mockupView === "cards" && <MockupCards />}
          </div>
        </div>
      </div>
    </div>
  );
}
