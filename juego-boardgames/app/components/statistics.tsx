import React from "react";

type Stat = {
  value: string;
  label: string;
};

export default function Statistics(props: {
  stats: Stat[];
  title?: string;
  isWhite?: boolean;
}) {
  const primaryColor = props.isWhite ? "#FFFFFF" : "#58937E";
  const secondaryColor = props.isWhite ? "#58937E" : "#FFFFFF";
  const valueColor = props.isWhite ? "#2d5061" : "#FFFFFF";
  const labelColor = props.isWhite ? "#58937E" : "rgba(255,255,255,0.8)";
  const sepColor = props.isWhite
    ? "rgba(88,147,126,0.4)"
    : "rgba(255,255,255,0.4)";

  return (
    <div
      className={`min-h-fit flex flex-col items-center justify-center font-bree mb-2 py-8 sm:py-10 md:py-14 xl:py-20 ${
        props.isWhite ? "" : "shadow-bloc-phone sm:shadow-bloc"
      }`}
      style={{ backgroundColor: primaryColor }}
    >
      {/* Titre */}
      <h2
        className="font-bold text-2xl sm:text-4xl md:text-6xl xl:text-8xl mb-6 sm:mb-8 md:mb-10 xl:mb-16 text-center px-4"
        style={{ color: secondaryColor }}
      >
        {props.title || "Statistiques"}
      </h2>

      {/* Stats : à la ligne si trop nombreuses pour l'écran */}
      <div className="flex flex-wrap items-start justify-center gap-y-6 sm:gap-y-8 px-4 w-full max-w-7xl">
        {props.stats.map((stat, i) => (
          <div key={i} className="flex items-center">
            {i > 0 && (
              <div
                className="hidden sm:block w-0.5 sm:w-[3px] h-8 sm:h-10 md:h-14 xl:h-20 rounded-sm mx-4 sm:mx-8 md:mx-12 xl:mx-16 flex-shrink-0"
                style={{ backgroundColor: sepColor }}
              />
            )}
            <div
              className={`flex flex-col items-center text-center ${
                i > 0 ? "ml-6 sm:ml-0" : ""
              } ${props.stats.length > 2 ? "min-w-[6.5rem]" : ""} sm:min-w-0`}
            >
              <p
                className="font-bold text-2xl sm:text-4xl md:text-6xl xl:text-8xl leading-none"
                style={{ color: valueColor }}
              >
                {stat.value}
              </p>
              <p
                className="text-xs sm:text-sm md:text-lg xl:text-2xl mt-1 sm:mt-2 max-w-[9rem] sm:max-w-[12rem] xl:max-w-xs"
                style={{ color: labelColor }}
              >
                {stat.label}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
