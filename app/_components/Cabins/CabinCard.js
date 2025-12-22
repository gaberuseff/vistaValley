import { formatCurrency } from "@/app/_utils/helpers";
import { UsersRound } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

function CabinCard({ cabin }) {
    const { id, name, image, maxCapacity, regularPrice, discount } = cabin;

    return (
        <div className="group flex flex-row overflow-hidden rounded-2xl
            bg-[#d4cdc7] transition-all duration-300 hover:shadow-sm">
            <div className="relative w-2/5 aspect-square md:aspect-auto">
                <Image
                    className="object-cover w-full h-full"
                    src={image}
                    alt={`View of cabin ${name} in Marassi`}
                    quality={70}
                    fill
                    priority
                />
            </div>

            <div className="flex-1 p-6 md:p-7 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                    <h3 className="mt-2 text-lg md:text-xl font-bold text-gray-900">
                        {name}
                    </h3>

                    <div className="flex items-baseline justify-end gap-2">
                        {discount > 0 ? (
                            <div className="flex sm:flex-row flex-col sm:gap-2">
                                <p className="text-sm md:text-base text-gray-500 line-through">
                                    {formatCurrency(regularPrice)}
                                </p>
                                <p className="text-base md:text-lg font-bold text-gray-900">
                                    {formatCurrency(regularPrice - discount)}
                                </p>
                            </div>
                        ) : (
                            <p className="text-base md:text-lg font-bold text-gray-900">
                                {formatCurrency(regularPrice)}
                            </p>
                        )}
                    </div>
                </div>

                <p className="mt-2 text-sm md:text-base text-gray-700 flex items-center gap-2">
                    <UsersRound className="w-5 h-5 text-gray-700" /> <span>up to {maxCapacity} guests</span>
                </p>
                <div className="mt-4 flex justify-end">
                    <Link href={`/cabins/${id}`} className="btn-secondary 
                        group">
                        Details <span aria-hidden="true" className="ml-1">→</span>
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default CabinCard
