'use client';

import { updateProfile } from "@/app/_lib/actions";
import Image from "next/image";
import SubmitButton from "../SubmitButton";


function UpdateProfileForm({ children, guest }) {
    const { fullName, email, nationality, nationalId, countryFlag } = guest

    return (
        <form action={updateProfile}
            className="bg-[#d4cdc7] rounded-2xl py-8 px-6 sm:px-8 md:px-12 text-lg flex gap-6 flex-col">
            <div className="space-y-2">
                <label className="text-base sm:text-lg font-medium text-gray-800">Full name</label>
                <input
                    defaultValue={fullName}
                    name="fullName"
                    className="px-5 py-3 bg-white text-gray-800 w-full rounded-lg border border-gray-300 focus:border-gray-500 focus:outline-none disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-500"
                />
            </div>

            <div className="space-y-2">
                <label className="text-base sm:text-lg font-medium text-gray-800">Email address</label>
                <input
                    defaultValue={email}
                    name="email"
                    disabled
                    className="px-5 py-3 bg-white text-gray-800 w-full rounded-lg border border-gray-300 focus:border-gray-500 focus:outline-none disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-500"
                />
            </div>

            <div className="space-y-2">
                <div className="flex items-center justify-between">
                    <label htmlFor="nationality" className="text-base sm:text-lg font-medium text-gray-800">Where are you from?</label>
                    {countryFlag && <Image
                        width={30}
                        height={15}
                        src={countryFlag}
                        alt="Country flag"
                        className="h-5 rounded-sm"
                    />}
                </div>

                {children}
            </div>

            <div className="space-y-2">
                <label htmlFor="nationalId" className="text-base sm:text-lg font-medium text-gray-800">National ID number</label>
                <input
                    defaultValue={nationalId ?? ''}
                    name="nationalId"
                    className="px-5 py-3 bg-white text-gray-800 w-full rounded-lg border border-gray-300 focus:border-gray-500 focus:outline-none"
                />
            </div>

            <div className="flex justify-end items-center gap-6">
                <SubmitButton pendingText="Updating...">Update</SubmitButton>
            </div>
        </form>
    )
}



export default UpdateProfileForm
