import VisitorsPage from "@/app/components/Visitors";
import { cookies } from "next/headers";
import { Suspense } from "react";

export default async function VisitorPage() {
    const token = (await cookies()).get('accessToken')?.value;

    return (
        <Suspense>
            <VisitorsPage token={token} />
        </Suspense>
    );
}
