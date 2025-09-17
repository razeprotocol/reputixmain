"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { RiUserSmileLine } from "react-icons/ri";
import { LuQrCode } from "react-icons/lu";
import { TbSettings2, TbSmartHome } from "react-icons/tb";
import { motion } from "framer-motion";

export default function BottomNav() {
  const pathname = usePathname();

  const items = [
    { href: "/home", label: "Home", icon: <TbSmartHome size={26} /> },
    { href: "/qr", label: "QR Scanner", icon: <LuQrCode size={26} /> },
    { href: "/profile", label: "Profile", icon: <RiUserSmileLine size={26} /> },
    // { href: "/settings", label: "Settings", icon: <TbSettings2 size={26} /> },
  ];

  const activeIndex = items.findIndex((i) => i.href === pathname);

  return (
    <nav className="fixed left-0 right-0 bottom-8 flex justify-center z-50">
      <div className="px-4">
        <div className="relative flex gap-3 px-3 py-2 rounded-3xl bg-[#212528] rounded-full">
          {/* Sliding background under icons */}
          <motion.div
            layout
            animate={{ x: activeIndex * (3.5 * 16 + 12) }} // 4.5rem + gap(0.75rem=12px)
            transition={{ type: "spring", stiffness: 500, damping: 40 }}
            //@ts-expect-error @ts-ignore
            className="absolute top-2 left-3 w-[3.5rem] h-[3.5rem] rounded-full shadow-xl"
            style={{ backgroundColor: "var(--primary)", zIndex: 0 }}
          />

          {items.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={` z-10 w-[3.5rem] h-[3.5rem] rounded-full flex items-center 
                    justify-center transition-transform duration-200 ${
                      active ? "text-gray-100" : "text-gray-100 "
                    }`}
              >
                {item.icon}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
