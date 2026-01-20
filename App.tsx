
import React from 'react';
import { 
  MapPin, 
  Star, 
  Wifi, 
  Anchor, 
  Heart, 
  Infinity, 
  Info, 
  Navigation, 
  Compass,
  User,
  Search,
  Camera,
  MessageSquare
} from 'lucide-react';
import QuickFactCard from './components/QuickFactCard';
import WeatherSidebar from './components/WeatherSidebar';

const App: React.FC = () => {
  return (
    <div className="min-h-screen relative">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass-nav border-b border-gray-800 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-xl font-extrabold tracking-tighter flex items-center">
                <span className="text-white">Isla</span>
                <span className="text-[#fde047]">Finder</span>
            </span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8 bg-[#1c2128] px-6 py-2 rounded-full border border-gray-800">
            <a href="#" className="text-xs font-semibold text-gray-300 hover:text-white transition-colors">Explore</a>
            <a href="#" className="text-xs font-semibold text-gray-300 hover:text-white transition-colors">Culebra</a>
            <a href="#" className="text-xs font-semibold text-gray-300 hover:text-white transition-colors">Vieques</a>
            <a href="#" className="text-xs font-semibold text-gray-300 hover:text-white transition-colors">Experiences</a>
          </div>

          <div className="flex items-center space-x-4">
            <button className="bg-[#fde047] text-black px-5 py-2 rounded-full text-xs font-bold hover:bg-yellow-400 transition-colors">
              Sign In
            </button>
            <div className="w-8 h-8 rounded-full border border-gray-700 flex items-center justify-center bg-[#1c2128]">
                <User size={16} />
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative h-[80vh] flex flex-col items-center justify-end pb-20 overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=2000" 
          alt="Cayo Enrique Aerial View" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 hero-gradient"></div>
        
        <div className="relative z-10 text-center max-w-4xl px-4">
          <nav className="flex items-center justify-center space-x-2 text-[10px] text-gray-400 uppercase tracking-widest mb-6 font-semibold">
            <span>Home</span>
            <span className="opacity-40">/</span>
            <span>IslaFinder</span>
            <span className="opacity-40">/</span>
            <span>Beaches</span>
            <span className="opacity-40">/</span>
            <span>Experiences</span>
            <span className="opacity-40">/</span>
            <span>Weather</span>
            <span className="opacity-40">/</span>
            <span className="text-[#fde047]">Cayo Enrique</span>
          </nav>
          
          <h1 className="text-7xl md:text-9xl font-black tracking-tight mb-2 text-white">
            CAYO ENRIQUE
          </h1>
          <h2 className="text-4xl md:text-5xl font-serif-italic text-[#fde047]">
            Lajas, Puerto Rico
          </h2>
        </div>
      </header>

      {/* Main Content Grid */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Left Column: Details */}
          <div className="lg:col-span-2 space-y-16">
            
            {/* Quick Facts */}
            <section>
              <h3 className="text-2xl font-bold mb-8">Quick Facts</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <QuickFactCard label="Location" value="Lajas, Puerto Rico" icon={<MapPin size={18} />} />
                <QuickFactCard label="Google Rating" value="4.5 ★" icon={<Star size={18} />} />
                <QuickFactCard label="Access" value="Boat" icon={<Anchor size={18} />} />
                <QuickFactCard label="Connectivity" value="Limited Data" icon={<Wifi size={18} />} />
                <QuickFactCard label="Best For" value="Surfing" icon={<Heart size={18} />} />
                <QuickFactCard label="Activities" value="Snorkeling" icon={<Infinity size={18} />} />
                <QuickFactCard label="About" value="Nature Reserve" icon={<Info size={18} />} />
                <QuickFactCard label="Rules" value="Environment" icon={<Compass size={18} />} />
                <QuickFactCard label="GPS" value="17.9° - 67.0°" icon={<Navigation size={18} />} />
              </div>
            </section>

            {/* About Section */}
            <section>
              <h3 className="text-3xl font-bold mb-4">About Cayo Enrique</h3>
              <p className="text-gray-400 leading-relaxed max-w-2xl">
                Cayo Enrique is a classic treasure of Lajas. A crescent-shaped keyside featuring soft white sand and teotiecious 
                beach highlights and corals around the coast. For those who love the water, Cayo Enrique is a prime spot for snorkeling,
                with crystal clear turquoise waves revealing a vibrant underwater world.
              </p>
            </section>

            {/* Beach Highlights */}
            <section>
              <div className="flex items-center space-x-4 mb-8">
                <h3 className="text-3xl font-bold">Beach Highlights</h3>
                <div className="relative">
                    <span className="text-[#fde047] font-serif-italic text-sm relative z-10">Staff Pick</span>
                    <svg className="absolute -top-1 -right-4 w-12 h-6 text-[#fde047]" fill="none" viewBox="0 0 50 20" stroke="currentColor">
                        <path d="M5,15 Q25,0 45,15" strokeWidth="2" />
                        <path d="M40,10 L45,15 L40,20" strokeWidth="2" />
                    </svg>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-[#1c2128] p-6 rounded-2xl border border-gray-800">
                  <div className="flex items-center space-x-2 mb-3">
                    <Star className="w-5 h-5 text-[#fde047]" />
                    <h4 className="font-bold">Location</h4>
                  </div>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    The same unmatched beauty on the beach and shore days to your Enrique.
                  </p>
                </div>
                
                <div className="bg-[#1c2128] p-6 rounded-2xl border-2 border-[#fde047] shadow-[0_0_15px_rgba(253,224,71,0.2)]">
                  <div className="flex items-center space-x-2 mb-3">
                    <Infinity className="w-5 h-5 text-[#fde047]" />
                    <h4 className="font-bold">Snorkeling</h4>
                  </div>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    Sink in into the reefs with snorkeling gear, water pumps, and local fish.
                  </p>
                </div>

                <div className="bg-[#1c2128] p-6 rounded-2xl border border-gray-800">
                  <div className="flex items-center space-x-2 mb-3">
                    <Heart className="w-5 h-5 text-[#fde047]" />
                    <h4 className="font-bold">Surfing</h4>
                  </div>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    Unleash your adventurous side with reef surf and enjoy the warm Puerto Rican sun.
                  </p>
                </div>
              </div>
            </section>

            {/* Visitor Tips */}
            <section>
              <h3 className="text-3xl font-bold mb-6">Visitor Tips</h3>
              <ul className="space-y-4 max-w-xl">
                <li className="flex items-start space-x-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#fde047] mt-1.5 flex-shrink-0" />
                  <p className="text-gray-400 text-sm">Arrive early to snag the best spots on the white sand beaches near the mangroves.</p>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#fde047] mt-1.5 flex-shrink-0" />
                  <p className="text-gray-400 text-sm">Consider bringing a waterproof bag for your belongings when kayaking out to the reef.</p>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#fde047] mt-1.5 flex-shrink-0" />
                  <p className="text-gray-400 text-sm">Respect the nature reserve rules and do not touch the coral reefs while snorkeling.</p>
                </li>
              </ul>
            </section>

            {/* Photos & Reviews Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Visitor Photos */}
              <div className="bg-[#1c2128] p-6 rounded-3xl border border-gray-800">
                <h3 className="text-xl font-bold mb-4">Visitor Photos</h3>
                <div className="aspect-video bg-black rounded-2xl mb-4 overflow-hidden">
                  <img src="https://picsum.photos/seed/island1/800/450" alt="Visitor 1" className="w-full h-full object-cover" />
                </div>
                <button className="w-full bg-[#fde047] text-black py-3 rounded-xl font-bold text-sm flex items-center justify-center space-x-2">
                  <Camera size={16} />
                  <span>Sign in to Add Photos</span>
                </button>
              </div>

              {/* Visitor Reviews */}
              <div className="bg-[#1c2128] p-6 rounded-3xl border border-gray-800">
                <h3 className="text-xl font-bold mb-4 flex items-center justify-between">
                  Visitor Reviews
                  <div className="flex text-[#fde047] scale-75">
                    {[1,2,3,4,5].map(s => <Star key={s} size={14} fill="currentColor" />)}
                  </div>
                </h3>
                <div className="flex items-center space-x-3 mb-3">
                    <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center"><User size={14}/></div>
                    <span className="text-sm font-bold">Cayo L. Enrique</span>
                </div>
                <p className="text-xs text-gray-500 leading-relaxed mb-6 italic">
                  "Curating the most breathtaking coastal experiences in Puerto Rico! From the crystal clear water to the vibrant reef, this is paradise found."
                </p>
                <button className="w-full bg-[#fde047] text-black py-3 rounded-xl font-bold text-sm flex items-center justify-center space-x-2">
                  <MessageSquare size={16} />
                  <span>Sign in to Write a Review</span>
                </button>
              </div>
            </div>

          </div>

          {/* Right Column: Sidebar */}
          <aside className="space-y-8">
            <WeatherSidebar />
          </aside>

        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#0d1117] border-t border-gray-800 py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1">
             <span className="text-2xl font-extrabold tracking-tighter flex items-center mb-6">
                <span className="text-white">Isla</span>
                <span className="text-[#fde047]">Finder</span>
            </span>
            <p className="text-xs text-gray-500 leading-relaxed">
                Discover the hidden gems of the Caribbean. Your ultimate guide to Puerto Rico's finest beaches and islands.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-bold mb-6">Quick Links</h4>
            <ul className="text-xs text-gray-500 space-y-3">
                <li>Explore</li>
                <li>Beaches</li>
                <li>Experiences</li>
                <li>Weather</li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-bold mb-6">Support</h4>
            <ul className="text-xs text-gray-500 space-y-3">
                <li>Contact Us</li>
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
                <li>Help Center</li>
            </ul>
          </div>
          <div>
             <h4 className="text-sm font-bold mb-6">Newsletter</h4>
             <div className="flex space-x-2">
                <input type="email" placeholder="Email" className="bg-[#1c2128] border border-gray-800 px-4 py-2 rounded-lg text-xs w-full focus:outline-none focus:border-[#fde047]" />
                <button className="bg-[#fde047] text-black px-4 py-2 rounded-lg text-xs font-bold">Join</button>
             </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto border-t border-gray-800 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-[10px] text-gray-600">© 2025 IslaFinder. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
                <span className="text-[10px] text-gray-600">Instagram</span>
                <span className="text-[10px] text-gray-600">Twitter</span>
                <span className="text-[10px] text-gray-600">Facebook</span>
            </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
