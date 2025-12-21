import SubmitButton from "@/app/_components/SubmitButton";
import { updateBooking } from "@/app/_lib/actions";
import { getBooking, getCabin } from "@/app/_lib/data-services";

export const metadata = {
    title: 'Edit Reservation'
}

export default async function Page({ params }) {
    const { bookingId } = params;
    const { numGuests, observations, cabinId } = await getBooking(bookingId);
    const { maxCapacity } = await getCabin(cabinId);

    return (
        <div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6">
                Edit Reservation #{bookingId}
            </h2>

            <form action={updateBooking} className="bg-[#d4cdc7] rounded-2xl py-8 
                md:px-12 sm:px-6 px-4 text-lg flex gap-6 flex-col">
                <input type="hidden" name="bookingId" value={bookingId} />

                <div className="flex flex-col gap-2">
                    <label htmlFor="numGuests" className="sm:text-lg text-base font-medium text-gray-800">How many guests?</label>
                    <select
                        name="numGuests"
                        id="numGuests"
                        defaultValue={numGuests}
                        className="px-5 py-3 bg-white text-gray-800 w-full rounded-lg border border-gray-300 focus:border-gray-500 focus:outline-none"
                        required
                    >
                        <option value="" key="">
                            Select number of guests...
                        </option>
                        {Array.from({ length: maxCapacity }, (_, i) => i + 1).map((x) => (
                            <option value={x} key={x}>
                                {x} {x === 1 ? "guest" : "guests"}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="flex flex-col gap-2">
                    <label htmlFor="observations" className="sm:text-lg text-base font-medium text-gray-800">
                        Anything we should know about your stay?
                    </label>
                    <textarea
                        name="observations"
                        defaultValue={observations}
                        className="px-5 py-3 bg-white text-gray-800 w-full rounded-lg border border-gray-300 focus:border-gray-500 focus:outline-none min-h-[120px]"
                    />
                </div>

                <div className="flex justify-end items-center gap-6">
                    <SubmitButton pendingText="Updating...">Update reservation</SubmitButton>
                </div>
            </form>
        </div>
    );
}