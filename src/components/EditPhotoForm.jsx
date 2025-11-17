import { useEffect, useState } from "react"


const handlePhotoDataChange = (e, id, setPhotoData, setValue, key) => {
    setValue(e.target.value)

    setPhotoData(prev => {
        //Create new map for new memory address
        const newMap = new Map(prev)

        //Shallow copy the object
        const newValue = {...newMap.get(id)}

        //Set the key to the new value
        newValue[key] = e.target.value
        newMap.set(id, newValue)
        return newMap
    })
}
const InputItem = ({name, data, id, setPhotoData, objKey}) => {
    const [ value, setValue ] = useState(data)
    useEffect(() => {
        setValue(data)
    }, [data])
    return(
        <>
            <label>{name[0].toUpperCase() + name.slice(1)}</label>
            <input 
                type="text" 
                name={name} value={value} 
                onChange={(e) => handlePhotoDataChange(e, id, setPhotoData, setValue, objKey)}
            />
        </>
    )
}


const EditPhotoForm = ({title, city, country, filename, setPhotoData, id}) => {
    const imageMediumUrl = "https://www.randyconnolly.com/funwebdev/3rd/images/travel/medium640/"
    return(
        <>
            <article className="details">
                <div className="detailsPhotoBox">
                    <form className="photoForm">
                        <legend>
                            Edit Photo Details
                        </legend>
                        <img src={`${imageMediumUrl}${filename}`} alt={title} />
                        <InputItem 
                            name={"title"}
                            data={title}
                            id={id}
                            setPhotoData={setPhotoData}
                            objKey={"title"}
                        />
                        <InputItem 
                            name={"city"}
                            data={city}
                            id={id}
                            setPhotoData={setPhotoData}
                            objKey={"city"}
                        />
                        <InputItem 
                            name={"country"}
                            data={country}
                            id={id}
                            setPhotoData={setPhotoData}
                            objKey={"city"}
                        />
                    </form>
                </div>
            </article>
        </>
    )
}

export default EditPhotoForm