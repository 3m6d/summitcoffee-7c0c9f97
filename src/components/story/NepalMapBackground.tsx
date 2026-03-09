import nepalSvg from "@/assets/nepal-districts.svg";

interface NepalMapBackgroundProps {
  fillProgress: number; // 0-1, how "lit up" the map is
}

const NepalMapBackground = ({ fillProgress }: NepalMapBackgroundProps) => {
  return (
    <div className="fixed inset-0 z-0 flex items-center justify-center pointer-events-none">
      <img
        src={nepalSvg}
        alt=""
        className="w-[70vw] max-w-3xl h-auto transition-all duration-1000 ease-out"
        style={{
          opacity: 0.04 + fillProgress * 0.12,
          filter: `brightness(${0.3 + fillProgress * 0.7}) sepia(${0.5 - fillProgress * 0.3})`,
        }}
      />
    </div>
  );
};

export default NepalMapBackground;
