
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const API_URL = 'https://recipebook-f4bj.onrender.com/recipes';

// Fetch recipes from both APIs
export const fetchRecipes = createAsyncThunk(
  'recipes/fetchRecipes',
  async () => {
    const response = await fetch('https://dummyjson.com/recipes');

    if (!response.ok) {
      throw new Error('Failed to fetch recipes');
    }

    const data = await response.json();

    const addedResponse = await fetch(API_URL);

    if (!addedResponse.ok) {
      throw new Error('Failed to fetch added recipes');
    }

    const addedRecipes = await addedResponse.json();

    return [...data.recipes, ...addedRecipes];
  }
);

// Add recipe
export const addRecipe = createAsyncThunk(
  'recipes/addRecipe',
  async (recipe) => {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        ...recipe,
        isAdded: true
      })
    });

    if (!response.ok) {
      throw new Error('Failed to add recipe');
    }

    return await response.json();
  }
);

// Delete recipe
export const deleteRecipe = createAsyncThunk(
  'recipes/deleteRecipe',
  async (recipe) => {
    if (recipe.isAdded) {
      const response = await fetch(`${API_URL}/${recipe.id}`, {
        method: 'DELETE'
      });

      if (!response.ok) {
        throw new Error('Failed to delete recipe');
      }
    }

    return recipe.id;
  }
);

// Update recipe
export const updateRecipe = createAsyncThunk(
  'recipes/updateRecipe',
  async (recipe) => {
    if (recipe.isAdded) {
      const response = await fetch(`${API_URL}/${recipe.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(recipe)
      });

      if (!response.ok) {
        throw new Error('Failed to update recipe');
      }

      return await response.json();
    }

    return recipe;
  }
);

const initialState = {
  recipes: [],
  loading: false,
  error: null
};

const recipeSlice = createSlice({
  name: 'recipes',
  initialState,

  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(fetchRecipes.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchRecipes.fulfilled, (state, action) => {
        state.loading = false;
        state.recipes = action.payload;
      })

      .addCase(fetchRecipes.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      .addCase(addRecipe.fulfilled, (state, action) => {
        state.recipes.unshift(action.payload);
      })

      .addCase(deleteRecipe.fulfilled, (state, action) => {
        state.recipes = state.recipes.filter(
          (recipe) => recipe.id !== action.payload
        );
      })

      .addCase(updateRecipe.fulfilled, (state, action) => {
        const index = state.recipes.findIndex(
          (recipe) => recipe.id === action.payload.id
        );

        if (index !== -1) {
          state.recipes[index] = action.payload;
        }
      });
  }
});

export default recipeSlice.reducer;
