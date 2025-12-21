import { EyeOff, MapPin, Users } from "lucide-react"
import Image from "next/image"
import TextExpander from "../TextExpander"

function Cabin({ cabin }) {
    const { name, description, image, maxCapacity } = cabin

    return (
        <div className="mb-16 md:mb-20 bg-[#d4cdc7] rounded-2xl p-6 md:p-8 lg:p-10">
            <div className="grid grid-cols-1 md:grid-cols-[3fr_4fr] gap-6 md:gap-10 lg:gap-16 items-center">
                <figure className="relative w-full aspect-square rounded-xl overflow-hidden">
                    <Image
                        src={image}
                        fill
                        priority
                        sizes="(max-width: 768px) 100vw, 42vw"
                        className="object-cover"
                        alt={`View of cabin ${name} in Marassi`}
                    />
                </figure>

                <div className="space-y-6 md:space-y-8">
                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold">Cabin {name}</h1>

                    <div className="text-sm md:text-base text-gray-700 leading-relaxed">
                        <TextExpander>{description}</TextExpander>
                    </div>

                    <ul className="flex flex-col gap-4">
                        <li className="flex gap-3 items-center">
                            <Users className="w-5 h-5 text-gray-700 flex-shrink-0" />
                            <span className="text-base md:text-lg text-gray-800">
                                For up to <span className="font-bold">{maxCapacity}</span> guests
                            </span>
                        </li>

                        <li className="flex gap-3 items-center">
                            <MapPin className="w-5 h-5 text-gray-700 flex-shrink-0" />
                            <span className="text-base md:text-lg text-gray-800">
                                Located in the heart of <span className="font-bold">Marassi, North Coast</span> (Egypt)
                            </span>
                        </li>

                        <li className="flex gap-3 items-center">
                            <EyeOff className="w-5 h-5 text-gray-700 flex-shrink-0" />
                            <span className="text-base md:text-lg text-gray-800">
                                Privacy <span className="font-bold">100%</span> guaranteed
                            </span>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default Cabin
