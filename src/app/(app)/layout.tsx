import Link from "next/link";
import Image from "next/image";
import { MainNav } from "@/components/main-nav";
import { UserNav } from "@/components/user-nav";
import { Search } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { SearchInput } from "@/components/search-input";


export default function AppLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const logo = PlaceHolderImages.find(p => p.id === 'app-logo');
  return (
      <div className="flex min-h-screen w-full flex-col">
        <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6">
          <nav className="hidden flex-col gap-6 text-lg font-medium md:flex md:flex-row md:items-center md:gap-5 md:text-sm lg:gap-6">
            <Link
              href="/dashboard"
              className="flex items-center gap-2 text-lg font-semibold md:text-base"
            >
              {logo && <Image src={logo.imageUrl} alt="Dedi Learn" width={32} height={32} data-ai-hint={logo.imageHint} className="h-8 w-8 rounded-full object-cover"/>}
              <span className="font-bold">Dedi Learn</span>
            </Link>
            <MainNav />
          </nav>
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="shrink-0 md:hidden"
              >
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <nav className="grid gap-6 text-lg font-medium">
                <Link
                  href="/dashboard"
                  className="flex items-center gap-2 text-lg font-semibold"
                >
                  {logo && <Image src={logo.imageUrl} alt="Dedi Learn" width={32} height={32} data-ai-hint={logo.imageHint} className="h-8 w-8 rounded-full object-cover"/>}
                  <span>Dedi Learn</span>
                </Link>
                <MainNav />
              </nav>
            </SheetContent>
          </Sheet>
          <div className="flex w-full items-center justify-end gap-4 md:ml-auto md:gap-2 lg:gap-4">
            <SearchInput />
            <UserNav />
          </div>
        </header>
        <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
          {children}
        </main>
      </div>
  )
}
