'use client';

import Image from "next/image";
import { useReservation } from "../../_context/ReservationContext";
import { differenceInDays } from "date-fns";
import { createBooking } from "@/app/_lib/actions";
import SubmitButton from "../SubmitButton";

function ReservationForm({ cabin, user }) {
    const { range } = useReservation();
    const { maxCapacity, regularPrice, discount, id } = cabin;

    const startDate = range.from;
    const endDate = range.to;

    const numNights = startDate && endDate ? differenceInDays(endDate, startDate) : 0;
    const cabinPrice = numNights * (regularPrice - discount);

    const bookingData = {
        startDate,
        endDate,
        numNights,
        cabinPrice,
        cabinId: id,
    }

    const createBookingWithData = createBooking.bind(null, bookingData);

    return (
        <div className='scale-[1.01]'>
            <div className='bg-[#bfb7b0] text-gray-800 sm:px-16 px-6 py-2 flex justify-between items-center rounded-t-xl'>
                <p className="font-medium">Logged in as</p>

                <div className='flex gap-4 items-center'>
                    <Image
                        // Important to display google profile images
                        referrerPolicy='no-referrer'
                        className='rounded-full'
                        src={user.image}
                        alt={user.name}
                        height={32}
                        width={32}
                    />
                    <p className="font-medium">{user.name.split(' ')[0]}</p>
                </div>
            </div>

            <form action={createBookingWithData} className='bg-[#d4cdc7] py-10 px-6 sm:px-16 text-lg flex gap-5 flex-col rounded-b-xl'>
                <div className='space-y-2'>
                    <label htmlFor='numGuests' className="sm:text-lg text-sm font-medium text-gray-800">How many guests?</label>
                    <select
                        name='numGuests'
                        id='numGuests'
                        className='px-5 py-3 bg-white text-gray-800 sm:text-base text-xs
                            w-full rounded-lg border border-gray-300 focus:border-gray-500 focus:outline-none'
                        required
                    >
                        <option value='' key=''>
                            Select number of guests...
                        </option>
                        {Array.from({ length: maxCapacity }, (_, i) => i + 1).map((x) => (
                            <option value={x} key={x}>
                                {x} {x === 1 ? 'guest' : 'guests'}
                            </option>
                        ))}
                    </select>
                </div>

                <div className='flex flex-col gap-3'>
                    <label htmlFor='observations' className="sm:text-lg text-sm font-medium text-gray-800">
                        Anything we should know about your stay?
                    </label>
                    <textarea
                        name='observations'
                        id='observations'
                        className='px-5 py-3 bg-white text-gray-800 w-full rounded-lg border 
                            border-gray-300 focus:border-gray-500 focus:outline-none
                            sm:text-base text-xs'
                        placeholder='Any pets, allergies, special requirements, etc.?'
                    />
                </div>

                <div className='flex justify-end items-center gap-6'>
                    {
                        !(startDate && endDate) ? (
                            <p className="text-sm md:text-base text-gray-700">Please select a date range.</p>
                        ) : (
                            <SubmitButton pendingText="Reserving...">Reserve now</SubmitButton>
                        )
                    }
                </div>
            </form>
        </div>
    );
}

export default ReservationForm;