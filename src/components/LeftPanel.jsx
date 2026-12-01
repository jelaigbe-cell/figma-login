export default function LeftPanel() {
  return (
    <aside className="relative flex flex-col justify-between bg-[#463599] text-white px-4 pt-6 pb-5 sm:px-14 sm:pt-12 sm:pb-10 overflow-hidden select-none">
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-60 mix-blend-overlay"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <filter id="sand-grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="1.15"
              numOctaves="3"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
            <feComponentTransfer>
              <feFuncA type="linear" slope="1.5" intercept="-0.15" />
            </feComponentTransfer>
          </filter>
        </defs>
        <rect width="100%" height="100%" filter="url(#sand-grain)" />
      </svg>

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-[56px] left-[6%] w-[28%] h-px bg-white/[0.08]" />
        <div className="absolute top-[56px] left-[54%] w-[22%] h-px bg-white/[0.06]" />
        <div className="absolute top-[118px] left-[18%] w-[34%] h-px bg-white/[0.07]" />
        <div className="absolute top-[118px] left-[68%] w-[32%] h-px bg-white/[0.08]" />
        <div className="absolute top-[182px] left-0 w-[19%] h-px bg-white/[0.06]" />
        <div className="absolute top-[182px] left-[38%] w-[27%] h-px bg-white/[0.08]" />
        <div className="absolute top-[248px] left-[12%] w-[24%] h-px bg-white/[0.07]" />
        <div className="absolute top-[248px] left-[58%] w-[29%] h-px bg-white/[0.07]" />
        <div className="absolute top-[312px] left-[26%] w-[31%] h-px bg-white/[0.06]" />
        <div className="absolute top-[312px] left-[72%] w-[28%] h-px bg-white/[0.08]" />
        <div className="absolute top-[378px] left-0 w-[22%] h-px bg-white/[0.08]" />
        <div className="absolute top-[378px] left-[44%] w-[26%] h-px bg-white/[0.07]" />
        <div className="absolute top-[444px] left-[14%] w-[28%] h-px bg-white/[0.06]" />
        <div className="absolute top-[444px] left-[62%] w-[23%] h-px bg-white/[0.08]" />
        <div className="absolute top-[510px] left-[32%] w-[33%] h-px bg-white/[0.07]" />
        <div className="absolute top-[576px] left-[8%] w-[25%] h-px bg-white/[0.08]" />
        <div className="absolute top-[576px] left-[52%] w-[28%] h-px bg-white/[0.06]" />
        <div className="absolute top-[642px] left-[20%] w-[29%] h-px bg-white/[0.07]" />
        <div className="absolute top-[642px] left-[66%] w-[34%] h-px bg-white/[0.08]" />
        <div className="absolute top-[708px] left-0 w-[24%] h-px bg-white/[0.06]" />
        <div className="absolute top-[708px] left-[42%] w-[27%] h-px bg-white/[0.07]" />
        <div className="absolute top-[774px] left-[16%] w-[32%] h-px bg-white/[0.08]" />
        <div className="absolute top-[774px] left-[64%] w-[22%] h-px bg-white/[0.06]" />

        <div className="absolute left-[14%] top-[56px] h-[126px] w-px bg-white/[0.07]" />
        <div className="absolute left-[14%] top-[248px] h-[130px] w-px bg-white/[0.06]" />
        <div className="absolute left-[28%] top-[118px] h-[130px] w-px bg-white/[0.08]" />
        <div className="absolute left-[28%] top-[378px] h-[132px] w-px bg-white/[0.07]" />
        <div className="absolute left-[28%] top-[576px] h-[132px] w-px bg-white/[0.06]" />
        <div className="absolute left-[44%] top-0 h-[118px] w-px bg-white/[0.06]" />
        <div className="absolute left-[44%] top-[182px] h-[130px] w-px bg-white/[0.08]" />
        <div className="absolute left-[44%] top-[444px] h-[132px] w-px bg-white/[0.07]" />
        <div className="absolute left-[58%] top-[56px] h-[126px] w-px bg-white/[0.07]" />
        <div className="absolute left-[58%] top-[248px] h-[130px] w-px bg-white/[0.08]" />
        <div className="absolute left-[58%] top-[510px] h-[132px] w-px bg-white/[0.06]" />
        <div className="absolute left-[72%] top-[118px] h-[130px] w-px bg-white/[0.06]" />
        <div className="absolute left-[72%] top-[312px] h-[132px] w-px bg-white/[0.08]" />
        <div className="absolute left-[72%] top-[642px] h-[132px] w-px bg-white/[0.07]" />
        <div className="absolute left-[86%] top-[182px] h-[130px] w-px bg-white/[0.07]" />
        <div className="absolute left-[86%] top-[444px] h-[132px] w-px bg-white/[0.06]" />
      </div>

      <div className="relative z-10">
        <svg
          className="w-9 h-7 sm:w-[54px] sm:h-[42px]"
          viewBox="0 0 54 42"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect x="2" y="11" width="26" height="16" rx="2.5" fill="#FFFFFF" />
          <path
            d="M31 6.5C31.7 6.5 32.3 7 32.6 7.7L39.7 21.8C40.7 23.8 41.2 26 41.2 28.2C41.2 33.7 36.7 38.2 31.2 38.2C25.7 38.2 21.2 33.7 21.2 28.2C21.2 26 21.7 23.8 22.7 21.8L29.8 7.7C30.1 7 30.6 6.5 31 6.5Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>

      <div className="relative z-10 mt-8 sm:mt-14 mb-auto">
        <h1 className="text-[20px] sm:text-[46px] font-bold leading-[1.14] tracking-[-0.02em] text-white break-words">
          Lorem ipsum dolor
          <br />
          sit amet,
          <br />
          consectetuer
        </h1>
      </div>

      <p className="relative z-10 mt-10 sm:mt-24 text-[10px] sm:text-[13px] leading-[1.55] text-white/60 max-w-[430px]">
        Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam
        nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat
        volutpat. Ut wisi enim ad minim veniam, quis nostrud exerci tation
        ullamcorper
      </p>
    </aside>
  );
}