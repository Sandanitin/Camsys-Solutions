import React, { useState } from 'react';
import { 
  PhoneIcon, 
  EnvelopeIcon, 
  MapPinIcon,
  ClockIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success', 'error', null

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Create email subject and body
    const subject = encodeURIComponent(`Service Inquiry: ${formData.service || 'General'}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Phone: ${formData.phone || 'Not provided'}\n` +
      `Service: ${formData.service || 'Not specified'}\n\n` +
      `Message:\n${formData.message}`
    );
    
    // Open default email client
    window.location.href = `mailto:camsyssolutions@gmail.com?subject=${subject}&body=${body}`;
    
    // Clear form
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: '',
      message: ''
    });
    
    // Show success message
    setSubmitStatus('success');
  };

  const services = [
    'OS Installation',
    'Antivirus Removal',
    'RAM Upgrades',
    'HDD to SSD upgrades',
    'Network Maintenance',
    'Laptop Repairs and Sales',
    'Printer Repairs and Sales',
    'Desktop Repairs and Sales',
    'CCTV Installation and Services',
    'Other'
  ];

  const faqs = [
    {
      question: 'How do I schedule a consultation?',
      answer: 'You can schedule a consultation by filling out our contact form, calling us directly at 9731728622, or visiting our office during business hours.'
    },
    {
      question: 'What information should I provide?',
      answer: 'Please describe your technical issue or service needs in detail. For repairs, mention the device model and symptoms. For installations, specify your requirements.'
    },
    {
      question: 'Are consultations free?',
      answer: 'Yes, we offer complimentary initial consultations to understand your needs and explain how our services can benefit you.'
    },
    {
      question: 'Do you serve clients outside Bangalore?',
      answer: 'Yes, we serve clients throughout India and can provide remote IT support services for clients outside Bangalore.'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header Section */}
      <section className="py-16 bg-primary-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Get in Touch
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-4xl mx-auto leading-relaxed">
            Need fast, reliable IT help? Contact our technicians for installations, repairs, upgrades, networks, and CCTV.
          </p>
        </div>
      </section>

       {/* Contact Information Section */}
       <section className="py-16 md:py-20 bg-white">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
             {/* Our Location */}
             <div className="bg-white rounded-xl shadow-lg p-5 md:p-6 text-center hover:shadow-xl transition-shadow duration-300">
               <a 
                 href="https://maps.app.goo.gl/qHr7K3LWz5XCeiiz5"
                 target="_blank"
                 rel="noopener noreferrer"
                 className="block"
               >
                 <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                   <MapPinIcon className="w-8 h-8 text-primary-500" />
                 </div>
                 <h3 className="text-base font-semibold text-gray-900 mb-2">Our Location</h3>
                 <div className="space-y-0.5">
                   <p className="text-xs text-gray-700 font-medium leading-tight">20/3, 6th Cross, 6th Main</p>
                   <p className="text-xs text-gray-700 font-medium leading-tight">Agrahara Dasarahalli</p>
                   <p className="text-xs text-gray-600 leading-tight">Bangalore 560079</p>
                   <p className="text-xs text-blue-600 mt-1 font-medium">View on Google Maps →</p>
                 </div>
               </a>
             </div>

             {/* Phone Number */}
             <div className="bg-white rounded-xl shadow-lg p-5 md:p-6 text-center hover:shadow-xl transition-shadow duration-300">
               <div className="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                 <PhoneIcon className="w-8 h-8 text-secondary-500" />
               </div>
               <h3 className="text-lg font-semibold text-gray-900 mb-3">Phone Numbers</h3>
               <div className="space-y-1">
                 <p className="text-gray-700 font-medium">9731728622</p>
                 <p className="text-gray-700 font-medium">9379445822</p>
               </div>
             </div>

             {/* Email Address */}
             <div className="bg-white rounded-xl shadow-lg p-5 md:p-6 text-center hover:shadow-xl transition-shadow duration-300">
               <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                 <EnvelopeIcon className="w-8 h-8 text-primary-500" />
               </div>
               <h3 className="text-lg font-semibold text-gray-900 mb-3">Email Address</h3>
               <div className="space-y-1">
                 <p className="text-gray-700 font-medium">camsyssolutions@gmail.com</p>

               </div>
             </div>

             {/* Business Hours */}
             <div className="bg-white rounded-xl shadow-lg p-4 md:p-5 text-center hover:shadow-xl transition-shadow duration-300">
               <div className="w-14 h-14 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-3">
                 <ClockIcon className="w-6 h-6 text-secondary-500" />
               </div>
               <h3 className="text-base font-semibold text-gray-900 mb-2">Business Hours</h3>
               <div className="space-y-0.5">
                 <p className="text-xs text-gray-700 font-medium leading-tight">Monday to Saturday: 9:00 AM - 7:30 PM</p>
               </div>
             </div>
           </div>
         </div>
       </section>

       {/* Contact Form Section */}
       <section className="py-20 bg-gray-50">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
             {/* Left Column - Contact Form */}
             <div className="bg-white rounded-2xl shadow-lg p-8">
               <h2 className="text-2xl font-bold text-gray-900 mb-8">Send us a Message</h2>
               
               {/* Status Messages */}
               {submitStatus === 'success' && (
                 <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center">
                   <CheckCircleIcon className="w-5 h-5 text-green-500 mr-3" />
                   <span className="text-green-700 font-medium">
                     Thank you! Your message has been sent successfully. We'll get back to you soon.
                   </span>
                 </div>
               )}
               
               {submitStatus === 'error' && (
                 <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center">
                   <ExclamationTriangleIcon className="w-5 h-5 text-red-500 mr-3" />
                   <span className="text-red-700 font-medium">
                     Sorry, there was an error sending your message. Please try again or contact us directly.
                   </span>
                 </div>
               )}
               
               <form onSubmit={handleSubmit} className="space-y-6">
                 <div>
                   <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                     Full Name *
                   </label>
                   <input
                     type="text"
                     id="name"
                     name="name"
                     value={formData.name}
                     onChange={handleChange}
                     required
                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200"
                     placeholder="Your full name"
                   />
                 </div>
                 
                 <div>
                   <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                     Email Address *
                   </label>
                   <input
                     type="email"
                     id="email"
                     name="email"
                     value={formData.email}
                     onChange={handleChange}
                     required
                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200"
                     placeholder="your.email@example.com"
                   />
                 </div>

                 <div>
                   <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                     Phone Number
                   </label>
                   <input
                     type="tel"
                     id="phone"
                     name="phone"
                     value={formData.phone}
                     onChange={handleChange}
                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200"
                     placeholder="9731728622"
                   />
                 </div>
                 
                 <div>
                   <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-2">
                     Service Interest
                   </label>
                   <select
                     id="service"
                     name="service"
                     value={formData.service}
                     onChange={handleChange}
                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200"
                   >
                     <option value="">Select a service</option>
                     {services.map((service, index) => (
                       <option key={index} value={service}>
                         {service}
                       </option>
                     ))}
                   </select>
                   {formData.service === '' && (
                     <p className="mt-1 text-sm text-gray-500">
                       Optional: Select a service you're interested in
                     </p>
                   )}
                 </div>

                 <div>
                   <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                     Message *
                   </label>
                   <textarea
                     id="message"
                     name="message"
                     value={formData.message}
                     onChange={handleChange}
                     required
                     rows={5}
                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200 resize-none"
                     placeholder="Tell us about your technical needs and how we can help..."
                   />
                 </div>

                 <button
                   type="submit"
                   className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors duration-200"
                 >
                   Send Message
                 </button>
               </form>
             </div>

             {/* Right Column - Office Information */}
             <div className="space-y-8">
               {/* Visit Our Office */}
               <div className="bg-white rounded-2xl shadow-lg p-6">
                 <div className="rounded-lg overflow-hidden mb-4">
                   <iframe
                    title="Camsys Solutions Location Map"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.217951610572!2d77.5946609!3d12.9718905!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae3dee1c05dd2d%3A0x99935aaac9cd1a2a!2sCAMSYS%20SOLUTIONS%2C%2020%2F3%2C%206th%20Cross%2C%206th%20Main%2C%20Agrahara%20Dasarahalli%2C%20Bengaluru%2C%20Karnataka%20560079!5e0!3m2!1sen!2sin!4v1630000000000!5m2!1sen!2sin"
                    width="100%"
                    height="220"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                   />
                 </div>
                 <h3 className="text-xl font-semibold text-gray-900 mb-3">Visit Our Office</h3>
                 <p className="text-gray-600 leading-relaxed">
                   Located at 20/3, 6th Cross, 6th Main, Agrahara Dasarahalli, Bangalore 560079. Our office is easily accessible and equipped with modern facilities for client consultations.
                 </p>
                 <a
                  href="https://www.google.com/maps/place/CAMSYS+SOLUTIONS/@12.9718905,77.5946609,17z/data=!3m1!4b1!4m6!3m5!1s0x3bae3dee1c05dd2d:0x99935aaac9cd1a2a!8m2!3d12.9718853!4d77.5972358!16s%2Fg%2F11q2v6vq3f?entry=ttu"
                   target="_blank"
                   rel="noreferrer"
                   className="inline-block mt-4 text-primary-600 hover:text-primary-700 font-semibold"
                 >
                   View on Google Maps →
                 </a>
               </div>

               {/* Quick Contact */}
               <div className="bg-white rounded-xl shadow-lg p-6">
                 <h3 className="text-xl font-semibold text-gray-900 mb-4">Quick Contact</h3>
                 <div className="space-y-3">
                   <div className="flex items-center">
                     <PhoneIcon className="w-5 h-5 text-gray-500 mr-3" />
                     <span className="text-gray-700">9731728622</span>
                   </div>
                   <div className="flex items-center">
                     <EnvelopeIcon className="w-5 h-5 text-gray-500 mr-3" />
                     <span className="text-gray-700">camsyssolutions@gmail.com</span>
                   </div>
                   <div className="flex items-center">
                     <ClockIcon className="w-5 h-5 text-gray-500 mr-3" />
                     <span className="text-gray-700">Monday to Saturday: 9:00 AM - 7:30 PM</span>
                   </div>
                 </div>
               </div>

              {/* Emergency Support */}
              <div className="bg-gradient-to-r from-primary-500 to-primary-700 rounded-xl shadow-lg p-6 text-white">
                 <h3 className="text-xl font-semibold mb-3">Emergency Support</h3>
                <p className="text-primary-100 mb-4">
                   For urgent technical issues outside business hours, our emergency support team is available 24/7.
                 </p>
                <button className="bg-white text-primary-600 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200 w-full sm:w-auto">
                  Emergency Contact 9731728622
                </button>
               </div>
             </div>
           </div>
         </div>
       </section>


       {/* FAQ Section */}
       <section className="py-20 bg-white">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="text-center mb-12">
             <h2 className="text-3xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
             <p className="text-lg text-gray-600">Quick answers to common questions about our services</p>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             {faqs.map((faq, index) => (
               <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
                 <h3 className="text-lg font-semibold text-gray-900 mb-3">{faq.question}</h3>
                 <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
               </div>
             ))}
           </div>
         </div>
       </section>
    </div>
  );
};

export default Contact;