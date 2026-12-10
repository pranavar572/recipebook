
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import Navbar from './components/Navbar';
import RecipeList from './components/RecipeList';
import RecipeForm from './components/RecipeForm';

import { fetchRecipes } from './features/recipes/recipeSlice';

function App() {
  const dispatch = useDispatch();

  const { recipes, loading, error } = useSelector(
    (state) => state.recipes
  );

  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editRecipe, setEditRecipe] = useState(null);
  const [showAddedRecipes, setShowAddedRecipes] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    dispatch(fetchRecipes());
  }, [dispatch]);

  const filteredRecipes = recipes.filter((recipe) =>
    recipe.cuisine.toLowerCase().includes(search.toLowerCase())
  );

  const addedRecipes = filteredRecipes.filter(
    (recipe) => recipe.isAdded
  );

  const handleAddClick = () => {
    setEditRecipe(null);
    setShowAddedRecipes(false);
    setShowForm(true);
  };

  const handleEdit = (recipe) => {
    setEditRecipe(recipe);
    setShowAddedRecipes(recipe.isAdded);
    setShowForm(true);
  };

  const handleClose = () => {
    setShowForm(false);
    setEditRecipe(null);
  };

  const handleSuccess = (text) => {
    setMessage(text);
    setTimeout(() => setMessage(''), 3000);
  };

  return (
    <div>
      <Navbar onAddClick={handleAddClick} />

      <div className="container py-5">

        {message && (
          <div className="alert alert-success text-center">
            {message}
          </div>
        )}

        <div className="text-center mb-5">
          <h1 className="fw-bold display-5">
            Discover Delicious Recipes
          </h1>

          <p className="text-muted mt-3">
            Explore, create and manage your favourite recipes
            from around the world.
          </p>
        </div>

        {!loading && !error && (
          <div className="row justify-content-center mb-4">
            <div className="col-md-6">
              <input
                type="text"
                className="form-control form-control-lg rounded-pill"
                placeholder="Search by cuisine..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
        )}

        {showForm && !loading && (
          <div className="row justify-content-center mb-5">
            <div className="col-md-7">
              <RecipeForm
                recipe={editRecipe}
                onClose={handleClose}
                onSuccess={handleSuccess}
              />
            </div>
          </div>
        )}

        {loading && (
          <div className="text-center py-5">
            <div className="spinner-border text-success"></div>
            <p className="mt-3">Loading recipes...</p>
          </div>
        )}

        {error && !loading && (
          <div className="alert alert-danger text-center">
            {error}
            <button
              className="btn btn-outline-danger btn-sm ms-3"
              onClick={() => dispatch(fetchRecipes())}
            >
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && (
          <>
            <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">

              <h3 className="fw-bold">
                {showAddedRecipes ? 'View Added Recipes' : 'All Recipes'}
              </h3>

              <div className="d-flex gap-2 flex-wrap">
                {!showAddedRecipes && (
                  <>
                    <button
                      className="btn btn-success rounded-pill px-4"
                      onClick={handleAddClick}
                    >
                      + Add Recipe
                    </button>

                    <button
                      className="btn btn-outline-success rounded-pill px-4"
                      onClick={() => {
                        setShowAddedRecipes(true);
                        setShowForm(false);
                        setEditRecipe(null);
                      }}
                    >
                      View Added Recipes
                    </button>
                  </>
                )}

                {showAddedRecipes && (
                  <button
                    className="btn btn-outline-success rounded-pill px-4"
                    onClick={() => {
                      setShowAddedRecipes(false);
                      setShowForm(false);
                      setEditRecipe(null);
                    }}
                  >
                    Back to All Recipes
                  </button>
                )}
              </div>
            </div>

            {showAddedRecipes ? (
              <RecipeList
                recipes={addedRecipes}
                onEdit={handleEdit}
                isAdded={true}
              />
            ) : (
              <RecipeList
                recipes={filteredRecipes}
                onEdit={handleEdit}
              />
            )}
          </>
        )}

      </div>
    </div>
  );
}

export default App;
