import { useEffect, useState } from "react"
import axios from 'axios'
import EditPhotoForm from "../components/EditPhotoForm"
import Header from "../components/Header"
import PhotoList from "../components/PhotoList"
import FavoriteBar from "../components/FavoriteBar"

const PhotoBrowser = () => {
    const [ photoData, setPhotoData ] = useState(new Map([]))
    const [ selectedPhoto, setSelectedPhoto ] = useState(null)
    const [ isLoading, setIsLoading ] = useState(false)
    //Making it a set makes things a lot easier for dealing with duplicates
    const [ favoriteData, setFavoriteData ] = useState(new Set([]))
    const [ isHidden, setIsHidden ] = useState(false)
    useEffect(() => {
        const fetch = async() => {
            try{
                setIsLoading(true)
                //I like axios better than fetch
                const res = await axios.get("https://www.randyconnolly.com/funwebdev/3rd/api/travel/images.php?iso=gb")
                const data = res.data.map(item => {
                    //Return a [key, value] because this is the only info needed
                    return [
                        item.id,
                        {
                            id: item.id,
                            title: item.title,
                            city: item.location.city,
                            country: item.location.country,
                            filename: item.filename
                        }
                    ]
                })
                setPhotoData(new Map(data))
            } catch(e) {
                console.error(e)
            } finally {
                setIsLoading(false)
            }
        }
        fetch()
    }, [])
    //Useeffect for setting the default selected photo
    //isLoading is needed so that it only runs once. Needed the dependency to be isLoading
    useEffect(() => {
        if (photoData.size && !isLoading){
            setSelectedPhoto([...photoData][0][1])
        }
    }, [isLoading])

    //styled components were used for the PhotoThumb component
    return(
        <>
            <Header setIsHidden={setIsHidden} isHidden={isHidden}/>
            {!isHidden && (
                <FavoriteBar favoriteData={favoriteData} setFavoriteData={setFavoriteData} photoData={photoData}/>
            )}
            <section className="container">
                <PhotoList 
                    photoData={photoData}
                    setSelectedPhoto={setSelectedPhoto}
                    setFavoriteData={setFavoriteData}
                />
                {selectedPhoto && (
                    <EditPhotoForm 
                        title={selectedPhoto.title} 
                        city={selectedPhoto.city} 
                        country={selectedPhoto.country} 
                        filename={selectedPhoto.filename}
                        setPhotoData={setPhotoData}
                        id={selectedPhoto.id}
                    />
                )}
            </section>
        </>
    )
}

export default PhotoBrowser