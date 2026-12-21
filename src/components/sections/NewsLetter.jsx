import React from 'react'
import { Input } from '../ui/input'
import { Button } from '../ui/button'




function NewsLetter() {
    return (
        <>
            <main>
                <section className="bg-[#F6F6F6]">
                    <div className='container'>
                        <div className="flex min-h-[430px] flex-col justify-center items-center lg:min-h-[200px] lg:flex-row lg:justify-between pb-14">

                            <div className="w-full text-center lg:w-1/2 lg:text-left lg:mt-0 pt-16">
                                <h1 className="text-3xl font-bold leading-tight sm:text-5xl lg:text-5xl">
                                    Join Our Newsletter
                                </h1>
                                <p className="mt-5 text-lg sm:text-xl description">
                                    We love to surprise our subscribers with occasional gifts.                                </p>
                            </div>
                            <div className="mt-8 pt-10 flex w-full gap-2 justify-center lg:justify-end lg:mt-0 pb-5 lg:pb-0  lg:w-1/2 ">
                                <Input placeholder="Enter your email" className="lg:w-[400px] py-6 bg-white" />
                                <Button variant="secondary" className="px-8 py-6 !rounded-md">Subscribe</Button>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </>
    )
}

export default NewsLetter