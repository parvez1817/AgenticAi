import { Github, Twitter, Linkedin, Mail, Heart, Brain } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-gradient-to-r from-gray-900 to-indigo-900 dark:from-slate-800 dark:to-indigo-950 border-t border-gray-800 dark:border-slate-800 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="col-span-1 md:col-span-1">
                        <div className="flex items-center space-x-2 mb-4">
                            <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-blue-500 rounded-lg flex items-center justify-center">
                                <Brain className="w-5 h-5 text-white" />
                            </div>
                            <span className="font-semibold text-white text-lg">
                                Textura AI
                            </span>
                        </div>
                        <p className="text-gray-300 dark:text-gray-400 text-sm leading-relaxed">
                            Turning textbooks into conversations. Make learning faster, clearer, and more trustworthy with AI-powered citations.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
                            Platform
                        </h3>
                        <ul className="space-y-3">
                            <li><a href="#" className="text-gray-300 dark:text-gray-400 hover:text-white dark:hover:text-white text-sm transition-colors">Home</a></li>
                            <li><a href="#" className="text-gray-300 dark:text-gray-400 hover:text-white dark:hover:text-white text-sm transition-colors">Features</a></li>
                            <li><a href="#" className="text-gray-300 dark:text-gray-400 hover:text-white dark:hover:text-white text-sm transition-colors">Pricing</a></li>
                            <li><a href="#" className="text-gray-300 dark:text-gray-400 hover:text-white dark:hover:text-white text-sm transition-colors">API</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
                            Company
                        </h3>
                        <ul className="space-y-3">
                            <li><button className="text-gray-300 dark:text-gray-400 hover:text-white dark:hover:text-white text-sm transition-colors text-left">About Us</button></li>
                            <li><button className="text-gray-300 dark:text-gray-400 hover:text-white dark:hover:text-white text-sm transition-colors text-left">Careers</button></li>
                            <li><button className="text-gray-300 dark:text-gray-400 hover:text-white dark:hover:text-white text-sm transition-colors text-left">Blog</button></li>
                            <li><button className="text-gray-300 dark:text-gray-400 hover:text-white dark:hover:text-white text-sm transition-colors text-left">Legal</button></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
                            Connect
                        </h3>
                        <div className="flex space-x-4 mb-4">
                            <a href="#" className="text-gray-300 hover:text-white dark:hover:text-white transition-colors">
                                <Github className="w-5 h-5" />
                            </a>
                            <a href="#" className="text-gray-300 hover:text-blue-400 transition-colors">
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a href="#" className="text-gray-300 hover:text-blue-700 transition-colors">
                                <Linkedin className="w-5 h-5" />
                            </a>
                            <a href="#" className="text-gray-300 hover:text-red-500 transition-colors">
                                <Mail className="w-5 h-5" />
                            </a>
                        </div>
                        <p className="text-sm text-gray-300 dark:text-gray-400">
                            Subscribe to our newsletter for updates.
                        </p>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-gray-700 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-sm text-gray-400">
                        &copy; {new Date().getFullYear()} Intelligent Library. All rights reserved.
                    </p>
                    <div className="flex items-center space-x-1 text-sm text-gray-400 mt-4 md:mt-0">
                        <span>Made with</span>
                        <Heart className="w-4 h-4 text-red-500 fill-current" />
                        <span>by the team</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
