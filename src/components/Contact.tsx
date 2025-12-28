import { useState } from 'react';
import { Mail, MessageSquare, Send, Sparkles } from 'lucide-react';

export default function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate form submission
        console.log('Form submitted:', formData);
        setSubmitted(true);
        // Reset after 3 seconds
        setTimeout(() => {
            setSubmitted(false);
            setFormData({ name: '', email: '', subject: '', message: '' });
        }, 3000);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    return (
        <div className="animate-fadeIn min-h-[calc(100vh-16rem)] flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
            <div className="w-full max-w-4xl">
                <div className="text-center mb-12 opacity-0 animate-slideUp" style={{ animationDelay: '0.1s' }}>
                    <div className="inline-flex items-center space-x-2 mb-4 px-4 py-1.5 bg-indigo-50 dark:bg-indigo-900/30 border border-indigo-200 dark:border-indigo-800 rounded-full">
                        <MessageSquare className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                        <span className="text-sm font-medium text-indigo-900 dark:text-indigo-200">
                            Get in Touch
                        </span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                        Have questions? <span className="text-indigo-600 dark:text-indigo-400">We’re listening.</span>
                    </h1>
                    <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                        Whether you have feedback, ideas, or collaboration opportunities, we’d love to hear from you.
                    </p>
                </div>

                <div
                    className="grid grid-cols-1 md:grid-cols-5 gap-10 bg-white dark:bg-slate-800 rounded-3xl shadow-xl overflow-hidden border border-gray-100 dark:border-slate-700 opacity-0 animate-slideUp"
                    style={{ animationDelay: '0.3s' }}
                >
                    {/* Info Side */}
                    <div className="md:col-span-2 bg-gradient-to-br from-indigo-600 to-blue-700 p-10 text-white flex flex-col justify-between">
                        <div>
                            <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
                            <p className="text-indigo-100 mb-8 leading-relaxed">
                                The Intelligent Library Assistant is continuously evolving. Your thoughts help us improve the way students learn and interact with knowledge.
                            </p>

                            <div className="space-y-6">
                                <div>
                                    <h4 className="font-semibold text-white mb-2">Feel free to reach out for:</h4>
                                    <ul className="space-y-3 text-indigo-100">
                                        <li className="flex items-center space-x-2">
                                            <div className="w-1.5 h-1.5 bg-indigo-300 rounded-full"></div>
                                            <span>Feature suggestions</span>
                                        </li>
                                        <li className="flex items-center space-x-2">
                                            <div className="w-1.5 h-1.5 bg-indigo-300 rounded-full"></div>
                                            <span>Bug reports</span>
                                        </li>
                                        <li className="flex items-center space-x-2">
                                            <div className="w-1.5 h-1.5 bg-indigo-300 rounded-full"></div>
                                            <span>Academic collaborations</span>
                                        </li>
                                        <li className="flex items-center space-x-2">
                                            <div className="w-1.5 h-1.5 bg-indigo-300 rounded-full"></div>
                                            <span>General inquiries</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <div className="mt-12">
                            <div className="flex items-center space-x-4">
                                <Mail className="w-6 h-6 text-indigo-200" />
                                <span className="text-lg font-medium">hello@intelligentlibrary.com</span>
                            </div>
                        </div>
                    </div>

                    {/* Form Side */}
                    <div className="md:col-span-3 p-10">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                        Full Name
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        required
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-slate-600 bg-gray-50 dark:bg-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none"
                                        placeholder="John Doe"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                        Email Address
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        required
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-slate-600 bg-gray-50 dark:bg-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none"
                                        placeholder="john@example.com"
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Subject
                                </label>
                                <select
                                    id="subject"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-slate-600 bg-gray-50 dark:bg-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none"
                                >
                                    <option value="" disabled>Select a subject</option>
                                    <option value="feedback">Feedback</option>
                                    <option value="bug">Bug Report</option>
                                    <option value="collaboration">Collaboration</option>
                                    <option value="other">General Inquiry</option>
                                </select>
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Message
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    required
                                    rows={4}
                                    value={formData.message}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-slate-600 bg-gray-50 dark:bg-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none resize-none"
                                    placeholder="How can we help you?"
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                disabled={submitted}
                                className={`w-full py-4 rounded-xl font-bold text-white transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center space-x-2 shadow-lg ${submitted
                                    ? 'bg-green-500 cursor-default'
                                    : 'bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 shadow-indigo-200 dark:shadow-none'
                                    }`}
                            >
                                {submitted ? (
                                    <>
                                        <span>Message Sent!</span>
                                        <Sparkles className="w-5 h-5" />
                                    </>
                                ) : (
                                    <>
                                        <span>Send Message</span>
                                        <Send className="w-5 h-5" />
                                    </>
                                )}
                            </button>

                            <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-4">
                                We aim to respond to all inquiries as quickly as possible.
                                <br />Thank you for helping us build a smarter learning experience.
                            </p>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
