import React from 'react';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="bg-[#FDFBF7] py-16 md:py-24 px-6 md:px-16 text-[#2C1B11]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* --- Left Column: Images & Badge Layout (5 cols) --- */}
        <div className="lg:col-span-5 relative flex flex-col items-center lg:items-start">
          <div className="relative w-full max-w-md lg:max-w-none">
            {/* Main Portrait Image */}
            <img 
              src="/about-kokor.jpg" 
              alt="Traditional Ethiopian cooking and baking preparation" 
              className="w-full rounded-3xl object-cover shadow-xl aspect-[4/5]"
            />

            
          </div>
        </div>

        {/* --- Right Column: Text & Content Story Area (7 cols) --- */}
        <div className="lg:col-span-7 space-y-6">
          {/* Section Subtitle Tag */}
          <span className="text-[#8B7355] text-xs font-bold tracking-[0.2em] uppercase block">
            Our Story
          </span>
          
          {/* Section Main Title */}
          <h2 className="font-serif text-4xl md:text-5xl font-normal text-[#3E2723] leading-tight">
            About Kokor House
          </h2>

          {/* Core Body Paragraphs */}
          <div className="space-y-4 text-[#5D4037] text-base md:text-lg leading-relaxed font-light">
            <p>
              Kokor is a beloved Ethiopian snack — small, golden bites of lightly fried dough that 
              have warmed kitchens for generations. In Ethiopia, kokor is never just a snack; it is a 
              ritual shared over freshly brewed tea or <em>jebena</em> coffee, a gentle pause in a busy day.
            </p>
            <p>
              At Kokor House, we make every batch by hand each morning, using the same recipe our family 
              has shared for three generations. No shortcuts, no preservatives — just warm hospitality 
              you can taste.
            </p>
          </div>

          {/* Highlighted Mission Blockquote Box */}
          <div className="bg-[#FAF4EB] border-l-4 border-[#A0522D] p-6 rounded-r-2xl mt-8 shadow-sm max-w-xl">
            <p className="font-serif italic text-lg md:text-xl text-[#3E2723] leading-relaxed">
              "To bring the warmth of an Ethiopian kitchen to every cup of tea."
            </p>
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#8B7355] block mt-3">
              Our Mission
            </span>
          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutSection;