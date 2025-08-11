import React, { useState, useRef, useEffect } from 'react';
import {
  DUMMY_RESUME_DATA,
  resumeTemplates,
  themeColorPalette,
} from "../../utils/data";
import { LuCircleCheckBig, LuX } from "react-icons/lu";
import Tabs from '../../components/Tabs';
import TemplateCard from '../../components/Cards/TemplateCard';
import RenderResume from '../../components/ResumeTemplates/RenderResume';

const fontOptions = [
  { name: "Roboto", style: { fontFamily: "Roboto, sans-serif" }, bg: "#fef3c7" },
  { name: "Open Sans", style: { fontFamily: "'Open Sans', sans-serif" }, bg: "#e0f2fe" },
  { name: "Lora", style: { fontFamily: "'Lora', serif" }, bg: "#fce7f3" },
  { name: "Poppins", style: { fontFamily: "'Poppins', sans-serif" }, bg: "#ede9fe" },
  { name: "Merriweather", style: { fontFamily: "'Merriweather', serif" }, bg: "#dcfce7" },
  { name: "Raleway", style: { fontFamily: "'Raleway', sans-serif" }, bg: "#fef9c3" },
  { name: "Montserrat", style: { fontFamily: "'Montserrat', sans-serif" }, bg: "#e0f7fa" },
  { name: "Playfair Display", style: { fontFamily: "'Playfair Display', serif" }, bg: "#fff3e0" },
  { name: "Nunito", style: { fontFamily: "'Nunito', sans-serif" }, bg: "#e0f2f1" },
  { name: "Work Sans", style: { fontFamily: "'Work Sans', sans-serif" }, bg: "#f3e8ff" },
  { name: "Source Sans Pro", style: { fontFamily: "'Source Sans Pro', sans-serif" }, bg: "#ffe4e6" },
  { name: "Ubuntu", style: { fontFamily: "'Ubuntu', sans-serif" }, bg: "#e0f7ff" }
];

const TAB_DATA = [
  { label: "Templates" },
  { label: "Color Palettes" },
  { label: "Fonts" }
];

const ThemeSelector = ({
  selectedTheme,
  setSelectedTheme,
  resumeData,
  onClose,
}) => {
  const resumeRef = useRef(null);
  const [baseWidth, setBaseWidth] = useState(800);

  const [tabValue, setTabValue] = useState("Templates");
  const [selectedColorPalette, setSelectedColorPalette] = useState({
    colors: selectedTheme?.colorPalette,
    index: -1,
  });
  const [selectedTemplate, setSelectedTemplate] = useState({
    theme: selectedTheme?.theme || "",
    index: -1,
  });
  const [selectedFont, setSelectedFont] = useState({
    font: selectedTheme?.font || fontOptions[0].style.fontFamily,
    index: -1
  });

  const handleThemeSelection = () => {
    setSelectedTheme({
      colorPalette: selectedColorPalette?.colors,
      theme: selectedTemplate?.theme,
      font: selectedFont?.font
    });
    onClose();
  };

  const updateBaseWidth = () => {
    if (resumeRef.current) {
      setBaseWidth(resumeRef.current.offsetWidth);
    }
  };

  useEffect(() => {
    updateBaseWidth();
    window.addEventListener("resize", updateBaseWidth);
    return () => {
      window.removeEventListener("resize", updateBaseWidth);
    };
  }, []);

  const allPalettes = Object.values(themeColorPalette).flat();

  return (
    <div className="container mx-auto px-2 md:px-0">
      {/* Header row with tabs and actions */}
      <div className="flex items-center justify-between mb-5 mt-2">
        <Tabs tabs={TAB_DATA} activeTab={tabValue} setActiveTab={setTabValue} />

        <div className="flex items-center gap-3">
          <button
            className="btn-small-light flex items-center gap-2"
            onClick={handleThemeSelection}
          >
            <LuCircleCheckBig className="text-[16px]" />
            Done
          </button>

          <button
            className="p-2 rounded hover:bg-gray-200"
            onClick={onClose}
            title="Close"
          >
            <LuX className="text-xl" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-5">
        {/* Left Side */}
        <div className="col-span-12 md:col-span-5 bg-white">
          <div className="grid grid-cols-2 gap-5 max-h-[80vh] overflow-scroll custom-scrollbar md:pr-5">
            {tabValue === "Templates" &&
              resumeTemplates.map((template, index) => (
                <TemplateCard
                  key={`templates_${index}`}
                  thumbnailImg={template.thumbnailImg}
                  isSelected={selectedTemplate?.index === index}
                  onSelect={() =>
                    setSelectedTemplate({ theme: template.id, index })
                  }
                />
              ))}

            {tabValue === "Color Palettes" &&
              allPalettes.map((colors, index) => (
                <ColorPalette
                  key={`palette_${index}`}
                  colors={colors}
                  isSelected={selectedColorPalette?.index === index}
                  onSelect={() => setSelectedColorPalette({ colors, index })}
                />
              ))}

            {tabValue === "Fonts" &&
              fontOptions.map((font, index) => (
                <FontCard
                  key={`font_${index}`}
                  fontName={font.name}
                  style={font.style}
                  bg={font.bg}
                  isSelected={selectedFont?.index === index}
                  onSelect={() =>
                    setSelectedFont({ font: font.style.fontFamily, index })
                  }
                />
              ))}
          </div>
        </div>

        {/* Right Side: Resume Preview */}
        <div
          className="col-span-12 md:col-span-7 bg-white -mt-3"
          ref={resumeRef}
          style={{ fontFamily: selectedFont?.font }}
        >
          <RenderResume
            templateId={selectedTemplate?.theme || ""}
            resumeData={resumeData || DUMMY_RESUME_DATA}
            containerWidth={baseWidth}
            colorPalette={selectedColorPalette?.colors || []}
            fontFamily={selectedFont?.font}
          />
        </div>
      </div>
    </div>
  );
};

export default ThemeSelector;

// Color Palette Component
const ColorPalette = ({ colors, isSelected, onSelect }) => {
  return (
    <div
      className={`h-28 flex rounded-lg overflow-hidden border-2 cursor-pointer ${
        isSelected ? "border-purple-500" : "border-transparent"
      }`}
      onClick={onSelect}
    >
      {colors.map((color, index) => (
        <div
          key={`color_${index}`}
          className="flex-1"
          style={{ backgroundColor: color }}
        />
      ))}
    </div>
  );
};

// Font Option Component
const FontCard = ({ fontName, style, bg, isSelected, onSelect }) => {
  return (
    <div
      className={`h-20 flex items-center justify-center rounded-lg border-2 cursor-pointer transition-transform hover:scale-105 ${
        isSelected ? "border-purple-500" : "border-gray-200"
      }`}
      style={{ ...style, backgroundColor: bg }}
      onClick={onSelect}
    >
      {fontName}
    </div>
  );
};
