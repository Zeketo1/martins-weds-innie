import React from 'react'
import { FaCar } from "react-icons/fa";
import { PiChampagneThin } from "react-icons/pi";
import { GiField } from "react-icons/gi";

const VenueDetails = () => {
    const venuePhotos = [
        {
            title: "The Exterior",
            description: "A breathtaking view of our venue's grand entrance and lush gardens. The perfect backdrop for a summer celebration.",
            image: "/images/arrival.jpeg",
            alt: "Venue Exterior"
        },
        {
            title: "The Ceremony Hall",
            description: "Our intimate interior space where the vows will be exchanged. Flooded with natural light and romantic charm.",
            image: "/images/hall.jpg",
            alt: "Ceremony Interior"
        },
        {
            title: "The Dining Area",
            description: "A sophisticated space designed for our multi-course dinner. Warm lighting and elegant table settings await you.",
            image: "/images/dinner.jpg",
            alt: "Dining Hall"
        },
        {
            title: "Reception & Seating",
            description: "Our thoughtfully arranged seating areas encourage mingling and relaxation throughout the celebration.",
            image: "/images/social.png",
            alt: "Seating and Social Area"
        }
    ]

    return (
        <section id="venue" className="w-full py-20 px-5 md:px-10 flex flex-col items-center gap-16 overflow-hidden">
            {/* Header */}
            <div className='relative text-center flex flex-col items-center gap-4 z-10 w-full'>
                <h3 className='font-primary text-5xl md:text-7xl text-primary'>
                    The Venue
                </h3>
                <div className='w-24 h-1 bg-primary/20 rounded-full' />
                <p className='font-tertiary2 text-lg text-gray-600 max-w-2xl mt-2'>
                    We've chosen a location that captures the magic of our journey. Here's a glimpse of where we'll be celebrating our special day.
                </p>
                <div className="flex items-center gap-2 mt-2">
                    <img src="/images/flower2.png" alt="" className="w-8 h-8 object-contain opacity-40 rotate-180" />
                    <span className="font-secondary text-2xl text-primary/60">Royal Berkshire</span>
                    <img src="/images/flower2.png" alt="" className="w-8 h-8 object-contain opacity-40" />
                </div>
                <p className="font-tertiary2 text-gray-600 mt-1">
                    London Rd, Sunninghill, Ascot, Berks SL5 0PP
                </p>
                <img src="/images/chapel.png" alt="" className="absolute hidden md:block top-0 left-0 lg:left-20 opacity-50 w-auto h-32 object-cover" />
            </div>

            {/* Gallery Grid */}
            <div className='grid grid-cols-1 md:grid-cols-2 gap-12 w-full max-w-6xl'>
                {venuePhotos.map((item, index) => (
                    <div key={index} className='flex flex-col gap-6 group'>
                        <div className='relative'>
                            {/* Decorative Frame */}
                            <div className='absolute -inset-2 md:-inset-4 border border-primary/10 rounded-2xl rotate-1 group-hover:rotate-0 transition-transform duration-500' />

                            <div className='relative aspect-video overflow-hidden rounded-2xl shadow-lg border-[6px] border-white'>
                                <img
                                    src={item.image}
                                    alt={item.alt}
                                    className='w-full h-full object-cover transition-transform duration-700 group-hover:scale-105'
                                />
                                <div className='absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-500' />
                            </div>

                            {/* Floral Accents on corners */}
                            {/* {index % 2 === 0 ? (
                                <img src="/images/flower.png" alt="" className="absolute -bottom-6 -right-6 w-20 h-20 object-contain drop-shadow-sm opacity-80 group-hover:scale-110 transition-transform duration-500" />
                            ) : (
                                <img src="/images/flower3.png" alt="" className="absolute -top-6 -left-6 w-20 h-20 object-contain drop-shadow-sm opacity-80 group-hover:scale-110 transition-transform duration-500" />
                            )} */}
                        </div>

                        <div className='flex flex-col gap-2 px-2'>
                            <h4 className='font-secondary text-3xl text-primary'>{item.title}</h4>
                            <p className='font-tertiary2 text-gray-600 leading-relaxed'>
                                {item.description}
                            </p>
                            <div className='w-12 h-0.5 bg-primary/20 mt-2' />
                        </div>
                    </div>
                ))}
            </div>

            {/* Bottom Decoration */}
            <div className="w-full max-w-4xl flex items-center justify-center gap-8 py-10">
                <div className="flex-1 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
                <div className="flex items-center gap-4">
                    <img src="/images/flower4.png" alt="" className="w-12 h-12 object-contain opacity-30" />
                    <span className="text-primary/20 text-3xl">❦</span>
                    <img src="/images/flower4.png" alt="" className="w-12 h-12 object-contain opacity-30 flip-x" />
                </div>
                <div className="flex-1 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
            </div>

            {/* Arrival Expectations Column */}
            <div className="w-full max-w-4xl bg-[#FFF4E6]/50 rounded-3xl p-8 md:px-12 border border-primary/10 relative overflow-hidden text-center flex flex-col items-center gap-6">
                <img src="/images/flower.png" alt="" className="absolute -top-10 -right-10 w-40 h-40 object-contain opacity-10 pointer-events-none" />
                <img src="/images/flower3.png" alt="" className="absolute -bottom-10 -left-10 w-40 h-40 object-contain opacity-10 pointer-events-none" />

                <h4 className="font-secondary text-4xl text-primary">What to Expect</h4>
                <div className="w-16 h-1 bg-primary/20 rounded-full" />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full mt-4">
                    <div className="flex flex-col items-center gap-3">
                        {/* <span className="text-primary text-3xl">🚗</span> */}
                        <FaCar className="text-primary text-3xl" /> 
                        <h5 className="font-secondary text-xl text-primary/80">Parking</h5>
                        <p className="font-tertiary2 text-gray-600 text-sm">Ample parking is available on-site with valet service for your convenience.</p>
                    </div>
                    <div className="flex flex-col items-center gap-3">
                        {/* <span className="text-primary text-3xl">🥂</span> */}
                        <PiChampagneThin className="text-primary text-3xl" /> 
                        <h5 className="font-secondary text-xl text-primary/80">Welcome</h5>
                        <p className="font-tertiary2 text-gray-600 text-sm">You'll be greeted with refreshments as you find your way to the ceremony gardens.</p>
                    </div>
                    <div className="flex flex-col items-center gap-3">
                        {/* <span className="text-primary text-3xl">👗</span> */}
                        <GiField className="text-primary text-3xl" /> 
                        <h5 className="font-secondary text-xl text-primary/80">Setting</h5>
                        <p className="font-tertiary2 text-gray-600 text-sm">Most of our celebration is on stable terrain, but light grass walking may be required.</p>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default VenueDetails