from flask import Flask, render_template, request, jsonify
import random
app = Flask(__name__)
code = str(random.randint(1000, 9999))
@app.route("/")
def home():
    return render_template("index.html")
@app.route("/check", methods=["POST"])
def check():
    guess = request.json["guess"]
    result = []
    for i in range(4):
        if guess[i] == code[i]:
            result.append("green")
        elif guess[i] in code:
            result.append("yellow")
        else:
            result.append("gray")
    return jsonify({
        "result": result,
        "code": code
    })
@app.route("/new")
def new_game():
    global code
    code = str(random.randint(1000, 9999))
    return jsonify("new game")
if __name__ == "__main__":
    app.run(debug=True)