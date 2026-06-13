import React from 'react'

const Story = () => {
    const stories = [
        {
            title: "How We Met",
            subtitle: "The Beginning of Forever",
            content: "They say the best things happen when you least expect them. For us, it was a simple introduction through mutual friends that sparked a conversation that never ended. What started as small talk blossomed into a friendship, and soon, we realized we had found something truly special in each other.",
            image: "/images/banner-img.jpg",
            imageAlt: "Martins and Innie first meeting",
            align: "left"
        },
        {
            title: "The Proposal",
            subtitle: "A Promise of Tomorrow",
            content: "With the sunset as our witness and the sound of the waves in the background, Martins asked the question that would change our lives forever. It was a moment of pure joy, simplified by the sincerity of his words and the promise of a lifetime spent together. Of course, Innie said yes!",
            image: "/images/groom.jpg", // Using groom image as placeholder or stylized
            imageAlt: "The proposal moment",
            align: "right"
        }
    ]

    return (
        <section id="story" className='w-full py-10 px-5 md:px-10 bg-[#FFF4E6] flex flex-col items-center gap-20 overflow-hidden'>
            <div className='text-center flex flex-col items-center gap-3 z-10'>
                <h3 className='font-primary text-5xl md:text-7xl text-primary'>
                    Our Love Story
                </h3>
                <div className='w-24 h-1 bg-primary/20 rounded-full' />
                <p className='font-tertiary2 text-lg text-gray-600 max-w-xl mt-2'>
                    Every love story is beautiful, but ours is our favorite. Here's a glimpse into the moments that brought us here.
                </p>
            </div>

            <div className='flex flex-col gap-32 w-full max-w-6xl'>
                {stories.map((item, index) => (
                    <div
                        key={index}
                        className={`flex flex-col ${item.align === 'right' ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-16 md:gap-20`}
                    >
                        {/* Image Column */}
                        <div className='w-full md:w-1/2 px-4 md:px-0'>
                            <div className='relative group'>
                                {/* Decorative Elements - Reduced rotation and inset for mobile */}
                                <div className='absolute -inset-2 md:-inset-4 border border-primary/20 rounded-2xl rotate-2 md:rotate-3 transition-transform duration-500 group-hover:rotate-0' />

                                <div className='relative aspect-square overflow-hidden rounded-2xl shadow-xl border-[6px] md:border-8 border-white'>
                                    <img
                                        src={item.image}
                                        alt={item.imageAlt}
                                        className='relative z-20 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105'
                                    />
                                    <div className='absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-colors duration-500' />
                                </div>

                                {/* Corner Accents - Responsive sizing and positioning */}
                                {item.align === 'left' ? (
                                    <img
                                        className='absolute -top-6 -left-6 md:-top-10 md:-left-10 w-24 h-auto md:w-32 object-contain drop-shadow-md'
                                        src="/images/flower4.png"
                                        alt=""
                                    />
                                ) : (
                                    <img
                                        className='absolute -top-6 -left-6 md:-top-10 md:-left-20 w-24 h-24 md:w-32 md:h-32 object-contain rotate-180 drop-shadow-md'
                                        src="/images/flower6.png"
                                        alt=""
                                    />
                                )}
                            </div>
                        </div>

                        {/* Text Column */}
                        <div className='w-full md:w-1/2 flex flex-col gap-4 text-center md:text-left px-2'>
                            <p className='font-primary text-2xl md:text-3xl text-primary/60'>{item.subtitle}</p>
                            <h4 className='font-secondary text-4xl md:text-5xl text-primary'>{item.title}</h4>
                            <div className='w-16 h-0.5 bg-primary/30 mx-auto md:mx-0 my-2' />
                            <p className='font-tertiary2 text-gray-600 leading-relaxed text-base md:text-lg'>
                                {item.content}
                            </p>
                            <div className='mt-4'>
                                <span className='text-primary opacity-20 text-4xl'>❦</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Story
