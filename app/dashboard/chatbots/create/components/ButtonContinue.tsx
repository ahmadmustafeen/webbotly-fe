export const ButtonContinue = ({ onClick, isLoading, label }: { onClick: () => void, isLoading?: boolean, label?: string }) => {
    return <button
        onClick={onClick}
        disabled={isLoading}
        className="rounded-lg cursor-pointer bg-linear-to-r from-[#0754ff] to-[#1c97dd] px-6 py-2.5 font-medium text-white transition-colors hover:bg-[#1E293B]"
    >
        {(!label && isLoading) ? "Processing..." : "Continue"}
        {label}
    </button>
}