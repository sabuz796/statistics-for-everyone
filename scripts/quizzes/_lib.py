import json, os
OUT = os.path.join(os.path.dirname(__file__), '..', '..', 'src', 'content', 'quizzes')
os.makedirs(OUT, exist_ok=True)

def q(question, *options):
    """options: (text, why) with the correct one marked by a leading '*' in text."""
    opts = []
    for text, why in options:
        correct = text.startswith('*')
        opts.append({'text': text.lstrip('*'), 'correct': correct, 'why': why})
    assert sum(o['correct'] for o in opts) == 1, question
    return {'q': question, 'options': opts}

def lesson(slug, summary, key_points, *questions):
    with open(os.path.join(OUT, f'{slug}.json'), 'w') as f:
        json.dump({'summary': summary, 'keyPoints': key_points, 'questions': list(questions)}, f, ensure_ascii=False, indent=1)
