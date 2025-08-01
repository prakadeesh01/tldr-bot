from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from transformers import pipeline, AutoTokenizer

app = FastAPI()

# Allow all origins (including Chrome extension)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class SummaryRequest(BaseModel):
    text: str

# Load summarization model and tokenizer
MODEL_NAME = "sshleifer/distilbart-cnn-12-6"
summarizer = pipeline("summarization", model=MODEL_NAME)
tokenizer = AutoTokenizer.from_pretrained(MODEL_NAME)


@app.post("/count-tokens")
async def count_tokens(req: SummaryRequest):
    tokens = tokenizer.encode(req.text, truncation=False)
    return {"tokens": len(tokens)}


# Actual summarization endpoint
@app.post("/summarize")
async def summarize(req: SummaryRequest):
    input_text = req.text.strip()
    if not input_text:
        return {"summary": "⚠️ No input text provided."}
    
    tokens = tokenizer.encode(input_text, truncation=False)
    if len(tokens) > 1024:
        return {
            "summary": "⚠️ Your selected text is too long for the model. Please select a shorter portion."
        }

    # Summarize input
    summary = summarizer(
        req.text,
        max_length=130,
        min_length=30,
        do_sample=False
    )[0]['summary_text']

    return {"summary": summary}