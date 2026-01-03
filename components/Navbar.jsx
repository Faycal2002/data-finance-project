import { Menu } from "lucide-react"

export default function Navbar() {
    return <nav className="fixed top-0 w-full z-50 transition-all duration-300 bg-slate-950/20 backdrop-blur-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-14 sm:h-16 md:h-20">
                {/* Logo à gauche */}
                <div className="flex items-center space-x-1 group cursor-pointer">
                    <div>
                        <img
                            src="/Logo.png"
                            alt="Logo"
                            className="w-6 h-6 sm:w-8 sm:h-8"
                        />
                        <span className="text-lg sm:text-xl md:text-2xl font-medium">
                            <span className="text-white">Fay</span>
                            <span className="text-blue-400">er</span>
                        </span>
                    </div>
                </div>

                {/* Nav Links à droite */}
                <div className="flex items-center space-x-6 lg:space-x-8">
                    <a href="#features" className="text-gray-300 hover:text-white text-sm lg:text-base">Features</a>
                    <a href="#Pricing" className="text-gray-300 hover:text-white text-sm lg:text-base">Pricing</a>
                    <a href="#Testimonials" className="text-gray-300 hover:text-white text-sm lg:text-base">Testimonials</a>

                </div>

                <button className="md:hidden">
                    <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>
            </div>
        </div>
    </nav>
}