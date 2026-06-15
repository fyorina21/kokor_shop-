import React from 'react';

interface Review {
  id: string;
  name: string;
  role: string;
  rating: number;
  testimonial: string;
  avatarUrl: string;
}

export const ReviewsSection: React.FC = () => {
  const reviews: Review[] = [
    {
      id: 'rev-1',
      name: 'Selam Tadesse',
      role: 'Verified customer',
      rating: 5,
      testimonial: '"The best kokor I\'ve ever tasted. Reminds me of my grandmother\'s kitchen."',
      avatarUrl: '/image_a07adc.png'
    },
    {
      id: 'rev-2',
      name: 'Daniel Bekele',
      role: 'Verified customer',
      rating: 5,
      testimonial: '"Perfect with afternoon tea. Crisp outside, soft inside — always fresh."',
      avatarUrl: '/image_a07adc.png'
    },
    {
      id: 'rev-3',
      name: 'Hanna Girma',
      role: 'Verified customer',
      rating: 5,
      testimonial: '"Fresh and delicious every time. Their family pack is a household favorite."',
      avatarUrl: '/image_a07adc.png'
    }
  ];

  return (
    <section id="reviews" className="bg-[#FDFBF7] py-16 md:py-24 px-6 md:px-16 text-[#2C1B11]">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* --- Section Headers --- */}
        <div className="text-center space-y-2">
          <span className="text-[#8B7355] text-[11px] font-bold tracking-[0.25em] uppercase block">
            Reviews
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-normal text-[#3E2723]">
            What Our Customers Say
          </h2>
        </div>

        {/* --- Responsive 3-Column Grid Layout --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto pt-4">
          {reviews.map((review) => (
            <div 
              key={review.id}
              className="bg-[#FFFDF9] border border-neutral-100/60 rounded-3xl p-6 md:p-8 shadow-[0_10px_30px_rgba(0,0,0,0.02)] flex flex-col justify-between space-y-6 hover:translate-y-[-4px] transition-transform duration-300"
            >
              <div className="space-y-4">
                {/* Five Star SVG Grid Row */}
                <div className="flex items-center space-x-1 text-[#EAA123]">
                  {[...Array(review.rating)].map((_, i) => (
                    <svg 
                      key={i} 
                      xmlns="http://www.w3.org/2000/svg" 
                      viewBox="0 0 24 24" 
                      fill="currentColor" 
                      className="w-4 h-4"
                    >
                      <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z" clipRule="evenodd" />
                    </svg>
                  ))}
                </div>

                {/* Testimonial Quote */}
                <p className="font-serif italic text-[#3E2723] text-base md:text-lg leading-relaxed font-light">
                  {review.testimonial}
                </p>
              </div>

              {/* Profile Avatar / Identity Row */}
              <div className="flex items-center space-x-3 pt-2">
                <div className="w-10 h-10 rounded-full overflow-hidden bg-neutral-200 border border-amber-100 shadow-inner flex items-center justify-center">
                  <div className="w-full h-full bg-[#5D4037] text-white flex items-center justify-center font-bold text-xs">
                    {review.name.charAt(0)}
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-[#3E2723] tracking-wide leading-tight">
                    {review.name}
                  </h4>
                  <span className="text-[11px] text-gray-400 font-normal">
                    {review.role}
                  </span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ReviewsSection;