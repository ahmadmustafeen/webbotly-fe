

interface iHeadingWithSub {
    subHeading: string;
    heading: string;
}
const HeadingWithSub = ({ subHeading, heading }: iHeadingWithSub) => {
    return <div className='py-4 flex justify-center items-center flex-col'>
        <h4 className='text-xl text-blue-500 font-light pb-4'>{subHeading}</h4>
        <h3 className='text-5xl text-black max-w-xl text-center font-semibold'>{heading}</h3>
    </div>
}

export { HeadingWithSub }