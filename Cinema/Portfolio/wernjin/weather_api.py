from flask import Flask, request, jsonify
import requests

# Create flask app (Starts web application)
app = Flask(__name__)

# Weather API and endpoint
WEATHER_API_KEY = "42d535d40a5a042566246f013136ed1f"
WEATHER_URL = "https://api.openweathermap.org/data/2.5/weather" #endpoint to get current weather

# Create a route (URL path) that ppl can visit
# @app.route brings user to the get_weather func when user visit the /weather url
@app.route("/weather", methods = ["GET"])
def get_weather():
    city = request.args.get("city") # When user types in a city value, it will get it from the url and returns back to the user

    # If no city is provided, return error to client(user/browser)
    if not city:
        return jsonify({"error": "city parameter is required"}), 400
    
    # Make request to external API
    params = {"q": city, "appid": WEATHER_API_KEY}
        
    # Sends a GET request to the external API (to get the city weather info)
    response = requests.get(WEATHER_URL, params=params)

    #200:  OK — request was successful.
    #400:  Bad Request — your input (like the city) might be wrong.
    #401:  Unauthorized — maybe your API key is wrong.
    #404:  Not Found — the endpoint or city doesn’t exist.
    #500:  Internal Server Error — problem on the weather API server.

    # Check if the external API responded successfully 
    if response.status_code != 200:
        return jsonify({"error": "Failed to fetch weather data"}), 500
    
    # Coverts the HTTP request into a python dictionary(data)
    data = response.json()

    # Weather data (depends on each API)
    weather_info = {
        "city": data.get("name"),
        "temperature": data["main"]["temp"],
        "description": data["weather"][0]["description"],
        "humidity": data["main"]["humidity"],
        "wind_speed": data["wind"]["speed"]
    }

    return jsonify(weather_info)

# Tells python to start the web server when running python app.py
if __name__ == "__main__":
    app.run(debug=True)
