export const RecipeReducer = (state, action) => {
    
    
    if(action.type === "INIT")
    {
        let newState = Object.assign({}, state, { loading: true });

        return newState;
    }
    else if(action.type === "LOADED")
    {
        let newState = Object.assign({}, state, { loading: false, recipes : action.payload });
        return newState;
    }
    
    if(action.type === "ShowDetail"){
        let newState = Object.assign({}, state, {selectedRecipe : action.payload});
        return newState;
    }
    if(action.type === "BackToMenu"){
        let newState = Object.assign({}, state, {selectedRecipe : null});
        return newState;
}
    return state;
}