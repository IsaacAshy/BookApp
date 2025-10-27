import React, { useState } from 'react';
import { Home, Library, Search, MessageSquare, Film, Search as SearchIcon, Star } from 'lucide-react';

// --- Reusable UI Components (Restored to "Dusty Parchment" theme) ---

const BookCard = ({ imageUrl, title, author }) => (
    <div className="bg-[var(--color-box)] rounded-lg p-2 text-center shadow-lg transition-transform duration-150 ease-in-out active:scale-95 cursor-pointer">
        <img src={imageUrl} alt={title} className="w-full h-40 object-cover rounded-md mb-2" />
        <p className="font-semibold text-sm truncate text-[var(--color-text)]">{title}</p>
        <p className="text-xs text-[var(--color-icon)]">{author}</p>
    </div>
);

const ProgressBar = ({ progress }) => (
    <div>
        <div className="w-full bg-black bg-opacity-20 rounded-full h-2.5 mt-2">
            <div className="bg-[var(--color-accent)] h-2.5 rounded-full" style={{ width: `${progress}%` }}></div>
        </div>
        <p className="text-xs text-[var(--color-icon)] mt-1">{progress}% complete</p>
    </div>
);


// --- Page Components (Restored to "Dusty Parchment" theme) ---

const HomePage = () => (
    <div className="p-4 space-y-6 animate-fade-in">
        <div>
            <h3 className="text-xl font-semibold mb-3 text-[var(--color-text)]">Based on what you've read</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                <BookCard imageUrl="https://placehold.co/200x300/a17a7e/f3ead3?text=Book+1" title="The Midnight Library" author="Matt Haig" />
                <BookCard imageUrl="https://placehold.co/200x300/a17a7e/f3ead3?text=Book+2" title="Project Hail Mary" author="Andy Weir" />
                <BookCard imageUrl="https://placehold.co/200x300/a17a7e/f3ead3?text=Book+3" title="Klara and the Sun" author="Kazuo Ishiguro" />
            </div>
        </div>
        <div>
            <h3 className="text-xl font-semibold mb-3 text-[var(--color-text)]">In Progress</h3>
            <div className="bg-[var(--color-box)] rounded-lg p-4 flex items-center shadow-lg transition-transform duration-150 ease-in-out active:scale-95 cursor-pointer">
                <img src="https://placehold.co/100x150/a17a7e/f3ead3?text=Reading" alt="Currently Reading" className="w-16 h-24 object-cover rounded-md mr-4" />
                <div className="flex-grow">
                    <p className="font-bold text-[var(--color-text)]">Dune</p>
                    <p className="text-sm text-[var(--color-icon)]">Frank Herbert</p>
                    <ProgressBar progress={45} />
                </div>
            </div>
        </div>
    </div>
);

const LibraryPage = () => (
    <div className="p-4 animate-fade-in">
        <h2 className="text-2xl font-bold mb-4 text-[var(--color-text)]">My Library</h2>
        <div className="flex justify-around mb-4 border-b border-[var(--color-box)]">
            <button className="py-2 border-b-2 border-[var(--color-accent)] text-[var(--color-accent)] font-semibold w-full transition-transform duration-150 active:scale-95">Read</button>
            <button className="py-2 text-[var(--color-icon)] w-full transition-transform duration-150 active:scale-95">Want to Read</button>
        </div>
        <div className="space-y-4 mb-6">
            <div className="flex items-center bg-[var(--color-box)] p-2 rounded-lg shadow-lg transition-transform duration-150 ease-in-out active:scale-95 cursor-pointer">
                <img src="https://placehold.co/100x150/a17a7e/f3ead3?text=Read+1" className="w-12 h-16 object-cover rounded-md mr-4" />
                <div>
                    <p className="font-semibold text-[var(--color-text)]">The Vanishing Half</p>
                    <p className="text-sm text-[var(--color-icon)]">Brit Bennett</p>
                </div>
            </div>
            <div className="flex items-center bg-[var(--color-box)] p-2 rounded-lg shadow-lg transition-transform duration-150 ease-in-out active:scale-95 cursor-pointer">
                <img src="https://placehold.co/100x150/a17a7e/f3ead3?text=Read+2" className="w-12 h-16 object-cover rounded-md mr-4" />
                <div>
                    <p className="font-semibold text-[var(--color-text)]">Circe</p>
                    <p className="text-sm text-[var(--color-icon)]">Madeline Miller</p>
                </div>
            </div>
        </div>
        <div>
            <h3 className="text-xl font-semibold mb-3 text-[var(--color-text)]">Achievements</h3>
            <div className="flex space-x-4">
                <div className="text-center p-3 bg-[var(--color-box)] rounded-lg flex-1 shadow-lg transition-transform duration-150 active:scale-95 cursor-pointer">
                    <Star size={24} className="mx-auto text-[var(--color-accent)]" />
                    <p className="text-xs mt-1 text-[var(--color-icon)]">Bookworm</p>
                </div>
                <div className="text-center p-3 bg-[var(--color-box)] rounded-lg flex-1 shadow-lg transition-transform duration-150 active:scale-95 cursor-pointer">
                    <Library size={24} className="mx-auto text-[var(--color-accent)]" />
                    <p className="text-xs mt-1 text-[var(--color-icon)]">Page Turner</p>
                </div>
            </div>
        </div>
    </div>
);

const SearchPage = () => {
    // UPDATED: Restored custom fonts and reverted to original vibrant Tailwind colors
    const genres = [
        { name: 'Fantasy', font: 'Pirata One', colorClass: 'bg-indigo-500' },
        { name: 'Horror', font: 'Creepster', colorClass: 'bg-red-600' },
        { name: 'Thriller', font: 'Oswald', colorClass: 'bg-gray-700' },
        { name: 'Sci-Fi', font: 'Orbitron', colorClass: 'bg-blue-500' },
        { name: 'Romance', font: 'MonteCarlo', colorClass: 'bg-pink-500' },
    ];

    return (
        <div className="p-4 animate-fade-in">
            <h2 className="text-2xl font-bold mb-4 text-[var(--color-text)]">Search</h2>
            <h3 className="text-lg font-semibold mb-3 text-[var(--color-text)]">Browse by Genre</h3>
            <div className="grid grid-cols-2 gap-4">
                {genres.map((genre) => (
                    <div
                        key={genre.name}
                        // UPDATED: Added the genre.colorClass and removed inline backgroundColor
                        className={`h-24 rounded-lg flex items-center justify-center text-white font-bold text-2xl shadow-lg p-2 transition-transform duration-150 ease-in-out active:scale-95 cursor-pointer ${genre.colorClass}`}
                        style={{
                            fontFamily: `'${genre.font}', sans-serif`,
                            textShadow: '2px 2px 4px rgba(0,0,0,0.5)'
                        }}
                    >
                        {genre.name}
                    </div>
                ))}
            </div>
        </div>
    );
};

const ForumsPage = () => (
    <div className="p-4 animate-fade-in">
        <h2 className="text-2xl font-bold mb-4 text-[var(--color-text)]">Forums</h2>
        <div className="space-y-3">
            <div className="bg-[var(--color-box)] p-3 rounded-lg shadow-lg transition-transform duration-150 ease-in-out active:scale-95 cursor-pointer">
                <p className="text-xs text-[var(--color-icon)]">r/fantasy</p>
                <p className="font-bold text-[var(--color-text)]">What are the best standalone fantasy novels?</p>
                <div className="flex text-xs text-[var(--color-icon)] mt-2 items-center">
                    <p className="mr-4">▲ 1.2k</p>
                    <p>💬 345 Comments</p>
                </div>
            </div>
            <div className="bg-[var(--color-box)] p-3 rounded-lg shadow-lg transition-transform duration-150 ease-in-out active:scale-95 cursor-pointer">
                <p className="text-xs text-[var(--color-icon)]">r/bookclub</p>
                <p className="font-bold text-[var(--color-text)]">This month's read: 'The House in the Cerulean Sea'</p>
                <div className="flex text-xs text-[var(--color-icon)] mt-2 items-center">
                    <p className="mr-4">▲ 876</p>
                    <p>💬 128 Comments</p>
                </div>
            </div>
        </div>
    </div>
);

const DiscoverPage = () => (
    <div className="h-full bg-black relative snap-y snap-mandatory overflow-y-scroll">
        {[
            { user: '@booklover23', caption: 'My top 5 reads from this year! #booktok', img: 'https://placehold.co/400x800/703c42/f3ead3?text=Video+1' },
            { user: '@readingwithjen', caption: 'Unboxing the latest fantasy release!', img: 'https://placehold.co/400x800/703c42/f3ead3?text=Video+2' },
            { user: '@bookreviews', caption: 'This book BROKE me...', img: 'https://placehold.co/400x800/703c42/f3ead3?text=Video+3' }
        ].map((video, index) => (
            <div key={index} className="h-full w-full flex-shrink-0 snap-start relative flex justify-center items-center">
                <img src={video.img} className="absolute top-0 left-0 w-full h-full object-cover" alt={`Video by ${video.user}`} />
                <div className="absolute bottom-20 left-4 z-10 p-2 bg-black bg-opacity-50 rounded-lg">
                    <p className="font-bold text-white">{video.user}</p>
                    <p className="text-sm text-gray-200">{video.caption}</p>
                </div>
            </div>
        ))}
    </div>
);


// --- Main App Structure ---
export default function App() {
    const [activeView, setActiveView] = useState('home');

    const renderView = () => {
        switch (activeView) {
            case 'home': return <HomePage />;
            case 'library': return <LibraryPage />;
            case 'search': return <SearchPage />;
            case 'forums': return <ForumsPage />;
            case 'discover': return <DiscoverPage />;
            default: return <HomePage />;
        }
    };

    const navItems = [
        { id: 'home', icon: Home, label: 'Home' },
        { id: 'library', icon: Library, label: 'Library' },
        { id: 'search', icon: Search, label: 'Search' },
        { id: 'forums', icon: MessageSquare, label: 'Forums' },
        { id: 'discover', icon: Film, label: 'Discover' },
    ];

    return (
        // Restored your theme to the main wrapper
        <div className="font-sans" style={{ backgroundColor: 'var(--color-background)' }}>
            {/* * STYLES ARE NOW DEFINED HERE
              * This imports your Google Fonts and defines your "Dusty Parchment" theme.
             */}
            <style>{`
                /* 1. Import your selected Google Fonts */
                @import url('https://fonts.googleapis.com/css2?family=Creepster&family=MonteCarlo&family=Orbitron:wght@700&family=Oswald:wght@700&family=Pirata+One&display=swap');

                /* 2. DEFINE YOUR COLOR SCHEME HERE */
                :root {
                    --color-background: #703c42;
                    --color-box: #a17a7e;
                    --color-icon: #c4acaf;
                    --color-text: #f3ead3;
                    --color-accent: #c9b474;
                }

                /* 3. Define your page-load animation */
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(5px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in {
                    animation: fadeIn 0.3s ease-in-out;
                }
            `}</style>
            <div className="w-full max-w-md mx-auto bg-[var(--color-background)] shadow-lg rounded-lg overflow-hidden h-screen flex flex-col">
                <header className="p-4 border-b border-[var(--color-box)] flex-shrink-0 shadow-lg z-10">
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Search for books, authors..."
                            className="w-full bg-[var(--color-box)] text-[var(--color-text)] placeholder:text-[var(--color-icon)] rounded-full pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
                        />
                        <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-icon)]" size={20} />
                    </div>
                </header>

                <main className="flex-grow overflow-y-auto">
                    {renderView()}
                </main>

                <nav
                    className="flex justify-around items-center p-2 bg-[var(--color-background)] border-t border-[var(--color-box)] flex-shrink-0 z-10"
                    style={{boxShadow: '0 -4px 12px -1px rgba(0,0,0,0.2)'}}
                >
                    {navItems.map(item => (
                        <button
                            key={item.id}
                            onClick={() => setActiveView(item.id)}
                            className={`flex flex-col items-center justify-center w-16 h-16 rounded-lg transition-all duration-200 active:scale-90 ${
                                activeView === item.id
                                    ? 'text-[var(--color-accent)]' // Your accent color
                                    : 'text-[var(--color-icon)]' // Your icon color
                            }`}
                        >
                            <item.icon size={24} />
                            <span className="text-xs mt-1">{item.label}</span>
                        </button>
                    ))}
                </nav>
            </div>
        </div>
    );
}

