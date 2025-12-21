import Image from "next/image"
import Link from "@/app/_components/Link"


function HeaderLogo() {
    return (
        <>
            <Link href="/" className="flex items-center">
                <Image src="/logo.svg" width={32} height={32} alt="Vista Valley Logo" />
                <span className="ml-3 text-xl font-bold text-gray-800">Vista Valley</span>
            </Link>
        </>
    )
}

export default HeaderLogo