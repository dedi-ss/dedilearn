
import { Suspense } from 'react';
import { SearchClient } from './search-client';
import { Skeleton } from '@/components/ui/skeleton';

function SearchSkeleton() {
    return (
        <div className="space-y-6">
            <Skeleton className="h-8 w-1/2" />
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 3 }).map((_, i) => (
                    <div key={i} className="space-y-3 rounded-lg border p-4">
                        <Skeleton className="h-5 w-3/4" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-5/6" />
                        <div className="flex justify-between items-center pt-2">
                            <Skeleton className="h-4 w-20" />
                            <Skeleton className="h-9 w-24" />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}


export default function SearchPage() {
    return (
        <Suspense fallback={<SearchSkeleton />}>
            <SearchClient />
        </Suspense>
    );
}
