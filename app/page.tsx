import FolderComponent from "@/app/components/FolderComponent"
import { treeFolder } from "@/app/data/files"

export default function Index() {
  return (
    <div className="p-5">
      <FolderComponent treeFolder={treeFolder} />
    </div>
  )
}