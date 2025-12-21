'use client'

import { formatCurrency } from "@/app/_utils/helpers";
import { differenceInDays, isPast, isSameDay, isWithinInterval } from "date-fns";
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";
import { useReservation } from "../../_context/ReservationContext";

function isAlreadyBooked(range, datesArr) {
    return (
        range.from &&
        range.to &&
        datesArr.some((date) =>
            isWithinInterval(date, { start: range.from, end: range.to })
        )
    );
}

function DateSelector({ settings, bookedDates, cabin }) {
    const { range, setRange, resetRange } = useReservation();
    const displayRange = isAlreadyBooked(range, bookedDates) ? {} : range;

    const { regularPrice, discount } = cabin;

    const numNights = differenceInDays(displayRange.to, displayRange.from); // calculate number of nights
    const cabinPrice = numNights * (regularPrice - discount); // calculate cabin price

    // SETTINGS
    const { minBookingLength,
        maxBookingLength } = settings;

    return (
        <div className="flex flex-col justify-between">
            <DayPicker
                className="pt-12 place-self-center text-xs sm:text-sm"
                mode="range"
                onSelect={(range) => setRange(range)}
                selected={displayRange}
                min={minBookingLength + 1}
                max={maxBookingLength}
                fromMonth={new Date()}
                fromDate={new Date()}
                toYear={new Date().getFullYear() + 5}
                captionLayout="dropdown"
                numberOfMonths={2}
                disabled={(currentDate) => isPast(currentDate) || bookedDates.some(date => isSameDay(date, currentDate))}
            />

            <div className="flex flex-col sm:flex-row items-center justify-between px-4 sm:px-6 py-4 sm:py-0 bg-[#bfb7b0] text-gray-800 sm:h-[72px] gap-3 sm:gap-0 rounded-xl">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 sm:gap-4 md:gap-6 w-full sm:w-auto">
                    <p className="flex gap-2 items-baseline">
                        {discount > 0 ? (
                            <>
                                <span className="text-xl sm:text-2xl font-bold">${regularPrice - discount}</span>
                                <span className="line-through font-semibold text-gray-600 text-sm sm:text-base">
                                    {formatCurrency(regularPrice)}
                                </span>
                            </>
                        ) : (
                            <span className="text-xl sm:text-2xl font-bold">${regularPrice}</span>
                        )}
                        <span className="text-sm sm:text-base">/night</span>
                    </p>
                    {numNights ? (
                        <>
                            <p className="bg-gray-700 text-white px-3 py-2 text-lg sm:text-2xl rounded">
                                <span>&times;</span> <span>{numNights}</span>
                            </p>
                            <p className="flex items-baseline gap-2">
                                <span className="text-sm sm:text-lg font-bold uppercase">Total</span>
                                <span className="text-xl sm:text-2xl font-semibold">${cabinPrice}</span>
                            </p>
                        </>
                    ) : null}
                </div>

                {range.from || range.to ? (
                    <button
                        className="border-2 border-gray-700 hover:bg-gray-700 hover:text-white transition-colors py-2 px-4 sm:px-6 text-sm font-semibold rounded w-full sm:w-auto"
                        onClick={() => resetRange()}
                    >
                        Clear
                    </button>
                ) : null}
            </div>
        </div>
    );
}

export default DateSelector;