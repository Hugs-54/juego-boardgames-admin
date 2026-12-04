import React from "react";

type Step = {
  label: string;
  date: string;
};

export default function Timeline(props: {
  steps: Step[];
  title?: string;
  isWhite?: boolean;
}) {
  const primaryColor = props.isWhite ? "#FFFFFF" : "#58937E";
  const secondaryColor = props.isWhite ? "#58937E" : "#FFFFFF";
  const lineColor = props.isWhite ? "#58937E" : "#3a6b5a";
  const dateColor = props.isWhite ? "#7aaa97" : "rgba(255,255,255,0.65)";

  return (
    <div
      className={`min-h-fit flex flex-col items-center justify-center font-bree mb-2 ${
        props.isWhite ? "" : "shadow-bloc-phone sm:shadow-bloc"
      }`}
      style={{ backgroundColor: primaryColor }}
    >
      {/* Titre */}
      <h2
        className="font-bold text-2xl sm:text-4xl md:text-6xl xl:text-8xl mt-8 sm:mt-10 md:mt-14 xl:mt-20 text-center px-4"
        style={{ color: secondaryColor }}
      >
        {props.title || "Chronologie"}
      </h2>

      {/* Mobile : frise verticale (lisible quel que soit le nombre d'étapes) */}
      <ol className="sm:hidden w-11/12 py-8 pl-2">
        {props.steps.map((step, i) => (
          <li key={i} className="relative pl-8 pb-6 last:pb-0">
            {i < props.steps.length - 1 && (
              <span
                className="absolute left-[7px] top-4 bottom-0 w-1 rounded-sm"
                style={{ backgroundColor: lineColor }}
              />
            )}
            <span
              className="absolute left-0 top-1.5 w-[18px] h-[18px] rounded-full"
              style={{ backgroundColor: lineColor }}
            />
            <p
              className="text-lg font-bold leading-tight"
              style={{ color: secondaryColor }}
            >
              {step.label}
            </p>
            <p className="text-sm" style={{ color: dateColor }}>
              {step.date}
            </p>
          </li>
        ))}
      </ol>

      {/* Tablette / desktop : frise horizontale */}
      <div className="hidden sm:flex items-center w-11/12 py-8 sm:py-10 md:py-14 xl:py-20 gap-1 sm:gap-1.5">
        {/* Élément de début */}
        <div
          className="flex-shrink-0 -mr-2 w-1 sm:w-1.5 md:w-2 h-5 sm:h-6 md:h-8 xl:h-12 rounded-sm"
          style={{ backgroundColor: lineColor }}
        />

        {/* Ligne + étapes */}
        <div className="relative flex-1 flex items-center">
          <div
            className="absolute top-1/2 left-0 right-0 h-1 sm:h-1.5 md:h-2 -translate-y-1/2 rounded-sm"
            style={{ backgroundColor: lineColor }}
          />

          <div className="relative flex justify-between w-full z-10">
            {props.steps.map((step, i) => {
              const labelOnTop = i % 2 === 0;
              const label = (
                <p
                  className="text-sm sm:text-lg md:text-2xl xl:text-4xl font-bold leading-tight max-w-[110px] md:max-w-[140px] xl:max-w-[200px]"
                  style={{ color: secondaryColor }}
                >
                  {step.label}
                </p>
              );
              const date = (
                <p
                  className="text-xs sm:text-sm md:text-lg xl:text-2xl leading-tight max-w-[110px] md:max-w-[140px] xl:max-w-[200px]"
                  style={{ color: dateColor }}
                >
                  {step.date}
                </p>
              );
              return (
                <div key={i} className="flex flex-col items-center flex-1">
                  <div className="flex flex-col items-center justify-end text-center pb-1.5 sm:pb-2 min-h-[64px] md:min-h-[80px] xl:min-h-[110px]">
                    {labelOnTop ? label : date}
                  </div>

                  <div
                    className="w-1 sm:w-1.5 md:w-2 h-8 md:h-10 xl:h-14 rounded-sm flex-shrink-0"
                    style={{ backgroundColor: lineColor }}
                  />

                  <div className="flex flex-col items-center justify-start text-center pt-1.5 sm:pt-2 min-h-[64px] md:min-h-[80px] xl:min-h-[110px]">
                    {labelOnTop ? date : label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Flèche */}
        <div
          className="flex-shrink-0 -ml-2 w-0 h-0"
          style={{
            borderTop: "13px solid transparent",
            borderBottom: "13px solid transparent",
            borderLeft: `20px solid ${lineColor}`,
          }}
        />
      </div>
    </div>
  );
}
