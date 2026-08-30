export function Marquee() {
  const techs = [
    "NEXT.JS", "REACT", "TYPESCRIPT", "NODE.JS", "EXPRESS", 
    "MONGODB", "POSTGRESQL", "TAILWIND CSS", "PRISMA"
  ];
  
  // Create a large enough array for smooth infinite scrolling
  const scrollItems = [...techs, ...techs, ...techs, ...techs];
  
  return (
    <div className="w-full overflow-hidden flex">
      <div className="animate-marquee whitespace-nowrap flex items-center font-bold text-secondary/80 tracking-widest text-sm">
        {scrollItems.map((tech, i) => (
          <div key={i} className="flex items-center">
            <span className="px-8">{tech}</span>
            <span className="text-black/15 text-lg">✦</span>
          </div>
        ))}
      </div>
    </div>
  );
}
