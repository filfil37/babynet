type ProfileProps = {
    name: string,
    info: string,
    profilePhoto?: string
}

export default function ProfileCard({name, info, profilePhoto} : ProfileProps) {
    return (
        <div className="my-4 mx-auto sm:mx-4 p-2  bg-white border border-violet-200 rounded-lg shadow">
            <div className="w-64 sm:w-auto sm:h-64"><img src={profilePhoto ?? "no_image.png"} className="rounded-lg w-64 sm:w-max sm:h-auto sm:max-h-64"/></div>
            
            <h3 className="text-center text-2xl m-2">{name}</h3>
            <p className="m-2">{info}</p>
            <button className="border rounded-lg bg-violet-700 hover:bg-violet-900 text-white font-semibold cursor-pointer mx-auto my-2 p-2 flex justify-center">Check availability</button>
        </div>
    )
}