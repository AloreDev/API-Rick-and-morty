
export const CharacterCard = ({name, status, species, image}) => {
   return (
      <>
         <div className="character">
            <div className="character-image">
               <img className="character-image--elem" src={image} alt={name} />
               <span className="character-image--status">
                  {status}
               </span>
            </div>
            <div className="character-info">
               <p className="character-info--name">{name}</p>
               <span className="character-info--specie">{species}</span>
            </div>
         </div>
      </>
   )
}
