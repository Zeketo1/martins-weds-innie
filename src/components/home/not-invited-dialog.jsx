import React from 'react'
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from "@/components/ui/dialog"
import { motion } from "motion/react"
import { FiFeather } from "react-icons/fi";
import { GiScrollUnfurled } from 'react-icons/gi';

const NotInvitedDialog = ({ isOpen, onOpenChange, message }) => {
    return (
        <Dialog open={isOpen} onOpenChange={onOpenChange}>
            <DialogContent XIcon={false} className="w-[95%] sm:max-w-[450px] bg-[#FFF4E6] border-none rounded-2xl p-0 overflow-hidden shadow-2xl outline-none">
                <div className="relative p-8 md:p-12 flex flex-col items-center text-center gap-6">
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
                        transition={{ duration: 0.4 }}
                        className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-2"
                    >
                        {/* <span className="text-4xl">✉️</span> */}
                        <GiScrollUnfurled className="text-4xl text-primary" />
                    </motion.div>

                    <DialogHeader className="flex flex-col items-center gap-2">
                        <DialogTitle className="font-secondary text-4xl text-primary font-medium">
                            Dear Guest
                        </DialogTitle>
                        <div className="w-16 h-0.5 bg-primary/20 rounded-full" />
                    </DialogHeader>

                    <DialogDescription className="font-tertiary2 text-lg text-gray-600 leading-relaxed font-normal">
                        {message || "We appreciate your interest in joining our celebration. It seems this email is not currently on our guest list."}
                    </DialogDescription>

                    <p className="text-sm text-primary/60 italic font-medium">
                        Please reach out to the couple if you believe this is a mistake.
                    </p>

                    <button
                        onClick={() => onOpenChange(false)}
                        className="mt-4 px-10 py-3 bg-primary text-white rounded-full font-bold text-sm hover:bg-primary/90 transition-all active:scale-95 shadow-lg shadow-primary/20"
                    >
                        Close
                    </button>

                    <div className="mt-2 text-primary/20 text-2xl">❦</div>
                </div>
            </DialogContent>
        </Dialog>
    )
}

export default NotInvitedDialog