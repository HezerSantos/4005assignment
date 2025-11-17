import PhotoThumb from "./PhotoThumb"

const PhotoList = ({photoData, setSelectedPhoto, setFavoriteData}) => {
    return(
        <>
            <article className="photos">
                {[...photoData].map(([id, data]) => {
                    return (
                        <PhotoThumb 
                            key={id}
                            title={data.title}
                            filename={data.filename}
                            city={data.city}
                            country={data.country}
                            photoData={photoData}
                            setSelectedPhoto={setSelectedPhoto}
                            id={id}
                            setFavoriteData={setFavoriteData}
                        />
                    )
                })}
            </article>
        </>
    )
}

export default PhotoList