from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from pydantic import BaseModel
import psycopg2
import psycopg2.extras
from typing import List
from jose import jwt, JWTError
import bcrypt
from datetime import datetime, timedelta

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

SECRET_KEY = "clave_super_secreta_tp6"
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60

bearer_scheme = HTTPBearer()


# ── Modelos ──────────────────────────────────────────────────────────────────


class Participante(BaseModel):
    nombre: str
    email: str
    edad: int
    pais: str
    modalidad: str
    tecnologias: List[str]
    nivel: str


class LoginRequest(BaseModel):
    username: str
    password: str


# ── DB ───────────────────────────────────────────────────────────────────────


def get_db():
    return psycopg2.connect(
        host="localhost",
        user="postgres",
        password="1305",
        dbname="participantes_db",
        port=5432,
    )


# ── JWT ──────────────────────────────────────────────────────────────────────


def crear_token(data: dict):
    payload = data.copy()
    payload["exp"] = datetime.utcnow() + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    return jwt.encode(payload, SECRET_KEY, algorithm=ALGORITHM)


def verificar_token(credentials: HTTPAuthorizationCredentials = Depends(bearer_scheme)):
    try:
        payload = jwt.decode(
            credentials.credentials, SECRET_KEY, algorithms=[ALGORITHM]
        )
        return payload
    except JWTError:
        raise HTTPException(status_code=401, detail="Token inválido o expirado")


# ── Auth ─────────────────────────────────────────────────────────────────────


@app.post("/login")
def login(req: LoginRequest):
    conn = get_db()
    cursor = conn.cursor(cursor_factory=psycopg2.extras.RealDictCursor)
    cursor.execute("SELECT * FROM usuarios WHERE username = %s", (req.username,))
    user = cursor.fetchone()
    conn.close()

    if not user or not bcrypt.checkpw(req.password.encode(), user["password"].encode()):
        raise HTTPException(status_code=401, detail="Credenciales incorrectas")

    token = crear_token({"sub": user["username"], "rol": user["rol"]})
    return {"token": token, "rol": user["rol"], "username": user["username"]}


# ── Participantes ─────────────────────────────────────────────────────────────


@app.get("/participantes")
def obtener_participantes(payload=Depends(verificar_token)):
    conn = get_db()
    cursor = conn.cursor(cursor_factory=psycopg2.extras.RealDictCursor)
    cursor.execute("SELECT * FROM participantes")
    data = cursor.fetchall()
    conn.close()
    for p in data:
        p["tecnologias"] = p["tecnologias"].split(",") if p["tecnologias"] else []
    return data


@app.post("/participantes")
def crear_participante(p: Participante, payload=Depends(verificar_token)):
    if payload["rol"] != "ADMIN":
        raise HTTPException(status_code=403, detail="Sin permiso")
    conn = get_db()
    cursor = conn.cursor()
    tecnologias_str = ",".join(p.tecnologias)
    cursor.execute(
        "INSERT INTO participantes (nombre, email, edad, pais, modalidad, tecnologias, nivel) VALUES (%s,%s,%s,%s,%s,%s,%s) RETURNING id",
        (p.nombre, p.email, p.edad, p.pais, p.modalidad, tecnologias_str, p.nivel),
    )
    nuevo_id = cursor.fetchone()[0]
    conn.commit()
    conn.close()
    return {"id": nuevo_id, **p.dict()}


@app.delete("/participantes/{id}")
def eliminar_participante(id: int, payload=Depends(verificar_token)):
    if payload["rol"] != "ADMIN":
        raise HTTPException(status_code=403, detail="Sin permiso")
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute("DELETE FROM participantes WHERE id = %s", (id,))
    conn.commit()
    if cursor.rowcount == 0:
        raise HTTPException(status_code=404, detail="No encontrado")
    conn.close()
    return {"mensaje": "Eliminado"}


@app.put("/participantes/{id}")
def actualizar_participante(id: int, p: Participante, payload=Depends(verificar_token)):
    if payload["rol"] != "ADMIN":
        raise HTTPException(status_code=403, detail="Sin permiso")
    conn = get_db()
    cursor = conn.cursor()
    tecnologias_str = ",".join(p.tecnologias)
    cursor.execute(
        "UPDATE participantes SET nombre=%s,email=%s,edad=%s,pais=%s,modalidad=%s,tecnologias=%s,nivel=%s WHERE id=%s",
        (p.nombre, p.email, p.edad, p.pais, p.modalidad, tecnologias_str, p.nivel, id),
    )
    conn.commit()
    if cursor.rowcount == 0:
        raise HTTPException(status_code=404, detail="No encontrado")
    conn.close()
    return {"id": id, **p.dict()}
