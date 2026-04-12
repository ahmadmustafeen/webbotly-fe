import { CreateChatbot } from "@/app/components/CreateChatbot";
import { cookies } from "next/headers";
import { Suspense } from "react";



export default async function CreateChatbotPage() {
    const token = (await cookies()).get('accessToken')?.value;
    console.log({ token });



    return <Suspense>
        <CreateChatbot token={token} />
    </Suspense>
}