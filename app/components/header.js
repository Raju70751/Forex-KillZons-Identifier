'use client'

import { SiTimescale } from "react-icons/si";
import { MdOutlineLabelImportant } from "react-icons/md";
import Link from "next/link";

export default function Header() {
    return (
        <nav className="px-10 p-2 inline-flex justify-between items-center w-full bg-zinc-50 mb-2">
            <Link href={'/'}>
                <SiTimescale className="text-4xl" />
            </Link>
            <Link href={'/important'}>
                <MdOutlineLabelImportant className="text-4xl" />
            </Link>

        </nav>

    )
}