"use client";

interface ParameterSlidersProps {
  tr: number;
  te: number;
  flipAngle: number;
  onTRChange: (value: number) => void;
  onTEChange: (value: number) => void;
  onFlipAngleChange: (value: number) => void;
  onReset: () => void;
  onSubmit: () => void;
}

export default function ParameterSliders({
  tr,
  te,
  flipAngle,
  onTRChange,
  onTEChange,
  onFlipAngleChange,
  onReset,
  onSubmit,
}: ParameterSlidersProps) {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-xl font-bold text-gray-900 mb-6">MRI Parameters</h2>

      {/* TR Slider */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <label className="text-sm font-medium text-gray-700">
            TR (Repetition Time)
          </label>
          <span className="text-lg font-bold text-teslamr-blue">
            {tr} ms
          </span>
        </div>
        <input
          type="range"
          min="100"
          max="5000"
          step="50"
          value={tr}
          onChange={(e) => onTRChange(Number(e.target.value))}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
          style={{
            background: `linear-gradient(to right, #0A84FF 0%, #0A84FF ${
              ((tr - 100) / (5000 - 100)) * 100
            }%, #e5e7eb ${((tr - 100) / (5000 - 100)) * 100}%, #e5e7eb 100%)`,
          }}
        />
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>100 ms</span>
          <span>5000 ms</span>
        </div>
      </div>

      {/* TE Slider */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <label className="text-sm font-medium text-gray-700">
            TE (Echo Time)
          </label>
          <span className="text-lg font-bold text-teslamr-blue">
            {te} ms
          </span>
        </div>
        <input
          type="range"
          min="10"
          max="200"
          step="5"
          value={te}
          onChange={(e) => onTEChange(Number(e.target.value))}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
          style={{
            background: `linear-gradient(to right, #0A84FF 0%, #0A84FF ${
              ((te - 10) / (200 - 10)) * 100
            }%, #e5e7eb ${((te - 10) / (200 - 10)) * 100}%, #e5e7eb 100%)`,
          }}
        />
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>10 ms</span>
          <span>200 ms</span>
        </div>
      </div>

      {/* Flip Angle Slider */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <label className="text-sm font-medium text-gray-700">
            Flip Angle
          </label>
          <span className="text-lg font-bold text-teslamr-blue">
            {flipAngle}°
          </span>
        </div>
        <input
          type="range"
          min="10"
          max="180"
          step="5"
          value={flipAngle}
          onChange={(e) => onFlipAngleChange(Number(e.target.value))}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
          style={{
            background: `linear-gradient(to right, #0A84FF 0%, #0A84FF ${
              ((flipAngle - 10) / (180 - 10)) * 100
            }%, #e5e7eb ${((flipAngle - 10) / (180 - 10)) * 100}%, #e5e7eb 100%)`,
          }}
        />
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>10°</span>
          <span>180°</span>
        </div>
      </div>

      {/* Current Values Display */}
      <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <h3 className="text-sm font-semibold text-blue-900 mb-2">
          Current Values
        </h3>
        <div className="grid grid-cols-3 gap-2 text-sm">
          <div className="text-center">
            <p className="text-blue-700 font-bold text-lg">{tr}</p>
            <p className="text-blue-600 text-xs">TR (ms)</p>
          </div>
          <div className="text-center">
            <p className="text-blue-700 font-bold text-lg">{te}</p>
            <p className="text-blue-600 text-xs">TE (ms)</p>
          </div>
          <div className="text-center">
            <p className="text-blue-700 font-bold text-lg">{flipAngle}</p>
            <p className="text-blue-600 text-xs">Flip (°)</p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-3">
        <button
          onClick={onSubmit}
          className="w-full bg-teslamr-blue text-white py-3 px-4 rounded-lg font-semibold hover:bg-blue-600 transition-colors shadow-md hover:shadow-lg"
        >
          Submit & Score
        </button>
        <button
          onClick={onReset}
          className="w-full bg-white text-gray-700 py-3 px-4 rounded-lg font-semibold border-2 border-gray-300 hover:bg-gray-50 hover:border-gray-400 transition-colors"
        >
          Reset Parameters
        </button>
      </div>

      {/* Tips */}
      <div className="mt-6 p-3 bg-gray-50 rounded-lg border border-gray-200">
        <h4 className="text-xs font-semibold text-gray-700 uppercase mb-2">
          💡 Quick Tips
        </h4>
        <ul className="text-xs text-gray-600 space-y-1">
          <li>• Adjust sliders to match target parameters</li>
          <li>• Watch image brightness/contrast change</li>
          <li>• Submit when ready to get your score</li>
        </ul>
      </div>
    </div>
  );
}
