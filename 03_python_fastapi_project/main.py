from contextlib import asynccontextmanager

from fastapi import FastAPI

from config import settings
from database import create_tables
from routers import products, users


@asynccontextmanager
async def lifespan(app: FastAPI):
    await create_tables()
    yield


app = FastAPI(title=settings.app_name, lifespan=lifespan)

app.include_router(users.router)
app.include_router(products.router)


# --- Root Endpoint ------------------------------------------------------------

@app.get("/")
async def root():
    return {"message": "Welcome to Gulesz's Store API"}


# --- Main ---------------------------------------------------------------------

if __name__ == "__main__":
    import uvicorn

    uvicorn.run(app, host="0.0.0.0", port=8000)