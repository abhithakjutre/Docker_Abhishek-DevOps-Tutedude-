from flask import Flask, request, jsonify

app = Flask(__name__)

@app.route("/health", methods=["GET"])
def health():
    return jsonify({
        "status": "success",
        "message": "Flask Backend is running!"
    }), 200


@app.route("/api/register", methods=["POST"])
def register():
    data = request.get_json()

    if not data:
        return jsonify({
            "status": "error",
            "message": "Invalid request data"
        }), 400

    name = data.get("name")
    email = data.get("email")
    course = data.get("course")

    if not name or not email or not course:
        return jsonify({
            "status": "error",
            "message": "All fields are required"
        }), 400

    return jsonify({
        "status": "success",
        "message": "Student registered successfully!",
        "student": {
            "name": name,
            "email": email,
            "course": course
        }
    }), 201


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=False)
