function Detail({recipe, dispatch}){
    
    function handleMenu(){
        dispatch({type : "BackToMenu"})
    }
    
    return(
        
        <div className="recipe-detail">
            <button className="btn-back" onClick={handleMenu}>← Retour à la liste</button>

            <section className="recipe-detail">
                <div className="detail-header">
                    <img src={recipe.image} alt={recipe.name} className="detail-hero"/>
                    <div className="detail-title-block">
                        <h1>{recipe.name}</h1>
                        <div className="tags">
                            <span className="tag">{recipe.tags}</span>
                            <span className="tag">{recipe.tags}</span>
                            <span className="tag">{recipe.mealType}</span>
                        </div>
                    </div>
                    </div>
                    

                <div className="detail-grid">
                    <div className="detail-main">
                        <section>
                            <h2>Instructions</h2>
                            <ol className="instructions-list">
                                {recipe.instructions.map((instruction, index) => (
                                <li key = {index}>{instruction} </li>
                                ))}
                            </ol>
                        </section>
                    </div>

                    <aside className="detail-sidebar">
                        <div className="info-card">
                            <h3>Informations</h3>
                            <p><strong>Difficulté :</strong> {recipe.difficulty}</p>
                            <p><strong>Portions :</strong> {recipe.servings}</p>
                            <p><strong>Calories :</strong> {recipe.caloriesPerServing}</p>
                            <p><strong>Note :</strong> {recipe.rating} ⭐  {recipe.reviewCount}</p>
                        </div>

                        <div className="ingredients-card">
                            <h3>Ingrédients</h3>
                            <ul className="ingredients-list">
                                {recipe.ingredients.map((ingredient, index) => (
                                <li key = {index}>{ingredient} </li>
                                ))}
                            </ul>
                        </div>
                    </aside>
                </div>
            </section>
        </div>
        )
}

export default Detail