import React from 'react'
import { FaGraduationCap, FaGift, FaBed, FaUniversity, FaStripe, FaMale } from "react-icons/fa";
import { PiDressThin, PiGiftThin, PiBedThin, PiBankThin, PiCreditCardThin } from "react-icons/pi";

const WeddingGuide = () => {
    const sections = [
        {
            id: "dress-code",
            title: "Dress Code",
            icon: <PiDressThin className="text-4xl text-primary" />,
            content: (
                <div className="flex flex-col gap-4">
                    <p className="font-tertiary2 text-gray-600 leading-relaxed">
                        We are so excited to see everyone looking their best! For our special day, we request our guests to dress in our theme colors:
                    </p>

                    <div className="flex flex-col gap-4 p-5 bg-white rounded-2xl border border-primary/10 shadow-sm mt-2">
                        <div className="flex items-center gap-4">
                            {/* <span className="text-2xl">🤵</span> */}
                            <FaMale className="text-2xl text-primary/60" />
                            <div className="flex flex-col">
                                <span className="font-secondary text-xl text-primary/80">Gentlemen</span>
                                <span className="text-sm text-gray-500">Red or Purple Tuxedos</span>
                            </div>
                        </div>

                        <div className="w-full h-px bg-primary/5" />

                        <div className="flex items-center gap-4">
                            {/* <span className="text-2xl">💃</span> */}
                            <PiDressThin className="text-2xl text-primary/60" />
                            <div className="flex flex-col">
                                <span className="font-secondary text-xl text-primary/80">Ladies</span>
                                <span className="text-sm text-gray-500">Red or Purple Dresses</span>
                            </div>
                        </div>
                    </div>
                </div>
            )
        },
        {
            id: "wedding-gifts",
            title: "Wedding Gifts",
            icon: <PiGiftThin className="text-4xl text-primary" />,
            content: (
                <div className="flex flex-col gap-6">
                    <p className="font-tertiary2 text-gray-600 leading-relaxed">
                        Your presence at our wedding is the greatest gift of all. However, if you wish to honor us with a gift, we kindly request <span className="text-primary font-medium">monetary contributions only</span>. We are unable to accept physical gifts due to travel and logistics.
                    </p>

                    <div className="flex flex-col gap-3 p-5 bg-white rounded-2xl border border-primary/10 shadow-sm">
                        <div className="flex items-center gap-3">
                            <PiBankThin className="text-xl text-primary/60" />
                            <h5 className="font-secondary text-lg text-primary/80">Bank Transfer</h5>
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-sm">
                            <span className="text-gray-400">Account Name:</span>
                            <span className="font-medium text-gray-700 underline decoration-primary/20 decoration-dotted">TBA</span>
                            <span className="text-gray-400">Sort Code:</span>
                            <span className="font-medium text-gray-700 underline decoration-primary/20 decoration-dotted">TBA</span>
                            <span className="text-gray-400">Account No:</span>
                            <span className="font-medium text-gray-700 underline decoration-primary/20 decoration-dotted">TBA</span>
                        </div>
                    </div>

                    <div className="flex flex-col gap-3 p-5 bg-white rounded-2xl border border-primary/10 shadow-sm">
                        <div className="flex items-center gap-3">
                            <PiCreditCardThin className="text-xl text-primary/60" />
                            <h5 className="font-secondary text-lg text-primary/80">Online Payment</h5>
                        </div>
                        <p className="text-xs text-gray-500 mb-1">Recommended for our wonderful non-UK guests.</p>
                        <button className="flex items-center justify-center gap-2 w-full py-3 bg-primary text-white rounded-full font-bold text-sm hover:bg-primary/90 transition-all active:scale-95 shadow-lg shadow-primary/10">
                            <FaStripe className="text-lg" />
                            <span>Contribute via Stripe</span>
                        </button>
                    </div>
                </div>
            )
        },
        {
            id: "accommodation",
            title: "Accommodation",
            icon: <PiBedThin className="text-4xl text-primary" />,
            content: (
                <div className="flex flex-col gap-4">
                    <p className="font-tertiary2 text-gray-600 leading-relaxed">
                        For your convenience, we have secured on-site accommodation at the venue. There are approximately <span className="text-primary font-medium">60 luxury rooms</span> available, which is enough to host the majority of our guests.
                    </p>
                    <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border-4 border-white shadow-md mt-2">
                        <img
                            src="/images/hall.jpg" // Using an existing venue image as placeholder
                            alt="Room preview"
                            className="w-full h-full object-cover opacity-80"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent p-4 flex items-end">
                            <span className="text-white text-xs font-secondary">Subject to availability</span>
                        </div>
                    </div>
                    <p className="text-sm text-gray-500 italic">
                        Booking details and group codes will be provided closer to the date.
                    </p>
                </div>
            )
        }
    ]

    return (
        <section id="services" className="w-full py-24 px-5 md:px-10 flex flex-col items-center gap-20 overflow-hidden relative">
            {/* Background Decorations */}
            <img src="/images/flower5.png" alt="" className="absolute top-20 -left-20 w-auto h-64 opacity-[0.03] pointer-events-none -rotate-12" />
            <img src="/images/flower6.png" alt="" className="absolute bottom-20 -right-20 w-auto h-64 opacity-[0.03] pointer-events-none rotate-12" />

            {/* Header */}
            <div className='text-center flex flex-col items-center gap-4 z-10'>
                <h3 className='font-primary text-5xl md:text-7xl text-primary'>
                    Guest Information
                </h3>
                <div className='w-24 h-1 bg-primary/20 rounded-full' />
                <p className='font-tertiary2 text-lg text-gray-600 max-w-2xl mt-2'>
                    Everything you need to know as you prepare to celebrate with us. We've tried to make things as simple as possible.
                </p>
            </div>

            {/* Information Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 w-full max-w-7xl">
                {sections.map((section, index) => (
                    <div
                        key={index}
                        className="flex flex-col gap-6 p-8 md:p-10 rounded-2xl bg-[#FFF4E6]/40 border border-primary/5 hover:bg-[#FFF4E6]/60 transition-all duration-500 group shadow-sm hover:shadow-xl hover:shadow-primary/5 relative overflow-hidden"
                    >
                        {/* Decorative background element */}
                        <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-colors" />

                        <div className="flex items-center gap-5">
                            <div className="w-16 h-16 flex items-center justify-center rounded-2xl shadow-sm border border-primary/10 group-hover:scale-110 transition-transform duration-500">
                                {section.icon}
                            </div>
                            <h4 className="font-secondary text-3xl md:text-3xl text-primary">{section.title}</h4>
                        </div>

                        <div className="w-full h-px bg-gradient-to-r from-primary/20 to-transparent mb-2" />

                        <div className="flex-1">
                            {section.content}
                        </div>

                        {/* Bottom Decoration for each card */}
                        <div className="flex justify-end opacity-20 mt-4 group-hover:opacity-40 transition-opacity">
                            <img src="/images/flower2.png" alt="" className="w-10 h-10 object-contain" />
                        </div>
                    </div>
                ))}
            </div>

            {/* Final Decoration */}
            <div className="flex items-center gap-6 opacity-30 mt-10">
                <div className="w-32 h-px bg-primary/20" />
                <img src="/images/flower.png" alt="" className="w-12 h-12 object-contain" />
                <span className="text-primary text-2xl">❦</span>
                <img src="/images/flower3.png" alt="" className="w-12 h-12 object-contain" />
                <div className="w-32 h-px bg-primary/20" />
            </div>
        </section>
    )
}

export default WeddingGuide