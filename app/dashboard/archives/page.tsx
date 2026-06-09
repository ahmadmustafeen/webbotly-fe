import ArchivesPage from "@/app/components/Archives";
import { cookies } from "next/headers";
import { Suspense } from "react";

export default async function ArchivePage() {
    const token = (await cookies()).get('accessToken')?.value;

    return (
        <Suspense>
            <ArchivesPage token={token} />
        </Suspense>
    );
}
