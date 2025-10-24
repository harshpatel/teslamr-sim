"use client";

interface MRIViewerProps {
  caseId: string;
  tr: number;
  te: number;
  flipAngle: number;
}

export default function MRIViewer({ caseId, tr, te, flipAngle }: MRIViewerProps) {
  // Calculate image filters based on parameters
  const brightness = 100 - (tr / 1000) * 10;
  const contrast = 100 + te / 10;
  
  const imageStyle: React.CSSProperties = {
    filter: `brightness(${brightness}%) contrast(${contrast}%)`,
    transition: "filter 0.3s ease",
  };

  // Determine modality from caseId
  const modality = caseId.includes('t1') ? 't1' : caseId.includes('t2') ? 't2' : 'pd';

  const views = [
    { name: 'Axial', path: `/phantoms/brain_${modality}_axial.png` },
    { name: 'Coronal', path: `/phantoms/brain_${modality}_coronal.png` },
    { name: 'Sagittal', path: `/phantoms/brain_${modality}_sagittal.png` },
  ];

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-xl font-bold text-gray-900 mb-4">MRI Viewer</h2>
      
      {/* Three images side-by-side */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {views.map((view) => (
          <div key={view.name} className="flex flex-col">
            <div className="bg-black rounded-lg overflow-hidden aspect-square flex items-center justify-center">
              <img
                src={view.path}
                alt={view.name}
                style={imageStyle}
                className="w-full h-full object-contain"
              />
            </div>
            <p className="text-center text-sm font-medium text-gray-700 mt-2">
              {view.name}
            </p>
          </div>
        ))}
      </div>

      {/* Current filter values display */}
      <div className="mt-4 p-3 bg-gray-50 rounded-lg">
        <div className="grid grid-cols-3 gap-4 text-sm text-gray-600">
          <div>
            <span className="font-medium">Brightness:</span> {brightness.toFixed(1)}%
          </div>
          <div>
            <span className="font-medium">Contrast:</span> {contrast.toFixed(1)}%
          </div>
          <div>
            <span className="font-medium">Flip Angle:</span> {flipAngle}°
          </div>
        </div>
      </div>
    </div>
  );
}
