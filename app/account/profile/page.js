import SelectCountry from "@/app/_components/Account/SelectCountry";
import UpdateProfileForm from "@/app/_components/Account/UpdateProfileForm";
import { auth } from "@/app/_lib/auth";
import { getGuest } from "@/app/_lib/data-services";

export const metadata = {
    title: "Update  profile",
    description: "Update your guest profile",
};

export default async function Page() {
    const session = await auth();
    const guest = await getGuest(session.user.email);


    return (
        <div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
                Update your profile
            </h2>

            <p className="text-sm md:text-base text-gray-700 mb-6">
                Providing the following information will make your check-in process
                faster and smoother. See you soon!
            </p>

            <UpdateProfileForm guest={guest}>
                <SelectCountry
                    name="nationality"
                    id="nationality"
                    className="px-5 py-3 bg-white text-gray-800 
                        w-full rounded-lg border border-gray-300 focus:border-gray-500 focus:outline-none"
                    defaultCountry={guest.nationality}
                />
            </UpdateProfileForm>
        </div>
    );
}