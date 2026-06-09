import SubscriptionPage from "@/app/components/Subscription";
import { cookies } from "next/headers";
import { Suspense } from "react";

export default async function Page() {
    const token = (await cookies()).get('accessToken')?.value;

    return (
        <Suspense>
            <SubscriptionPage token={token} />
        </Suspense>
    );
}
