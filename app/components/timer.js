"use client";
import { IoMdClock } from "react-icons/io";
import { useEffect, useState } from "react";

export default function RotatingClock() {
    const [time, setTime] = useState(null);
    const [mounted, setMounted] = useState(false);

    function GetScssion() {
        const now = new Date()
        const hour = now.getHours()
        const min = now.getMinutes()
        const currentTime = hour * 60 + min

        {/* ---- conditions ---*/ }
        const time530AM = 5 * 60 + 30 //5:30 AM
        const time130PM = 13 * 60 + 30 //1:30 PM
        const time630PM = 18 * 60 + 30 //6:30 PM
        const time930PM = 21 * 60 + 30 //9:30 PM
        const time2AM = 2 * 60

        if (currentTime >= time630PM && currentTime < time930PM) {
            return 'NY and London Overlaps'
        }
        if (currentTime >= time530AM && currentTime < time130PM) {
            return "Asia Section"
        }
        if (currentTime >= time130PM && currentTime < time930PM) {
            return 'London Section'
        }
        if (
            currentTime >= time630PM ||
            currentTime < time2AM
        ) {
            return "New York Session";
        }
        return 'closed'

    }

    useEffect(() => {
        setMounted(true);

        const interval = setInterval(() => {
            setTime(new Date());
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    // Prevent SSR mismatch
    if (!mounted || !time) return null;

    const seconds = time.getSeconds();
    const minutes = time.getMinutes();
    const hours = time.getHours() % 12;

    const secondsDeg = seconds * 6;
    const minutesDeg = minutes * 6 + seconds * 0.1;
    const hoursDeg = hours * 30 + minutes * 0.5;





    const formatTime = (date) => {
        return date.toLocaleTimeString();
    };

    return (
        <div className="flex flex-col items-center justify-start min-h-full w-full bg-white p-4 inset-shadow-sm inset-shadow-zinc-500 rounded-lg">
            <p className={`text-lg font-bold mb-10 ${GetScssion() === 'London Section' && 'text-yellow-400'} 
                ${GetScssion() === 'NY and London Overlaps' && 'text-Red-400'} 
                ${GetScssion() === 'New York Session' && 'text-orange-400'} 
                ${GetScssion() === 'Asia Section' && 'text-blue-400'} 
                `}><span className="text-black mx-2">Open Market :  </span>{GetScssion()}</p>
            <div className="w-32 h-32 md:w-96 md:h-96 relative flex items-center justify-center ">
                <svg viewBox="0 0 200 200" className="w-full h-full">

                    {/* Outer circle */}
                    <circle
                        cx="100"
                        cy="100"
                        r="95"
                        stroke="#efb79d"
                        strokeWidth="2"
                        fill="none"
                        className="shadow-xl"
                    />

                    {/* Numbers */}
                    {Array.from({ length: 12 }, (_, i) => {
                        const num = i + 1;
                        const angle = (num * 30 - 90) * (Math.PI / 180);
                        const radius = 78;

                        const x = 100 + radius * Math.cos(angle);
                        const y = 100 + radius * Math.sin(angle);

                        return (
                            <text
                                key={num}
                                x={x}
                                y={y}
                                textAnchor="middle"
                                dominantBaseline="middle"
                                fontSize="12"
                                fontWeight="bold"
                                fill="#d178e7"
                            >
                                {num}
                            </text>
                        );
                    })}

                    {/* Hour hand */}
                    <line
                        x1="100"
                        y1="100"
                        x2="100"
                        y2="60"
                        stroke="black"
                        strokeWidth="5"
                        strokeLinecap="round"
                        transform={`rotate(${hoursDeg} 100 100)`}
                    />

                    {/* Minute hand */}
                    <line
                        x1="100"
                        y1="100"
                        x2="100"
                        y2="45"
                        stroke="black"
                        strokeWidth="3"
                        strokeLinecap="round"
                        transform={`rotate(${minutesDeg} 100 100)`}
                    />

                    {/* Second hand */}
                    <line
                        x1="100"
                        y1="100"
                        x2="100"
                        y2="35"
                        stroke="red"
                        strokeWidth="2"
                        strokeLinecap="round"
                        transform={`rotate(${secondsDeg} 100 100)`}
                    />

                    {/* Center dot */}
                    <circle cx="100" cy="100" r="4" fill="black" />
                </svg>
            </div>

            <div className="w-full  mt-10 inline-flex justify-around items-center gap-6">
                <div className="inline-flex gap-2  justify-center items-center">
                    <IoMdClock />
                    <p className={`text-lg font-bold ${GetScssion() === 'London Section' && 'text-yellow-400'} 
                ${GetScssion() === 'NY and London Overlaps' && 'text-Red-400'} 
                ${GetScssion() === 'New York Session' && 'text-orange-400'} 
                ${GetScssion() === 'Asia Section' && 'text-blue-400'} 
                `}>{formatTime(time)}</p>
                </div>

                <p>{time.toDateString()}</p>
            </div>
        </div>
    );
}
