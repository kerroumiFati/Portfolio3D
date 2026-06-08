import { BallCanvas } from "../canvas";
import { SectionWrapper } from "../../hoc";
import { technologies } from "../../constants";
import useMediaQuery from "../../hooks/useMediaQuery";

const Tech = () => {
  const isMobile = useMediaQuery("(max-width: 768px)");

  return (
    <>
      <div className="flex flex-row flex-wrap justify-center gap-10">
        {technologies.map((technology) => (
          <div className="h-28 w-28" key={technology.name}>
            {isMobile ? (
              <div
                className="flex h-full w-full items-center justify-center rounded-full p-5 transition-transform duration-300 active:scale-95"
                style={{
                  background: "radial-gradient(circle at 35% 35%, #2d1a2d, #1a1a1a)",
                  border: "1.5px solid #C71585",
                  boxShadow:
                    "0 0 18px rgba(199,21,133,0.4), inset 0 0 12px rgba(199,21,133,0.08)",
                }}
              >
                <img
                  src={technology.icon}
                  alt={technology.name}
                  className="h-full w-full object-contain"
                  style={{ filter: "drop-shadow(0 0 6px rgba(199,21,133,0.5))" }}
                />
              </div>
            ) : (
              <BallCanvas icon={technology.icon} />
            )}
          </div>
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Tech, "tech");
