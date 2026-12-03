# Pavan's Game — Flask game

A Flask app served by Gunicorn on port 5000, featuring a redesigned Tic-Tac-Toe
game. Play against the computer or challenge a friend, and keep score across
rounds.

## Run locally with Docker

From this directory, build and run the image:

```powershell
docker build -t flask-docker-app:latest .
docker run --rm -p 5000:5000 flask-docker-app:latest
```

Open <http://localhost:5000> to play (or use <http://localhost:5000/game>).
Stop the container with Ctrl+C.

## Publish to Docker Hub

Create a repository on Docker Hub, then sign in and replace the username below:

```powershell
docker login
docker tag flask-docker-app:latest <dockerhub-username>/flask-docker-app:latest
docker push <dockerhub-username>/flask-docker-app:latest
```

## Push to GitHub

Create an empty repository on GitHub, then replace the URL below. Commit the
project changes before pushing:

```powershell
git add .
git commit -m "Redesign Pavan's Game"
git remote add origin https://github.com/<github-username>/<repository>.git
git branch -M main
git push -u origin main
```
