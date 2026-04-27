from fastapi import FastAPI, Form
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

app = FastAPI()
app.mount("/static", StaticFiles(directory="static"), name="static")

@app.get("/")  # il punto dove chiamiamo al server web
def home():
    # Restituisce direttamente il file HTML
    return FileResponse('static/index.html')

@app.get("/imc")
def controlla(peso: float, altezza: float):
    imc = peso / (altezza ** 2)
    if imc < 18.5:
        categoria = "-1"
    elif imc > 24.9:
        categoria = "1"
    else:
        categoria = "0"
    return {"imc": imc, "categoria": categoria}
    
