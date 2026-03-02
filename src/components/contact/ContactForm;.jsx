"use client";

import { FiSend } from 'react-icons/fi';
import Swal from 'sweetalert2';

const ContactForm = () => {
    const brandGradient = "from-[#9b7bb6] via-[#ac75a8] to-[#bc709b]";


    const handleSubmit = (e) => {
        e.preventDefault();

        Swal.fire({
            title: "Message Sent!",
            text: "Thank you for reaching out. We'll get back to you within 24-48 hours.",
            icon: "success",
            confirmButtonColor: "#ac75a8",
            background: document.documentElement.classList.contains('dark') ? '#121214' : '#fff',
            color: document.documentElement.classList.contains('dark') ? '#fff' : '#000',
        });
        // Clear form after submit
        e.target.reset();
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="relative p-8 md:p-12 rounded-[3.5rem] bg-gray-50/50 dark:bg-white/[0.02] border border-gray-100 dark:border-white/10 backdrop-blur-sm space-y-8"
        >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-2">Name</label>
                    <input
                        type="text"
                        placeholder="John Doe"
                        className="w-full px-6 py-4 rounded-2xl bg-white dark:bg-white/5 border border-transparent focus:border-[#ac75a8] outline-none transition-all dark:text-white"
                        required
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-2">Email</label>
                    <input
                        type="email"
                        placeholder="john@hero.com"
                        className="w-full px-6 py-4 rounded-2xl bg-white dark:bg-white/5 border border-transparent focus:border-[#ac75a8] outline-none transition-all dark:text-white"
                        required
                    />
                </div>
            </div>

            <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-2">Message</label>
                <textarea
                    rows={5}
                    placeholder="What's on your mind?"
                    className="w-full px-6 py-4 rounded-2xl bg-white dark:bg-white/5 border border-transparent focus:border-[#ac75a8] outline-none transition-all dark:text-white"
                    required
                />
            </div>

            <button
                type="submit"
                className={`w-full py-5 rounded-2xl bg-gradient-to-r ${brandGradient} text-white font-black uppercase tracking-[0.2em] text-xs shadow-xl shadow-purple-500/20 hover:shadow-purple-500/40 hover:-translate-y-1 transition-all flex items-center justify-center gap-3 group`}
            >
                <FiSend className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                Send Message
            </button>
        </form>
    );
};

export default ContactForm;