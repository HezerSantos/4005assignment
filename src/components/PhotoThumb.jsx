import styled from "styled-components"

const PhotoBox = styled.div`
    display: grid;
    grid-template-columns: 110px 1fr;
    grid-gap: 2px;
    background-color: var(--list-box-back);
    margin: 0.75rem;
    padding: 0.5rem;
    place-self: center center;
    justify-content: space-evenly;

    & button{
        padding: 5px;
        font-size: 0.75em;
        border-radius: 3px;
        margin: 0;
    }

    & h3 {
        font-size: 0.85em;
        font-weight: bold;
    }

    & p {
        font-size: 0.75em;
        margin: 0.25em 0 0.25em 0;
    }

    & button {
        margin: 0 0.5em;
        min-width: 2.5em;
        cursor: pointer;
    }
    & img {
        width: 100px;
        height: 100px;
    }
`;

const addToFavorites = (setFavoriteData, id) => {
    setFavoriteData(prev => {
        const newSet = new Set(prev)
        newSet.add(id)

        return newSet
    })
}
const PhotoThumb = ({title, filename, city, country, photoData, setSelectedPhoto, id, setFavoriteData}) => {
    const imageSquareUrl = "https://www.randyconnolly.com/funwebdev/3rd/images/travel/square150/"

    return(
        <>
            <PhotoBox>
                <figure>
                    <img title={title} alt={title} src={`${imageSquareUrl}${filename}`} />
                </figure>
                <div>
                    <h3>{title}</h3>
                    <p>{city}, {country}</p>
                    <button onClick={() => setSelectedPhoto(photoData.get(id))}>View</button>
                    <button onClick={() => addToFavorites(setFavoriteData, id)}>❤</button>
                </div>
            </PhotoBox>
        </>
    )
}

export default PhotoThumb