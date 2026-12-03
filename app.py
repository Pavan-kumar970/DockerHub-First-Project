from flask import Flask, render_template

app = Flask(__name__)


@app.get("/")
def hello():
    return "Hello from Flask"


@app.get("/game")
def game():
    return render_template("game.html")
