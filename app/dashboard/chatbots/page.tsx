import ChatbotsPage from "@/app/components/Chatbot";
import { cookies } from "next/headers";
import { Suspense } from "react";



export default async function ChatbotPage() {
    const token = (await cookies()).get('accessToken')?.value;
    console.log({ token });



    return <Suspense>
        <ChatbotsPage token={token} />
    </Suspense>
}