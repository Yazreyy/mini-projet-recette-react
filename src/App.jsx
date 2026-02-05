import {useEffect, useReducer} from 'react'
import {RecipeReducer} from './Reducer.js'
import Detail from './Recipe-detail'
import Grid from './Recipe-grid'
import './App.css'

function App() {
  const initialstate = {
    recipes : [],
    loading : false,
    selectedRecipe : null
}

const [state, dispatch] = useReducer(RecipeReducer, initialstate);

 useEffect(() => {

        const fetchRecipes = async () => {
            dispatch({ type: 'INIT' });

            const response = await fetch('https://dummyjson.com/recipes?limit=9');
            const result = await response.json();
            dispatch({ type: "LOADED", payload: result.recipes });
        };

        fetchRecipes();

    }, []);

  return (
    <div>
            {state.selectedRecipe ?(
            <Detail recipe = {state.selectedRecipe} dispatch = {dispatch}/>) :
            
            (<Grid recipes = {state.recipes} dispatch = {dispatch}/>)}
      </div>
  )
}

export default App
