import React from 'react';
import RecipeCard from './RecipeCard';

function RecipeList({ recipes, onEdit, isAdded = false }) {
  if (recipes.length === 0) {
    return (
      <div className="text-center py-5">
        <h4>No recipes found!</h4>

        <p className="text-muted">
          {isAdded
            ? 'You have not added any recipes yet.'
            : 'Try another cuisine.'}
        </p>
      </div>
    );
  }

  return (
    <div className="row g-4">
      {recipes.map((recipe) => (
        <div className="col-md-4 col-sm-6" key={recipe.id}>
          <RecipeCard
            recipe={recipe}
            onEdit={onEdit}
            isAdded={isAdded}
          />
        </div>
      ))}
    </div>
  );
}

export default RecipeList;