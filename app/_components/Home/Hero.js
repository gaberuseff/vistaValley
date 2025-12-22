import Image from "next/image";
import Link from "next/link";

function Hero() {
    return (
        <section className="mx-auto max-w-7xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-center">
                {/* Text Content - Left Side */}
                <div className="order-2 md:order-1 flex flex-col justify-center px-6 sm:px-8 md:px-10 lg:px-12 py-8 md:py-12">
                    <div className="max-w-xl">
                        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight">
                            Beyond the Horizon,
                            <span className="block mt-2 md:mt-3">Your Sanctuary Awaits</span>
                        </h1>

                        <p className="mt-5 md:mt-7 text-base sm:text-lg md:text-xl lg:text-2xl font-normal leading-relaxed opacity-80">
                            At Vista Valley, every view is a masterpiece and every moment is a treasure.
                        </p>

                        <div className="mt-7 md:mt-9">
                            <Link href="/cabins" className="btn-primary">
                                Explore Our Cabins
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Image - Right Side */}
                <div className="order-1 md:order-2 relative h-[300px] sm:h-[400px] md:h-[500px] lg:h-[550px] rounded-2xl overflow-hidden">
                    <Image
                        src="/images/heroImages/hero3.webp"
                        fill
                        priority
                        alt="A panoramic view of the Vista Valley hotel nestled in a lush, green valley at sunset."
                        className="object-cover"
                    />
                </div>
            </div>
        </section>
    );
}

export default Hero;
