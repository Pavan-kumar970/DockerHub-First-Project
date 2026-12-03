from flask import Flask, render_template

app = Flask(__name__)

@app.get("/")
def game():
    return render_template("game.html")


@app.get("/game")
def game_page():
    return render_template("game.html")


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
