import { MoveUpRight, Star } from 'lucide-react'


const Hero = () => {
    return <div className="text-black py-14 flex justify-center items-center flex-col px-4">
        <div className='flex justify-center items-center gap-x-2 border-blue-500 border rounded-full py-1 px-2'>
            <Star size={14} fill='#FDC800' className='text-yellow-400' />
            <p className='text-sm'>
                14 Days Free trial
            </p>
        </div>
        <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-[80px] font-semibold w-full lg:w-4/5 tracking-tighter leading-tight lg:leading-24 text-center">Unlock growth potential <br className="hidden md:block" /> of customer experiences</h2>
        <h3 className="pt-6 w-full lg:w-1/2 text-center tracking-normal font-light text-xl">
            Introduce the core value of the AI tools,
            Emphasising how they function as an intelligent business partner.
            <br />
            This section will provide a concise overview.
        </h3>
        <div className='flex flex-col sm:flex-row gap-4 pt-12 items-center'>
            <button className='bg-blue-500 px-6 py-4 rounded-lg flex gap-x-3 justify-center items-center w-full sm:w-auto'>
                <p className='font-semibold text-lg text-white'>
                    Get Started
                </p>
                <div className='p-1 rounded-lg bg-white'>
                    <MoveUpRight className='text-blue-500' size={18} />
                </div>
            </button>
            <button className='text-blue-500 bg-white border-blue-500 border px-6 py-4 rounded-lg flex gap-x-3 justify-center items-center w-full sm:w-auto'>
                <p className='font-semibold text-lg text-black'>
                    Get Started
                </p>
                <div className='p-1 rounded-lg bg-blue-500'>
                    <MoveUpRight className='text-white' size={18} />
                </div>
            </button>
        </div>

    </div>
}


export { Hero }