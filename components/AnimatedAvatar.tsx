"use client";

import { useEffect, useState } from "react";
import { AvatarConfig } from "@/lib/figures";

interface Props {
  config: AvatarConfig;
  isSpeaking: boolean;
  name: string;
  size?: number;
}

export default function AnimatedAvatar({
  config,
  isSpeaking,
  name,
  size = 200,
}: Props) {
  const [mouthOpen, setMouthOpen] = useState(false);

  useEffect(() => {
    if (!isSpeaking) {
      setMouthOpen(false);
      return;
    }
    const interval = setInterval(() => {
      setMouthOpen((prev) => !prev);
    }, 160);
    return () => clearInterval(interval);
  }, [isSpeaking]);

  const { skinTone, hairColor, hairStyle, hasGlasses, clothingColor, clothingAccent } =
    config;

  const cx = 100;
  const cy = 105;

  const mouthY = 138;
  const mouthWidth = 22;

  const mouthPath = mouthOpen
    ? `M ${cx - mouthWidth} ${mouthY} Q ${cx} ${mouthY + 16} ${cx + mouthWidth} ${mouthY}`
    : `M ${cx - mouthWidth} ${mouthY} Q ${cx} ${mouthY + 5} ${cx + mouthWidth} ${mouthY}`;

  const innerMouthPath = mouthOpen
    ? `M ${cx - mouthWidth + 2} ${mouthY + 1} Q ${cx} ${mouthY + 14} ${cx + mouthWidth - 2} ${mouthY + 1}`
    : null;

  function renderHair() {
    switch (hairStyle) {
      case "powdered-wig":
        return (
          <g>
            <ellipse cx={cx} cy={58} rx={62} ry={50} fill={hairColor} />
            <ellipse cx={cx - 52} cy={115} rx={18} ry={38} fill={hairColor} />
            <ellipse cx={cx + 52} cy={115} rx={18} ry={38} fill={hairColor} />
            <ellipse cx={cx} cy={62} rx={55} ry={42} fill={hairColor} />
            <ellipse cx={cx} cy={40} rx={40} ry={28} fill="#f5f0ea" />
          </g>
        );
      case "bald-sides":
        return (
          <g>
            <ellipse cx={cx - 58} cy={105} rx={16} ry={40} fill={hairColor} />
            <ellipse cx={cx + 58} cy={105} rx={16} ry={40} fill={hairColor} />
            <ellipse cx={cx - 55} cy={72} rx={20} ry={18} fill={hairColor} />
            <ellipse cx={cx + 55} cy={72} rx={20} ry={18} fill={hairColor} />
          </g>
        );
      case "dark-curly":
        return (
          <g>
            <ellipse cx={cx} cy={52} rx={58} ry={42} fill={hairColor} />
            <circle cx={cx - 42} cy={65} r={16} fill={hairColor} />
            <circle cx={cx + 42} cy={65} r={16} fill={hairColor} />
            <circle cx={cx - 20} cy={42} r={14} fill={hairColor} />
            <circle cx={cx + 20} cy={42} r={14} fill={hairColor} />
            <circle cx={cx} cy={38} r={14} fill={hairColor} />
          </g>
        );
      case "brown-colonial":
        return (
          <g>
            <ellipse cx={cx} cy={52} rx={55} ry={38} fill={hairColor} />
            <ellipse cx={cx - 50} cy={108} rx={16} ry={35} fill={hairColor} />
            <ellipse cx={cx + 50} cy={108} rx={16} ry={35} fill={hairColor} />
          </g>
        );
      case "auburn-wavy":
        return (
          <g>
            <ellipse cx={cx} cy={50} rx={58} ry={40} fill={hairColor} />
            <ellipse cx={cx - 48} cy={100} rx={18} ry={42} fill={hairColor} />
            <ellipse cx={cx + 48} cy={100} rx={18} ry={42} fill={hairColor} />
            <ellipse cx={cx} cy={45} rx={50} ry={32} fill={hairColor} />
          </g>
        );
      case "short-black":
        return (
          <g>
            <ellipse cx={cx} cy={50} rx={55} ry={32} fill={hairColor} />
            <ellipse cx={cx} cy={42} rx={48} ry={22} fill={hairColor} />
          </g>
        );
      case "updo-black":
        return (
          <g>
            <ellipse cx={cx} cy={52} rx={52} ry={35} fill={hairColor} />
            <ellipse cx={cx} cy={35} rx={32} ry={22} fill={hairColor} />
            <ellipse cx={cx} cy={28} rx={22} ry={16} fill={hairColor} />
          </g>
        );
      case "glasses-short-black":
        return (
          <g>
            <ellipse cx={cx} cy={50} rx={55} ry={32} fill={hairColor} />
            <ellipse cx={cx} cy={42} rx={48} ry={22} fill={hairColor} />
          </g>
        );
      case "beret-black":
        return (
          <g>
            <ellipse cx={cx} cy={45} rx={62} ry={28} fill="#1a1a1a" />
            <ellipse cx={cx} cy={38} rx={58} ry={22} fill="#1a1a1a" />
            <ellipse cx={cx + 40} cy={40} rx={14} ry={6} fill="#1a1a1a" />
          </g>
        );
      case "updo-brown":
        return (
          <g>
            <ellipse cx={cx} cy={52} rx={52} ry={35} fill={hairColor} />
            <ellipse cx={cx} cy={35} rx={32} ry={22} fill={hairColor} />
            <ellipse cx={cx} cy={28} rx={24} ry={18} fill={hairColor} />
          </g>
        );
      default:
        return null;
    }
  }

  return (
    <svg
      viewBox="0 0 200 220"
      width={size}
      height={size}
      aria-label={`Cartoon portrait of ${name}`}
      style={{ filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.18))" }}
    >
      {/* Clothing / body */}
      <rect
        x={38}
        y={168}
        width={124}
        height={60}
        rx={12}
        fill={clothingColor}
      />
      <rect
        x={88}
        y={168}
        width={24}
        height={30}
        rx={4}
        fill={clothingAccent}
        opacity={0.6}
      />

      {/* Neck */}
      <rect x={88} y={155} width={24} height={22} rx={6} fill={skinTone} />

      {/* Hair behind head */}
      {renderHair()}

      {/* Head */}
      <ellipse cx={cx} cy={cy} rx={66} ry={72} fill={skinTone} />

      {/* Ears */}
      <ellipse cx={cx - 66} cy={cy + 8} rx={9} ry={13} fill={skinTone} />
      <ellipse cx={cx + 66} cy={cy + 8} rx={9} ry={13} fill={skinTone} />

      {/* Hair on top of head */}
      {renderHair()}

      {/* Eye whites */}
      <ellipse cx={cx - 22} cy={cy - 6} rx={13} ry={11} fill="white" />
      <ellipse cx={cx + 22} cy={cy - 6} rx={13} ry={11} fill="white" />

      {/* Irises */}
      <circle cx={cx - 22} cy={cy - 5} r={7} fill="#3c2818" />
      <circle cx={cx + 22} cy={cy - 5} r={7} fill="#3c2818" />

      {/* Pupils */}
      <circle cx={cx - 21} cy={cy - 5} r={3.5} fill="#1a0f09" />
      <circle cx={cx + 21} cy={cy - 5} r={3.5} fill="#1a0f09" />

      {/* Eye shine */}
      <circle cx={cx - 19} cy={cy - 8} r={1.5} fill="white" opacity={0.9} />
      <circle cx={cx + 23} cy={cy - 8} r={1.5} fill="white" opacity={0.9} />

      {/* Eyebrows */}
      <path
        d={`M ${cx - 32} ${cy - 20} Q ${cx - 22} ${cy - 24} ${cx - 12} ${cy - 20}`}
        stroke="#2c1810"
        strokeWidth={2.5}
        fill="none"
        strokeLinecap="round"
      />
      <path
        d={`M ${cx + 12} ${cy - 20} Q ${cx + 22} ${cy - 24} ${cx + 32} ${cy - 20}`}
        stroke="#2c1810"
        strokeWidth={2.5}
        fill="none"
        strokeLinecap="round"
      />

      {/* Nose */}
      <path
        d={`M ${cx - 5} ${cy + 10} Q ${cx} ${cy + 22} ${cx + 5} ${cy + 10}`}
        stroke={skinTone === "#f5d5b0" ? "#d4a080" : "#6b3820"}
        strokeWidth={2}
        fill="none"
        strokeLinecap="round"
      />
      <ellipse
        cx={cx - 8}
        cy={cy + 20}
        rx={5}
        ry={3}
        fill={skinTone === "#f5d5b0" ? "#e8b890" : "#7a4030"}
        opacity={0.5}
      />
      <ellipse
        cx={cx + 8}
        cy={cy + 20}
        rx={5}
        ry={3}
        fill={skinTone === "#f5d5b0" ? "#e8b890" : "#7a4030"}
        opacity={0.5}
      />

      {/* Glasses (if applicable) */}
      {hasGlasses && (
        <g>
          <rect
            x={cx - 38}
            y={cy - 18}
            width={28}
            height={20}
            rx={6}
            stroke="#2c1810"
            strokeWidth={2}
            fill="none"
            opacity={0.8}
          />
          <rect
            x={cx + 10}
            y={cy - 18}
            width={28}
            height={20}
            rx={6}
            stroke="#2c1810"
            strokeWidth={2}
            fill="none"
            opacity={0.8}
          />
          <line
            x1={cx - 10}
            y1={cy - 8}
            x2={cx + 10}
            y2={cy - 8}
            stroke="#2c1810"
            strokeWidth={2}
          />
          <line
            x1={cx - 66}
            y1={cy - 10}
            x2={cx - 66 + 30}
            y2={cy - 10}
            stroke="#2c1810"
            strokeWidth={2}
          />
          <line
            x1={cx + 66}
            y1={cy - 10}
            x2={cx + 66 - 30}
            y2={cy - 10}
            stroke="#2c1810"
            strokeWidth={2}
          />
        </g>
      )}

      {/* Mouth */}
      <path
        d={mouthPath}
        stroke="#8B3030"
        strokeWidth={2.5}
        fill={mouthOpen ? "#8B3030" : "none"}
        strokeLinecap="round"
        style={{ transition: "d 0.1s ease" }}
      />
      {innerMouthPath && (
        <path
          d={innerMouthPath}
          stroke="none"
          fill="#c06060"
          opacity={0.6}
        />
      )}

      {/* Cheek blush */}
      <ellipse
        cx={cx - 44}
        cy={cy + 22}
        rx={12}
        ry={7}
        fill="#e88080"
        opacity={0.18}
      />
      <ellipse
        cx={cx + 44}
        cy={cy + 22}
        rx={12}
        ry={7}
        fill="#e88080"
        opacity={0.18}
      />
    </svg>
  );
}
