import Image from "next/image"


const DashboardVisual = () => {
    return <div className='w-11/12 mx-auto py-10'>
        <Image src={'/images/dashboard.png'} alt='Dashboard Image' className='rounded-xl border border-gray-200' height={2000} width={2000} />
    </div>
}


export { DashboardVisual }