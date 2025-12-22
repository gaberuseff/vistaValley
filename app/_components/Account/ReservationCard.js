import { formatCurrency } from "@/app/_utils/helpers";
import { format, formatDistance, isPast, isToday, parseISO } from "date-fns";
import Image from "next/image";
import Link from "next/link";
import DeleteReservation from "./DeleteReservation";

const formatDistanceFromNow = (dateStr) =>
    formatDistance(parseISO(dateStr), new Date(), {
        addSuffix: true,
    }).replace("about ", "");

function ReservationCard({ booking, onDelete }) {

    const {
        id,
        startDate,
        endDate,
        numNights,
        totalPrice,
        numGuests,
        cabins: { name, image },
    } = booking;

    return (
        <div className="flex flex-col md:flex-row bg-[#d4cdc7] rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-sm">
            <div className="relative h-48 md:h-auto md:w-48 flex-shrink-0">
                <Image
                    src={image}
                    alt={`Cabin ${name}`}
                    fill
                    className="object-cover"
                />
            </div>

            <div className="flex-grow px-4 sm:px-6 py-4 sm:py-5 flex flex-col gap-4 sm:flex-row sm:justify-between">
                <div className="flex-1">
                    <div className="flex items-center justify-between mb-3">
                        <h3 className="text-base sm:text-lg font-bold text-gray-900">
                            {numNights} nights in Cabin {name}
                        </h3>
                        {isPast(new Date(startDate)) ? (
                            <span className="bg-yellow-100 text-yellow-800 px-3 py-1 uppercase text-xs font-bold rounded-full">
                                past
                            </span>
                        ) : (
                            <span className="bg-green-100 text-green-800 px-3 py-1 uppercase text-xs font-bold rounded-full">
                                upcoming
                            </span>
                        )}
                    </div>

                    <p className="text-xs sm:text-sm text-gray-700 mb-3">
                        {format(new Date(startDate), "EEE, MMM dd yyyy")} (
                        {isToday(new Date(startDate))
                            ? "Today"
                            : formatDistanceFromNow(startDate)}
                        ) &mdash; {format(new Date(endDate), "EEE, MMM dd yyyy")}
                    </p>

                    <div className="flex items-baseline space-x-4">
                        <p className="text-lg sm:text-xl font-bold text-gray-900">
                            {formatCurrency(totalPrice)}
                        </p>
                        <span className="text-gray-500">&bull;</span>
                        <p className="text-sm sm:text-base text-gray-700 font-medium">
                            {numGuests} guest{numGuests > 1 && "s"}
                        </p>
                    </div>
                </div>

                {!isPast(new Date(startDate)) && <div className="flex justify-end gap-2 sm:flex-col sm:justify-start">
                    <Link
                        href={`/account/reservations/edit/${id}`}
                        className="btn-third"
                    >
                        Edit
                    </Link>
                    <DeleteReservation bookingId={id} onDelete={onDelete} />
                </div>}
            </div>
        </div>
    );
}

export default ReservationCard;