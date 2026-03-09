import { motion } from "framer-motion";

interface NepalMapSVGProps {
  fillProgress?: number; // 0-1 for coffee fill effect
  className?: string;
  drawAnimation?: boolean;
}

const NepalMapSVG = ({ fillProgress = 0, className = "", drawAnimation = true }: NepalMapSVGProps) => {
  // Simplified Nepal silhouette path
  const nepalOutline =
    "M80,340 C85,335 95,320 110,310 C130,295 155,280 180,270 C200,262 225,258 245,250 C265,240 280,225 300,215 C320,205 345,200 365,190 C385,178 400,165 420,155 C440,145 465,140 490,135 C510,130 530,128 550,125 C570,120 590,115 610,112 C635,108 660,105 685,100 C710,95 735,92 755,88 C775,85 790,80 810,78 C830,76 855,78 875,82 C895,86 910,92 925,100 C940,108 950,118 960,130 C970,142 975,155 978,170 C980,185 978,200 975,215 C970,230 962,242 950,255 C938,268 922,278 908,290 C895,300 882,310 865,318 C848,326 828,332 810,340 C790,348 770,355 750,365 C730,375 712,388 690,398 C668,408 645,415 620,422 C595,429 568,435 545,440 C520,445 495,448 470,452 C445,456 420,458 395,460 C370,462 345,462 320,458 C295,454 270,448 248,438 C225,428 205,415 185,400 C168,388 152,372 138,360 C122,346 108,338 95,342 C82,346 78,345 80,340Z";

  return (
    <svg
      viewBox="0 0 1060 560"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Coffee fill gradient - rises from bottom based on fillProgress */}
        <linearGradient id="coffeeFill" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="hsl(28 35% 48%)" stopOpacity="0.4" />
          <stop
            offset={`${fillProgress * 100}%`}
            stopColor="hsl(28 35% 48%)"
            stopOpacity="0.3"
          />
          <stop
            offset={`${Math.min(fillProgress * 100 + 2, 100)}%`}
            stopColor="hsl(28 35% 48%)"
            stopOpacity="0"
          />
          <stop offset="100%" stopColor="transparent" stopOpacity="0" />
        </linearGradient>

        <clipPath id="nepalClip">
          <path d={nepalOutline} />
        </clipPath>
      </defs>

      {/* Filled area (coffee rising) */}
      {fillProgress > 0 && (
        <rect
          x="0"
          y="0"
          width="1060"
          height="560"
          fill="url(#coffeeFill)"
          clipPath="url(#nepalClip)"
          style={{ transition: "all 0.3s ease-out" }}
        />
      )}

      {/* Outline with drawing animation */}
      <motion.path
        d={nepalOutline}
        stroke="hsl(28 35% 48%)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        initial={drawAnimation ? { pathLength: 0, opacity: 0 } : { pathLength: 1, opacity: 0.5 }}
        animate={{ pathLength: 1, opacity: 0.5 }}
        transition={
          drawAnimation
            ? { pathLength: { duration: 4, ease: "easeInOut" }, opacity: { duration: 0.5 } }
            : { opacity: { duration: 1 } }
        }
      />

      {/* Inner detail lines for texture */}
      {[
        "M300,215 C350,240 400,260 450,270 C500,280 550,275 600,265",
        "M200,270 C230,300 270,320 310,330 C350,340 390,345 430,350",
        "M500,135 C530,170 560,200 590,220 C620,240 650,250 680,255",
      ].map((d, i) => (
        <motion.path
          key={i}
          d={d}
          stroke="hsl(28 35% 48%)"
          strokeWidth="0.5"
          strokeLinecap="round"
          fill="none"
          initial={drawAnimation ? { pathLength: 0, opacity: 0 } : { pathLength: 1, opacity: 0.15 }}
          animate={{ pathLength: 1, opacity: 0.15 }}
          transition={
            drawAnimation
              ? {
                  pathLength: { duration: 3, ease: "easeInOut", delay: 2 + i * 0.5 },
                  opacity: { duration: 0.5, delay: 2 + i * 0.5 },
                }
              : { opacity: { duration: 1, delay: i * 0.3 } }
          }
        />
      ))}
    </svg>
  );
};

export default NepalMapSVG;
