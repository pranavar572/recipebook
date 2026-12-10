
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addRecipe, updateRecipe } from '../features/recipes/recipeSlice';

function RecipeForm({ recipe, onClose, onSuccess }) {
  const dispatch = useDispatch();

  const recipes = useSelector((state) => state.recipes.recipes);

  const [name, setName] = useState('');
  const [cuisine, setCuisine] = useState('');

  useEffect(() => {
    if (recipe) {
      setName(recipe.name || '');
      setCuisine(recipe.cuisine || '');
    } else {
      setName('');
      setCuisine('');
    }
  }, [recipe]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const existingImage = recipes.find(
      (item) =>
        item.name.toLowerCase().includes(name.toLowerCase()) ||
        name.toLowerCase().includes(item.name.toLowerCase())
    );

    const recipeData = {
      name,
      cuisine,
      image: recipe?.image || existingImage?.image || recipes[0]?.image
    };

    if (recipe) {
      dispatch(updateRecipe({
        ...recipe,
        ...recipeData,
        id: recipe.id
      }));
    } else {
      dispatch(addRecipe(recipeData));
    }

    onClose();

    if (onSuccess) {
      onSuccess(
        recipe ? 'Recipe updated successfully!' : 'Recipe added successfully!'
      );
    }
  };

  return (
    <div className="card p-4 shadow-sm border-0">
      <h4 className="fw-bold mb-3">
        {recipe ? 'Edit Recipe' : 'Add New Recipe'}
      </h4>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Recipe Name</label>
          <input
            type="text"
            className="form-control"
            placeholder="Enter recipe name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Cuisine</label>
          <input
            type="text"
            className="form-control"
            placeholder="Enter cuisine"
            value={cuisine}
            onChange={(e) => setCuisine(e.target.value)}
            required
          />
        </div>

        <div className="d-flex gap-2">
          <button type="submit" className="btn btn-success">
            {recipe ? 'Update Recipe' : 'Add Recipe'}
          </button>

          <button
            type="button"
            className="btn btn-secondary"
            onClick={onClose}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default RecipeForm;
