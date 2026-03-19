import { Construction } from "lucide-react";

export function ComingSoon({ title }: { title: string }) {
    return (
        <div className="flex h-full min-h-[60vh] flex-col items-center justify-center p-6 text-center">
            <div className="mb-6 rounded-full bg-slate-100 p-6 text-slate-400">
                <Construction className="h-12 w-12" />
            </div>
            <h1 className="mb-2 text-2xl font-semibold text-slate-900">{title}</h1>
            <p className="max-w-sm text-slate-500">
                We are working hard to bring you this feature. Check back soon!
            </p>
        </div>
    );
}
