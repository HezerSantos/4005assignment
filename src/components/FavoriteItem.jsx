const removeFromFavorites = (setFavoriteData, id) => {
    setFavoriteData(prev => {
        const newSet = new Set(prev)
        newSet.delete(id)
        return newSet
    })  
}
const FavoriteItem = ({id, photoData, setFavoriteData}) => {
    const imageSquareUrl = "https://www.randyconnolly.com/funwebdev/3rd/images/travel/square150/"
    return(
        <>
            <button onClick={() => removeFromFavorites(setFavoriteData, id)} className="favorite-item">
                <img src={`${imageSquareUrl}${photoData.get(id).filename}`} alt="" />
            </button>
        </>
    )
}


export default FavoriteItem