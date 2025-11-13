from flask import Flask, request, jsonify
from flask_cors import CORS
import requests

app = Flask(__name__)
CORS(app)

OPENROUTER_API_KEY = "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"

@app.route("/chat", methods=["POST"])
def chat():
    user_input = request.json.get("message", "")

    headers = {
        "Authorization": f"Bearer {OPENROUTER_API_KEY}",
        "Content-Type": "application/json"
    }

    data = {
        "model": "gpt-4o-mini",
        "messages": [
            {"role": "system", "content": "You are a friendly and intelligent AI chatbot for a website."},
            {"role": "user", "content": user_input}
        ]
    }

    response = requests.post("https://openrouter.ai/api/v1/chat/completions", headers=headers, json=data)

    if response.status_code != 200:
        print(response.text)
        return jsonify({"reply": f"⚠️ API error: {response.status_code}"}), 500

    try:
        reply = response.json()["choices"][0]["message"]["content"]
    except Exception as e:
        print("Error parsing response:", e)
        print("Raw:", response.text)
        return jsonify({"reply": "⚠️ Error reading AI response."}), 500

    return jsonify({"reply": reply})

if __name__ == "__main__":
    app.run(debug=True, host="127.0.0.1", port=5000)
app.run(debug=True, host="0.0.0.0", port=5000)
