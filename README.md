# TeslaMR Simulator

An interactive MRI simulator built with Next.js 15 for learning and practicing MRI parameter optimization.

## Features

- 🧠 **Real Brain MRI Data** - Uses BrainWeb phantoms (T1, T2, PD)
- 🎚️ **Interactive Controls** - Adjust TR, TE, and Flip Angle parameters
- 📊 **Multiple Views** - View axial, coronal, and sagittal slices
- 📚 **Case Library** - Practice with different MRI cases
- 🎯 **Educational** - Real-time feedback on parameter choices

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Images**: Next.js Image optimization
- **Data**: BrainWeb MRI phantoms

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Project Structure

```
teslamr-sim/
├── app/
│   ├── dashboard/          # Case selection page
│   ├── simulator/          # Main simulator interface
│   ├── layout.tsx          # Root layout with Navbar
│   └── globals.css         # Global styles + Tailwind config
├── components/
│   ├── Navbar.tsx          # Navigation header
│   ├── MRIViewer.tsx       # Image viewer component
│   └── ParameterSliders.tsx # Parameter controls
└── public/
    └── phantoms/           # Brain MRI PNG slices
```

## Pages

### Dashboard (`/dashboard`)
- Browse available MRI cases
- Select difficulty level (beginner/intermediate/advanced)
- View case descriptions and modalities

### Simulator (`/simulator?caseId=...`)
- Interactive MRI parameter controls
- Real-time image viewing
- Parameter presets (T1/T2/PD-weighted)
- Contrast prediction feedback

## Components

### MRIViewer
Displays brain MRI slices with view selection (axial/coronal/sagittal).

```tsx
<MRIViewer modality="t1" />
```

### ParameterSliders
Interactive controls for MRI parameters with presets.

```tsx
<ParameterSliders onParametersChange={(params) => console.log(params)} />
```

### Navbar
Navigation bar with TeslaMR branding and page links.

## Customization

### Colors
The app uses TeslaMR blue (`#0A84FF`) as the primary accent color. Update in `app/globals.css`:

```css
--color-teslamr-blue: #0A84FF;
```

### Adding Cases
Edit `app/dashboard/page.tsx` to add new MRI cases:

```typescript
const mriCases: MRICase[] = [
  {
    id: "case-custom",
    title: "Custom Case",
    description: "Description",
    modality: "t1",
    difficulty: "beginner",
  },
  // ...
];
```

### Adding Images
Place MRI PNG slices in `public/phantoms/` following the naming convention:
- `brain_{modality}_{view}.png`
- Example: `brain_t1_axial.png`

## MRI Parameters

- **TR (Repetition Time)**: 100-5000 ms
- **TE (Echo Time)**: 10-200 ms
- **Flip Angle**: 10-180°

### Contrast Guidelines

- **T1-weighted**: Short TR (<1000ms) + Short TE (<30ms)
- **T2-weighted**: Long TR (>2000ms) + Long TE (>80ms)
- **PD-weighted**: Long TR (>1500ms) + Short TE (<50ms)

## Development

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

## License

MIT

## Credits

- Brain MRI data from BrainWeb (McGill University)
- Built with Next.js and React
- Designed for educational purposes
