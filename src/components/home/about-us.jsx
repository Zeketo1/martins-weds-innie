import React from 'react'

const AboutUs = () => {
    return (
        <section id="about" className='w-full py-24 px-5 md:px-10 bg-[#FFF4E6] flex flex-col items-center gap-16 relative overflow-hidden'>
            {/* Background Decoration */}
            <img className='absolute top-0 opacity-30 w-full pointer-events-none' src="/images/line.png" alt="" />

            <div className='text-center flex flex-col items-center gap-3 z-10'>
                <h3 className='font-primary text-5xl md:text-7xl text-primary animate-in fade-in slide-in-from-bottom-4 duration-1000'>
                    The Happy Couple
                </h3>
                <div className='w-24 h-1 bg-primary/20 rounded-full' />
                <p className='font-tertiary2 text-lg text-gray-600 max-w-2xl mt-2'>
                    A journey of love that began with a smile and has grown into a lifetime of shared dreams and beautiful moments.
                </p>
            </div>

            <div className='grid md:grid-cols-2 gap-16 md:gap-32 w-full max-w-5xl z-10'>
                {/* Bride Section */}
                <div className='flex flex-col items-center text-center gap-6 group'>
                    <div className='relative'>
                        {/* Decorative Arch Frames */}
                        <div className='absolute -inset-4 border border-primary/30 rounded-t-full -z-10 transition-transform duration-500 group-hover:scale-105' />
                        <div className='absolute -inset-2 border-2 border-primary/10 rounded-t-full -z-10 transition-transform duration-700 group-hover:scale-110' />

                        <div className='w-[280px] h-[380px] md:w-[320px] md:h-[420px] rounded-t-full overflow-hidden border-[10px] border-white shadow-2xl relative'>
                            <img
                                className='w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110'
                                src="/images/bride.jpg"
                                alt="Innie - The Bride"
                            />
                            <div className='absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-500' />
                        </div>

                        {/* Floral Accent */}
                        <img className='absolute -bottom-6 rotate-180 -right-[34px] w-32 h-28 object-contain' src="/images/flower2.png" alt="" />
                    </div>

                    <div className='flex flex-col gap-2 mt-4'>
                        <h4 className='font-secondary text-5xl text-primary'>Innie</h4>
                        <p className='font-primary text-2xl text-gray-500'>The Bride</p>
                        <p className='font-tertiary2 text-gray-600 leading-relaxed max-w-xs mt-2'>
                            "I found the one my soul loves. I can't wait to start this beautiful adventure with my best friend."
                        </p>
                    </div>
                </div>

                {/* Groom Section */}
                <div className='flex flex-col items-center text-center gap-6 group md:mt-20'>
                    <div className='relative'>
                        {/* Decorative Arch Frames */}
                        <div className='absolute -inset-4 border border-primary/30 rounded-t-full -z-10 transition-transform duration-500 group-hover:scale-105' />
                        <div className='absolute -inset-2 border-2 border-primary/10 rounded-t-full -z-10 transition-transform duration-700 group-hover:scale-110' />

                        <div className='w-[280px] h-[380px] md:w-[320px] md:h-[420px] rounded-t-full overflow-hidden border-[10px] border-white shadow-2xl relative'>
                            <img
                                className='w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110'
                                src="/images/groom.jpg"
                                alt="Martins - The Groom"
                            />
                            <div className='absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-500' />
                        </div>

                        {/* Floral Accent */}
                        <img className='absolute -top-10 -right-10 w-28 h-28 object-contain rotate-180' src="/images/flower3.png" alt="" />
                    </div>

                    <div className='flex flex-col gap-2 mt-4'>
                        <h4 className='font-secondary text-5xl text-primary'>Martins</h4>
                        <p className='font-primary text-2xl text-gray-500'>The Groom</p>
                        <p className='font-tertiary2 text-gray-600 leading-relaxed max-w-xs mt-2'>
                            "Choosing her was the easiest decision I ever made. Every day since then has been a blessing."
                        </p>
                    </div>
                </div>
            </div>

            {/* Bottom Accent */}
            <div className='flex items-center gap-4 text-primary opacity-30 mt-12'>
                <div className='h-[1px] w-24 bg-current shadow-[0_0_10px_rgba(128,0,32,0.5)]' />
                <span className='text-3xl'>❦</span>
                <div className='h-[1px] w-24 bg-current shadow-[0_0_10px_rgba(128,0,32,0.5)]' />
            </div>
        </section>

    )
}

export default AboutUs
