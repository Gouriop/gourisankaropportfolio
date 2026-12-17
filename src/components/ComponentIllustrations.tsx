import React, { useEffect, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

export type ComponentKind =
  | 'esp32'
  | 'mpu6050'
  | 'servo'
  | 'solenoid'
  | 'stepper'
  | 'potentiometer'
  | 'filament';

interface ComponentBlueprintProps {
  kind: ComponentKind;
  className?: string;
  parallaxFactor?: number;
}

const SPECS: Record<
  ComponentKind,
  { code: string; dim: string; callout: string; accent: string }
> = {
  esp32: {
    code: 'MCU // ESP32-S3',
    dim: '25.5 × 18.0 mm',
    callout: 'GPIO · ADC · USB-HID',
    accent: '#2CC5FF',
  },
  mpu6050: {
    code: 'IMU // MPU6050',
    dim: '6-AXIS I2C 0x68',
    callout: 'ACCEL + GYRO',
    accent: '#2BD97C',
  },
  servo: {
    code: 'ACT // MG996R',
    dim: '40.7 × 19.7 mm',
    callout: '10 kg·cm TORQUE',
    accent: '#FF6B1A',
  },
  solenoid: {
    code: 'ACT // SOLENOID',
    dim: '5V PUSH-PULL',
    callout: 'BRAILLE PIN DRIVE',
    accent: '#FF6B1A',
  },
  stepper: {
    code: 'MOT // NEMA-17',
    dim: '42.3 × 42.3 mm',
    callout: '1.8° / 200 STEPS',
    accent: '#2CC5FF',
  },
  potentiometer: {
    code: 'SNS // ROTARY POT',
    dim: '10kΩ LINEAR',
    callout: 'ANGLE FEEDBACK',
    accent: '#2BD97C',
  },
  filament: {
    code: 'MAT // 1.75mm TPU',
    dim: 'Ø200 mm SPOOL',
    callout: 'SHORE 95A · 215°C',
    accent: '#FF6B1A',
  },
};

export const ComponentBlueprint: React.FC<ComponentBlueprintProps> = ({
  kind,
  className = '',
  parallaxFactor = 0.04,
}) => {
  const reducedMotion = useReducedMotion();
  const [offsetY, setOffsetY] = useState(0);
  const spec = SPECS[kind];

  useEffect(() => {
    if (reducedMotion || parallaxFactor === 0) return;
    const onScroll = () => {
      setOffsetY((window.scrollY % 1200) * parallaxFactor);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [reducedMotion, parallaxFactor]);

  return (
    <div
      className={`pointer-events-none select-none ${className}`}
      style={{ transform: reducedMotion ? undefined : `translateY(${offsetY.toFixed(1)}px)` }}
    >
      <svg viewBox="0 0 220 130" className="h-auto w-full" fill="none">
        {/* CAD leader lines & dimension callout */}
        <path d="M16 18 H118 L130 10 H208" stroke={spec.accent} strokeOpacity="0.45" strokeWidth="1" />
        <circle cx="16" cy="18" r="2.2" fill={spec.accent} />
        <text x="132" y="8" fill={spec.accent} fontSize="7.5" fontFamily="JetBrains Mono, monospace">
          {spec.code}
        </text>
        <text x="132" y="24" fill="#8F9AA8" fontSize="6.5" fontFamily="JetBrains Mono, monospace">
          {spec.callout}
        </text>

        {/* Bottom dimension bar */}
        <path d="M26 116 H142" stroke="#5F6A78" strokeWidth="0.9" strokeDasharray="3 2" />
        <path d="M26 112 V120 M142 112 V120" stroke="#5F6A78" strokeWidth="1" />
        <text x="52" y="126" fill="#8F9AA8" fontSize="6.8" fontFamily="JetBrains Mono, monospace">
          {spec.dim}
        </text>

        {/* Component vector line art */}
        {kind === 'esp32' && (
          <g stroke="#E8EAED" strokeOpacity="0.72" strokeWidth="1.2">
            <rect x="34" y="34" width="96" height="62" rx="4" />
            <rect x="44" y="44" width="32" height="42" rx="2" stroke={spec.accent} />
            <path d="M36 42 H28 M36 50 H28 M36 58 H28 M36 66 H28 M36 74 H28 M36 82 H28" stroke="#2BD97C" />
            <path d="M130 42 H138 M130 50 H138 M130 58 H138 M130 66 H138 M130 74 H138 M130 82 H138" stroke="#2BD97C" />
            <rect x="114" y="54" width="14" height="22" rx="2" stroke="#FF6B1A" />
            <path d="M84 52 H104 V78 H84 Z" strokeDasharray="2 2" />
          </g>
        )}

        {kind === 'mpu6050' && (
          <g stroke="#E8EAED" strokeOpacity="0.72" strokeWidth="1.2">
            <rect x="42" y="36" width="84" height="58" rx="4" />
            <rect x="72" y="52" width="24" height="24" rx="2" stroke={spec.accent} />
            <circle cx="52" cy="46" r="3" stroke="#FF6B1A" />
            <circle cx="116" cy="46" r="3" stroke="#FF6B1A" />
            {[50, 62, 74, 86, 98, 110].map((x) => (
              <circle key={x} cx={x} cy="86" r="2.3" stroke="#2BD97C" />
            ))}
          </g>
        )}

        {kind === 'servo' && (
          <g stroke="#E8EAED" strokeOpacity="0.72" strokeWidth="1.2">
            <rect x="38" y="42" width="86" height="50" rx="3" />
            <rect x="28" y="52" width="10" height="30" rx="1" />
            <rect x="124" y="52" width="10" height="30" rx="1" />
            <circle cx="102" cy="67" r="14" stroke={spec.accent} />
            <circle cx="102" cy="67" r="5" fill={spec.accent} fillOpacity="0.35" />
            <path d="M102 53 L136 45 L138 51 L106 64" stroke="#2CC5FF" />
          </g>
        )}

        {kind === 'solenoid' && (
          <g stroke="#E8EAED" strokeOpacity="0.72" strokeWidth="1.2">
            <rect x="40" y="46" width="68" height="40" rx="3" />
            <path d="M52 46 V86 M64 46 V86 M76 46 V86 M88 46 V86" stroke="#2BD97C" strokeOpacity="0.5" />
            <rect x="108" y="59" width="34" height="14" rx="2" stroke={spec.accent} />
            <path d="M142 66 H154 M149 62 L154 66 L149 70" stroke={spec.accent} />
          </g>
        )}

        {kind === 'stepper' && (
          <g stroke="#E8EAED" strokeOpacity="0.72" strokeWidth="1.2">
            <rect x="46" y="34" width="76" height="68" rx="6" />
            <circle cx="84" cy="68" r="24" stroke={spec.accent} />
            <circle cx="84" cy="68" r="8" stroke="#FF6B1A" />
            {[
              [56, 44],
              [112, 44],
              [56, 92],
              [112, 92],
            ].map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r="3" />
            ))}
          </g>
        )}

        {kind === 'potentiometer' && (
          <g stroke="#E8EAED" strokeOpacity="0.72" strokeWidth="1.2">
            <circle cx="84" cy="62" r="24" />
            <circle cx="84" cy="62" r="10" stroke={spec.accent} />
            <path d="M84 62 L98 48" stroke="#FF6B1A" strokeWidth="2" />
            <path d="M68 86 V100 M84 86 V100 M100 86 V100" stroke="#2BD97C" />
          </g>
        )}

        {kind === 'filament' && (
          <g stroke="#E8EAED" strokeOpacity="0.72" strokeWidth="1.2">
            <circle cx="84" cy="66" r="30" />
            <circle cx="84" cy="66" r="22" stroke={spec.accent} strokeDasharray="4 2" />
            <circle cx="84" cy="66" r="10" />
            <path d="M114 66 Q142 66 146 92" stroke={spec.accent} strokeWidth="1.6" />
          </g>
        )}
      </svg>
    </div>
  );
};

