import React, { ElementType } from "react";
import Link from "next/link";

type ItemContactProps = {
  IconFa: ElementType;
  LinkContact: string;
  href?: string;
};

export default function ItemContact({ IconFa, LinkContact, href }: ItemContactProps) {
  const link = href ?? "";

  return (
    <div className="w-full flex items-center break-words">
      <span className="mr-4 flex">
        {/* Se seu ícone é do react-icons, ele aceita `size`. 
           Se não aceitar, troque por: <IconFa className="w-[30px] h-[30px]" /> */}
        <IconFa size={30} className="shrink-0" />
      </span>

      {link ? (
        <Link
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#00ff00] cursor-pointer no-underline"
        >
          {LinkContact}
        </Link>
      ) : (
        <p className="text-[#00ff00] text-left">
          {LinkContact}
        </p>
      )}
    </div>
  );
}
