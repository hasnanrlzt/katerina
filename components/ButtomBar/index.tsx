"use client"

import { usePathname } from "next/navigation"
import Home from "@/assets/images/home.svg";
import Receipt from "@/assets/images/receipt.svg";
import Promo from "@/assets/images/promo.svg";
import Help from "@/assets/images/help.svg";
import Link from "next/link";

type Props = {}

function ButtomBar({ }: Props) {

    const pathName = usePathname();

    const mainMenu = [
        {
            key: "homepage",
            label: "Home",
            icon: <Home />,
            slug: "/",
        },
        {
            key: "order",
            label: "Order",
            icon: <Receipt />,
            slug: "/orders",
        },
        {
            key: "promo",
            label: "Promo",
            icon: <Promo />,
            slug: "/promos",
        },
        {
            key: "help",
            label: "Help",
            icon: <Help />,
            slug: "/helps",
        },
    ]
    return (
        <div className="sticky bottom-4 px-4 z-50">
            <ul
                className="rounded-full flex justify-evenly gap-x-3 bg-white shadow-[0px_12px_30px_0px_#07041517] p-3"
            >
                {
                    mainMenu.map(menu => {
                        let isActive = false
                        if (!!menu.slug) {
                            if (
                                pathName === menu.slug ||
                                (pathName.startsWith(menu.slug) &&
                                    pathName.charAt(menu.slug.length) === "/")
                            ) {
                                isActive = true;
                            }
                        }
                        return <li className="" key={menu.key}>
                            <Link
                                aria-current={isActive ? "true" : "false"}
                                href={menu.slug}
                                className={["flex flex-col items-center rounded-full px-3 py-1 w-17.5",
                                    isActive ? "bg-color1 text-white" : "text-gray-2"
                                ].join(" ")}
                            >
                                {menu.icon}
                                <span className="text-sm">{menu.label}</span>
                            </Link>
                        </li>
                    })
                }
            </ul>
        </div>
    )
}

export default ButtomBar