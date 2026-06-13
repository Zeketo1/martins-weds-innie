import React, { useEffect, useState } from 'react'
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from "@/components/ui/dialog"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { motion } from "motion/react"
import { RiLoader2Fill } from "react-icons/ri";
import { useAuth } from "@/context/auth-context"

const AttendingDialog = ({ isOpen, onOpenChange, onSubmit, isSubmitting }) => {
    const { userInfo } = useAuth()

    const [formData, setFormData] = useState({
        name: "",
        attending: "yes",
        guests: "1"
    })

    useEffect(() => {
        if (userInfo) {
            setFormData({
                name: userInfo?.name,
                attending: "yes",
                guests: "1"
            })
        }
    }, [userInfo])

    const handleInviteSubmit = (e) => {
        e.preventDefault()
        if (onSubmit) onSubmit(formData)
    }

    return (
        <Dialog open={isOpen} onOpenChange={onOpenChange}>
            <DialogContent XIcon={false} className="w-[95%] h-[calc(100vh-5rem)] overflow-y-scroll overflow-x-hidden no_scroll sm:max-w-[500px] bg-[#FFF4E6] border-none rounded-2xl p-0 shadow-2xl outline-none">
                <div className="relative px-5 pt-8 md:px-10 md:pt-10 flex flex-col items-center gap-6">
                    {/* Decorative Elements */}
                    <img
                        src="/images/flower.png"
                        alt=""
                        className="absolute -top-10 -right-10 w-40 h-40 object-contain opacity-10 pointer-events-none"
                    />
                    <img
                        src="/images/flower3.png"
                        alt=""
                        className="absolute -bottom-10 -left-10 w-40 h-40 object-contain opacity-10 pointer-events-none"
                    />

                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-2"
                    >
                        {/* <GiHeartOrgan className="text-3xl text-primary" /> */}
                        <img className="w-10 h-10 object-contain" src="/images/chair.png" alt="" />
                    </motion.div>

                    <DialogHeader className="flex flex-col items-center gap-2">
                        <DialogTitle className="font-secondary text-4xl text-primary font-medium text-center">
                            Will You Join Us?
                        </DialogTitle>
                        <div className="w-16 h-0.5 bg-primary/20 rounded-full" />
                    </DialogHeader>

                    <form className="w-full flex flex-col gap-6 mt-2 relative z-10" onSubmit={handleInviteSubmit}>
                        {/* Name Input */}
                        <div className="flex flex-col items-center gap-1 bg-white/30 py-4 px-6 rounded-xl border border-primary/5 backdrop-blur-sm">
                            <span className="text-[10px] uppercase tracking-[0.3em] text-primary/50 font-semibold mb-1">Guest of Honor</span>
                            <div className="text-3xl font-secondary text-primary text-center">
                                {formData.name}
                            </div>
                        </div>

                        {/* Attendance Selection */}
                        <div className="flex flex-col gap-3 w-full">
                            <label className="text-sm font-medium text-primary/80 ml-1">Will you be attending?</label>
                            <RadioGroup
                                defaultValue="yes"
                                className="grid grid-cols-1 md:grid-cols-2 gap-3"
                                value={formData.attending}
                                onValueChange={(value) => setFormData({ ...formData, attending: value })}
                            >
                                <div className="flex items-center space-x-2 bg-white/40 px-4 py-2 rounded-lg border border-primary/5">
                                    <RadioGroupItem value="yes" id="r1" />
                                    <label htmlFor="r1" className="text-gray-700 cursor-pointer">Yes, I'll be there</label>
                                </div>
                                <div className="flex items-center space-x-2 bg-white/40 px-4 py-2 rounded-lg border border-primary/5">
                                    <RadioGroupItem value="no" id="r2" />
                                    <label htmlFor="r2" className="text-gray-700 cursor-pointer">Regretfully, no</label>
                                </div>
                            </RadioGroup>
                        </div>

                        {/* Guest Count - Conditional */}
                        {/* {formData.attending === "yes" && (
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="flex flex-col gap-2"
                            >
                                <label className="text-sm font-medium text-primary/80 ml-1">Number of Guests</label>
                                <Select
                                    value={formData.guests}
                                    onValueChange={(value) => setFormData({ ...formData, guests: value })}
                                >
                                    <SelectTrigger className="w-full bg-white/60 border-primary/10 rounded-xl h-12 focus:ring-primary/20">
                                        <SelectValue placeholder="Select number of guests" />
                                    </SelectTrigger>
                                    <SelectContent className="bg-[#FFF4E6] border-primary/10 rounded-xl">
                                        {[1, 2, 3, 4, 5].map((num) => (
                                            <SelectItem key={num} value={num.toString()} className="focus:bg-primary/5">
                                                {num} {num === 1 ? 'Guest' : 'Guests'}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </motion.div>
                        )} */}

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full bg-primary text-white py-4 rounded-xl font-bold text-base hover:bg-primary/90 transition-all active:scale-[0.98] shadow-lg shadow-primary/20 mt-2 flex items-center justify-center gap-2"
                        >
                            {isSubmitting ? (
                                <>
                                    <RiLoader2Fill className="animate-spin text-xl" />
                                    <span>Confirming...</span>
                                </>
                            ) : (
                                "Confirm RSVP"
                            )}
                        </button>
                    </form>


                    <div className="text-primary/10 text-2xl mt-2">❦</div>
                </div>
            </DialogContent>
        </Dialog>
    )
}

export default AttendingDialog