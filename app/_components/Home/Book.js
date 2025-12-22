import Link from "next/link"

function Book() {
    return (
        <section className='max-w-5xl mx-auto flex flex-col text-center py-12 md:py-14 px-6 sm:px-8 lg:px-10
            bg-[#d4cdc7] my-8 rounded-2xl'>
            <div className="max-w-2xl mx-auto">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
                    Book Your Stay
                </h2>

                <p className="mt-3 text-base sm:text-lg opacity-80">
                    Find the perfect cabin for your next adventure.
                </p>
            </div>

            <Link href="/cabins" className="btn-primary mx-auto mt-6 md:mt-7">
                Book Now
            </Link>
        </section>
    )
}

export default Book
