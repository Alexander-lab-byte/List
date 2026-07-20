export const Jimmy = (props) => {
    return (
        <div className="p-4 m-2 border rounded-lg shadow-sm bg-white max-w-sm">
            <div className="text-xl font-bold text-gray-800">{props.name}</div>
            <div className="text-lg font-semibold text-cyan-200">{props.price}</div>
            <div>{props.discount ? `=> ${props.price - (props.price * 10 / 100)}` : ''}</div>
            <div>
                {props.seatsLeft === 0
                    ? "Suudal uldeegui"
                    : props.seatsLeft <= 3
                    ? "Tsoohon suudal uldsen"
                    : ""}
            </div>
        </div>
    )
}
