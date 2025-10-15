
"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useUser, useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import { doc } from "firebase/firestore";

import { cn } from "@/lib/utils"

const allMenuItems = [
  { href: "/dashboard", label: "Dashboard", roles: ["student", "teacher"] },
  { href: "/modules/coding", label: "Coding", roles: ["student", "teacher"] },
  { href: "/modules/ai", label: "AI", roles: ["student", "teacher"] },
  { href: "/modules/tkj", label: "TKJ", roles: ["student", "teacher"] },
  { href: "/compiler", label: "Compiler", roles: ["student", "teacher"] },
  { href: "/ai-assistant", label: "AI Assistant", roles: ["student", "teacher"] },
  { href: "/model-builder", label: "Model Builder", roles: ["student", "teacher"] },
  { href: "/progress", label: "Progress", roles: ["student", "teacher"] },
  { href: "/community", label: "Community", roles: ["student", "teacher"] },
  { href: "/penilaian", label: "Penilaian", roles: ["teacher"] },
]

export function MainNav() {
  const pathname = usePathname()
  const { user } = useUser();
  const firestore = useFirestore();

  const userProfileRef = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return doc(firestore, `users/${user.uid}`);
  }, [user, firestore]);

  const { data: userProfile } = useDoc<{role: string}>(userProfileRef);
  const userRole = userProfile?.role || "student";

  const menuItems = allMenuItems.filter(item => item.roles.includes(userRole));

  if (!user) {
    // Hide all but dashboard for logged out users.
    const loggedOutItems = ["/dashboard"];
    return (
       <>
        {allMenuItems.filter(item => loggedOutItems.includes(item.href)).map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "text-muted-foreground transition-colors hover:text-foreground",
              pathname === item.href && "text-foreground"
            )}
          >
            {item.label}
          </Link>
        ))}
      </>
    )
  }

  return (
    <>
      {menuItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={cn(
            "text-muted-foreground transition-colors hover:text-foreground",
            pathname === item.href && "text-foreground"
          )}
        >
          {item.label}
        </Link>
      ))}
    </>
  )
}
