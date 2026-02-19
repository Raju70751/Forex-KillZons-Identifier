'use client'

import { useEffect, useState } from "react";
import { IoMdClock } from "react-icons/io";
import RotatingClock from './timer'

export default function FinalView() {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const interval = setInterval(() => {
            setTime(new Date());
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    const formatTime = (timezone) => {
        return new Intl.DateTimeFormat("en-US", {
            timeZone: timezone,
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: true,
        }).format(time);
    };

    return (
        <div className='w-full h-full flex flex-col justify-start items-center md:grid md:grid-cols-2'>
            <div className="p-2">
                <RotatingClock />
            </div>

            <div className="flex flex-col h-full w-full justify-start items-start gap-4 p-5">
                <div className="grid grid-cols-1 md:grid-cols-3 w-full gap-2">
                    <div className="bg-blue-100 text-blue-600 font-bold w-50 h-50 flex flex-col justify-center items-center inset-shadow-sm inset-shadow-blue-500/50  rounded-full p-4">
                        <h3>Asia (India)</h3>
                        <div className="inline-flex justify-center items-center gap-2">
                            <IoMdClock className="text-black text-xl" />
                            <p className="text-xl text-shadow-lg/30">{formatTime("Asia/Kolkata")}</p>
                        </div>

                    </div>

                    <div className="bg-yellow-100 text-yellow-600 font-bold w-50 h-50 flex flex-col justify-center items-center inset-shadow-sm inset-shadow-yellow-500/50  rounded-full rounded p-4">
                        <h3>London</h3>
                        <div className="inline-flex justify-center items-center gap-2">
                            <IoMdClock className="text-black text-xl" />
                            <p className="text-xl text-shadow-lg/40">{formatTime("Europe/London")}</p>
                        </div>
                    </div>

                    <div className="bg-red-100 text-red-500 font-bold  w-50 h-50 flex flex-col justify-center items-center inset-shadow-sm inset-shadow-red-500/50  rounded-full p-4">
                        <h3>New York</h3>
                        <div className="inline-flex justify-center font-bold items-center gap-2">
                            <IoMdClock className="text-black text-xl" />
                            <p className="text-xl text-shadow-lg/50">{formatTime("America/New_York")}</p>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col justify-start items-start gap-4 shadow-md p-3 rounded bg-white w-full">
                    <div className="bg-blue-50 rounded shadow-lg p-2 w-full">
                        <p>🇯🇵 Asian Kill Zone (Accumulation Phase)</p>
                        <p className="font-bold">⏰ 5:30 AM – 9:30 AM IST</p>
                    </div>

                    <div className="bg-yellow-50 rounded shadow-lg p-2 w-full">
                        <p>🇬🇧 London Kill Zone (Most Important)</p>
                        <p className="font-bold">⏰ 1:30 PM – 5:30 PM IST</p>
                    </div>

                    <div className="bg-red-50 rounded shadow-lg p-2 w-full">
                        <p>🇺🇸 New York Kill Zone</p>
                        <p className="font-bold">⏰ 6:30 PM – 10:30 PM IST</p>
                    </div>
                </div>

                <div className="shadow-xl">
                    <p>text</p>
                </div>
            </div>



        </div>
    )
}