import Link from "next/link";

type PanelNavbarPage = "dashboard" | "posts" | "new-post" | "authors" | "category" | "tags" | "comments" | "contact-messages" | "settings";

export default function PanelNavbar({page}: {page: PanelNavbarPage}) {

    return (
        <nav className="space-y-2 flex-1">
          <Link href="/admin-panel" className={`block py-3 px-4 ${page === "dashboard" ? "bg-blue-600" : ""} rounded-lg font-medium`}>
            Dashboard
          </Link>
          <Link href="/admin-panel/posts" className={`block py-3 px-4 ${page === "posts" ? "bg-blue-600" : ""} rounded-lg transition`}>
            Posts
          </Link>
          <Link href="/admin-panel/posts/new" className={`block py-3 px-4 ${page === "new-post" ? "bg-blue-600" : ""} rounded-lg transition`}>
            + New Post
          </Link>
          <Link href="/admin-panel/authors" className={`block py-3 px-4 ${page === "authors" ? "bg-blue-600" : ""} rounded-lg transition`}>
            Authors
          </Link>
          <Link href="/admin-panel/category" className={`block py-3 px-4 ${page === "category" ? "bg-blue-600" : ""} rounded-lg transition`}>
            Categories
          </Link>
          <Link href="/admin-panel/tags" className={`block py-3 px-4 ${page === "tags" ? "bg-blue-600" : ""} rounded-lg transition`}>
            Tags
          </Link>
          <Link href="/admin-panel/comments" className={`block py-3 px-4 ${page === "comments" ? "bg-blue-600" : ""} rounded-lg transition`}>
            Comments
          </Link>
          <Link href="/admin-panel/contact-message" className={`block py-3 px-4 ${page === "contact-messages" ? "bg-blue-600" : ""} rounded-lg transition`}>
            Contact Messages
          </Link>
          <Link href="/admin-panel/settings" className={`block py-3 px-4 ${page === "settings" ? "bg-blue-600" : ""} rounded-lg transition`}>
            Settings
          </Link>
        </nav>
    )
}
