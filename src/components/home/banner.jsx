import { authApi } from '@/lib/api'
import { useMutation } from '@tanstack/react-query'
import React, { useState, useRef, useEffect } from 'react'
import toast from 'react-hot-toast'
import { RiLoader2Fill } from "react-icons/ri";
import { motion, AnimatePresence } from "motion/react"
import NotInvitedDialog from './not-invited-dialog';
import AttendingDialog from './attending-dialog';
import { useAuth } from '@/context/auth-context'

const OTP_INPUT_LENGTH = 6;

const Banner = () => {
    const [email, setEmail] = useState("")
    const [step, setStep] = useState("email") // "email" or "otp"
    const [otpValues, setOtpValues] = useState(Array(OTP_INPUT_LENGTH).fill(""))
    const otpRefs = useRef([])
    const [cooldown, setCooldown] = useState(0)

    // Not invited dialog state
    const [isNotInvitedOpen, setIsNotInvitedOpen] = useState(false)
    const [notInvitedMessage, setNotInvitedMessage] = useState("")
    const [isAttendingDialogOpen, setIsAttendingDialogOpen] = useState(false)
    const { userInfo, login, logout } = useAuth()

    // Login Mutation
    const { mutate: loginMutation, isPending: loginPending } = useMutation({
        mutationFn: () => authApi.login(email),
        onSuccess: (data) => {
            const message = data.data.message;

            // Check if the user is not on the guest list
            // Assuming the backend returns success but indicates not on list
            if (message.toLowerCase().includes("not on") || message.toLowerCase().includes("not invited") || !data.data.otpRequired) {
                setNotInvitedMessage(message)
                setIsNotInvitedOpen(true)
            } else {
                toast.success(message)
                setStep("otp")
                setCooldown(60) // 1 minute cooldown
            }
        },
        onError: (error) => {
            const errorMessage = error.response?.data?.message || "Something went wrong";
            if (errorMessage.toLowerCase().includes("guest list") || errorMessage.toLowerCase().includes("weren't invited")) {
                setNotInvitedMessage(errorMessage)
                setIsNotInvitedOpen(true)
            } else {
                toast.error(errorMessage)
            }
        }
    })

    // Verify OTP Mutation
    const { mutate: verifyMutation, isPending: verifyPending } = useMutation({
        mutationFn: (otp) => authApi.verifyOtp(email, otp),
        onSuccess: (response) => {
            toast.success("Welcome!")
            const { token, user } = response.data;
            localStorage.setItem("token", token)

            // Only store email initially in context
            login({ email: user.email, name: user.name })

            setIsAttendingDialogOpen(true)
        },
        onError: (error) => {
            toast.error(error.response?.data?.message || "Invalid OTP")
        }
    })

    // Update Profile Mutation
    const { mutate: updateProfileMutation, isPending: updatePending } = useMutation({
        mutationFn: (data) => authApi.updateProfile({
            ...data,
            attending: data.attending === "yes",
            guests: parseInt(data.guests)
        }),
        onSuccess: (response) => {
            toast.success("RSVP confirmed! See you there.")

            // Store full info now in context
            login(response.data.user)

            setIsAttendingDialogOpen(false)
        },
        onError: (error) => {
            toast.error(error.response?.data?.message || "Failed to confirm RSVP")
        }
    })

    // Cooldown timer
    useEffect(() => {
        let timer;
        if (cooldown > 0) {
            timer = setInterval(() => {
                setCooldown((prev) => prev - 1);
            }, 1000);
        }
        return () => clearInterval(timer);
    }, [cooldown]);

    // Handle auto-scroll to story when dialog closes for the first time
    const wasDialogOpen = useRef(false);
    const hasAutoScrolled = useRef(false);

    useEffect(() => {
        if (isAttendingDialogOpen) {
            wasDialogOpen.current = true;
        } else if (wasDialogOpen.current && !hasAutoScrolled.current) {
            const storyElement = document.getElementById('story');
            if (storyElement) {
                setTimeout(() => {
                    storyElement.scrollIntoView({ behavior: 'smooth' });
                    hasAutoScrolled.current = true;
                }, 300); // Small delay to allow dialog closing animation
            }
        }
    }, [isAttendingDialogOpen]);

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    const handleLoginSubmit = (e) => {
        e.preventDefault()
        if (!email) return toast.error("Please enter your email")
        loginMutation()
    }

    const handleOtpBoxChange = (index) => (e) => {
        const value = e.target.value;
        if (isNaN(value)) return;

        const newOtpValues = [...otpValues];
        newOtpValues[index] = value.substring(value.length - 1);
        setOtpValues(newOtpValues);

        // Move to next box if value is entered
        if (value && index < OTP_INPUT_LENGTH - 1) {
            otpRefs.current[index + 1].focus();
        }

        // Auto-submit if all boxes are filled
        if (newOtpValues.every(val => val !== "") && value) {
            verifyMutation(newOtpValues.join(""));
        }
    };

    const handleOtpBoxKeyDown = (index) => (e) => {
        if (e.key === "Backspace" && !otpValues[index] && index > 0) {
            otpRefs.current[index - 1].focus();
        }
    };

    const handleOtpBoxPaste = (e) => {
        e.preventDefault();
        const pastedData = e.clipboardData.getData("text").slice(0, OTP_INPUT_LENGTH);
        if (!/^\d+$/.test(pastedData)) return;

        const newOtpValues = [...otpValues];
        pastedData.split("").forEach((char, index) => {
            if (index < OTP_INPUT_LENGTH) {
                newOtpValues[index] = char;
            }
        });
        setOtpValues(newOtpValues);

        // Focus the last filled box or the next empty one
        const nextIndex = Math.min(pastedData.length, OTP_INPUT_LENGTH - 1);
        otpRefs.current[nextIndex].focus();

        if (newOtpValues.every(val => val !== "")) {
            verifyMutation(newOtpValues.join(""));
        }
    };

    const handleResendOTP = () => {
        if (cooldown === 0) {
            loginMutation();
        }
    };

    return (
        <section id="banner" className='grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-5 px-5 md:px-10 py-12 md:py-16 lg:py-24 overflow-hidden'>
            {/* Text & Action Section */}
            <div className='relative flex flex-col gap-2 items-center justify-center text-center lg:text-left'>
                {/* Decorative Flower - Scaled for mobile */}
                <img
                    className='absolute z-0 -top-10 -left-10 lg:-top-10 lg:-left-5 -rotate-180 w-auto h-[180px] md:h-[270px] object-contain opacity-50 lg:opacity-100 pointer-events-none'
                    src="/images/flower3.png"
                    alt=""
                />

                <div className='relative pt-10 md:pt-0 z-10 flex flex-col items-center w-full'>
                    <h1 className='font-secondary text-[40px] md:text-[55px] lg:text-[65px] font-medium leading-tight text-primary'>
                        Martins & Innie
                    </h1>
                    {/* <p className='font-tertiary2 text-sm md:text-base lg:text-lg text-gray-700 mt-2'>
                        Join us as we celebrate our love and the beginning of our forever
                    </p> */}

                    <div className='w-full max-w-xl mt-3 min-h-[140px]'>
                        <AnimatePresence mode="wait">
                            {(userInfo?.name && typeof userInfo?.attending === 'boolean') ? (
                                <motion.div
                                    key="countdown"
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="w-full"
                                >
                                    <Countdown targetDate={import.meta.env.VITE_COUNTDOWN_DATE} />
                                </motion.div>
                            ) : userInfo?.email ? (
                                <motion.div
                                    key="ask-attending"
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="flex flex-col items-center gap-4 bg-white/40 backdrop-blur-sm p-8 rounded-3xl border border-primary/10 shadow-sm"
                                >
                                    <div className="text-center">
                                        <h3 className="font-secondary text-2xl text-primary">Happy to have you!</h3>
                                        <p className="text-sm text-gray-600 mt-1">Shall we reserve a seat for you?</p>
                                    </div>
                                    <button
                                        onClick={() => setIsAttendingDialogOpen(true)}
                                        className="bg-primary text-white px-10 py-3 rounded-full font-bold text-sm hover:bg-primary/90 transition-all active:scale-95 shadow-lg shadow-primary/20"
                                    >
                                        Will you be attending?
                                    </button>
                                    <button
                                        onClick={() => {
                                            logout();
                                            setStep("email");
                                        }}
                                        className="text-[11px] text-gray-400 hover:text-primary italic mt-2"
                                    >
                                        Not {userInfo.email}? Logout
                                    </button>
                                </motion.div>
                            ) : step === "email" ? (
                                <motion.form
                                    key="email-form"
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 20 }}
                                    className='flex flex-col items-center gap-3 w-full max-w-[370px] mx-auto'
                                    onSubmit={handleLoginSubmit}
                                >
                                    <input
                                        id="email-input"
                                        className='bg-white/50 backdrop-blur-sm placeholder:text-gray-400 w-full rounded-full border border-primary/30 px-5 py-3 outline-none text-sm text-black font-medium focus:border-primary transition-colors'
                                        placeholder='Enter Invited Email'
                                        type="email"
                                        required
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                    />
                                    <button
                                        disabled={loginPending}
                                        type="submit"
                                        className='hover:bg-[#800020] flex items-center justify-center hover:text-[#FBF8F1] transition-all duration-300 rounded-full border border-primary w-full px-7 py-3 text-sm text-primary font-bold shadow-sm hover:shadow-md h-11'
                                    >
                                        {loginPending ? <span className='animate-spin'><RiLoader2Fill size={20} /></span> : "Get Email Code"}
                                    </button>
                                </motion.form>
                            ) : (
                                <motion.div
                                    key="otp-form"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="w-full flex flex-col gap-y-4 max-w-[370px] mx-auto"
                                >
                                    <div className="flex flex-col gap-1 text-center">
                                        <label htmlFor="otp" className="text-sm font-semibold text-primary/80">
                                            Verification Code
                                        </label>
                                        <p className="text-[11px] text-gray-500">Sent to {email}</p>
                                    </div>

                                    <div className="flex gap-x-2 justify-between w-full">
                                        {Array.from({ length: OTP_INPUT_LENGTH }).map((_, index) => (
                                            <input
                                                key={index}
                                                className="w-[45px] h-[55px] md:w-[50px] md:h-[60px] rounded-xl border border-primary/20 bg-white/50 backdrop-blur-sm text-lg focus:border-primary focus:ring-1 focus:ring-primary/20 outline-none font-bold text-center transition-all"
                                                inputMode="numeric"
                                                type="text"
                                                maxLength={1}
                                                autoFocus={index === 0}
                                                value={otpValues[index]}
                                                onChange={handleOtpBoxChange(index)}
                                                onKeyDown={handleOtpBoxKeyDown(index)}
                                                onPaste={handleOtpBoxPaste}
                                                ref={(el) => (otpRefs.current[index] = el)}
                                            />
                                        ))}
                                    </div>

                                    <div className="w-full flex flex-col items-center gap-y-2 mt-2">
                                        {verifyPending ? (
                                            <div className="flex items-center gap-2 text-primary font-medium text-sm">
                                                <RiLoader2Fill className="animate-spin" /> Verifying...
                                            </div>
                                        ) : (
                                            <div className="flex flex-col items-center gap-1">
                                                <span className="text-[13px] text-gray-600">Didn't get the code?</span>
                                                {cooldown > 0 ? (
                                                    <p className="text-[13px] text-primary/60 font-medium">
                                                        Resend in {formatTime(cooldown)}
                                                    </p>
                                                ) : (
                                                    <button
                                                        onClick={handleResendOTP}
                                                        className="text-[13px] text-primary font-bold hover:underline"
                                                    >
                                                        {loginPending ? "Sending..." : "Resend code"}
                                                    </button>
                                                )}
                                            </div>
                                        )}
                                        <button
                                            onClick={() => setStep("email")}
                                            className="text-[11px] text-gray-400 hover:text-primary transition-colors italic"
                                        >
                                            Change email
                                        </button>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>

            {/* Image Section */}
            <div className='relative flex justify-center lg:justify-end items-center'>
                <div className='relative w-full max-w-[500px] lg:max-w-none lg:w-[85%]'>
                    {/* Main Banner Image with Arched/Styled border for consistency */}
                    <img
                        className='w-full h-[400px] md:h-[500px] object-cover rounded-[0px_16px_16px_16px]  shadow-xl'
                        src="/images/banner-img.jpg"
                        alt="Martins and Innie"
                    />

                    {/* Overlay Flower */}
                    <img
                        className='absolute -top-10 -left-12 md:-top-14 md:-left-[67px] w-auto h-[200px] md:h-[270px] object-contain drop-shadow-lg'
                        src="/images/flower2.png"
                        alt=""
                    />
                </div>
            </div>

            <NotInvitedDialog
                isOpen={isNotInvitedOpen}
                onOpenChange={setIsNotInvitedOpen}
                message={notInvitedMessage}
            />
            <AttendingDialog
                isOpen={isAttendingDialogOpen}
                onOpenChange={setIsAttendingDialogOpen}
                onSubmit={updateProfileMutation}
                isSubmitting={updatePending}
            />
        </section>
    )
}

const Countdown = ({ targetDate }) => {
    const [timeLeft, setTimeLeft] = useState({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0
    });

    useEffect(() => {
        const calculateTimeLeft = () => {
            const difference = +new Date(targetDate) - +new Date();

            if (difference > 0) {
                setTimeLeft({
                    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
                    minutes: Math.floor((difference / 1000 / 60) % 60),
                    seconds: Math.floor((difference / 1000) % 60)
                });
            }
        };

        const timer = setInterval(calculateTimeLeft, 1000);
        calculateTimeLeft();

        return () => clearInterval(timer);
    }, [targetDate]);

    const items = [
        { label: 'Days', value: timeLeft.days },
        { label: 'Hours', value: timeLeft.hours },
        { label: 'Mins', value: timeLeft.minutes },
        { label: 'Secs', value: timeLeft.seconds }
    ];

    return (
        <div className="flex flex-col gap-4 w-full">
            <div className="flex items-center gap-2 mb-2">
                <div className="h-px flex-1 bg-primary/10" />
                <span className="font-secondary text-primary text-xl whitespace-nowrap">The Final Countdown</span>
                <div className="h-px flex-1 bg-primary/10" />
            </div>
            <div className="grid grid-cols-4 gap-3 md:gap-4">
                {items.map((item, idx) => (
                    <div key={idx} className="flex flex-col items-center bg-white/40 backdrop-blur-sm p-3 md:p-4 rounded-2xl border border-primary/5 shadow-sm">
                        <span className="font-secondary text-2xl md:text-3xl text-primary leading-none">
                            {item.value.toString().padStart(2, '0')}
                        </span>
                        <span className="text-[10px] md:text-xs uppercase tracking-widest text-primary/60 font-bold mt-1">
                            {item.label}
                        </span>
                    </div>
                ))}
            </div>
            <div className="flex justify-center mt-2">
                <div className="text-primary/20 text-2xl">❦</div>
            </div>
        </div>
    );
};

export default Banner

