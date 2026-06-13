import React from 'react'
import { Timeline } from '../ui/timeline'

const EventSchedule = () => {
    const data = [
        {
            title: "2:00 PM",
            content: (
                <div className="flex flex-col gap-6">
                    <div className="flex flex-col gap-2">
                        <h4 className="font-secondary text-3xl md:text-5xl text-primary">
                            Guests Arrival
                        </h4>
                        <div className="w-16 h-0.5 bg-primary/30 my-2" />
                        <p className="font-tertiary2 text-gray-600 leading-relaxed text-base md:text-lg">
                            Welcome to our big day! As you arrive at the venue, take a moment to enjoy the beautiful surroundings and find your seat. Soft music will be playing as we prepare for the ceremony.
                        </p>
                    </div>

                    <div className="relative group max-w-2xl">
                        <div className="absolute -inset-2 md:-inset-4 border border-primary/20 rounded-2xl rotate-2 md:rotate-3 transition-transform duration-500 group-hover:rotate-0" />
                        <div className="relative aspect-video overflow-hidden rounded-2xl shadow-xl border-[6px] md:border-8 border-white mt-4">
                            <img
                                src="/images/arrival.jpeg"
                                alt="Reception venue"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-colors duration-500" />
                        </div>
                    </div>
                    <div className='mt-2'>
                        <span className='text-primary opacity-20 text-4xl'>❦</span>
                    </div>
                </div>
            ),
        },
        {
            title: "3:00 PM",
            content: (
                <div className="flex flex-col gap-6">
                    <div className="flex flex-col gap-2">
                        <h4 className="font-secondary text-3xl md:text-5xl text-primary">
                            The Ceremony
                        </h4>
                        <div className="w-16 h-0.5 bg-primary/30 my-2" />
                        <p className="font-tertiary2 text-gray-600 leading-relaxed text-base md:text-lg">
                            The main event! Join us as we exchange our vows and rings. This is the moment we've been waiting for, and we're so happy to share it with all of you.
                        </p>
                    </div>

                    <div className="relative group max-w-2xl">
                        <div className="absolute -inset-2 md:-inset-4 border border-primary/20 rounded-2xl rotate-2 md:rotate-3 transition-transform duration-500 group-hover:rotate-0" />
                        <div className="relative aspect-video overflow-hidden rounded-2xl shadow-xl border-[6px] md:border-8 border-white mt-4">
                            <img
                                src="/images/ceremony.jpg"
                                alt="Wedding Ceremony"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-colors duration-500" />
                        </div>
                    </div>
                    <div className='mt-2'>
                        <span className='text-primary opacity-20 text-4xl'>❦</span>
                    </div>
                </div>
            ),
        },
        {
            title: "4:00 PM",
            content: (
                <div className="flex flex-col gap-6">
                    <div className="flex flex-col gap-2">
                        <h4 className="font-secondary text-3xl md:text-5xl text-primary">
                            Refreshments & Appetizers
                        </h4>
                        <div className="w-16 h-0.5 bg-primary/30 my-2" />
                        <p className="font-tertiary2 text-gray-600 leading-relaxed text-base md:text-lg">
                            Time for some light bites! Enjoy a selection of curated appetizers and refreshing beverages as we transition into the celebration.
                        </p>
                    </div>

                    <div className="relative group max-w-2xl">
                        <div className="absolute -inset-2 md:-inset-4 border border-primary/20 rounded-2xl rotate-2 md:rotate-3 transition-transform duration-500 group-hover:rotate-0" />
                        <div className="relative aspect-video overflow-hidden rounded-2xl shadow-xl border-[6px] md:border-8 border-white mt-4">
                            <img
                                src="/images/food.jpg"
                                alt="Wedding Refreshments"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-colors duration-500" />
                        </div>
                    </div>
                    <div className='mt-2'>
                        <span className='text-primary opacity-20 text-4xl'>❦</span>
                    </div>
                </div>
            ),
        },
        {
            title: "5:00 PM",
            content: (
                <div className="flex flex-col gap-6">
                    <div className="flex flex-col gap-2">
                        <h4 className="font-secondary text-3xl md:text-5xl text-primary">
                            Cocktail Hour & Mingling
                        </h4>
                        <div className="w-16 h-0.5 bg-primary/30 my-2" />
                        <p className="font-tertiary2 text-gray-600 leading-relaxed text-base md:text-lg">
                            Mix and mingle! This is the perfect time to catch up with old friends and make new ones. We'll be taking some photos during this time, so feel free to explore the garden.
                        </p>
                    </div>

                    <div className="relative group max-w-2xl">
                        <div className="absolute -inset-2 md:-inset-4 border border-primary/20 rounded-2xl rotate-2 md:rotate-3 transition-transform duration-500 group-hover:rotate-0" />
                        <div className="relative aspect-video overflow-hidden rounded-2xl shadow-xl border-[6px] md:border-8 border-white mt-4">
                            <img
                                src="/images/social.png"
                                alt="Guests Mingling"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-colors duration-500" />
                        </div>
                    </div>
                    <div className='mt-2'>
                        <span className='text-primary opacity-20 text-4xl'>❦</span>
                    </div>
                </div>
            ),
        },
        {
            title: "6:30 PM",
            content: (
                <div className="flex flex-col gap-6">
                    <div className="flex flex-col gap-2">
                        <h4 className="font-secondary text-3xl md:text-5xl text-primary">
                            Dinner Service
                        </h4>
                        <div className="w-16 h-0.5 bg-primary/30 my-2" />
                        <p className="font-tertiary2 text-gray-600 leading-relaxed text-base md:text-lg">
                            A delicious multi-course dinner will be served. We've worked with our chefs to create a menu that reflects our favorite flavors. Sit back, relax, and enjoy the meal!
                        </p>
                    </div>

                    <div className="relative group max-w-2xl">
                        <div className="absolute -inset-2 md:-inset-4 border border-primary/20 rounded-2xl rotate-2 md:rotate-3 transition-transform duration-500 group-hover:rotate-0" />
                        <div className="relative aspect-video overflow-hidden rounded-2xl shadow-xl border-[6px] md:border-8 border-white mt-4">
                            <img
                                src="/images/dinner.jpg"
                                alt="Wedding Dinner"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-colors duration-500" />
                        </div>
                    </div>
                    <div className='mt-2'>
                        <span className='text-primary opacity-20 text-4xl'>❦</span>
                    </div>
                </div>
            ),
        },
        {
            title: "8:30 PM",
            content: (
                <div className="flex flex-col gap-6">
                    <div className="flex flex-col gap-2">
                        <h4 className="font-secondary text-3xl md:text-5xl text-primary">
                            Party & Dancing
                        </h4>
                        <div className="w-16 h-0.5 bg-primary/30 my-2" />
                        <p className="font-tertiary2 text-gray-600 leading-relaxed text-base md:text-lg">
                            Let the festivities begin! The dance floor is officially open. We'll have games, music, and plenty of dancing to keep the energy high all night long.
                        </p>
                    </div>

                    <div className="relative group max-w-2xl">
                        <div className="absolute -inset-2 md:-inset-4 border border-primary/20 rounded-2xl rotate-2 md:rotate-3 transition-transform duration-500 group-hover:rotate-0" />
                        <div className="relative aspect-video overflow-hidden rounded-2xl shadow-xl border-[6px] md:border-8 border-white mt-4">
                            <img
                                src="/images/party.jpg"
                                alt="Dancing and Games"
                                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-colors duration-500" />
                        </div>
                    </div>
                    <div className='mt-2'>
                        <span className='text-primary opacity-20 text-4xl'>❦</span>
                    </div>
                </div>
            ),
        },
    ];

    return (
        <section id="schedule" className="w-full pt-20 pb-10 px-5 md:px-10 bg-[#FFF4E6] flex flex-col items-center gap-10 overflow-hidden">
            <Timeline
                data={data}
                title="Our Wedding Schedule"
                description="Join us for a day filled with love, laughter, and celebration. Here's what we have planned for our special day."
            />
        </section>
    )
}

export default EventSchedule