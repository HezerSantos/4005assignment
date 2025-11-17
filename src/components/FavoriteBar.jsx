import FavoriteItem from "./FavoriteItem"

const FavoriteBar = ({favoriteData, setFavoriteData, photoData}) => {
    return(
        <>
            <section className="favorites"> 
                <h1>Favorites</h1>
                {[...favoriteData].map(id => {
                    return(
                        <FavoriteItem 
                            key={id}
                            id={id}
                            photoData={photoData}
                            setFavoriteData={setFavoriteData}
                        />
                    )
                })}
            </section>
        </>
    )
}

export default FavoriteBar