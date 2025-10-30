# NLP Setup Guide

## Overview
The Adaptive Learning Mindset Detector uses NLP techniques to analyze text responses and teacher notes to detect learning mindset orientation. This guide explains how to set up and enhance the NLP capabilities.

## Current Implementation
The current implementation uses a simple keyword-based analysis in:
- `backend/nlp/mindset_detector.py` - For analyzing text and determining mindset orientation
- `backend/nlp/feedback_generator.py` - For generating personalized feedback

## Enhancing with Hugging Face Transformers

To upgrade to a more sophisticated NLP analysis using Hugging Face models:

### 1. Install Required Packages
Add these to your `backend/requirements.txt`:
```
transformers==4.35.0
torch==2.1.0
sentencepiece==0.1.99
```

### 2. Update the Mindset Detector
Replace the content of `backend/nlp/mindset_detector.py` with:

```python
from transformers import pipeline

# Initialize the zero-shot classification pipeline
classifier = pipeline("zero-shot-classification", 
                     model="facebook/bart-large-mnli")

def analyze_mindset_text(text: str) -> dict:
    """
    Analyze text to determine mindset orientation using Hugging Face transformers.
    
    Args:
        text (str): Text to analyze
        
    Returns:
        dict: Analysis results including score and mindset type
    """
    # Define candidate labels for zero-shot classification
    candidate_labels = ["growth mindset", "fixed mindset"]
    
    # Perform zero-shot classification
    result = classifier(text, candidate_labels)
    
    # Extract the scores
    growth_score = result["scores"][0] if result["labels"][0] == "growth mindset" else result["scores"][1]
    fixed_score = result["scores"][0] if result["labels"][0] == "fixed mindset" else result["scores"][1]
    
    # Convert to 0-100 scale
    score = int(growth_score * 100)
    
    # Determine mindset type based on score
    if score >= 70:
        mindset_type = "Growth"
    elif score >= 30:
        mindset_type = "Mixed"
    else:
        mindset_type = "Fixed"
    
    return {
        "score": score,
        "mindset_type": mindset_type
    }

def get_mindset_insights(score: int) -> str:
    """
    Generate insights based on mindset score.
    
    Args:
        score (int): Mindset score (0-100)
        
    Returns:
        str: Insights about the mindset
    """
    if score >= 70:
        return "This student demonstrates a strong growth mindset. They embrace challenges and view effort as a path to mastery."
    elif score >= 50:
        return "This student shows a mixed mindset. They have some growth-oriented thinking but may sometimes avoid challenges."
    elif score >= 30:
        return "This student tends toward a fixed mindset. They may avoid challenges and give up easily when facing difficulties."
    else:
        return "This student demonstrates a strong fixed mindset. They may believe their abilities are unchangeable and avoid effort."
```

### 3. Update the Feedback Generator
Replace the content of `backend/nlp/feedback_generator.py` with:

```python
from transformers import pipeline

# Initialize a text generation pipeline for feedback
feedback_generator = pipeline("text2text-generation", 
                             model="google/flan-t5-small")

def generate_feedback(mindset_type: str, note_text: str = "") -> str:
    """
    Generate personalized feedback based on mindset type using Hugging Face transformers.
    
    Args:
        mindset_type (str): Type of mindset (Growth, Mixed, Fixed)
        note_text (str): Additional context from teacher notes
        
    Returns:
        str: Personalized feedback for the teacher
    """
    # Create a prompt for the model
    prompt = f"Generate a single, actionable teaching suggestion for a student with a {mindset_type.lower()} mindset. "
    
    if note_text:
        prompt += f"Consider these observations: {note_text[:100]}... "
        
    prompt += "Provide only one concise suggestion."
    
    # Generate feedback
    result = feedback_generator(prompt, max_length=50, num_return_sequences=1)
    
    # Extract the generated text
    feedback = result[0]["generated_text"]
    
    # Ensure the feedback is actionable
    if "suggestion:" in feedback.lower():
        feedback = feedback.split("suggestion:", 1)[1].strip()
    
    return feedback.capitalize()
```

## Using OpenAI API (Alternative)

To use OpenAI's GPT models instead:

### 1. Install Required Package
Add this to your `backend/requirements.txt`:
```
openai==1.3.0
```

### 2. Set up Environment Variables
Add your OpenAI API key to your `.env` file:
```
OPENAI_API_KEY=your_openai_api_key_here
```

### 3. Update the Mindset Detector
Replace the content of `backend/nlp/mindset_detector.py` with:

```python
import openai
import os

# Initialize OpenAI client
openai.api_key = os.getenv("OPENAI_API_KEY")

def analyze_mindset_text(text: str) -> dict:
    """
    Analyze text to determine mindset orientation using OpenAI API.
    
    Args:
        text (str): Text to analyze
        
    Returns:
        dict: Analysis results including score and mindset type
    """
    try:
        response = openai.ChatCompletion.create(
            model="gpt-3.5-turbo",
            messages=[
                {
                    "role": "system",
                    "content": "You are an expert educational psychologist specializing in learning mindsets. Analyze the following text and determine if it reflects a growth mindset (believing abilities can be developed) or fixed mindset (believing abilities are unchangeable). Respond with ONLY a JSON object in this format: {&quot;score&quot;: 0-100, &quot;mindset_type&quot;: &quot;Growth/Mixed/Fixed&quot;}. A score of 0-30 indicates fixed mindset, 31-69 indicates mixed mindset, 70-100 indicates growth mindset."
                },
                {
                    "role": "user",
                    "content": text
                }
            ],
            max_tokens=100,
            temperature=0.3
        )
        
        # Extract and parse the JSON response
        result_str = response.choices[0].message.content.strip()
        import json
        result = json.loads(result_str)
        
        return result
    except Exception as e:
        print(f"Error analyzing text: {e}")
        # Fallback to neutral score
        return {"score": 50, "mindset_type": "Mixed"}

def get_mindset_insights(score: int) -> str:
    """
    Generate insights based on mindset score.
    
    Args:
        score (int): Mindset score (0-100)
        
    Returns:
        str: Insights about the mindset
    """
    if score >= 70:
        return "This student demonstrates a strong growth mindset. They embrace challenges and view effort as a path to mastery."
    elif score >= 50:
        return "This student shows a mixed mindset. They have some growth-oriented thinking but may sometimes avoid challenges."
    elif score >= 30:
        return "This student tends toward a fixed mindset. They may avoid challenges and give up easily when facing difficulties."
    else:
        return "This student demonstrates a strong fixed mindset. They may believe their abilities are unchangeable and avoid effort."
```

## Performance Considerations

1. **Model Caching**: For production use, consider caching model loads to improve response times.

2. **Batch Processing**: When analyzing multiple texts, use batch processing capabilities of the models.

3. **Model Selection**: Choose models based on your accuracy needs and computational resources:
   - Lightweight: `distilbert-base-uncased`
   - Balanced: `bert-base-uncased`
   - High accuracy: `bert-large-uncased`

4. **Local vs Cloud**: For privacy-sensitive environments, run models locally. For scalability, consider cloud-based solutions.

## Testing NLP Models

To test your NLP implementation:

1. Create sample text inputs that represent different mindset orientations
2. Run them through your analysis functions
3. Verify that the scores and classifications align with expectations
4. Adjust prompts or models as needed based on results