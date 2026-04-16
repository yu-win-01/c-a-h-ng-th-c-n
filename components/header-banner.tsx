export default function HeaderBanner({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="relative bg-primary text-white overflow-hidden py-12 md:py-20">
      {/* Checkerboard pattern background */}
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: 'linear-gradient(45deg, transparent 48%, black 49%, black 51%, transparent 52%)',
        backgroundSize: '30px 30px',
      }}></div>
      
      {/* Diagonal stripe pattern */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 35px, white 35px, white 70px)',
      }}></div>

      <div className="relative z-10 max-w-6xl mx-auto px-8">
        <div className="border-4 border-dashed border-white rounded-lg p-8 text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white drop-shadow-lg" 
              style={{ textShadow: '3px 3px 0px rgba(0,0,0,0.3)', fontFamily: 'Courier Prime, monospace' }}>
            {title}
          </h1>
          {subtitle && (
            <p className="text-xl md:text-2xl mt-4 text-white" style={{ fontFamily: 'Courier Prime, monospace' }}>
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
