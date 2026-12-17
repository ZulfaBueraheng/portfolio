// Shared heading for every section on the home page.
// Use `light` on dark backgrounds (Projects, Contact).
const SectionHeading = ({ title, subtitle, light = false, className = "" }) => {
  return (
    <div className={`text-center mb-6 sm:mb-10 xl:mb-14 ${className}`}>
      <h2
        className={`text-xl sm:text-2xl md:text-3xl xl:text-4xl font-bold tracking-wide ${
          light ? "text-white" : "text-gray-900"
        }`}
      >
        {title}
      </h2>
      <div className="w-16 xl:w-20 h-1 xl:h-1.5 bg-secondary rounded-full mx-auto mt-3 xl:mt-4"></div>
      {subtitle && (
        <p
          className={`text-xs sm:text-sm md:text-base xl:text-lg leading-relaxed mt-4 max-w-xl md:max-w-2xl lg:max-w-3xl mx-auto ${
            light ? "text-white/90" : "text-gray-600"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;
