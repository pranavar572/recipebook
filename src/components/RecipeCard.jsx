
import React from 'react';
import { useDispatch } from 'react-redux';
import { deleteRecipe } from '../features/recipes/recipeSlice';

function RecipeCard({ recipe, onEdit, isAdded = false }) {
  const dispatch = useDispatch();

  return (
    <div className="card h-100 border-0 shadow-sm">
      <img
        src={recipe.image}
        className="card-img-top"
        alt={recipe.name}
        style={{ height: '210px', objectFit: 'cover' }}
      />

      <div className="card-body">
        <h5 className="card-title fw-bold">
          {recipe.name}
        </h5>

        <span className="badge bg-success mb-3">
          {recipe.cuisine}
        </span>

        <div className="d-flex gap-2">
          <button
            className="btn btn-outline-success btn-sm"
            onClick={() => onEdit(recipe)}
          >
            Edit
          </button>

          <button
            className="btn btn-outline-danger btn-sm"
            onClick={() => dispatch(deleteRecipe(recipe))}
          >
            {isAdded ? 'Remove' : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default RecipeCard;
