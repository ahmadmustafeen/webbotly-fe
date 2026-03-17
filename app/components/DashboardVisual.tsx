import Image from "next/image"

interface DashboardVisualProps {
    imageSrc?: string;
    imageAlt?: string;
}

const DashboardVisual = ({ imageSrc = '/images/dashboard.png', imageAlt = 'Dashboard Image' }: DashboardVisualProps) => {
    return <div className='w-11/12 mx-auto py-10'>
        <Image src={imageSrc} alt={imageAlt} className='rounded-xl border border-gray-200' height={2000} width={2000} />
    </div>
}


export { DashboardVisual }