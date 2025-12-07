"use client";
import { useState } from "react";
import { IFolder } from "@/app/type";
import { FaAngleDown, FaAngleRight } from "react-icons/fa6";

export default function FolderComponent({
  treeFolder,
}: {
  treeFolder: IFolder;
}) {
  const [isOpen, setOpen] = useState(false);

    const isFolder = treeFolder.children.length > 0;
    const collapseIcon = isOpen ? <FaAngleDown /> : <FaAngleRight />;

  return (
    <>
          <div tabIndex={0}
              className={`${isFolder ? "cursor-pointer" : ""} flex gap-2 items-center py-1`}
              onClick={() => setOpen(!isOpen)}
              aria-expanded={isFolder ? isOpen : undefined}
              onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setOpen(!isOpen);
                  }
              }}
          >
        {isFolder && <p>{collapseIcon}</p>}
              <p className="text-sm">{isFolder ? (isOpen ? "📂" : "📁") : "📄"}</p>
        <p>{treeFolder.name}</p>
      </div>

      {treeFolder.children.map((e) => {
        return (
          <div key={e.id}>
                {isOpen && 
                    <div className="pl-5 ml-2 border-l">
                        <FolderComponent treeFolder={e} />
                    </div>
                }
          </div>
        );
      })}
    </>
  );
}
