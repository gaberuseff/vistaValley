import { MountainSnow, Sparkles, UtensilsCrossed } from 'lucide-react';

const features = [
    {
        id: 1,
        name: 'Breathtaking Vistas',
        description: "Perched in the heart of the valley, our cabins offer panoramic windows that frame nature's ever-changing masterpiece.",
        icon: MountainSnow,
    },
    {
        id: 2,
        name: 'Gourmet Dining',
        description: 'Savor locally-sourced, world-class cuisine at our signature restaurant, where every dish is a celebration of flavor.',
        icon: UtensilsCrossed,
    },
    {
        id: 3,
        name: 'Unforgettable Experiences',
        description: "From guided nature hikes to serene spa treatments, curate a stay that's as adventurous or as tranquil as you desire.",
        icon: Sparkles,
    },
];

function Features() {
    return (
        <section className="py-12 md:py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-10 md:mb-12">
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
                        An Experience Beyond Compare
                    </h2>
                    <p className="mt-3 text-base sm:text-lg opacity-80">
                        Discover what makes a stay at Vista Valley truly unique.
                    </p>
                </div>

                {/* Features Grid */}
                <div className="grid gap-5 md:gap-6 lg:grid-cols-3 md:grid-cols-1 max-w-6xl mx-auto">
                    {features.map((feature, index) => (
                        <div
                            key={feature.id}
                            className={`group flex flex-col items-start p-6 md:p-7 rounded-2xl transition-all duration-300 hover:shadow-lg hover:-translate-y-1
                                ${index === 0 ? 'bg-[#d4cdc7]' : ''}
                                ${index === 1 ? 'bg-[#c9c1ba]' : ''}
                                ${index === 2 ? 'bg-[#bfb7b0]' : ''}
                            `}
                        >
                            {/* Icon */}
                            <div className="p-2.5 rounded-xl bg-white/50 backdrop-blur-sm group-hover:bg-white/70 transition-colors duration-300">
                                <feature.icon className="w-6 h-6 text-gray-800" />
                            </div>

                            {/* Content */}
                            <div className="mt-5">
                                <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2">
                                    {feature.name}
                                </h3>
                                <p className="text-sm md:text-sm leading-relaxed text-gray-700">
                                    {feature.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Features;
