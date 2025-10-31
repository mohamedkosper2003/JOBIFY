const ApplicationProgress = ({ applied, capacity }) => {
  const percentage = (applied / capacity) * 100;

  return (
    <div className="w-full">
      <div className="flex items-center gap-1 mb-2">
        <span className="text-gray-900 font-semibold text-sm">
          {applied} applied
        </span>
        <span className="text-gray-400 text-sm">of {capacity} capacity</span>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
        <div
          className="bg-teal-500 h-full rounded-full transition-all duration-300"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
};

export default ApplicationProgress;
