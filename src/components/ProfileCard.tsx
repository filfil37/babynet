import { Link } from "react-router";

type ProfileProps = {
    id: string,
    name: string,
    info: string,
    profilePhoto?: string
};

export default function ProfileCard({id, name, info, profilePhoto} : ProfileProps) {
    return (
        <div className="flex flex-col justify-between w-88 sm:w-auto my-4 mx-auto sm:mx-4 p-2  bg-white border border-violet-200 rounded-lg shadow-lg hover:scale-105 transition ease-in">
            <div className="flex justify-center w-auto sm:w-auto sm:h-64">
                <img src={profilePhoto ?? "no_image.png"} className="rounded-lg w-64 sm:w-max sm:h-auto sm:max-h-64"/>
            </div>
            
            <h3 className="text-center text-2xl m-2">{name}</h3>
            <p className="m-2 text-justify">{info}</p>
            <Link to={`/consultations/${id}`} className="flex border rounded-lg bg-violet-700 hover:bg-violet-900 text-white font-semibold cursor-pointer mx-auto my-2 p-2 flex justify-center">Check availability</Link>
        </div>
    )
}