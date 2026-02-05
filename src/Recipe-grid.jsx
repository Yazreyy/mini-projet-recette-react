import Card from './Recipe-card'

function Grid({recipes, dispatch}){
    
    
    
    return(
            <ul className="recipe-grid">
            {recipes.map(recipe => (
            <Card
            key = {recipe.id}
            recipe = {recipe}
            dispatch = {dispatch} 
            />
            ))}
            </ul>
        
        
        );
}

export default Grid