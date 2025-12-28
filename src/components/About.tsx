import { BookOpen, Search, CheckCircle, Shield } from 'lucide-react';

export default function About() {
    return (
        <div className="animate-fadeIn pb-16">
            {/* Hero Section */}
            <div className="relative py-20 overflow-hidden bg-indigo-50 dark:bg-slate-900/50 transition-colors duration-300">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-200/20 dark:bg-indigo-500/10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
                    <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-200/20 dark:bg-blue-500/10 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>
                </div>

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center opacity-0 animate-slideUp">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                        About Intelligent Library Assistant
                    </h1>
                    <p className="text-xl md:text-2xl font-medium text-indigo-600 dark:text-indigo-400 mb-8">
                        Turning textbooks into conversations.
                    </p>
                    <p className="max-w-3xl mx-auto text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                        The Intelligent Library Assistant is an AI-powered academic platform designed to help students find precise, reliable answers directly from their textbooks — complete with exact page references.
                    </p>
                </div>
            </div>

            {/* Mission Section */}
            <div
                className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 opacity-0 animate-slideUp"
                style={{ animationDelay: '0.1s' }}
            >
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Our Mission</h2>
                    <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                        To make learning faster, clearer, and more trustworthy. Students shouldn’t have to flip through hundreds of pages to find one concept. Our mission is to bridge the gap between questions and credible answers by allowing learners to interact naturally with their study materials.
                    </p>
                </div>

                {/* What Makes Us Different */}
                <div
                    className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20 opacity-0 animate-slideUp"
                    style={{ animationDelay: '0.3s' }}
                >
                    <div>
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">What Makes Us Different</h2>
                        <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                            Unlike traditional keyword search or Ctrl+F, our system understands meaning, context, and intent.
                        </p>
                        <ul className="space-y-4">
                            {[
                                "Reads your textbooks intelligently",
                                "Finds the most relevant sections",
                                "Generates a clear explanation",
                                "Shows exact book names and page numbers"
                            ].map((item, index) => (
                                <li key={index} className="flex items-start space-x-3">
                                    <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" />
                                    <span className="text-gray-700 dark:text-gray-300">{item}</span>
                                </li>
                            ))}
                        </ul>
                        <p className="mt-6 text-indigo-600 dark:text-indigo-400 font-medium">
                            Every answer is backed by real sources — so you can learn with confidence.
                        </p>
                    </div>
                    <div className="bg-gradient-to-br from-indigo-100 to-blue-50 dark:from-slate-800 dark:to-slate-900 p-8 rounded-2xl shadow-xl">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 hover:shadow-xl hover:shadow-indigo-500/10 dark:hover:shadow-indigo-900/20 group">
                                <BookOpen className="w-8 h-8 text-indigo-600 mb-3 group-hover:scale-110 transition-transform duration-300" />
                                <h3 className="font-semibold text-gray-900 dark:text-white">Smart Reading</h3>
                            </div>
                            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 hover:shadow-xl hover:shadow-blue-500/10 dark:hover:shadow-blue-900/20 group">
                                <Search className="w-8 h-8 text-blue-600 mb-3 group-hover:scale-110 transition-transform duration-300" />
                                <h3 className="font-semibold text-gray-900 dark:text-white">Contextual Search</h3>
                            </div>
                            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 hover:shadow-xl hover:shadow-green-500/10 dark:hover:shadow-green-900/20 group">
                                <Shield className="w-8 h-8 text-green-600 mb-3 group-hover:scale-110 transition-transform duration-300" />
                                <h3 className="font-semibold text-gray-900 dark:text-white">Reliable Sources</h3>
                            </div>
                            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 hover:shadow-xl hover:shadow-purple-500/10 dark:hover:shadow-purple-900/20 group">
                                <CheckCircle className="w-8 h-8 text-purple-600 mb-3 group-hover:scale-110 transition-transform duration-300" />
                                <h3 className="font-semibold text-gray-900 dark:text-white">Verified Answers</h3>
                            </div>
                        </div>
                    </div>
                </div>

                {/* How It Works */}
                <div
                    className="bg-white dark:bg-slate-800 rounded-3xl p-10 shadow-lg border border-gray-100 dark:border-slate-700 mb-20 opacity-0 animate-slideUp"
                    style={{ animationDelay: '0.4s' }}
                >
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-10 text-center">How It Works</h2>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        {[
                            { step: 1, title: "Upload", desc: "Upload your textbook (PDF)" },
                            { step: 2, title: "Ask", desc: "Ask a question in natural language" },
                            { step: 3, title: "Scan", desc: "Our AI scans the most relevant pages" },
                            { step: 4, title: "Learn", desc: "You receive a clear answer with citations" }
                        ].map((item, index) => (
                            <div key={index} className="text-center relative">
                                <div className="w-12 h-12 bg-indigo-600 dark:bg-indigo-500 rounded-full text-white text-xl font-bold flex items-center justify-center mx-auto mb-4 shadow-lg shadow-indigo-200 dark:shadow-none">
                                    {item.step}
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{item.title}</h3>
                                <p className="text-gray-600 dark:text-gray-400">{item.desc}</p>
                                {index < 3 && (
                                    <div className="hidden md:block absolute top-6 left-1/2 w-full h-0.5 bg-indigo-100 dark:bg-indigo-900 -z-10 translate-x-1/2"></div>
                                )}
                            </div>
                        ))}
                    </div>
                    <div className="text-center mt-8">
                        <p className="text-lg font-medium text-gray-700 dark:text-gray-200">
                            No guessing. No endless scrolling. Just focused learning.
                        </p>
                    </div>
                </div>

                {/* Built With Purpose */}
                <div
                    className="mb-20 opacity-0 animate-slideUp"
                    style={{ animationDelay: '0.5s' }}
                >
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">Built With Purpose</h2>
                    <div className="bg-gradient-to-r from-gray-900 to-indigo-900 dark:from-slate-800 dark:to-indigo-950 rounded-3xl p-10 text-white shadow-2xl">
                        <p className="text-xl mb-8 text-center text-indigo-100">
                            The Intelligent Library Assistant is built using Retrieval-Augmented Generation (RAG), combining:
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                            <div className="p-6 bg-white/10 backdrop-blur-sm rounded-xl">
                                <div className="text-2xl mb-2">🔍</div>
                                <h3 className="font-bold text-lg mb-2">Local vector search</h3>
                                <p className="text-indigo-200 text-sm">For pinpoint accuracy</p>
                            </div>
                            <div className="p-6 bg-white/10 backdrop-blur-sm rounded-xl">
                                <div className="text-2xl mb-2">🧠</div>
                                <h3 className="font-bold text-lg mb-2">AI summarization</h3>
                                <p className="text-indigo-200 text-sm">For conceptual clarity</p>
                            </div>
                            <div className="p-6 bg-white/10 backdrop-blur-sm rounded-xl">
                                <div className="text-2xl mb-2">📑</div>
                                <h3 className="font-bold text-lg mb-2">Page-level citations</h3>
                                <p className="text-indigo-200 text-sm">For academic trust</p>
                            </div>
                        </div>
                        <p className="mt-8 text-center text-indigo-100 font-medium">
                            This ensures that answers are explainable, transparent, and reliable.
                        </p>
                    </div>
                </div>

                {/* Who Is It For */}
                <div
                    className="text-center mb-16 opacity-0 animate-slideUp"
                    style={{ animationDelay: '0.6s' }}
                >
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Who Is It For?</h2>
                    <div className="flex flex-wrap justify-center gap-4">
                        {["Students", "Researchers", "Educators", "Microlerarners"].map((role, idx) => (
                            <span key={idx} className="px-6 py-3 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-full text-gray-700 dark:text-gray-200 font-medium shadow-sm">
                                {role}
                            </span>
                        ))}
                        <span className="px-6 py-3 bg-indigo-50 dark:bg-indigo-900/30 border border-indigo-100 dark:border-indigo-800 rounded-full text-indigo-700 dark:text-indigo-300 font-medium">
                            Anyone who learns from textbooks
                        </span>
                    </div>
                </div>

                {/* Closing */}
                <div
                    className="text-center opacity-0 animate-slideUp"
                    style={{ animationDelay: '0.7s' }}
                >
                    <h3 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">
                        Ask smarter. Learn with certainty.
                    </h3>
                </div>
            </div>
        </div>
    );
}
