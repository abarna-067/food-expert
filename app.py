from flask import Flask, render_template, request, jsonify
from dotenv import load_dotenv
import requests
import os

# Load variables from .env
load_dotenv()

app = Flask(__name__)

# Read API key from environment variable
API_KEY = os.getenv("SPOONACULAR_API_KEY")
BASE_URL = "https://api.spoonacular.com"

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/recommend', methods=['POST'])
def recommend():
    ingredients = request.form.getlist('ingredients[]')
    query = ",".join(ingredients)

    try:
        # Call Spoonacular API to get recipes
        response = requests.get(
            f"{BASE_URL}/recipes/findByIngredients",
            params={
                "ingredients": query,
                "number": 10,
                "ranking": 1,
                "apiKey": API_KEY
            }
        )
        response.raise_for_status()
        recipes = response.json()
        results = [
            {"id": r["id"], "title": r["title"], "image": r["image"]}
            for r in recipes
        ]
        return jsonify(results)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/recipe/<int:recipe_id>')
def recipe_details(recipe_id):
    try:
        response = requests.get(
            f"{BASE_URL}/recipes/{recipe_id}/information",
            params={"apiKey": API_KEY}
        )
        response.raise_for_status()
        data = response.json()
        return jsonify({
            "title": data["title"],
            "summary": data["summary"],
            "instructions": data.get("instructions", "No instructions available."),
            "image": data.get("image", "")
        })
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True)
