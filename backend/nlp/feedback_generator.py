def generate_feedback(mindset_type: str, note_text: str = "") -> str:
    """
    Generate personalized feedback based on mindset type.
    
    Args:
        mindset_type (str): Type of mindset (Growth, Mixed, Fixed)
        note_text (str): Additional context from teacher notes
        
    Returns:
        str: Personalized feedback for the teacher
    """
    feedback_templates = {
        "Growth": [
            "Encourage this student to continue embracing challenges and learning from mistakes.",
            "Provide opportunities for this student to mentor others, reinforcing their growth mindset.",
            "Celebrate the effort this student puts into tasks, not just the outcomes."
        ],
        "Mixed": [
            "Help this student recognize their growth mindset moments and build on them.",
            "Encourage reflection on challenges to strengthen their growth-oriented thinking.",
            "Use specific praise for effort and strategies to reinforce growth mindset behaviors."
        ],
        "Fixed": [
            "Encourage this student to reflect on challenges and view them as opportunities to grow.",
            "Use mastery-based feedback to improve motivation and resilience.",
            "Share stories of successful people who overcame challenges through effort and persistence."
        ]
    }
    
    # For now, we'll just return the first feedback for each type
    # In a real implementation, this could be more sophisticated
    feedback_options = feedback_templates.get(mindset_type, ["Continue supporting this student's learning journey."])
    return feedback_options[0]