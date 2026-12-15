export default function SchedulingSteps() {
    return (
        <div className="pt-8 px-2 flex flex-col justify-evenly gap-5 sm:flex-row">
            <div className="m-auto p-6 h-38 w-64 rounded-3xl text-center text-2xl bg-violet-50 outline outline-violet-300 shadow-md">
                <span className="rounded-full px-2 bg-violet-200 text-violet-950">1</span>
                <p className="mt-2 text-violet-950">Find an expert</p>
            </div>
            <div className="m-auto p-6 h-38 w-64 rounded-3xl text-center text-2xl bg-purple-50 outline outline-purple-300 shadow-md">
                <span className="rounded-full px-2 bg-purple-200 text-purple-950">2</span>
                <p className="mt-2 text-purple-950">Choose time that works for you</p>
            </div>
            <div className="m-auto p-6 h-38 w-64 rounded-3xl text-center text-2xl bg-fuchsia-50 outline outline-fuchsia-300 shadow-md">
                <span className="rounded-full px-2 bg-fuchsia-200 text-fuchsia-950">3</span>
                <p className="mt-2 text-fuchsia-950">Enter payment details</p>
            </div>
        </div>
    )
}