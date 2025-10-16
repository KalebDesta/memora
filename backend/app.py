from dotenv import load_dotenv
from fastapi import FastAPI
from pydantic import BaseModel
from langchain.vectorstores import Chroma
from langchain.embeddings import OpenAIEmbeddings
from langchain_openai import ChatOpenAI
load_dotenv()
app = FastAPI()


# Initialize Chroma connection
chroma = Chroma(
    collection_name="notes",
    embedding_function=OpenAIEmbeddings(),
    persist_directory="/chroma"
)

class NoteInput(BaseModel):
    text: str

@app.post("/add-note")
def add_to_chroma(note: NoteInput):
    chroma.add_texts([note.text])
    return {"status": "Note added"}

@app.get("/search")
def search_notes(query: str):
    results = chroma.similarity_search(query, k=3)
    return {"results": [r.page_content for r in results]}
