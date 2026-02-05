function Card({recipe, dispatch}){
    
    function handleShowDetail(){
        dispatch({type : "ShowDetail" , payload : recipe});
    }
    
    
    return (
                    <article className="recipe-card"> 
                    <div className="card-image">
                        <img src={recipe.image} alt= {recipe.name}/>
                        <span className="badge">{recipe.cuisine}</span>
                    </div>
                    <div className="card-content">
                        <h3>{recipe.name}</h3>
                        <div className="card-meta">
                            <span>{recipe.prepTimeMinutes + recipe.cookTimeMinutes} min</span>
                            <span>{recipe.caloriesPerServing} kcal</span>
                        </div>
                        <div className="card-footer">
                            <span className="difficulty easy">{recipe.difficulty}</span>
                            <button className="btn-details" onClick={handleShowDetail}>Voir la recette</button>
                        </div>
                    </div>
                    </article>
        
        
        )
}

export default Card