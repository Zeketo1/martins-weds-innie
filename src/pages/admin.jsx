import React, { useState, useRef } from 'react'
import { authApi } from '@/lib/api'
import { useMutation } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import { RiLoader2Fill } from "react-icons/ri";
import { GiBigDiamondRing, GiFlowerPot } from "react-icons/gi";
import { motion, AnimatePresence } from "motion/react"
import { useAuth } from '@/context/auth-context'
import Navbar from '@/components/common/navbar';
import Footer from '@/components/common/footer';

const PIN_LENGTH = 6;

const Admin = () => {
    const [email, setEmail] = useState("")
    const [name, setName] = useState("")
    const [pinValues, setPinValues] = useState(Array(PIN_LENGTH).fill(""))
    const pinRefs = useRef([])

    const { mutate: addInviteMutation, isPending } = useMutation({
        mutationFn: (pincode) => authApi.addInvite({ email, name, pincode }),
        onSuccess: () => {
            toast.success("Invite added successfully!")
            setEmail("")
            setName("")
            setPinValues(Array(PIN_LENGTH).fill(""))
            pinRefs.current[0]?.focus()
        },
        onError: (error) => {
            toast.error(error.response?.data?.message || "Failed to add invite")
        }
    })

    const handlePinChange = (index) => (e) => {
        const value = e.target.value;
        if (isNaN(value)) return;

        const newPinValues = [...pinValues];
        newPinValues[index] = value.substring(value.length - 1);
        setPinValues(newPinValues);

        if (value && index < PIN_LENGTH - 1) {
            pinRefs.current[index + 1].focus();
        }
    };

    const handlePinKeyDown = (index) => (e) => {
        if (e.key === "Backspace" && !pinValues[index] && index > 0) {
            pinRefs.current[index - 1].focus();
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!email || !name) return toast.error("Please fill in email and name")
        const pincode = pinValues.join("")
        if (pincode.length !== PIN_LENGTH) return toast.error(`Please enter ${PIN_LENGTH}-digit pin`)
        addInviteMutation(pincode)
    }

    return (
        <div className="w-full min-h-screen flex flex-col">
            <Navbar />

            <main className="flex-1 flex items-center justify-center pt-20 md:py-20 relative overflow-hidden">
                {/* Decorative Elements */}
                <img
                    src="/images/flower.png"
                    alt=""
                    className="absolute -top-20 -right-20 w-80 h-80 opacity-20 pointer-events-none"
                />
                <img
                    src="/images/flower3.png"
                    alt=""
                    className="hidden lg:block absolute -bottom-20 -left-20 w-80 h-80 opacity-20 pointer-events-none"
                />

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-full max-w-lg bg-white/70 backdrop-blur-md md:rounded-2xl border border-primary/10 p-3 py-8 md:p-12 shadow-2xl relative z-10"
                >
                    <div className="flex flex-col items-center gap-2 mb-8 text-center">
                        <div className="w-16 h-16 bg-primary/5 rounded-full flex items-center justify-center text-primary mb-2">
                            <GiBigDiamondRing size={32} />
                        </div>
                        <h1 className="font-secondary text-4xl text-primary">Admin Access</h1>
                        <p className="font-tertiary2 text-gray-500 text-sm">Add a new guest to the wedding list</p>
                    </div>

                    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-bold text-primary/80 ml-1">Guest Name</label>
                            <input
                                className="bg-white/50 backdrop-blur-sm border border-primary/20 rounded-2xl px-5 py-4 outline-none focus:border-primary transition-all font-tertiary2"
                                placeholder="Full Name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </div>

                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-bold text-primary/80 ml-1">Guest Email</label>
                            <input
                                className="bg-white/50 backdrop-blur-sm border border-primary/20 rounded-2xl px-5 py-4 outline-none focus:border-primary transition-all font-tertiary2"
                                placeholder="email@example.com"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div className="flex flex-col gap-3">
                            <label className="text-sm font-bold text-primary/80 text-center">Admin Secret Pin</label>
                            <div className="flex gap-x-2 justify-between w-full">
                                {Array.from({ length: PIN_LENGTH }).map((_, index) => (
                                    <input
                                        key={index}
                                        className="w-[45px] h-[55px] md:w-[60px] md:h-[70px] rounded-xl border border-primary/20 bg-white/50 backdrop-blur-sm text-xl focus:border-primary focus:ring-1 focus:ring-primary/20 outline-none font-bold text-center transition-all"
                                        inputMode="numeric"
                                        type="password"
                                        maxLength={1}
                                        value={pinValues[index]}
                                        onChange={handlePinChange(index)}
                                        onKeyDown={handlePinKeyDown(index)}
                                        ref={(el) => (pinRefs.current[index] = el)}
                                    />
                                ))}
                            </div>
                        </div>

                        <button
                            disabled={isPending}
                            type="submit"
                            className="w-full bg-primary text-white py-4 rounded-lg font-bold text-base hover:bg-primary/90 transition-all active:scale-[0.98] shadow-lg shadow-primary/20 mt-4 flex items-center justify-center gap-2"
                        >
                            {isPending ? (
                                <>
                                    <RiLoader2Fill className="animate-spin text-xl" />
                                    <span>Adding Invite...</span>
                                </>
                            ) : (
                                "Add to Guest List"
                            )}
                        </button>
                    </form>
                </motion.div>
            </main>

            <Footer />
        </div>
    )
}

export default Admin
