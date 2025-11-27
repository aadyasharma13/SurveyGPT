import pdfplumber
import google.generativeai as genai
from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure Gemini
genai.configure(api_key="AIzaSyAysox7rlgE1BWe1WU8L4Zof_fBzmQh2uw")
model = genai.GenerativeModel("gemini-2.5-flash")

# PDF extractor
def extract_text_from_pdf(path):
    text = ""
    with pdfplumber.open(path) as pdf:
        for p in pdf.pages:
            text += p.extract_text() or ""
    return text

@app.get("/")
def home():
    return {"message": "Backend running!"}

# MULTIPLE PDF ROUTE
@app.post("/process-pdfs/")
async def process_pdfs(pdfs: list[UploadFile] = File(...)):
    papers_json = []

    # Step 1: extract all PDF text
    for pdf in pdfs:
        temp_path = f"temp_{pdf.filename}"
        with open(temp_path, "wb") as f:
            f.write(await pdf.read())

        text = extract_text_from_pdf(temp_path)

        papers_json.append({
            "name": pdf.filename,
            "content": text
        })

    # Step 2: build final comparative prompt
    final_prompt = f"""
You are an AI research analyst.

You will receive the texts of multiple research papers in JSON.

Your job:
1. Summarize each paper.
2. Compare them on:
   - methodology  
   - results  
   - datasets  
   - innovation  
   - limitations  
3. Produce a final comparative table + insights.

JSON INPUT:
{papers_json}
"""

    # Step 3: Gemini analysis
    response = model.generate_content(final_prompt)

    return {
        "papers": papers_json,
        "comparison": response.text
    }