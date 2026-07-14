"use client";
import { HelpCircle, LogOut, Menu } from "lucide-react";
import Image from "next/image";
import React, { FC, useState } from "react";
import logo from "@/assets/logo.webp";
import { navigationItems } from "@/utils/constants";
import Link from "next/link";
import { spawn } from "child_process";
import { Span } from "next/dist/trace";
import { usePathname } from "next/navigation";

const Sidebar: FC = () => {
  const [isCollabsed, setIsCollabsed] = useState(true);
  const path = usePathname();

  console.log(path);

  return (
    <div
      className={`bg-zinc-900 text-white border-r border-zinc-800 flex flex-col transition-all duration-300 h-screen ${
        isCollabsed ? "w-16" : "w-64"
      }`}
    >
      {/* Logo - Btn */}
      <div
        className={`py-6 px-4 border-b border-zinc-800 h-21 ${
          isCollabsed ? "px-4" : ""
        }`}
      >
        <div className="flex items-center justify-between">
          <div className="bg-white rounded-full flex items-center gap-1">
            <Image
              src={logo}
              alt="logo"
              width={30}
              height={30}
              className="rounded-full"
            />
            {!isCollabsed && (
              <h1 className="text-zinc-900 md:text-lg font-semibold pe-3 font-mono">
                Rudder
              </h1>
            )}
          </div>

          <button
            onClick={() => setIsCollabsed(!isCollabsed)}
            className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-zinc-800"
          >
            <Menu className="size-5" />
          </button>
        </div>
      </div>

      {/* Links */}
      <div className="flex-1 p-4 space-y-2">
        {navigationItems.map((item, key) => (
          <Link
            href={item.href}
            key={key}
            className={`flex items-center gap-3 px-3 py-2 rounded-lg transition ${
              isCollabsed ? "justify-center" : ""
            } ${
              item.href === path
                ? "bg-blue-600 text-white shadow-lg shadow-blue-500/25"
                : "text-gray-300 hover:text-white hover:bg-zinc-600"
            }`}
          >
            <item.icon className="size-5 shrink-0" />
            {!isCollabsed && (
              <span className="whitespace-nowrap">{item.label}</span>
            )}
          </Link>
        ))}
      </div>

      {/* Buttons */}
      <div className="p-4 border-t border-zinc-800 space-y-2">
        <button
          className={`flex items-center gap-3 px-3 py-2 rounded-lg text-gray-400 hover:text-blue-400 hover:bg-zinc-800 w-full ${
            isCollabsed ? "justify-center" : ""
          }`}
        >
          <HelpCircle className="size-5 shrink-0" />
          {!isCollabsed && <span>Help</span>}
        </button>

        <button
          className={`flex items-center gap-3 px-3 py-2 rounded-lg text-gray-400 hover:text-blue-400 hover:bg-zinc-800 w-full ${
            isCollabsed ? "justify-center" : ""
          }`}
        >
          <LogOut className="size-5 shrink-0" />
          {!isCollabsed && <span>Log Out</span>}
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
