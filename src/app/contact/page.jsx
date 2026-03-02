import ContactForm from '@/components/contact/ContactForm;';
import React from 'react';
import { FiMail, FiPhone, FiMapPin, FiClock } from 'react-icons/fi';


const ContactPage = () => {
  const brandGradient = "from-[#9b7bb6] via-[#ac75a8] to-[#bc709b]";

  const contactDetails = [
    {
      icon: <FiMail />,
      label: "Email Us",
      value: "aminur.programme@gmail.com",
      desc: "Response within 24 hours"
    },
    {
      icon: <FiPhone />,
      label: "Call Support",
      value: "+880 1327694078",
      desc: "Mon - Fri, 9am - 6pm"
    },
    {
      icon: <FiMapPin />,
      label: "Our Workshop",
      value: "Satkhira, District, Khula, BD",
      desc: "Visit our flagship store"
    }
  ];

  return (
    <main className="min-h-screen bg-white dark:bg-[#0a0a0c] transition-colors duration-500 py-20">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Section */}
        <div className="text-center max-w-2xl mx-auto mb-20 space-y-4">
          <div className="flex justify-center items-center gap-3">
            <div className={`h-[2px] w-8 bg-gradient-to-r ${brandGradient}`} />
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#ac75a8]">Connect</span>
            <div className={`h-[2px] w-8 bg-gradient-to-r ${brandGradient}`} />
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-gray-900 dark:text-white tracking-tighter">
            Let&apos;s Build <span className={`bg-gradient-to-r ${brandGradient} bg-clip-text text-transparent`}>Magic</span> Together.
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* LEFT: Static Info (Server Rendered) */}
          <div className="lg:col-span-4 space-y-8">
            {contactDetails.map((detail, idx) => (
              <div key={idx} className="group flex items-start gap-6">
                <div className={`flex-shrink-0 w-12 h-12 rounded-2xl bg-gray-50 dark:bg-white/[0.03] border border-gray-100 dark:border-white/10 flex items-center justify-center text-[#ac75a8] text-xl transition-all group-hover:bg-gradient-to-br group-hover:${brandGradient} group-hover:text-white group-hover:shadow-lg group-hover:shadow-purple-500/20`}>
                  {detail.icon}
                </div>
                <div>
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">{detail.label}</h4>
                  <p className="text-lg font-bold text-gray-800 dark:text-gray-100">{detail.value}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{detail.desc}</p>
                </div>
              </div>
            ))}

            <div className="pt-8 border-t border-gray-100 dark:border-white/5 flex items-center gap-3 text-gray-400">
              <FiClock className="text-[#ac75a8]" />
              <span className="text-[10px] font-bold uppercase tracking-widest">Active Support: 09:00 - 18:00 (GMT+6)</span>
            </div>
          </div>

          {/* RIGHT: The Form (Client Component) */}
          <div className="lg:col-span-8">
            <ContactForm />
          </div>
        </div>
      </div>
    </main>
  );
};

export default ContactPage;